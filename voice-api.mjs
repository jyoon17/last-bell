export function readVoiceCatalog(source) {
 const prefix = 'window.lastBellGeneratedVoices = ';
 source = source.trim();
 if (!source.startsWith(prefix) || !source.endsWith(';')) throw new Error('Invalid voice catalog');
 return JSON.parse(source.slice(prefix.length, -1));
}

export async function handleVoice(request, {apiKey, loadVoices, onTiming}) {
 if (request.method !== 'POST') return new Response(null, {status: 405});
 if (request.headers.get('origin') !== new URL(request.url).origin ||
     request.headers.get('content-type') !== 'application/json') return new Response(null, {status: 403});
 if (!apiKey) return new Response(null, {status: 501});

 const reader = request.body?.getReader();
 if (!reader) return new Response(null, {status: 400});
 const decoder = new TextDecoder();
 let body = '', size = 0;
 for (;;) {
  const {value, done} = await reader.read();
  if (done) break;
  size += value.length;
  if (size > 4096) {
   await reader.cancel();
   return new Response(null, {status: 413});
  }
  body += decoder.decode(value, {stream: true});
 }
 let line;
 try { line = JSON.parse(body + decoder.decode()); } catch {}
 if (typeof line?.speaker !== 'string' || typeof line.text !== 'string' ||
     !line.text.trim() || line.text.length > 500) return new Response(null, {status: 400});

 const voices = await loadVoices();
 const voice = Object.hasOwn(voices, line.speaker) ? voices[line.speaker] : null;
 if (!/^[a-f0-9]{32}$/i.test(voice?.id ?? '')) return new Response(null, {status: 422});
 const input = voice.direction ? `[${voice.direction}] ${line.text}` : line.text;
 const controller = new AbortController();
 const cancel = () => controller.abort();
 const timeout = setTimeout(cancel, 7000);
 request.signal.addEventListener('abort', cancel, {once: true});
 const start = performance.now();
 try {
  if (request.signal.aborted) cancel();
  const upstream = await fetch('https://api.fish.audio/v1/tts', {
   method: 'POST',
   headers: {Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json', model: 's3-pro'},
   body: JSON.stringify({text: input, reference_id: voice.id, format: 'mp3'}),
   signal: controller.signal
  });
  if (!upstream.ok || !upstream.body) {
   const status = [402, 429].includes(upstream.status) ? upstream.status : 502;
   return new Response(null, {status});
  }
  const chunks = [];
  const audioReader = upstream.body.getReader();
  let first;
  for (;;) {
   const {value, done} = await audioReader.read();
   if (done) break;
   if (value.length && first === undefined) first = Math.round(performance.now() - start);
   chunks.push(value);
  }
  const audio = new Blob(chunks, {type: 'audio/mpeg'});
  const header = new Uint8Array(await audio.slice(0, 3).arrayBuffer());
  const isMp3 = header[0] === 73 && header[1] === 68 && header[2] === 51 ||
   header[0] === 0xff && (header[1] & 0xe0) === 0xe0;
  if (audio.size < 128 || !isMp3) return new Response(null, {status: 502});
  const total = Math.round(performance.now() - start);
  onTiming?.({speaker: line.speaker, firstAudioByteMs: first, fullAudioMs: total, inputBytes: new TextEncoder().encode(input).length});
  return new Response(audio, {
   headers: {
    'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store',
    'Server-Timing': `fish-first;dur=${first}, fish-full;dur=${total}`
   }
  });
 } catch {
  return new Response(null, {status: controller.signal.aborted ? 504 : 502});
 } finally {
  clearTimeout(timeout);
  request.signal.removeEventListener('abort', cancel);
 }
}
