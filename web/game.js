
(()=>{
'use strict';

const root=document.getElementById('lastbell52'), el=document.getElementById('lb52content');
const N=['권도엽','김나은','김다희','김도연','김선우','김태양','신하은','양지호','연건','오서윤','윤준우','이성준','이수아','이주하','이지유','장서준','주보인','주재희','차태희','최은우','최재혁','함시윤','홍은기','박세준'];
const G='남 여 여 남 남 남 여 남 남 여 남 남 여 남 여 남 남 여 남 남 남 남 여 남'.split(' ');
const T=['관찰자','논리적','직설적','침착함','장난기','책임감','신중함','낙천적','과묵함','예리함','경쟁심','이성적','공감형','호기심','꼼꼼함','의리파','독립적','대담함','분석형','현실적','의심 많음','조율자','솔직함','계획형'];
const D=['눈에 띄지 않는 세부사항을 기억한다.','기록과 증언의 모순을 끝까지 추적한다.','의심스러운 일은 바로 따져 묻는다.','서두르지 않고 여러 가능성을 검토한다.','농담으로 긴장을 풀지만 본심은 쉽게 드러내지 않는다.','친구를 보호하고 약속을 중요하게 여긴다.','확실한 증거가 없으면 판단을 미룬다.','분위기를 밝히며 친구들에게 먼저 다가간다.','짧게 말하고 행동으로 보여 준다.','말의 빈틈을 빠르게 발견한다.','다른 사람보다 먼저 진실을 밝히려 한다.','감정보다 사실과 수치를 중시한다.','친구의 입장에서 생각하고 갈등을 줄인다.','궁금한 물건은 직접 확인해야 직성이 풀린다.','시간과 장소를 빠짐없이 기록한다.','믿는 사람을 쉽게 버리지 않는다.','다수의 의견에도 휩쓸리지 않는다.','위험해도 먼저 질문하는 성격이다.','여러 증거 사이의 연결을 찾아낸다.','가능성이 높은 쪽부터 확인한다.','남의 말을 쉽게 믿지 않고 재차 확인한다.','서로 다른 의견을 정리하고 타협을 찾는다.','돌려 말하기보다 느낀 그대로 이야기한다.','다음 수를 생각하며 신중히 움직인다.'];
const PRE=['잠깐,','정리해 보면,','솔직히 말해서,','천천히 생각해 봐.','어라,','다들 들어 봐.','아직 단정하긴 일러.','음, 그러니까,','…','이상하네.','내 생각은 달라.','기록부터 보자.','잠시만,','나 궁금한 게 있어.','정확하게 말하면,','그건 좀 아닌데.','난 다르게 봐.','잠깐만!','연결해 보면,','현실적으로,','그 말을 믿으라고?','한 명씩 말하자.','난 숨길 거 없어.','우선순위를 정하자.'];
const R={mafia:'마피아',detective:'경찰',doctor:'의사',citizen:'시민'}, RD={mafia:'동료 마피아와 함께 시민 팀을 줄이세요. 밤마다 한 명을 지목합니다.',detective:'밤마다 한 명을 조사하여 마피아인지 비밀리에 확인하세요.',doctor:'밤마다 한 명을 보호합니다. 다른 직업의 정체는 알 수 없습니다.',citizen:'증거를 발견하고 토론에서 의심되는 학생을 찾아내세요.'};
const A=['복도','과학실','학습준비실','운동장','교실'], I=Array.from({length:24},(_,i)=>i);
const CATALOG=[
'출입 기록|게시판 메모|바닥 발자국|사물함 쪽지|시간표 수정 흔적|문 옆 낙서|분실물 태그|청소 체크표|창틀 먼지|분실 열쇠 기록|신발장 이름표|복도 순찰일지|창문 잠금표|전등 점검표|계단 이용표|우산 보관대 기록|분리수거 목록|유실물 접수표|수거함 메모|휴지통 종이|안내판 사진|복도 청소도구|게시물 날짜|교실 배치도|반장 전달 메모|학생 이동표|복사실 영수증|벽시계 확인표|종소리 기록|복도 관찰 노트',
'실험실 출석표|실험 도구 대여표|관찰 일지|책상 메모|실험 계획서|분실 비커 기록|실험복 이름표|물품 반납표|온도계 기록|안전 수칙 확인표|과학 과제 표지|실험실 이용 신청서|과학실 창문 기록|수도 점검표|시약 보관표|조별 활동지|연필 자국|실험대 번호표|일지 날짜 흔적|실험 재료 상자|도구 배치 사진|물품 수량표|고무장갑 태그|청소 당번표|관찰 사진|기구 점검서|실험실 시계 기록|실험 순서지|과학 노트|안전 점검 메모',
'준비실 열쇠 목록|물품 대여 기록|프린트물 표지|상자 배송표|수업 준비 체크표|책상 서랍 쪽지|교구 이름표|보관함 번호표|분실 도구 메모|선생님 전달장|파일 분류표|준비물 신청서|책 반납표|복사용지 목록|정리 담당표|교재 수량 기록|색종이 포장지|문서 배포표|종이접기 견본|도장 기록|수업 자료 사진|스티커 이름표|문구함 목록|복사본 시간표|보관 선반 표지|교구 운반표|반납 확인 메모|준비실 시계|출입 확인표|준비실 관찰 일지',
'운동장 사용표|체육 활동지|트랙 점검 메모|공 대여표|벤치 쪽지|운동화 흔적|물병 이름표|체육복 태그|운동기구 목록|팀 편성표|경기 결과표|체육 창고 확인표|운동장 관찰표|골대 점검표|줄넘기 반납표|모래 발자국|체육 수업 기록|벤치 사진|운동장 청소표|교내 경기 안내장|분실물 기록|운동장 출입표|그늘막 안내문|준비운동 체크표|체육 교구 상자|운동장 시계 기록|공 보관함 목록|체육 일지|활동 순서지|운동장 관찰 노트',
'교실 출석부|책상 쪽지|학급 회의록|칠판 메모|수업 시간표|교과서 이름표|청소 당번표|자리 배치도|수업 준비물 목록|과제 제출표|학생 관찰 기록|분실물 상자|필통 태그|노트 날짜|학급 일기|학급 문고 기록|창문 점검표|교실 사진|책상 번호표|사물함 잠금표|반장 수첩|학급 일정표|학습지 표지|프린트 날짜|칠판 지우개 기록|교실 이용 확인표|종례 메모|수업 발표 순서|교실 시계 기록|학생 이동 메모'
].map(x=>x.split('|'));
const K='lastbell-v54-game-1',CFG='lastbell-v54-settings-1';
let S=null, screen='home',selected=13, overlay='', focus=null, pair=[], notePerson=null, settings={sound:true,voice:false}, saveOK=true, audio=null, moving=false, waking=false, autoDebate=false, delta=[], resume=null;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const choose=a=>a.length?a[Math.floor(Math.random()*a.length)]:null, shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}, rand=(n)=>Math.floor(Math.random()*n), cap=(n)=>Math.max(0,Math.min(100,n));
const alive=()=>I.filter(i=>S.p[i].alive), npc=()=>alive().filter(i=>i!==S.me), mafs=()=>alive().filter(i=>S.p[i].role==='mafia'), live=i=>i!=null&&S.p[i]?.alive, name=i=>N[i]||'교내 방송', own=()=>S.p[S.me], cby=id=>S.clues.find(c=>c.id===id), seen=()=>S.clues.filter(c=>c.found.includes(S.me)||c.public), current=()=>S.clues.filter(c=>c.day===S.day);
function store(){try{localStorage.setItem(CFG,JSON.stringify(settings));if(S)localStorage.setItem(K,JSON.stringify(S));saveOK=true}catch(e){saveOK=false}}
try{resume=JSON.parse(localStorage.getItem(K)||'null');if(resume?.v!==52||resume.p?.length!==24)resume=null;Object.assign(settings,JSON.parse(localStorage.getItem(CFG)||'{}'))}catch(e){saveOK=false}
function sound(type){
 if(!settings.sound)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  audio=audio||new AC();
  function play(){
   const base=audio.currentTime+.035;
   if(type==='walk'){
    // Shape soft shoe scuffs with a gradual attack and fade.
    for(let i=0;i<3;i++){
     const frames=Math.floor(audio.sampleRate*.15);
     const buffer=audio.createBuffer(1,frames,audio.sampleRate);
     const samples=buffer.getChannelData(0);
     for(let frame=0;frame<frames;frame++){
      const progress=frame/frames;
      const envelope=Math.sin(Math.PI*progress)**2;
      samples[frame]=(Math.random()*2-1)*envelope;
     }
     const source=audio.createBufferSource(), filter=audio.createBiquadFilter(), volume=audio.createGain();
     source.buffer=buffer;
     filter.type='bandpass';
     filter.frequency.value=i%2===0?660:780;
     filter.Q.value=.55;
     volume.gain.value=i%2===0?.11:.085;
     source.connect(filter);
     filter.connect(volume);
     volume.connect(audio.destination);
     source.start(base+i*.23);
    }
    return;
   }
   [0,.23,.46].forEach((d,i)=>{let o=audio.createOscillator(),g=audio.createGain(),t=base+d;o.type='sine';o.frequency.setValueAtTime(440+i*110,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.055,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+(type==='bell'?.5:.09));o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.52)});
  }
  if(audio.state==='suspended')audio.resume().then(play).catch(()=>{});else play();
 }catch(e){}
}
const voiceCatalog = window.lastBellGeneratedVoices || {};
const studentVoicePrefixes = new Map([
 ['권도엽', 'doyeop'], ['이주하', 'juha'],
 ...Object.entries(voiceCatalog).map(([name, voice]) => [name, voice.prefix || voice])
]);
const studentReplies = new Map([
 ['지금은 물증이 없어. 추측만으로 의심하지 말고 실제 증언부터 모으자.', 'proof'],
 ['알겠어. 나중에 다시 이야기하자.', 'goodbye'],
 ['지금 당장 보여 줄 만한 건 없어. 확인하고 나서 이야기할게.', 'wait'],
 ['좋아. 서로 알아낸 걸 공유하자.', 'ally'],
 ['아직 서로를 믿기엔 이르다고 생각해.', 'distrust']
]);
const voiceRate = 1.3;
function speakerVoiceRate(){
 const speaker = S.speaker == null ? '내레이션' : N[S.speaker];
 const rate = voiceCatalog[speaker]?.playbackRate;
 return Number.isFinite(rate) && rate>0 ? rate : voiceRate;
}
let playingVoice = null;
let pendingVoice = null;
let generatedVoiceUrl = null;
let voiceLoading = false;
let voiceApiUnavailable = false;
const generatedVoices = new Map();
const dialogueVoiceParts = new Map([
 ['according', '에 따르면'],
 ['time-first', '첫 종 직전'],
 ['time-night', '어젯밤'],
 ['record-end', '의 이동이 확인된다.'],
 ['mismatch', '두 장소가 달라. 이유가 뭐야?'],
 ['match', '두 내용은 일치해. 혹시 추가로 확인할 사람이 있어?'],
 ['previous-vote', '지난 투표에서'],
 ['previous-vote-end', '에게 투표했지. 어떤 증언을 근거로 결정했는지 말해 줄래?'],
 ['no-proof-yet', '아직'],
 ['no-proof', '에 관한 물증이 없어.'],
 ['ask-place', '어디에 있었는지 먼저 알려 줄래?'],
 ['witness-record', '학생 목격 기록:'],
 ['witness-seen', '보았다.'],
 ['witness-statement', '의 목격 증언'],
 ['witness-end', '봤다고 증언했다.'],
 ['record-here', '여기'],
 ['record-exists', '기록이 있어.'],
 ['verify-mismatch', '진술과 기록이 다르지만, 아직 거짓말의 이유는 확인해야 해.'],
 ['verify-match', '기록과 진술은 일치해. 이 학생을 의심할 근거로 쓰면 안 돼.'],
 ['your-statement', '네 진술을'],
 ['compare-public', '공개된 기록과 비교해 보자.'],
 ['find-witness', '그곳에서 널 본 사람이 있는지 확인해 보자.'],
 ['my-place', '내가 말한 장소는'],
 ['no-record-yet', '아직 기록이 없으니 그때 나와 같은 장소에 있던 사람을 찾아보자.'],
 ['checked-too', '도 확인했어.'],
 ['additional-mismatch', '진술과 장소가 달라. 둘 중 무엇이 정확한지 조사하자.'],
 ['additional-match', '진술과 장소가 일치해. 이 근거로는 의심하기 어려워.'],
 ['direct-witness', '나도 그때'],
 ['saw-object', '을 직접 봤어.'],
 ['saw-vowel', '를 직접 봤어.'],
 ['witness-mismatch', '주장한 장소와 달라. 이유는 아직 모르겠어.'],
 ['witness-match', '말한 장소는 맞아. 그 점은 확실해.'],
 ['did-not-see', '나는 그 장면을 보지 못했어.'],
 ['only-data', '우리가 가진 자료는'],
 ['only-statement', '와 진술뿐이야.'],
 ['only-statement-final', '과 진술뿐이야.'],
 ['no-public-record', '아직 공개된 기록이 없어.'],
 ['wait-for-proof', '추가 증거가 나오기 전까지 판단을 보류하자.'],
 ['subject-final', '은'],
 ['subject-vowel', '는'],
 ['object-final', '을'],
 ['object-vowel', '를'],
 ['share-start', '좋아.'],
 ['share-found-final', '을 찾았어.'],
 ['share-found-vowel', '를 찾았어.'],
 ['claim-title', '의 장소 진술'],
 ['oral-claim-title', '의 구두 진술'],
 ['claim-description', '의 진술:'],
 ...A.flatMap((area, i) => [
  ['at-'+i, area+'에서'],
  ['said-'+i, '그런데 너는 '+area+'에 있었다고 했어.'],
  ['save-place-'+i, area+'으로 기록할게.'],
  ['my-place-'+i, area+'야.'],
  ['record-place-'+i, '기록에는 '+area+'라고 적혀 있다는 건 알겠어. 그 기록이 정확한지 다른 사람에게 확인해 줘.'],
  ['public-place-'+i, '공개된 기록도 '+area+'로 되어 있어. 다른 단서도 확인하자.'],
  ['witness-place-'+i, area+'에 있었고'],
  ['claim-place-'+i, area+'에 있었다.']
 ]),
 ...[...new Set(CATALOG.flatMap(titles => titles.filter((_, i) => i%3 !== 2)))]
  .map((title, i) => ['title-'+i, title]),
 ...[...new Set(CATALOG.flatMap(titles => titles.filter((_, i) => i%3 === 2)))]
  .map((title, i) => ['claim-record-title-'+i, title])
]);
const dialogueVoiceTokens = [
 ...dialogueVoiceParts,
 ...Array.from(studentReplies, ([line, clip]) => [clip, line]),
 ...N.map((name, i) => ['name-'+i, name])
]
 .sort((a, b) => b[1].length-a[1].length);
