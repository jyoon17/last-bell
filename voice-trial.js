'use strict';

const http = require('node:http');
const fs = require('node:fs/promises');
const {createReadStream} = require('node:fs');
const {Readable} = require('node:stream');
const path = require('node:path');
const {pipeline} = require('node:stream/promises');

const apiKey = process.env.FISH_AUDIO_API_KEY || process.env.FISH_API_KEY;
const port = Number(process.argv[2] ?? 8010);
const web = path.join(__dirname, 'web');
const types = {
 '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp',
 '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.mp3': 'audio/mpeg'
};

async function main(){
 if(!apiKey) throw new Error('FISH_AUDIO_API_KEY 환경 변수가 필요합니다.');
 if(!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('포트 번호가 올바르지 않습니다.');
 const {handleVoice, readVoiceCatalog} = await import('./voice-api.mjs');
 const loadVoices = async () => readVoiceCatalog(await fs.readFile(path.join(web,'voice-cast.js'),'utf8'));
 const host = '127.0.0.1:'+port;
 const origin = 'http://'+host;
 const webRoot = await fs.realpath(web);
 const server = http.createServer(async (request,response) => {
  if(request.headers.host !== host) return response.writeHead(403).end();
  try {
   const pathname = new URL(request.url,origin).pathname;
   if(pathname === '/api/voice'){
    const controller = new AbortController();
    response.once('close', () => controller.abort());
    const isPost = request.method === 'POST';
    const incoming = new Request(new URL(pathname,origin),{
     method:request.method, headers:request.headers, signal:controller.signal,
     ...(isPost ? {body:Readable.toWeb(request),duplex:'half'} : {})
    });
    const result = await handleVoice(incoming,{
     apiKey, loadVoices, onTiming: timing => console.log(JSON.stringify(timing))
    });
    if(response.destroyed) return;
    response.writeHead(result.status,Object.fromEntries(result.headers));
    if(result.body) return await pipeline(Readable.fromWeb(result.body),response);
    return response.end();
   }
   if(request.method !== 'GET' && request.method !== 'HEAD') return response.writeHead(405).end();
   const file = await fs.realpath(path.resolve(webRoot,'.'+decodeURIComponent(pathname === '/' ? '/index.html' : pathname)));
   if(!file.startsWith(webRoot+path.sep)) return response.writeHead(404).end();
   const info = await fs.stat(file);
   if(!info.isFile()) return response.writeHead(404).end();
   if(file === path.join(webRoot,'index.html')){
    const html = await fs.readFile(file,'utf8');
    return response.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(
     request.method === 'HEAD' ? undefined :
      html
    );
   }
   response.writeHead(200,{'Content-Type':types[path.extname(file)] || 'application/octet-stream','Content-Length':info.size});
   if(request.method === 'HEAD') return response.end();
   await pipeline(createReadStream(file),response);
  } catch(error) {
   if(response.destroyed) return;
   if(response.headersSent) return response.destroy();
   if(error.code === 'ENOENT' || error.code === 'ENOTDIR' || error instanceof URIError) return response.writeHead(404).end();
   console.error(error.message);
   response.writeHead(502).end();
  }
 });
 server.listen(port,'127.0.0.1',() => console.log(origin));
}

main().catch(error=>{ console.error(error.message); process.exitCode=1; });
