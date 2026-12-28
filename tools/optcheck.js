// Test variantlari tekshiruvi: hamma so'z x ikki yo'nalish x 4 va 8 variant. Ishga tushirish: node tools/optcheck.js app.js new
// "bir so'z ikki marta", "ikki sinonim", "ko'plik aralash", "kam variant" qatorlari chiqmasligi kerak
const fs=require('fs'),path=process.argv[2],isNew=process.argv[3]=='new';global.window=global;require(require('path').resolve(process.argv[4]||'vocab.js'));
const s=fs.readFileSync(path,'utf8');const cut=(a,b)=>{const i=s.indexOf(a);return s.slice(i,s.indexOf(b,i))};
const src=`const WORDS=window.VOCAB,BOOKS=window.BOOKS;const bookOf=w=>w.b||BOOKS[0].id;const bookWords=id=>WORDS.filter(w=>bookOf(w)==id);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
${cut("const norm = s =>","\n")}\n${cut("const CATS = {","const allLesenWords")}`;
const ctx=new Function(src+`;return {WORDS,BOOKS,bookOf,bookWords,shuffle,norm,pickWrong,headOf,isNoun,catOf,posW${isNew?',optDe,optTx,clash':''}}`)();
const {WORDS,BOOKS,bookOf,bookWords,shuffle,norm,pickWrong,headOf}=ctx;
const heads=w=>String(w.de).replace(/\(.*?\)/g,'').split(' / ').map(p=>norm(headOf(p)).replace(/^sich /,'')).filter(Boolean);
const parts=x=>norm(String(x||'').replace(/\(.*?\)/g,'')).split(/[\/;,]/).map(y=>y.trim()).filter(y=>y.length>1);
const R={};const add=(k,v=1)=>R[k]=(R[k]||0)+v;const ex={dupHead:[],syn:[]};
let t0=Date.now();
for(const b of BOOKS){const bw=bookWords(b.id);for(const w of bw)for(const to of ['de','uz'])for(const n of [4,8]){
  const pool=bw.filter(x=>x.u==w.u);let ws,tx,a;
  if(isNew){a=ctx.optTx(w,to);ws=pickWrong(w,[pool,bw,WORDS],n-1,x=>ctx.optTx(x,to),to!='de');tx=shuffle([a,...ws.map(x=>ctx.optTx(x,to))])}else{ws=pickWrong(w,[pool,bw,WORDS],n-1,x=>x[to]);a=w[to];tx=shuffle([...ws.map(x=>x[to]),a])}
  add('savol');if(tx.length!=n)add('kam variant');if(new Set(tx.map(norm)).size!=tx.length)add('bir xil matn');
  const all=[w,...ws];let dh=0,sy=0,other=0;for(const x of ws)if(bookOf(x)[0]!=b.id[0])other++;
  for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const x=all[i],y=all[j];if(heads(x).some(h=>heads(y).includes(h))){dh=1;if(ex.dupHead.length<400)ex.dupHead.push(x.de+' ~ '+y.de)}
    else if((x.g&&x.g==y.g)||['uz','ru','en'].some(l=>parts(x[l]).some(p=>parts(y[l]).includes(p)))){sy=1;if(ex.syn.length<4000)ex.syn.push([i==0?'JAVOB':'',x.de+' = '+x.uz,y.de+' = '+y.uz].join(' | '))}}
  if(dh)add('bir so\'z ikki marta');if(sy)add('ikki sinonim');if(other)add('boshqa kitobdan variant bor');add('v_boshqa',other);add('v_jami',ws.length);
  const f=x=>(/, ?(¨?-|[A-ZÄÖÜ]\w+en\b)/.test(x)?'P':'')+(/\(/.test(x)?'(':'')+(/ \/ /.test(x)?'/':'');const fs_=tx.map(f);if(to=='de'&&new Set(tx.map(x=>/^(der|die|das) .*, ?(¨?-)/.test(x)?1:/^(der|die|das) /.test(x)?0:-1).filter(v=>v>=0)).size>1)add('ko\'plik aralash (de)');
  // taxmin: yakka xil format / eng uzun
  const odd=tx.filter((x,i)=>fs_.filter(y=>y==fs_[i]).length==1);if(odd.length==1){add('yakka format');if(odd[0]==a)add('yakka format = javob')}
  const L=tx.slice().sort((x,y)=>y.length-x.length);add('n'+n);if(L[0]==a)add('eng uzun = javob n'+n);if(L[L.length-1]==a)add('eng qisqa = javob n'+n);
}}
for(const k of ['n4','n8']){R['uzun% '+k]=(100*R['eng uzun = javob '+k]/R[k]).toFixed(1);R['qisqa% '+k]=(100*R['eng qisqa = javob '+k]/R[k]).toFixed(1)}console.log(R,'ms',Date.now()-t0);console.log([...new Set(ex.dupHead)].slice(0,12).join('\n'));console.log('--');console.log(shuffle([...new Set(ex.syn)]).slice(0,14).join('\n'));

const show=(id,to,n)=>{const w=WORDS.find(x=>x.id==id),bw=bookWords(bookOf(w)),pool=bw.filter(x=>x.u==w.u);if(!isNew){const o=pickWrong(w,[pool,bw,WORDS],n-1,x=>x[to]);console.log('* '+(to=='de'?w.uz:w.de)+' → ['+w[to]+'] '+o.map(x=>x[to]).join(' | '))}else{const o=pickWrong(w,[pool,bw,WORDS],n-1,x=>ctx.optTx(x,to),to!='de');console.log('* '+(to=='de'?w.uz:w.de)+' → ['+ctx.optTx(w,to)+'] '+o.map(x=>ctx.optTx(x,to)).join(' | '))}};
if(isNew){show(282,'de',8);show(282,'uz',8);show(1411,'de',8);shuffle(WORDS.slice()).slice(0,34).forEach((w,i)=>show(w.id,i%2?'de':'uz',4))}