const narratorSentences = {
 'daybreak':'아침이 밝았다.',
 'no-elimination':'어젯밤에는 탈락자가 없었다.',
 'skip-complete':'남은 토론이 자동 진행되었습니다.',
 'skip-history':'증언은 사건 기록에서 확인할 수 있습니다.',
 'skip-morning':'이제 자유 조사를 시작합니다.',
 'skip-afternoon':'이제 투표할 차례입니다.',
 'night-wait':'눈을 감은 채 자신의 차례를 기다린다.',
 'night-other-actions':'다른 학생의 행동은 알 수 없다.',
 'night-quiet':'밤이 조용히 지나간다.',
 'night-unseen':'아직 다른 사람의 행동은 알 수 없다.'
};
const narratorClips = new Map([
 ['방과 후. 교실에 24명의 학생이 모였다. 세 명의 마피아를 찾아야 한다.', 'first-morning'],
 ['자기소개가 끝났다. 이제 학교에서 확보한 기록과 각자의 진술을 확인하며 오전 토론을 시작한다.', 'intro-finish'],
 ['오전 토론이 끝났다. 서로의 진술을 확인할 시간이다. 다른 학생들도 각자 증거를 찾아 나선다.', 'morning-end'],
 ['오후 토론이 끝났다. 지금까지 모은 증거와 증언으로 투표할 시간이다.', 'afternoon-end'],
 ['밤이 찾아왔다. 모두 눈을 감아 주세요.', 'night'],
 ...Object.entries(narratorSentences).map(([clip, text]) => [text, clip]),
 ...[0, 1, 2, 3].map(count => [morningRecordsLine(count), 'records-'+count])
]);

function stopVoice(){
 const request = pendingVoice;
 pendingVoice = null;
 request?.abort();
 voiceLoading = false;
 if(playingVoice){
  playingVoice.onended = null;
  playingVoice.onerror = null;
  playingVoice.onplaying = null;
  playingVoice.pause();
  playingVoice = null;
 }
 if(generatedVoiceUrl){
  URL.revokeObjectURL(generatedVoiceUrl);
  generatedVoiceUrl = null;
 }
 window.speechSynthesis?.cancel();
}

function studentClips(){
 const student = N[S.speaker];
 const voice = studentVoicePrefixes.get(student);
 if(!voice) return [];
 return studentLineClips().map(clip => voice+'-'+clip);
}

function fixedSentenceClips(text, catalog, recorded){
 const sentences = text.split(/(?<=[.!?])\s+/);
 const matched = Array(sentences.length+1);
 matched[sentences.length] = [];
 for(let start=sentences.length-1;start>=0;start--){
  for(let end=sentences.length;end>start;end--){
   if(!matched[end]) continue;
   const phrase = sentences.slice(start,end).join(' ');
   const clip = catalog.get(phrase);
   if(clip && (!recorded || recorded[clip] === phrase)){
    matched[start] = [clip,...matched[end]];
    break;
   }
  }
 }
 return matched[0] || [];
}

function studentLineClips(includeDynamic=true){
 if(S.phase === 'role' && S.speaker === S.me){
  const role = own().role;
  if(role !== 'mafia') return ['role-'+role];
  const teammates = mafs().filter(i => i !== S.me);
  return ['role-mafia', 'teammates', ...teammates.map(i => 'name-'+i)];
 }
 const text = S.line.replace(/^\(나\) /, '');
 if(text === studentIntroLine(S.speaker)) return ['intro'];
 if(includeDynamic && S.phase === 'invest' && S.interview === S.speaker){
  const interviewClip = studentInterviewClips(S.speaker).find(([, line]) => line === text)?.[0];
  if(interviewClip && voiceCatalog[N[S.speaker]]?.lines?.[interviewClip] === text) return [interviewClip];
 }
 const prefix = PRE[S.speaker]+' ';
 const prefixed = text.startsWith(prefix);
 const body = prefixed ? text.slice(prefix.length) : text;
 const inInterview = S.phase === 'invest' && S.interview === S.speaker;
 if(prefixed || inInterview){
  const fixed = fixedSentenceClips(body, studentReplies, voiceCatalog[N[S.speaker]]?.lines);
  if(fixed.length) return prefixed ? ['prefix', ...fixed] : fixed;
 }
 if(includeDynamic && (inInterview || (prefixed && (S.phase === 'am' || S.phase === 'pm')))){
  return fragmentedStudentClips(body, voiceCatalog[N[S.speaker]]?.lines, prefixed);
 }
 return [];
}

function hasFinalConsonant(letter){
 return /^[가-힣]$/.test(letter) && (letter.charCodeAt(0)-0xac00)%28 !== 0;
}

function withParticle(value, final, vowel){
 const lastLetter = value.trimEnd().replace(/[」』”’]+$/, '').at(-1);
 const hasFinal = hasFinalConsonant(lastLetter);
 const usesRo = final === '으로' && hasFinal && (lastLetter.charCodeAt(0)-0xac00)%28 === 8;
 return value+(hasFinal&&!usesRo?final:vowel);
}

const particleForms = {
 '을(를)':['을','를'], '은(는)':['은','는'], '이(가)':['이','가'],
 '와(과)':['과','와'], '과(와)':['과','와'],
 '과':['과','와'], '와':['과','와'], '을':['을','를'], '를':['을','를'],
 '은':['은','는'], '는':['은','는'], '이':['이','가'], '가':['이','가']
};

function normalizeVoiceParticles(text){
 return text
  .replace(/([가-힣])(을\(를\)|은\(는\)|이\(가\)|와\(과\)|과\(와\))/g,
   (_, letter, particle) => withParticle(letter,...particleForms[particle]))
  .replace(/(「[^」]+」)([과와을를은는이가])(?=\s|[.,!?]|$)/g,
   (_, title, particle) => withParticle(title,...particleForms[particle]));
}

function normalizeSavedShareLine(text){
 if(typeof text !== 'string') return text;
 return text.replace(/(좋아\. [^.!?\n]+?)([가-힣])[을를]( 찾았어\.)/,
  (_, start, letter, end) => start+letter+(hasFinalConsonant(letter)?'을':'를')+end);
}

function normalizeDialogueLine(text){
 return typeof text === 'string' ? normalizeVoiceParticles(normalizeSavedShareLine(text)) : text;
}

