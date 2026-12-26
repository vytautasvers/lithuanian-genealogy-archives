window.upState = window.upState || {};
if(!window.wsleep){ const w=new Worker(URL.createObjectURL(new Blob(["onmessage=e=>setTimeout(()=>postMessage(e.data[0]),e.data[1])"],{type:'text/javascript'}))); const cb={}; let n=0; w.onmessage=e=>{cb[e.data]();delete cb[e.data]}; window.wsleep=ms=>new Promise(r=>{const id=++n;cb[id]=r;w.postMessage([id,ms])}); }
window.eaisToDrive = async function(cfg){
  // cfg: {key, folderTitle, base, stem, pad, from, to}
  const st={done:0,from:cfg.from,to:cfg.to,fails:[],finished:false}; window.upState[cfg.key+':'+cfg.from]=st;
  if(!document.title.startsWith(cfg.folderTitle)) { st.err='wrong folder: '+document.title; return st; }
  const url=x=>cfg.base+cfg.stem+'_'+String(x).padStart(cfg.pad,'0')+'.jp2/full/full/0/default.jpg';
  const name=x=>`lvia-${cfg.key}_${String(x).padStart(4,'0')}.jpg`;
  const pending=()=>{const m=document.body.innerText.match(/Uploading (\d+) items?/i);return m?+m[1]:0};
  const drop=(files)=>{const el=document.elementFromPoint(830,400)||document.querySelector('[role=main]');const dt=new DataTransfer();files.forEach(f=>dt.items.add(f));for(const t of ['dragenter','dragover','drop'])el.dispatchEvent(new DragEvent(t,{bubbles:true,cancelable:true,composed:true,dataTransfer:dt,clientX:830,clientY:400}));};
  for(let k=cfg.from;k<=cfg.to;k+=12){
    while(pending()>24){ await wsleep(3000); }
    const idx=[]; for(let x=k;x<k+12&&x<=cfg.to;x++) idx.push(x);
    const got=[];
    for(let i=0;i<idx.length;i+=4){
      got.push(...await Promise.all(idx.slice(i,i+4).map(async x=>{for(let t=0;t<4;t++){try{const r=await fetch(url(x));if(!r.ok)throw r.status;return new File([await r.blob()],name(x),{type:'image/jpeg'})}catch(e){await wsleep(2000);if(t==3){st.fails.push(x);return null}}}})));
    }
    const files=got.filter(Boolean); if(files.length){drop(files);st.done+=files.length;}
    await wsleep(2000);
  }
  st.finished=true; return st;
};
'loaded'
