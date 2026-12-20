import {handleVoice, readVoiceCatalog} from '../../voice-api.mjs';

export async function onRequest({request, env}) {
 try {
  return await handleVoice(request, {
   apiKey: env.FISH_AUDIO_API_KEY || env.FISH_API_KEY,
   loadVoices: async () => {
    const manifest = await env.ASSETS.fetch(new URL('/voice-cast.js', request.url));
    if (!manifest.ok) throw new Error('Voice catalog unavailable');
    return readVoiceCatalog(await manifest.text());
   }
  });
 } catch {
  return new Response(null, {status: 502});
 }
}