function fragmentedStudentClips(text, available, prefixed=true){
 const keys = prefixed ? ['prefix'] : [];
 if(!available) return [];
 let remaining = normalizeVoiceParticles(text).replace(/[「」]/g, '').trim();
 while(remaining){
  const token = dialogueVoiceTokens.find(([, part]) => remaining.startsWith(part));
  if(!token) return [];
  const [key, part] = token;
  if(available[key] !== (key.startsWith('name-') ? part+'.' : part)) return [];
  keys.push(key);
  remaining = remaining.slice(part.length).replace(/^,/, '').trimStart();
 }
 return keys;
}

function playVoiceFiles(files, fallback, onPlaying){
 const clip = new Audio(files[0]);
 const rate = speakerVoiceRate();
 playingVoice = clip;
 let currentIndex = 0;
 function playClip(index){
  currentIndex = index;
  if(index) clip.src = files[index];
  try{clip.playbackRate = rate}catch{clip.playbackRate = voiceRate}
  function onError(error){
   if(playingVoice !== clip || currentIndex !== index) return;
   console.warn('더빙 파일을 재생하지 못했습니다.', files[index], error?.name || clip.error?.code);
   stopVoice();
   fallback();
  }
  clip.onplaying = () => {
   if(playingVoice !== clip) return;
   clip.onplaying = null;
   onPlaying?.();
  };
  clip.onerror = onError;
  clip.onended = () => {
   if(playingVoice !== clip || currentIndex !== index) return;
   if(index+1 < files.length) playClip(index+1);
   else if(generatedVoiceUrl) stopVoice();
   else playingVoice = null;
  };
  clip.play().catch(onError);
 }
 playClip(0);
}

function setVoiceLoading(loading){
 voiceLoading = loading;
 const line = root.querySelector('.talk .line');
 if(line && S){
  line.textContent = loading ? '…' : S.line;
  line.dataset.long = !loading && S.line.length>95 ? 'yes' : 'no';
 }
}

async function speakGeneratedVoice(speaker, text, fallback){
 const request = new AbortController();
 pendingVoice = request;
 setVoiceLoading(true);
 const timeout = setTimeout(() => request.abort(), 8000);
 const failed = () => {
  setVoiceLoading(false);
  fallback();
 };
 const voice = voiceCatalog[speaker];
 const cacheKey = JSON.stringify([voice.id, voice.direction, text]);
 try{
  let audio = generatedVoices.get(cacheKey);
  if(!audio){
   const response = await fetch('/api/voice', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({speaker, text}),
    signal:request.signal
   });
   const isAudio = response.headers.get('Content-Type')?.startsWith('audio/');
   if([402,404,405,501].includes(response.status) || (response.ok && !isAudio)) voiceApiUnavailable = true;
   if(!response.ok || !isAudio) throw new Error('HTTP '+response.status);
   audio = await response.blob();
   if(pendingVoice !== request) return;
   generatedVoices.set(cacheKey,audio);
   if(generatedVoices.size>24) generatedVoices.delete(generatedVoices.keys().next().value);
  }
  if(pendingVoice !== request) return;
  generatedVoiceUrl = URL.createObjectURL(audio);
  playVoiceFiles([generatedVoiceUrl], failed, () => {
   if(pendingVoice === request){
    pendingVoice = null;
    clearTimeout(timeout);
    setVoiceLoading(false);
   }
  });
  request.signal.addEventListener('abort', () => {
   clearTimeout(timeout);
   if(pendingVoice !== request) return;
   stopVoice();
   failed();
  }, {once:true});
 }catch(error){
  clearTimeout(timeout);
  if(pendingVoice !== request) return;
  console.warn('실시간 더빙에 실패했습니다.', error.message);
  stopVoice();
  failed();
 }
}

