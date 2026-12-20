import {onRequest as serveVoice} from './functions/api/voice.js';

export default {
 fetch(request, env) {
  if (new URL(request.url).pathname === '/api/voice') {
   return serveVoice({request, env});
  }
  return env.ASSETS.fetch(request);
 }
};