function speak(){
 stopVoice();
 if(!settings.voice || !S?.line) return;
 if(typeof Audio === 'undefined') return speakWithBrowser();
 const narrator = voiceCatalog['내레이션'];
 const narration = S.speaker == null ? fixedSentenceClips(S.line, narratorClips, narrator?.lines) : [];
 const narratorPrefix = narrator?.prefix || 'narrator';
 const clips = S.speaker == null ? narration.map(clip => narratorPrefix+'-'+clip) : studentClips();
 const fallback = () => clips.length ?
  playVoiceFiles(clips.map(clip => 'voices/'+clip+'.mp3'), speakWithBrowser) : speakWithBrowser();
 const speaker = S.speaker == null ? '내레이션' : N[S.speaker];
 const staticStudentClips = S.speaker == null ? [] : studentLineClips(false);
 const hasFixedVoice = S.speaker == null ? narration.length && narration.every(clip => !clip.startsWith('records-')) :
  staticStudentClips.length && staticStudentClips[0] !== 'role-mafia';
 if(!voiceApiUnavailable && /^https?:$/.test(window.location?.protocol) &&
    voiceCatalog[speaker]?.id && !hasFixedVoice){
  return speakGeneratedVoice(speaker, normalizeDialogueLine(S.line).replace(/^\(나\) /,''), fallback);
 }
 fallback();
}
function speakWithBrowser(){if(!settings.voice||!S?.line||!window.speechSynthesis)return;try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(S.line);u.lang='ko-KR';u.rate=speakerVoiceRate();u.pitch=S.speaker==null?1:G[S.speaker]==='여'?1.13:.91;let v=speechSynthesis.getVoices().find(x=>x.lang.startsWith('ko'));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
function log(t,secret=false){S.log.push({day:S.day,t,secret});if(S.log.length>550)S.log.shift()}
function scene(i,t,opts=[],mood='normal',em=''){
 S.speaker=i;S.line=normalizeDialogueLine(t);S.opts=opts;S.mood=mood;S.em=em;overlay='';focus=null;
 log((i==null?'방송':name(i))+': '+S.line);
 if(!autoDebate){render();speak()}
}
function phase(p,i,t,opts=[],mood='normal',em=''){S.phase=p;scene(i,t,opts,mood,em)}
const opt=(t,a,x)=>({t,a,x});
function rel(i,j,ds,dt,da=0){if(i===j||!live(i)||!live(j))return;let r=S.p[i].rel[j],old=[r.s,r.t,r.a];r.s=cap(r.s+ds);r.t=cap(r.t+dt);r.a=cap(r.a+da);if(j===S.me&&(r.s!==old[0]||r.t!==old[1]))delta.push(name(i)+' '+(r.s!==old[0]?'의심 '+(r.s>old[0]?'+':'')+(r.s-old[0]):'')+(r.t!==old[1]?' 신뢰 '+(r.t>old[1]?'+':'')+(r.t-old[1]):''))}
function trustEffect(actor,target,ds,dt){for(const i of alive()){if(i===target)continue;let f=i===actor?1:(S.p[i].rel[actor].t/100)*.6;rel(i,target,Math.round(ds*f),Math.round(dt*f))}}
function score(i,j){let p=S.p[i],r=p.rel[j],v=r.s-r.t*.42-r.a*.1+(Math.random()-.5)*18;if(p.known[j]!==undefined)v+=p.known[j]?100:-80;if(p.role==='mafia'&&S.p[j].role==='mafia')v-=r.s>82?12:80;if(p.allies.includes(j))v-=8;return v}
function best(i,pool){return pool.map(j=>[j,score(i,j)]).sort((a,b)=>b[1]-a[1])[0]?.[0]??null}
function roleIntroLine(role){return '내 직업은 '+R[role]+'. '+RD[role]}
function start(){let roles=shuffle([...Array(3).fill('mafia'),...Array(2).fill('detective'),...Array(2).fill('doctor'),...Array(17).fill('citizen')]);S={v:52,me:selected,day:1,phase:'role',p:I.map(i=>({alive:true,role:roles[i],known:{},rel:I.map(j=>({s:i===j?0:22+rand(27),t:i===j?100:40+rand(31),a:35+rand(32)})),allies:[],evidence:[]})),clues:[],links:[],notes:'',log:[],turn:0,used:[],area:4,energy:5,lastVotes:[],verdict:null,lastOut:null,night:null,lead:null,claims:{},actual:{},topic:null};screen='game';delta=[];pair=[];notePerson=null;newCase();phase('role',S.me,roleIntroLine(own().role)+(own().role==='mafia'?' 동료: '+mafs().filter(i=>i!==S.me).map(name).join(', '):''),[opt('게임 시작 ▾','morning')])}
function newCase(){S.area=4;S.energy=6;S.actual={};S.claims={};S.turn=0;S.used=[];S.topic=null;let a=alive(),lead=live(S.lastAttack)?S.lastAttack:choose(mafs());S.lead=lead;for(let i of a){S.actual[i]=rand(5);S.claims[i]=(i===lead||Math.random()<.1)?(S.actual[i]+1+rand(4))%5:S.actual[i]}let at=S.actual[lead];for(let r=0;r<5;r++){let local=a.filter(i=>S.actual[i]===r);let pool=local.length?local:a;for(let k=0;k<3;k++){let j=r===at&&k<2?lead:k===2&&r===S.claims[lead]?lead:choose(pool),kind=k===2?'claim':k===1?'witness':'record',area=kind==='claim'?S.claims[j]:S.actual[j];let time=S.day===1?'첫 종 직전':'어젯밤',title=CATALOG[r][((S.day-1)*3+k)%30];let desc=kind==='claim'?name(j)+'의 진술: '+time+' '+A[area]+'에 있었다.':kind==='witness'?'학생 목격 기록: '+time+' '+name(j)+'을(를) '+A[area]+'에서 보았다.':time+' '+A[area]+'에서 '+name(j)+'의 이동이 확인된다.';S.clues.push({id:S.day+'-'+r+'-'+k,day:S.day,r,k,j,area,kind,title,desc,found:[],public:false})}}}
function visibleClues(i){return S.clues.filter(c=>c.public||c.found.includes(i))}
function contradiction(c,d){return c&&d&&c.id!==d.id&&c.day===d.day&&c.j===d.j&&c.kind!==d.kind&&((c.kind==='claim'||d.kind==='claim')&&c.area!==d.area)}
function corroboration(c,d){return c&&d&&c.id!==d.id&&c.day===d.day&&c.j===d.j&&c.kind!==d.kind&&c.area===d.area}
function clueEffect(i,c){let others=visibleClues(i).filter(d=>d.id!==c.id);for(let d of others){if(contradiction(c,d)){rel(i,c.j,12,-7);return}if(corroboration(c,d)){rel(i,c.j,-5,6);return}}}
function publish(c,actor){if(c.public)return;c.public=true;log(name(actor)+'이(가) 공개한 증거: '+c.title+' — '+c.desc);for(let i of alive())clueEffect(i,c)}
function npcSearch(){for(let i of shuffle(npc()).slice(0,4)){let k=choose(npc().filter(j=>j!==i&&S.p[i].rel[j].t>=60));if(k!=null&&Math.random()<.35&&!S.p[i].allies.includes(k)){S.p[i].allies.push(k);S.p[k].allies.push(i);rel(i,k,-3,6,6);rel(k,i,-2,5,6);log(name(i)+'과(와) '+name(k)+'이(가) 증거를 함께 확인하기로 했다.')}for(let j of S.p[i].allies.slice()){if(j!==S.me&&live(j)&&S.p[i].rel[j].s>66){S.p[i].allies=S.p[i].allies.filter(k=>k!==j);S.p[j].allies=S.p[j].allies.filter(k=>k!==i);rel(j,i,9,-12,-7);log(name(i)+'이(가) '+name(j)+'의 증언을 의심해 협력을 중단했다.')}}let pool=current().filter(c=>!c.found.includes(i));let c=choose(pool);if(!c)continue;c.found.push(i);S.p[i].evidence.push(c.id);clueEffect(i,c);for(let j of S.p[i].allies){if(j!==S.me&&live(j)&&!c.found.includes(j)&&!(S.p[i].role==='mafia'&&S.p[c.j].role==='mafia')&&Math.random()<.55){c.found.push(j);clueEffect(j,c);rel(j,i,-2,5,3)}}let ally=S.p[i].allies.includes(S.me), hide=S.p[i].role==='mafia'&&S.p[c.j].role==='mafia';if((ally||Math.random()<.22)&&!hide){if(!c.found.includes(S.me)){c.found.push(S.me);log(name(i)+'이(가) 내게 '+c.title+'을(를) 전달했다.');rel(S.me,i,-2,4,3);if(ally)delta.push(name(i)+' 증거 공유 +1')}}}}
function morning(){if(checkWin())return;phase('morning',null,S.day===1?'방과 후. 교실에 24명의 학생이 모였다. 세 명의 마피아를 찾아야 한다.':narratorSentences.daybreak+' '+(S.lastOut==null?narratorSentences['no-elimination']:name(S.lastOut)+'이(가) 탈락했다. 그의 직업은 '+R[S.p[S.lastOut].role]+'이었다.'),[S.day===1&&!S.introDone?opt('24명의 자기소개 시작','introStart'):opt('오전 토론 시작','beginTalk','am')])}
const INTRO=['작은 변화도 잘 기억하는 편이야. 관찰하는 걸 좋아해.','기록을 정리하고 논리적으로 생각하는 걸 좋아해.','궁금한 건 바로 물어보는 성격이야.','급할수록 천천히 생각하려고 해.','친구들이 웃으면 나도 기분이 좋아.','약속한 건 꼭 지키려고 해.','확실하지 않은 건 쉽게 단정하지 않아.','새로운 친구들과 친해지는 걸 좋아해.','말이 많진 않아. 필요한 이야기는 할게.','다른 사람의 이야기를 잘 듣는 편이야.','게임이나 운동에서 이기는 걸 좋아해.','숫자와 사실로 정리하는 게 편해.','친구들이 서로 이해했으면 좋겠어.','새로운 게 있으면 직접 확인하는 편이야.','노트에 날짜와 시간을 적어 두는 습관이 있어.','친구와의 약속은 정말 중요하다고 생각해.','다른 의견도 존중하지만 내 생각은 내가 정해.','눈치 보지 않고 먼저 질문하는 편이야.','흩어진 정보를 연결해서 생각하는 걸 좋아해.','가능한 일부터 하나씩 해결하는 편이야.','무슨 말이든 확인부터 해야 안심돼.','여러 사람의 의견을 정리하는 편이야.','마음에 있는 말을 솔직하게 하는 편이야.','계획을 세워 차례대로 움직이는 게 좋아.'];
function studentIntroLine(i){return '안녕, 나는 '+N[i]+'야. '+INTRO[i]}
function studentInterviewLine(i, area, hasEvidence){
 return PRE[i]+' 나는 '+A[area]+'에 있었어. '+(hasEvidence?'내가 발견한 증거도 하나 있어.':'아직 확실한 물증을 찾진 못했어.');
}
function studentInterviewClips(i){
 return A.flatMap((_, area) => [
  ['interview-'+area+'-no-evidence', studentInterviewLine(i, area, false)],
  ['interview-'+area+'-evidence', studentInterviewLine(i, area, true)]
 ]);
}
function introStart(){S.introIndex=0;introNext()}
function introNext(){let k=S.introIndex||0;if(k>=I.length){introFinish();return}let i=I[k];S.introIndex=k+1;phase('intro',i,(i===S.me?'(나) ':'')+studentIntroLine(i),[opt(k===23?'자기소개 마치기':'다음 학생 ▾ ('+(k+1)+'/24)','introNext'),opt('나머지 소개 건너뛰기','introFinish')],'normal','자기소개 '+(k+1)+'/24')}
function introFinish(){S.introDone=true;phase('morning',null,'자기소개가 끝났다. 이제 학교에서 확보한 기록과 각자의 진술을 확인하며 오전 토론을 시작한다.',[opt('오전 토론 시작','beginTalk','am')])}
function claimFor(j,area=S.claims[j]){
 let c=current().find(x=>x.j===j&&x.kind==='claim');
 if(!c){c={id:S.day+'-statement-'+j,day:S.day,r:area,k:9,j,area,kind:'claim',title:name(j)+'의 장소 진술',desc:name(j)+'의 진술: '+(S.day===1?'첫 종 직전':'어젯밤')+' '+A[area]+'에 있었다.',found:[j],public:false};S.clues.push(c);}
 return c;
}
function seedMorning(){
 if(S.briefDay===S.day)return;
 S.briefDay=S.day;
 // Records were collected by the school before the investigation began.
 // These are only a small subset of the case; other records remain discoverable.
 const records=shuffle(current().filter(c=>c.kind==='record'));
 const picked=[];
 for(const c of records){if(picked.some(d=>d.j===c.j))continue;picked.push(c);if(picked.length===3)break;}
 for(const c of picked){publish(claimFor(c.j),c.j);publish(c,null);}
 S.morningRecords=picked.map(c=>c.id);
}
function morningRecordsLine(count){
 return '교내 기록 '+count+'개와 해당 학생의 사전 진술을 단서 수첩에 공개했습니다. 기록과 진술의 모순을 확인하세요.';
}
function beginTalk(which){
 S.turn=0;S.used=[];S.topic=null;S.topicTargets=[];S.which=which;S.phase=which==='am'?'am':'pm';
 if(which==='am'){seedMorning();let rec=(S.morningRecords||[]).map(cby).filter(Boolean);scene(null,morningRecordsLine(rec.length),[opt('기록을 확인하고 토론 시작','nextTopic')]);}
 else newTopic();
}
function fresh(ex=[]){let pool=npc().filter(i=>!ex.includes(i));return choose(pool.filter(i=>!S.used.includes(i)))??choose(pool)??null}
function count(i){if(i!=null&&!S.used.includes(i))S.used.push(i);S.turn++}
function evidenceFor(i,j){let vv=visibleClues(i).filter(c=>c.j===j&&c.day===S.day);return vv.find(c=>vv.some(d=>contradiction(c,d)))||vv[0]||null}
function debateEnd(){if(S.which==='am'){phase('investIntro',null,'오전 토론이 끝났다. 서로의 진술을 확인할 시간이다. 다른 학생들도 각자 증거를 찾아 나선다.',[opt('학교 조사 시작','invest')])}else{phase('vote',null,'오후 토론이 끝났다. 지금까지 모은 증거와 증언으로 투표할 시간이다.',[opt('투표 대상 선택','openVote')])}}
function skipDebate(){
 if(S.phase!=='am'&&S.phase!=='pm')return;
 if(S.presentReturn){Object.assign(S,S.presentReturn);S.presentReturn=null}
 const which=S.phase,before=S.clues.filter(c=>c.public).length;
 log(name(S.me)+'이(가) 남은 토론을 자동 진행합니다.');
 autoDebate=true;
 try{
  for(let k=0;k<40&&S.phase===which;k++){
   const a=S.opts?.[0]?.a;
   if(a==='reply')reply('listen');
   else if(a==='interject')interject('wait');
   else newTopic();
  }
  if(S.phase===which)debateEnd();
 } finally{autoDebate=false}
 const added=S.clues.filter(c=>c.public).length-before;
 S.line=[
  narratorSentences['skip-complete'],
  added?'새로 공개된 증거 '+added+'개는 증거 노트에서 확인할 수 있습니다.':narratorSentences['skip-history'],
  narratorSentences[which==='am'?'skip-morning':'skip-afternoon']
 ].join(' ');
 log('토론 스킵: 추가 공개 증거 '+added+'개');render();speak();
}
function newTopic(){
 if(S.turn>=9||npc().length===0){debateEnd();return;}
 S.topicTargets=S.topicTargets||[];
 let candidates=alive().filter(j=>!S.topicTargets.includes(j)), pool=candidates.length?candidates:alive();
 let facts=current().filter(c=>c.kind!=='claim'&&c.public&&pool.includes(c.j));
 let available=npc().flatMap(a=>visibleClues(a).filter(c=>c.day===S.day&&c.kind!=='claim'&&pool.includes(c.j)&&a!==c.j&&!(S.p[a].role==='mafia'&&S.p[c.j].role==='mafia')).map(c=>({a,c})));
 if(!available.length&&facts.length)available=facts.flatMap(c=>npc().filter(a=>a!==c.j).map(a=>({a,c})));
 let ranked=available.map(x=>{let c=x.c,d=current().find(k=>k.j===c.j&&k.kind==='claim'&&(k.public||k.found.includes(x.a)));let v=(d&&contradiction(c,d)?6:d&&corroboration(c,d)?3:1)+(S.used.includes(x.a)?0:1)+Math.random();return {...x,v};}).sort((a,b)=>b.v-a.v);
 let a,b,ev,claim,reason,con=false;
 if(ranked.length){let x=ranked[0];a=x.a;b=x.c.j;ev=x.c;claim=claimFor(b);if(!ev.public)publish(ev,a);if(!claim.public)publish(claim,b);con=contradiction(ev,claim);
  reason='「'+ev.title+'」에 따르면 '+ev.desc+' 그런데 너는 '+A[claim.area]+'에 있었다고 했어. '+(con?'두 장소가 달라. 이유가 뭐야?':'두 내용은 일치해. 혹시 추가로 확인할 사람이 있어?');
  if(con)rel(a,b,7,-4);else rel(a,b,-4,3);
 }else{
  a=fresh();if(a==null){debateEnd();return;}
  b=choose(pool.filter(j=>j!==a))??choose(alive().filter(j=>j!==a));
  if(b==null){debateEnd();return;}
  claim=claimFor(b);
  let previous=S.lastVotes.find(v=>v.from===b&&v.to!=null);
  reason=previous?'지난 투표에서 '+name(previous.to)+'에게 투표했지. 어떤 증언을 근거로 결정했는지 말해 줄래?':'아직 '+name(b)+'에 관한 물증이 없어. '+(S.day===1?'첫 종 직전':'어젯밤')+' 어디에 있었는지 먼저 알려 줄래?';
 }
 S.topicTargets.push(b);S.topic={a,b,ev:ev?.id||null,claim:claim?.id||null,reason,con,stance:'ask'};count(a);
 let options=live(S.me)?b===S.me?[opt('나는 '+A[S.claims[S.me]]+'에 있었어.','reply','alibi'),opt('그 기록을 보여 줘.','reply','proof'),opt('다른 학생의 증언도 확인하자.','reply','witness')]:[opt('증거는 있어?','reply','proof'),opt(name(b)+'의 설명부터 듣자.','reply','listen'),opt('기록과 진술을 비교하자.','reply','support'),opt('아직 판단하지 않고 듣는다.','reply','witness')]:[opt('다음 대사','reply','listen')];
 scene(a,PRE[a]+' '+name(b)+', '+reason,options,con?'tense':'normal',con?'모순 발견':ev?'기록 확인':'질문');
}
function reply(x){
 let t=S.topic,{a,b}=t;t.stance=x;let m=S.me,ev=cby(t.ev),claim=cby(t.claim)||claimFor(b),i=x==='proof'||b===m?a:b;
 if(live(m)&&!autoDebate){
  log(name(m)+'의 답변: '+(S.opts.find(o=>o.x===x)?.t||''));
  if(x==='support'&&t.con){rel(a,m,-3,7,3);rel(b,m,4,-3);trustEffect(m,b,5,-3);}
  if(x==='proof'){rel(a,m,0,3);if(ev)rel(m,b,t.con?5:-2,t.con?-3:2);}
  if(x==='listen'){rel(b,m,-3,5,2);}
 }
 let line;
 if(x==='proof'){line=ev?'여기 「'+ev.title+'」 기록이 있어. '+ev.desc+' '+(t.con?'진술과 기록이 다르지만, 아직 거짓말의 이유는 확인해야 해.':'기록과 진술은 일치해. 이 학생을 의심할 근거로 쓰면 안 돼.'):'지금은 물증이 없어. 추측만으로 의심하지 말고 실제 증언부터 모으자.';}
 else if(b===m){if(!claim.public)publish(claim,b);line='네 진술을 '+A[claim.area]+'으로 기록할게. '+(ev?'공개된 기록과 비교해 보자.':'그곳에서 널 본 사람이 있는지 확인해 보자.');}
 else{
  if(!claim.public)publish(claim,b);
  let place=A[claim.area];line='내가 말한 장소는 '+place+'야. '+(t.con?'기록에는 '+A[ev.area]+'라고 적혀 있다는 건 알겠어. 그 기록이 정확한지 다른 사람에게 확인해 줘.':ev?'공개된 기록도 '+place+'로 되어 있어. 다른 단서도 확인하자.':'아직 기록이 없으니 그때 나와 같은 장소에 있던 사람을 찾아보자.');
 }
 count(i);scene(i,PRE[i]+' '+line,live(m)?[opt('목격자에게 확인하자.','interject','check'),opt('판단을 보류할게.','interject','wait'),opt('단서를 비교해 보자.','interject','compare')]:[opt('다음 대사','interject','check')],t.con?'tense':'normal',t.con?'긴장':'증언');
}
function interject(x){
 let {a,b,ev:evId}=S.topic,ev=cby(evId),claim=cby(S.topic.claim)||claimFor(b);
 let potential=npc().filter(i=>i!==a&&i!==b),wit=potential.filter(i=>S.actual[i]===S.actual[b]);
 let informed=potential.filter(i=>visibleClues(i).some(c=>c.j===b&&c.day===S.day&&c.kind!=='claim'&&c.id!==evId));
 let i=choose(wit)||choose(informed)||fresh([a,b]);
 if(i==null||S.turn>=9){newTopic();return;}
 let found=visibleClues(i).filter(c=>c.j===b&&c.day===S.day&&c.kind!=='claim'&&c.id!==evId&&!(S.p[i].role==='mafia'&&S.p[b].role==='mafia')),e=found.find(c=>contradiction(c,claim))||choose(found);
 let line;
 if(e){if(!e.public)publish(e,i);let mismatch=contradiction(e,claim);line='「'+e.title+'」도 확인했어. '+e.desc+' '+(mismatch?'진술과 장소가 달라. 둘 중 무엇이 정확한지 조사하자.':'진술과 장소가 일치해. 이 근거로는 의심하기 어려워.');}
 else if(wit.includes(i)&&!(S.p[i].role==='mafia'&&S.p[b].role==='mafia')){
  const area=S.actual[i];let c={id:S.day+'-witness-'+i+'-'+b,day:S.day,r:area,k:9,j:b,area,kind:'witness',title:name(i)+'의 목격 증언',desc:name(i)+'은(는) '+(S.day===1?'첫 종 직전':'어젯밤')+' '+A[area]+'에서 '+name(b)+'을(를) 봤다고 증언했다.',found:[i],public:false};
  let old=cby(c.id);if(old)c=old;else S.clues.push(c);publish(c,i);
  let mismatch=contradiction(c,claim);line='나도 그때 '+A[area]+'에 있었고 '+name(b)+'을(를) 직접 봤어. '+(mismatch?'주장한 장소와 달라. 이유는 아직 모르겠어.':'말한 장소는 맞아. 그 점은 확실해.');
 }else{line='나는 그 장면을 보지 못했어. '+(ev?'우리가 가진 자료는 '+withParticle('「'+ev.title+'」','과','와')+' 진술뿐이야.':'아직 공개된 기록이 없어.')+' 추가 증거가 나오기 전까지 판단을 보류하자.';}
 if(live(S.me)&&!autoDebate){rel(i,S.me,x==='compare'?-3:0,x==='compare'?5:2);}
 count(i);scene(i,PRE[i]+' '+line,[opt(S.turn>=9?(S.which==='am'?'조사로 이동':'투표로 이동'):'다음 대사 ▾','nextTopic')],'normal','증언 확인');
}
function investigate(){S.phase='invest';npcSearch();scene(null,A[S.area]+'에 도착했다. 빛나는 단서를 눌러 조사하거나 다른 학생의 증언을 들을 수 있다.',[])}
function move(d){S.area=(S.area+d+5)%5;moving=true;sound('walk');S.speaker=null;S.opts=[];S.line=A[S.area]+'에 도착했다. 주변을 살펴보자.';S.em='';render();speak();setTimeout(()=>{moving=false;const f=root.querySelector('.fade');if(f)f.remove()},650)}
function collect(id){if(!live(S.me)||S.energy<=0)return;let c=cby(id);if(!c||c.found.includes(S.me))return;S.energy--;c.found.push(S.me);own().evidence.push(c.id);clueEffect(S.me,c);log('내가 발견한 증거: '+c.title+' — '+c.desc);npcSearch();scene(null,'증거 획득 · '+c.title+'\n'+c.desc,[],'normal','');sound('bell')}
function interview(i){if(!live(S.me)||S.energy<=0||!live(i)||i===S.me)return;S.energy--;npcSearch();let found=visibleClues(i).filter(c=>c.day===S.day&&!c.found.includes(S.me));let ev=choose(found);S.interview=i;let claim=current().find(c=>c.j===i&&c.kind==='claim');if(!claim){claim={id:S.day+'-interview-'+i,day:S.day,j:i,kind:'claim',r:S.area,area:S.claims[i],title:name(i)+'의 구두 진술',desc:name(i)+'의 진술: '+(S.day===1?'첫 종 직전':'어젯밤')+' '+A[S.claims[i]]+'에 있었다.',found:[],public:false};S.clues.push(claim)}if(!claim.found.includes(S.me))claim.found.push(S.me);clueEffect(S.me,claim);scene(i,studentInterviewLine(i,S.claims[i],Boolean(ev)),[opt('발견한 증거를 보여 줘.','question','share'),opt('내 증거 보여주기','openPresent'),opt('협력하자. 정보를 나누자.','question','ally'),opt('대화 마치기','question','end')],'normal','')}
function question(x){
 if(x==='challenge'){openPresent();return}
 const i=S.interview;
 if(!live(i))return;
 const repeatShare=x==='shareAgain'||(x==='share'&&S.opts?.[0]?.a==='returnInvest');
 const m=S.me;
 const available=visibleClues(i).filter(c=>c.day===S.day&&!c.found.includes(m)&&!(S.p[i].role==='mafia'&&S.p[c.j].role==='mafia'));
 const e=choose(available);
 let text;
 if(x==='share'||repeatShare){
  if(e&&(S.p[i].rel[m].t>=40||Math.random()<.55)){
   e.found.push(m);
   clueEffect(m,e);
   rel(i,m,-2,5,3);
   text=(repeatShare?'':'좋아. ')+withParticle(e.title,'을','를')+' 찾았어. '+e.desc;
   log(name(i)+'에게서 증거를 받음: '+e.title);
  }else{
   text='지금 당장 보여 줄 만한 건 없어. 확인하고 나서 이야기할게.';
   rel(i,m,2,-1);
  }
 }else if(x==='ally'){
  if(S.p[i].rel[m].t>=43){
   if(!own().allies.includes(i)){own().allies.push(i);S.p[i].allies.push(m)}
   rel(i,m,-6,10,8);
   text='좋아. 서로 알아낸 걸 공유하자.';
   if(e){e.found.push(m);text+=' '+e.desc;clueEffect(m,e)}
   log(name(i)+'과(와) 협력 관계 형성');
  }else{
   text='아직 서로를 믿기엔 이르다고 생각해.';
   rel(i,m,2,-1);
  }
 }else{
  text='알겠어. 나중에 다시 이야기하자.';
 }
 scene(i,(repeatShare?'':PRE[i]+' ')+text,[
  opt('조사 계속하기','returnInvest'),
  ...(x==='end'?[]:[opt('내 증거 보여주기','openPresent'),opt('다른 증거 요청','question','shareAgain')])
 ],'normal','');
}
function finishInvest(){for(let i of alive()){if(i===S.me)continue;let potential=visibleClues(i).filter(c=>c.day===S.day&&!c.public);if(S.p[i].role==='mafia')potential=potential.filter(c=>S.p[c.j].role!=='mafia'||S.p[i].rel[c.j].s>74);let c=potential.find(c=>potential.some(d=>contradiction(c,d)))||choose(potential);if(c&&Math.random()<.68)publish(c,i)}for(let i of npc()){if(S.p[i].allies.includes(S.me)&&S.p[i].rel[S.me].s>65){S.p[i].allies=S.p[i].allies.filter(j=>j!==S.me);own().allies=own().allies.filter(j=>j!==i);rel(i,S.me,8,-11);log(name(i)+'이(가) 나와의 협력을 중단했다.')}}beginTalk('pm')}
function cast(t){if(!live(S.me))t=null;let votes=alive().map(i=>({from:i,to:i===S.me?t:best(i,alive().filter(j=>j!==i))}));let counts={};for(let v of votes){if(v.to!=null)counts[v.to]=(counts[v.to]||0)+1;log(name(v.from)+' → '+(v.to==null?'기권':name(v.to)))}let rank=Object.entries(counts).map(([i,n])=>({i:+i,n})).sort((a,b)=>b.n-a.n);let j=rank.length&&rank[0].n>(rank[1]?.n||0)?rank[0].i:null;S.lastVotes=votes;S.tally={rank,j};S.nominee=j;S.phase='tally';overlay='tally';render();sound('bell')}
function defense(){let j=S.nominee;if(j==null){nightStart();return}let ev=S.clues.filter(c=>c.public&&c.j===j&&c.day===S.day),bad=ev.some(c=>ev.some(d=>contradiction(c,d)));if(j===S.me){phase('defense',j,'모두가 내 마지막 변론을 기다린다.',[opt('나는 '+A[S.claims[j]]+'에 있었어. 증거를 다시 봐 줘.','defendSelf','alibi'),opt('내 직업은 '+R[own().role==='mafia'?'citizen':own().role]+'이야.','defendSelf','claim'),opt('확실한 증거 없이 탈락시키지 말아 줘.','defendSelf','plead')],'tense','긴장')}else{let text=bad?'내 진술과 기록이 다르다는 점은 인정해. 하지만 그것만으로 마피아라 단정할 수 없어.': '나는 '+A[S.claims[j]]+'에 있었어. 아직 나를 마피아라고 확정할 증거가 없어.';if(S.p[j].role==='mafia'&&Math.random()<.35){text+=' 나는 시민이라고 약속할게.';log(name(j)+'이(가) 시민이라고 주장함')}phase('defense',j,PRE[j]+' '+text,[opt('찬반 투표 시작','verdict')],'tense','최후 변론')}}
function defendSelf(x){let line=S.opts.find(o=>o.x===x)?.t||'다시 확인해 줘.';for(let i of npc())rel(i,S.me,x==='alibi'?-5:x==='claim'?-3:0,x==='alibi'?6:3);log('내 마지막 변론: '+line);phase('defense',S.me,line,[opt('찬반 투표 시작','verdict')],'tense','최후 변론')}
function verdict(){S.phase='verdict';overlay='verdict';render()}
function resolveVerdict(yes){let j=S.nominee,vs=alive().filter(i=>i!==j).map(i=>({i,yes:i===S.me?!!yes:score(i,j)>11||(S.lastVotes.some(v=>v.from===i&&v.to===j)&&Math.random()<.7)}));let y=vs.filter(v=>v.yes).length,n=vs.length-y,pass=y>vs.length/2;if(pass){S.p[j].alive=false;log('투표 결과: '+name(j)+' 탈락 — '+R[S.p[j].role])}else log('찬반 결과: '+name(j)+' 생존');S.verdict={j,vs,y,n,pass};S.phase='verdictResult';overlay='verdictResult';render();sound('bell')}
function checkWin(){let m=mafs().length,c=alive().length-m;if(m===0||m>=c){S.winner=m===0?'citizen':'mafia';S.phase='end';overlay='end';render();sound('bell');return true}return false}
function nightStart(){if(checkWin())return;S.night={done:false,out:null,actions:[]};sound('bell');phase('nightIntro',null,'밤이 찾아왔다. 모두 눈을 감아 주세요.',[opt('눈을 감는다','nightEyes')])}
function sleep(){S.phase='nightAction';S.speaker=null;S.line=narratorSentences['night-wait']+' '+narratorSentences['night-other-actions'];S.opts=[];S.em='';overlay='';render();speak()}
function nightResolve(t){if(S.night.done)return;let a=alive(),m=S.me,ma=mafs(),victim=null,guards=[],actions=[];let leader=choose(ma);if(leader!=null){victim=live(m)&&own().role==='mafia'?t:best(leader,a.filter(i=>S.p[i].role!=='mafia'));actions.push({role:'mafia',actor:leader,target:victim,t:'공격 대상으로 '+name(victim)+' 지목'});S.lastAttack=leader}
let privateLine=narratorSentences['night-quiet']+' '+narratorSentences['night-unseen'];
for(let i of a.filter(i=>S.p[i].role==='doctor')){let j=i===m?t:choose(a.filter(k=>S.p[i].rel[k].t>=56))??choose(a);if(j!=null)guards.push(j);actions.push({role:'doctor',actor:i,target:j,t:name(j)+' 보호 선택'});if(i===m)privateLine=name(j)+'을(를) 보호하기로 했다. 다른 직업의 행동은 아직 알 수 없다.'}
for(let i of a.filter(i=>S.p[i].role==='detective')){let pool=a.filter(j=>j!==i&&S.p[i].known[j]===undefined),j=i===m?t:best(i,pool.length?pool:a.filter(j=>j!==i));if(j==null)continue;let bad=S.p[j].role==='mafia';S.p[i].known[j]=bad;actions.push({role:'detective',actor:i,target:j,t:name(j)+' 조사 → '+(bad?'마피아':'마피아 아님')});if(i===m)privateLine='비밀 조사 결과: '+name(j)+'은(는) '+(bad?'마피아다.':'마피아가 아니다.')+' 이 결과는 나만 확인할 수 있다.'}
if(live(m)&&own().role==='mafia')privateLine=name(victim)+'을(를) 공격 대상으로 선택했다. 보호 여부는 아침에 확인한다.';S.night.out=guards.includes(victim)?null:victim;S.night.done=true;S.night.actions=actions;for(let ac of actions)log(name(ac.actor)+' ('+R[ac.role]+') '+ac.t,true);if(victim!=null&&guards.includes(victim))log('밤에 '+name(victim)+'의 탈락이 보호로 방지됨',true);
phase('nightResult',null,privateLine,[opt('아침을 기다린다','dawn')])}
function dawn(){if(!S.night?.done)return;waking=true;setTimeout(()=>{waking=false;const f=root.querySelector('.wake');if(f)f.remove()},850);S.lastOut=S.night.out;if(live(S.lastOut)){S.p[S.lastOut].alive=false;log('밤 탈락: '+name(S.lastOut)+' ('+R[S.p[S.lastOut].role]+')')}S.day++;if(checkWin())return;newCase();sound('bell');morning()}
function photo(i,mood='normal'){return (mood==='tense'?ART.tense[i]:ART.sprites[i])||ART.sprites[i]}
const B=(t,a,x='',cl='',disabled=false)=>'<button type="button" class="'+cl+'" data-a="'+esc(a)+'" data-x="'+esc(x)+'" '+(disabled?'disabled':'')+'>'+esc(t)+'</button>';
const panel=(title,body,close=true)=>'<div class="panel"><div class="panelhead"><h2>'+esc(title)+'</h2>'+(close?B('닫기','close','','small'):'')+'</div>'+body+'</div>';
const img=(i,cls='',mood='normal')=>'<img class="'+cls+'" src="'+photo(i,mood)+'" alt="'+esc(name(i))+'" draggable="false">';
function cards(pool,act,sel,hint=()=>'',allowDead=false){return '<div class="roster">'+pool.map(i=>'<button type="button" data-a="'+act+'" data-x="'+i+'" class="student '+(sel===i?'sel ':'')+(S&&!live(i)?'dead':'')+'" '+(S&&!allowDead&&!live(i)?'disabled':'')+'>'+img(i)+'<b>'+N[i]+'</b><small>'+esc(hint(i))+'</small></button>').join('')+'</div>'}
const foot=(...b)=>'<div class="actions">'+b.join('')+'</div>';
function renderHome(){el.innerHTML='<div class="home"><div class="back" style="background-image:url('+ART.day+')"></div>'+'<img class="cover mystery-cover" src="mystery-cover.png" alt="머리에 물음표가 있는 검은 실루엣의 인물" draggable="false">'+'<div class="homecopy"><div class="eyebrow">AFTER SCHOOL · FINAL BELL</div><h1>방과 후:<br>마지막 종</h1><p>24명이 남은 학교. 세 명의 마피아.<br>증언과 단서를 연결해 거짓말을 밝혀내세요. 밤이 오기 전에.</p></div><div class="homebuttons">'+B('게임 시작 · 캐릭터 선택','picker','','primary')+B('이어하기','resume','','',!resume)+B('효과음 '+(settings.sound?'ON':'OFF'),'toggle','sound')+'</div><small>24인 싱글플레이 · 추리 비주얼 노벨</small></div>'}
function renderPicker(){el.innerHTML=panel('캐릭터 선택', '<div class="picktop">'+img(selected)+'<div><h2>'+N[selected]+'</h2><small>'+G[selected]+' · '+T[selected]+'</small><p>'+D[selected]+'</p></div></div>'+cards(I,'select',selected,i=>T[i],true)+foot(B('타이틀','home'),B(N[selected]+'(으)로 게임 시작','start','','primary')),false)}
function phaseName(){return ({role:'직업 확인',morning:'아침',intro:'자기소개',am:'오전 토론',investIntro:'조사 준비',invest:'자유 조사',pm:'오후 토론',vote:'투표',tally:'투표 결과',defense:'최후 변론',verdict:'찬반 투표',verdictResult:'투표 결과',nightIntro:'밤',nightAction:'밤',nightResult:'밤',end:'마지막 종'})[S.phase]||S.phase}
const night=()=>S.phase.startsWith('night');
function meters(i){if(i==null||i===S.me||night()||!live(S.me))return '';let r=S.p[i].rel[S.me];return '<div class="meters"><small>'+N[i]+' → 나</small>'+[['신뢰',r.t,'#a8eac4'],['의심',r.s,'#f5a3be'],['친밀',r.a,'#b8b5ff']].map(([t,v,c])=>'<div class="meter"><span>'+t+'</span><div class="track"><i style="width:'+v+'%;background:'+c+'"></i></div><span>'+v+'</span></div>').join('')+'</div>'}
function stage(){let p=S.phase,i=S.speaker,inv=p==='invest',bg=night()?ART.night:inv?ART.areas[A[S.area]]:ART.day,opts=S.opts||[],showNight=p==='nightAction'||p==='nightResult';let spots='';if(inv&&i==null){let cs=current().filter(c=>c.r===S.area&&c.k<3).slice(0,3);let coords=[[18,28],[57,13],[67,58]];spots='<div class="hotspots">'+cs.map((c,j)=>'<button class="hotspot" style="left:'+coords[j][0]+'%;top:'+coords[j][1]+'%" data-a="collect" data-x="'+c.id+'" '+(c.found.includes(S.me)||S.energy<=0||!live(S.me)?'disabled':'')+'>'+(c.found.includes(S.me)?'✓ 확인 완료':'✧ '+esc(c.title))+'</button>').join('')+'</div>'}
let rating=delta.slice(-3).join(' · ');return '<div class="scene '+(night()?'night':'')+(inv?' investigating':'')+'"><div class="back" style="background-image:url('+bg+')"></div><div class="shade"></div><div class="header"><div class="stamp"><b>'+(night()?'☾ ':'☀ ')+S.day+'일차 · '+phaseName()+'</b><small>생존 '+alive().length+' / 24 · '+(live(S.me)?N[S.me]:'관전 모드')+(inv?' · 조사 '+S.energy+'회':'')+'</small></div><div class="right">'+((p==='am'||p==='pm')&&live(S.me)?B('증거 공개','openPresent','','small primary'):'')+((p==='am'||p==='pm')?B('토론 스킵','skipDebate','','small skip-debate'):'')+B('⚙ 메뉴','menu','','small')+'</div></div>'+(i!=null&&!showNight?img(i,'actor',S.mood):'')+(S.em&&i!=null&&!showNight?'<span class="emotion">'+esc(S.em)+'</span>':'')+meters(i)+spots+(inv&&i==null?'<div class="arrows">'+B('‹ '+A[(S.area+4)%5],'move',-1)+B(A[(S.area+1)%5]+' ›','move',1)+'</div>':'')+(showNight?'<div class="lid"></div>':'')+(moving?'<div class="fade"></div>':'')+(waking?'<div class="wake"></div>':'')+'<div class="choices">'+opts.filter(o=>opts.length>1).map(o=>B(o.t,o.a,o.x??'')).join('')+(inv&&i==null?B('학생에게 말 걸기','interviewPick','','',S.energy<=0||!live(S.me))+B('증거 노트','notebook')+B('오후 토론으로','finishInvest','','primary'):'')+'</div><div class="talk" aria-live="polite"><div class="speaker">'+esc(i==null?(inv?A[S.area]:'교내 방송'):N[i])+'</div><div class="line" data-long="'+(!voiceLoading&&S.line.length>95?'yes':'no')+'">'+esc(voiceLoading?'…':S.line)+'</div><div class="talkfoot"><span class="delta">'+esc(rating)+'</span>'+(opts.length===1?B(opts[0].t,opts[0].a,opts[0].x??'','small primary'):'')+(p==='nightAction'?B(live(S.me)&&own().role!=='citizen'?'내 차례 · 행동 선택':'밤 행동 완료 기다리기','openNight','','primary'):'')+'</div></div></div>'}
function presentContext(){if(!live(S.me))return '';if(S.phase==='am'||S.phase==='pm')return 'debate';if(S.phase==='invest'&&S.speaker!=null&&S.speaker===S.interview&&live(S.interview))return 'private';return ''}
function openPresent(){if(!presentContext())return;notePerson=presentContext()==='private'?S.interview:null;overlay='presentPick';render()}
function presentEvidence(id){
 const mode=presentContext(),c=seen().find(v=>v.id===id);if(!mode||!c)return;
 const m=S.me;
 if(!S.presentReturn)S.presentReturn={speaker:S.speaker,line:S.line,opts:S.opts,mood:S.mood,em:S.em};
 let i=mode==='private'?S.interview:(live(c.j)&&c.j!==m?c.j:(S.topic?.a!==m&&live(S.topic?.a)?S.topic.a:npc()[0]));
 if(i==null||!live(i)){S.presentReturn=null;overlay='';render();return;}
 let freshShare=false;
 if(mode==='debate'){freshShare=!c.public;publish(c,m);if(freshShare)for(let j of npc())rel(j,m,-1,3,1);}
 else if(!c.public&&!c.found.includes(i)){c.found.push(i);if(!S.p[i].evidence.includes(c.id))S.p[i].evidence.push(c.id);clueEffect(i,c);freshShare=true;log(name(m)+'이(가) '+name(i)+'에게 개인적으로 제시한 증거: '+c.title+' — '+c.desc);}
 let known=visibleClues(i).filter(d=>d.id!==id&&d.j===c.j&&d.day===c.day&&(mode==='private'||d.public));
 // A subject can provide their own statement about a current-day location when questioned.
 if(i===c.j&&c.kind!=='claim'&&c.day===S.day&&!known.some(d=>d.kind==='claim')){let d=claimFor(i);if(mode==='debate')publish(d,i);else if(!d.found.includes(m))d.found.push(m);if(!d.found.includes(i))d.found.push(i);known.push(d)}
 let bad=known.find(d=>contradiction(c,d)),good=known.find(d=>corroboration(c,d)),line;
 if(bad)line='「'+c.title+'」의 내용과 「'+bad.title+'」의 내용이 달라. '+name(c.j)+'의 위치가 '+withParticle(A[c.area],'과','와')+' '+withParticle(A[bad.area],'으로','로')+' 엇갈려. '+(i===c.j?'내 설명과 기록이 다른 건 인정해. 어느 쪽이 맞는지 더 확인해 줘.':'어느 쪽이 정확한지 확인해야 해.');
 else if(good)line=withParticle('「'+c.title+'」','과','와')+' '+withParticle('「'+good.title+'」','은','는')+' '+A[c.area]+'라는 점에서 일치해. 이 두 단서만으로 직업을 확정할 수는 없어.';
 else line=withParticle('「'+c.title+'」','을','를')+' 확인했어. '+c.desc+' '+(i===c.j?'같은 날의 다른 기록과 비교해 보자.':'이 단서만으로는 '+name(c.j)+'의 주장을 확인하거나 반박하기 어려워. 다른 기록도 필요해.');
 if(mode==='private'&&freshShare)rel(i,m,bad?2:-2,bad?0:4,1);
 scene(i,line,[opt(mode==='debate'?'토론 계속하기':'대화 계속하기','returnPresentation'),opt('다른 증거 '+(mode==='debate'?'공개':'보여주기'),'openPresent')],bad?'tense':'normal',mode==='debate'?'공개 증거':'개인 증거');
}
function returnPresentation(){const r=S.presentReturn;if(!r)return;Object.assign(S,r);S.presentReturn=null;overlay='';render();speak()}
function pickerPanel(title,pool,act,desc,hint=()=>'',skip=false){return panel(title,'<div class="info">'+esc(desc)+'</div>'+cards(pool,act,focus,hint)+foot(skip?B('기권','cast','-1'): '',B('확정','confirm',act,'primary',focus==null)),false)}
function showOverlay(){let body='';switch(overlay){
case 'menu':body=panel('메뉴',foot(B('내 직업','roleInfo'),B('증거 노트 '+seen().length,'notebook','','',night()),B('메모','notes'))+foot(B('학생 관계','roster'),B('사건 기록','history'))+ '<div class="info">저장 상태: '+(saveOK?'자동 저장 사용 가능':'이 화면 안에서만 진행 상태 유지')+'</div>'+foot(B('효과음 '+(settings.sound?'ON':'OFF'),'toggle','sound'),B('더빙 '+(settings.voice?'ON':'OFF'),'toggle','voice'),B('발걸음 소리 듣기','testWalk'))+foot(B('타이틀로 돌아가기','home'),B('게임 계속','close','','primary')));break;
case 'roleInfo':body=panel('나의 비밀 직업','<div class="picktop">'+img(S.me)+'<div><div class="role">'+R[own().role]+'</div><p>'+RD[own().role]+'</p></div></div>'+(own().role==='mafia'?'<div class="info">동료: '+I.filter(i=>i!==S.me&&S.p[i].role==='mafia').map(name).join(', ')+'</div>':'')+Object.entries(own().known).map(([i,v])=>'<div class="entry">'+N[i]+' · '+(v?'마피아':'마피아 아님')+'</div>').join(''));break;
case 'notes':body=panel('나의 메모','<textarea id="lb52note" placeholder="의심되는 학생과 확인할 증거를 적어 두세요.">'+esc(S.notes)+'</textarea>'+foot(B('저장하고 돌아가기','saveNote','','primary')));break;
case 'roster':body=panel('학생 관계',cards(I,'inspect',null,i=>i===S.me?'나':!live(i)?'탈락 · '+R[S.p[i].role]:'의심 '+S.p[i].rel[S.me].s,true));break;
case 'inspect':{let i=focus,r=S.p[i].rel[S.me];body=panel(N[i]+' · 학생 정보','<div class="picktop">'+img(i)+'<div><h2>'+N[i]+'</h2><p>'+T[i]+' · '+D[i]+'</p><small>'+(live(i)?'생존':'탈락 — '+R[S.p[i].role])+(own().allies.includes(i)?' · 협력 중':'')+'</small></div></div>'+(i!==S.me?'<div class="info">나를 향한 신뢰 '+r.t+' · 의심 '+r.s+' · 친밀 '+r.a+'<br>내가 느끼는 신뢰 '+own().rel[i].t+' · 의심 '+own().rel[i].s+'</div>':'')+foot(B('학생 목록','roster'),S.phase==='invest'&&i!==S.me&&live(i)&&S.energy>0&&live(S.me)?B('말 걸기','interview',i,'primary'):''));break}
case 'notebook':case 'presentPick':{let mode=overlay==='presentPick',vs=seen(),ctx=presentContext();body=panel(mode?(ctx==='private'?name(S.interview)+'에게 보여줄 증거':'토론에 공개할 증거'):'증거 노트 · '+vs.length+'개','<div class="info">'+(mode?'학생을 선택하고 실제 확보한 증거를 제시하세요. '+(ctx==='private'?'상대에게만 전달됩니다.':'모든 학생에게 공개됩니다.'):'24명 중 학생을 선택해 관련 기록과 진술을 확인하세요.')+'</div>'+(!mode?foot(B('연결 비교 ('+pair.length+'/2)','compare','','primary',pair.length!==2),B('선택 해제','clearPair')):'')+'<div class="note-grid">'+I.map(i=>B(N[i]+' · '+vs.filter(c=>c.j===i).length+'개',mode?'presentStudent':'noteStudent',i,'note-name')).join('')+'</div>'+(!mode&&S.links.length?'<details><summary>저장된 연결 '+S.links.length+'개</summary>'+S.links.map(x=>'<div class="entry">'+esc(x)+'</div>').join('')+'</details>':''));break}
case 'notebookPerson':case 'presentPerson':{let mode=overlay==='presentPerson',ctx=presentContext(),vs=seen().filter(c=>c.j===notePerson).slice().reverse();body=panel(N[notePerson]+' · 관련 증거 '+vs.length+'개',foot(B('‹ 24명 목록',mode?'presentPick':'notebook'))+(!mode?foot(B('연결 비교 ('+pair.length+'/2)','compare','','primary',pair.length!==2),B('선택 해제','clearPair')):'')+vs.map(c=>'<div class="entry"><strong>'+esc(c.title)+'</strong> <small>'+c.day+'일차 · '+(c.public?'공개':'개인 증거')+'</small><p>'+esc(c.desc)+'</p>'+foot(!mode?B(pair.includes(c.id)?'✓ 선택됨':'연결에 선택','pair',c.id,'small'):'',ctx?B(ctx==='private'?'이 증거 보여주기':c.public?'이 증거 다시 논의':'이 증거 공개하기','presentEvidence',c.id,'small primary'):'')+'</div>').join('')+(vs.length?'':'<div class="info">아직 '+N[notePerson]+'에 관한 확인된 증거가 없습니다. 토론이나 조사에서 단서를 얻으면 여기에 표시됩니다.</div>'));break}
case 'comparison':{let [c,d]=pair.map(cby);let text=contradiction(c,d)?'⚠ 진술과 위치 기록이 모순됩니다. '+N[c.j]+'의 설명을 추가 확인하세요.':corroboration(c,d)?'✓ 두 단서가 같은 학생의 위치를 뒷받침합니다.':'두 단서는 직접 연결되지 않습니다. 같은 날, 같은 학생에 관한 기록을 찾아보세요.';body=panel('증거 연결','<div class="info">'+esc(text)+'</div>'+[c,d].map(x=>'<div class="entry"><strong>'+esc(x.title)+'</strong><p>'+esc(x.desc)+'</p></div>').join('')+foot(B('수첩으로','notebook'),B('연결 기록 저장','saveLink','','primary')));break}
case 'history':{let v=S.log.filter(x=>!x.secret||!live(S.me)||S.phase==='end');body=panel('사건 기록','<div class="info">'+(live(S.me)&&S.phase!=='end'?'다른 학생의 비밀 직업 및 밤 행동은 공개되지 않습니다.':'관전 기록: 비밀 행동 포함')+'</div>'+v.slice(-100).reverse().map(x=>'<div class="entry"><small>'+x.day+'일차'+(x.secret?' · 비밀 행동':'')+'</small><p>'+esc(x.t)+'</p></div>').join(''));break}
case 'interviewPick':body=pickerPanel('누구와 대화할까요?',npc(),'studentPick','남은 조사 횟수 '+S.energy+'회. 학생마다 알고 있는 내용이 다릅니다.',i=>T[i]);break;
case 'vote':body=live(S.me)?pickerPanel('의심되는 학생에게 투표',npc(),'votePick','모든 생존자가 각자의 증거와 판단으로 투표합니다.',i=>'내 의심 '+own().rel[i].s,true):panel('투표 관전','<p>탈락자는 투표하지 않습니다.</p>'+foot(B('NPC 투표 결과','cast','-1','primary')),false);break;
case 'tally':{let {rank,j}=S.tally;body=panel('개별 투표 집계','<div class="info">'+(j==null?'최다 득표 동률 또는 기권. 오늘은 탈락 후보가 없습니다.':N[j]+' · 최다 '+rank[0].n+'표. 최후 변론을 진행합니다.')+'</div>'+rank.map(v=>'<div class="barRow"><span>'+N[v.i]+'</span><div class="track"><i style="width:'+v.n/Math.max(1,rank[0].n)*100+'%;background:#ba9de9"></i></div><b>'+v.n+'</b></div>').join('')+'<details open><summary>학생별 투표</summary>'+S.lastVotes.map(v=>'<div class="entry">'+N[v.from]+' → '+(v.to==null?'기권':N[v.to])+'</div>').join('')+'</details>'+foot(B(j==null?'밤으로 이동':'최후 변론','defense','','primary')),false);break}
case 'verdict':body=panel('최종 찬반 투표','<div class="picktop">'+img(S.nominee)+'<div><h2>'+N[S.nominee]+'</h2><p>후보를 제외한 생존자의 과반이 찬성하면 탈락합니다.</p></div></div>'+foot(live(S.me)&&S.me!==S.nominee?B('탈락 반대','resolveVerdict','no'): '',B(live(S.me)&&S.me!==S.nominee?'탈락 찬성':'NPC 결과 확인','resolveVerdict',live(S.me)&&S.me!==S.nominee?'yes':'no','primary')),false);break;
case 'verdictResult':{let v=S.verdict;body=panel('최종 결과','<div class="info"><h2>찬성 '+v.y+' · 반대 '+v.n+'</h2><p>'+N[v.j]+(v.pass?' 탈락. 직업은 '+R[S.p[v.j].role]+'이었다.':' 생존. 탈락자는 없습니다.')+'</p></div><details open><summary>학생별 찬반</summary>'+v.vs.map(x=>'<div class="entry">'+N[x.i]+' · '+(x.yes?'찬성':'반대')+'</div>').join('')+'</details>'+foot(B('밤으로 이동','nightStart','','primary')),false);break}
case 'night':{let role=own().role;body=pickerPanel('나의 '+R[role]+' 행동',alive().filter(i=>role==='doctor'||(i!==S.me&&(role!=='mafia'||S.p[i].role!=='mafia'))),'nightPick','내 직업의 행동만 선택합니다. '+(role==='doctor'?'스스로를 보호할 수도 있습니다.':role==='detective'?'조사 결과는 나만 확인합니다.':'동료 외 한 명을 지목하세요.'),i=>role==='detective'&&own().known[i]!==undefined?(own().known[i]?'조사: 마피아':'조사: 마피아 아님'):'');break}
case 'end':body=panel('마지막 종','<div class="info"><div class="role">'+(S.winner==='mafia'?'마피아 팀':'시민 팀')+' 승리</div><p>'+((S.winner==='mafia')===(own().role==='mafia')?'당신의 팀이 승리했습니다.':'당신의 팀이 패배했습니다.')+'</p></div>'+cards(I,'inspect',null,i=>R[S.p[i].role]+' · '+(live(i)?'생존':'탈락'),true)+foot(B('전체 사건 기록','history'),B('타이틀','home','','primary')),false);break;
}return body}
function render(){if(screen==='home'){renderHome();return}if(screen==='picker'){renderPicker();return}if(!S){screen='home';renderHome();return}if(overlay)el.innerHTML=showOverlay();else el.innerHTML=stage();store();resume=S}
root.addEventListener('input',e=>{if(e.target.id==='lb52note'&&S){S.notes=e.target.value;store()}});
root.addEventListener('click',e=>{
let b=e.target.closest('button[data-a]');if(!b||!root.contains(b)||b.disabled)return;
let a=b.dataset.a,x=b.dataset.x,n=Number(x);
try{
switch(a){
case 'home':stopVoice();if(S){store();resume=S}S=null;screen='home';overlay='';render();break;
case 'picker':S=null;screen='picker';overlay='';render();break;
case 'select':selected=n;render();break;

case 'start':start();break;
case 'resume':if(resume){S=resume;S.line=normalizeDialogueLine(S.line);if(S.presentReturn)S.presentReturn.line=normalizeDialogueLine(S.presentReturn.line);screen='game';delta=[];overlay=({tally:'tally',verdict:'verdict',verdictResult:'verdictResult',end:'end'})[S.phase]||'';render();if(!overlay)speak()}break;
case 'toggle':settings[x]=!settings[x];if(x==='voice'){if(settings.voice)speak();else stopVoice()}store();render();break;
case 'menu':case 'roleInfo':case 'notes':case 'roster':case 'history':overlay=a;render();break;
case 'saveNote':case 'close':overlay='';focus=null;render();break;
case 'inspect':focus=n;overlay='inspect';render();break;
case 'notebook':overlay='notebook';render();break;
case 'noteStudent':notePerson=n;overlay='notebookPerson';render();break;
case 'openPresent':openPresent();break;
case 'presentPick':overlay='presentPick';render();break;
case 'presentStudent':notePerson=n;overlay='presentPerson';render();break;
case 'presentEvidence':presentEvidence(x);break;
case 'returnPresentation':returnPresentation();break;
case 'introStart':introStart();break;case 'introNext':introNext();break;case 'introFinish':introFinish();break;
case 'pair':pair=pair.includes(x)?pair.filter(i=>i!==x):[...pair.slice(-1),x];render();break;
case 'clearPair':pair=[];render();break;
case 'compare':if(pair.length===2){overlay='comparison';render()}break;
case 'saveLink':{let [c,d]=pair.map(cby);if(c&&d){let text=c.title+' ↔ '+d.title+' : '+(contradiction(c,d)?'모순':corroboration(c,d)?'일치':'관계 불명');if(!S.links.includes(text)){S.links.push(text);if(contradiction(c,d))rel(S.me,c.j,12,-7);if(corroboration(c,d))rel(S.me,c.j,-6,6)}}pair=[];overlay=notePerson==null?'notebook':'notebookPerson';render();break}
case 'publish':presentEvidence(x);break;
case 'morning':morning();break;case 'beginTalk':beginTalk(x);break;case 'reply':reply(x);break;case 'interject':interject(x);break;case 'nextTopic':newTopic();break;case 'skipDebate':skipDebate();break;
case 'invest':investigate();break;case 'move':move(n);break;case 'testWalk':sound('walk');break;case 'collect':collect(x);break;
case 'interviewPick':overlay='interviewPick';focus=null;render();break;case 'interview':interview(n);break;case 'question':question(x);break;
case 'returnInvest':S.presentReturn=null;scene(null,A[S.area]+'에서 조사를 계속한다.',[]);break;case 'finishInvest':finishInvest();break;
case 'openVote':overlay='vote';focus=null;render();break;
case 'votePick':case 'studentPick':case 'nightPick':focus=n;render();break;
case 'confirm':if(focus!=null){let i=focus;focus=null;overlay='';if(x==='votePick')cast(i);else if(x==='studentPick')interview(i);else if(x==='nightPick')nightResolve(i)}break;
case 'cast':cast(n===-1?null:n);break;case 'defense':defense();break;case 'defendSelf':defendSelf(x);break;case 'verdict':verdict();break;case 'resolveVerdict':resolveVerdict(x==='yes');break;
case 'nightStart':nightStart();break;case 'nightEyes':sleep();break;
case 'openNight':if(!live(S.me)||own().role==='citizen'){nightResolve(null)}else{overlay='night';focus=null;render()}break;
case 'dawn':dawn();break;
}
}catch(err){console.error('Lastbell',err);const msg=document.createElement('div');msg.className='info';msg.setAttribute('role','alert');msg.textContent='진행 오류가 발생했습니다. 메뉴에서 이어하기를 시도해 주세요.';el.prepend(msg)}
});
render();
})();
