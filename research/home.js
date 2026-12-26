const $ = s => document.querySelector(s);
const root = document.documentElement;
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.theme = root.dataset.theme; } catch {}
};
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick = () => {
  $('nav').classList.remove('open');
  $('#menu').setAttribute('aria-expanded','false');
};

// A projected grid of points suggests the surface of the mountains in the portrait.
function landscape() {
  const canvas = $('canvas'), ctx = canvas.getContext('2d');
  const w = canvas.clientWidth, h = canvas.clientHeight, scale = Math.min(devicePixelRatio,2);
  canvas.width=w*scale; canvas.height=h*scale; ctx.scale(scale,scale);
  const mobile = w<=760;
  ctx.fillStyle='#4788d5';
  for(let row=0;row<85;row++) {
    const v=row/85;
    for(let x=0;x<w;x+=4.7) {
      const u=x/w, a=9*u+v*1.8;
      const z=Math.sin(a*1.65)+0.51*Math.cos(a*3.2-v*2)+0.2*Math.sin(a*6+v*5);
      const y=(0.49+0.63*v+0.15*z+0.05*Math.sin(v*7+u*21))*h;
      ctx.globalAlpha=(mobile?0.085:0.55)*Math.max(0,(u-0.38)/0.62)*(1-v*0.63);
      ctx.beginPath();ctx.arc(x+3*Math.sin(v*7),y,0.7+v*0.48,0,Math.PI*2);ctx.fill();
    }
  }
}
new ResizeObserver(landscape).observe($('#intro'));

const features=[
  [12,'RayCo4D','Reconstructing 4D motion from a single moving camera.'],
  [4,'MACE','Localizing cameras and rendering large scenes with a mixture of experts.'],
  [14,'Bench2Dex','Testing how robotic hands use vision and touch to work together.'],
  [3,'Progressive object removal','Removing objects from 3D scenes with semantic guidance.'],
  [0,'NeRF-MIR','Restoring masked views with neural radiance fields.'],
  [13,'Think Locally, Refine Globally','Reconstructing long image sequences with limited memory.']
];
const compact=matchMedia('(max-width:760px)');
let start=0;
const byId=id=>papers.find(p=>p.id===id);
const primary=p=>p.links.Project||p.links.Paper||p.links.arXiv;
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
function gallery(step=0){
  const size=compact.matches?1:3;
  start=(Math.floor(start/size)*size+step*size+features.length)%features.length;
  $('#position').textContent=(start/size+1)+' / '+features.length/size;
  $('#gallery').innerHTML=features.slice(start,start+size).map(([id,name,text])=>{
    const p=byId(id);
    const video=id===14 && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    return `<article class="feature">
      <div class="media ${id===4?'mace':''}"><img src="${p.pic}" alt="">
      ${video?'<video muted autoplay playsinline loop poster="research/bench.png" src="research/bench.mp4" aria-label="Bench2Dex background variation demo"></video>':''}
      <span class="badge">${p.short==='Preprint'?'arXiv':p.short} · ${p.year}</span></div>
      <h3><a href="${primary(p)}">${name} ${$('.arrow-up-right').outerHTML}</a></h3><p>${text}</p></article>`;
  }).join('');
  const demo = $('#gallery video');
  if (demo) {
    const toggle = document.createElement('button');
    toggle.className = 'playback';
    function sync(){
      toggle.textContent = demo.paused ? '▶' : 'Ⅱ';
      toggle.setAttribute('aria-label',demo.paused ? 'Play demo' : 'Pause demo');
    }
    toggle.onclick = () => demo.paused ? demo.play() : demo.pause();
    demo.onplay = demo.onpause = sync;
    demo.after(toggle);
    sync();
  }
}
$('#prev').onclick=()=>gallery(-1);
$('#next').onclick=()=>gallery(1);
compact.onchange=()=>gallery();
gallery();

for(const key of ['topic','year']){
  const options=[...new Set(papers.map(p=>p[key]))];
  if(key==='topic') options.sort();
  options.forEach(s=>$('#'+key).add(new Option(s,s)));
}
let expanded=false;
function render(){
  const role=$('#role').value,year=$('#year').value,topic=$('#topic').value;
  const words=$('#query').value.trim().toLowerCase().split(/\s+/);
  const matches=papers.filter(p=>{
    if(year&&year!==String(p.year)||topic&&topic!==p.topic)return false;
    if(role==='first'&&!p.authors.startsWith('Xianliang Huang')&&p.id!==2)return false;
    if(role==='published'&&p.short==='Preprint'||role==='preprint'&&p.short!=='Preprint')return false;
    const haystack=[p.title,p.authors,p.short,p.venue,p.topic,p.year].join(' ').toLowerCase();
    return words.every(s=>haystack.includes(s));
  });
  $('#count').textContent=matches.length?matches.length+' of '+papers.length+' papers':'No matches. Try another topic or reset the filters.';
  $('#papers').innerHTML=matches.slice(0,expanded?undefined:6).map(p=>{
    const labels={1:' · Oral',2:' · Co-first author',4:' · IROS workshop award for early version',7:' · Oral'};
    const authors=escapeText(p.authors).replace('Xianliang Huang','<strong>Xianliang Huang</strong>');
    return `<article class="pub"><div class="thumb ${p.id===4?'mace':''}">${p.pic?'<img loading="lazy" src="'+p.pic+'" alt="">':p.short}</div>
    <div><div class="meta">${p.short} · ${p.year}${labels[p.id]||''}</div>
    <h3><a href="${primary(p)}">${escapeText(p.title)}</a></h3><p>${authors}</p>
    <div class="byline">${Object.entries(p.links).map(([title,url])=>`<a href="${url}">${title}</a>`).join('')}<button data-id="${p.id}">BibTeX</button></div></div></article>`;
  }).join('');
  $('#show').hidden=matches.length<=6;
  $('#show').textContent=expanded?'Show fewer':'Show all '+matches.length+' papers';
}
$('#filters').oninput=()=>{ expanded=false;render(); };
$('#filters').onreset=()=>{ expanded=false;requestAnimationFrame(render); };
$('#filters').onsubmit=e=>e.preventDefault();
$('#show').onclick=()=>{expanded=!expanded;render();if(!expanded)$('#publications').scrollIntoView();};
render();

function bib(p){
  const pre=p.short==='Preprint',conf=['ACM MM','ICME','ICRA','CVPR','ACCV'].includes(p.short);
  const doi=p.links.Paper?.match(/10\.\d{4,}\/.+/)?.[0];
  const key=p.authors.split(',')[0].split(' ').pop().toLowerCase()+p.year+p.title.split(/[^a-z0-9]/i)[0].toLowerCase();
  const fields={title:'{'+p.title+'}',author:p.authors.replaceAll(', ',' and '),year:p.year};
  if(pre) Object.assign(fields,{eprint:p.links.arXiv.split('/').pop(),archivePrefix:'arXiv'});
  else fields[conf?'booktitle':'journal']=p.venue;
  if(doi)fields.doi=doi;
  fields.url=p.links.Paper||p.links.arXiv;
  return '@'+(pre?'misc':conf?'inproceedings':'article')+'{'+key+',\n'+Object.entries(fields).map(([k,v])=>'  '+k+' = {'+v+'}').join(',\n')+'\n}';
}
$('#papers').onclick=e=>{
  const id=e.target.dataset.id;
  if(id===undefined)return;
  $('pre').textContent=bib(byId(+id));$('#copy').textContent='Copy BibTeX';$('#cite').showModal();
};
$('#close').onclick=()=>$('#cite').close();
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('pre').textContent);$('#copy').textContent='Copied!';}
  catch{getSelection().selectAllChildren($('pre'));$('#copy').textContent='Selected — press Ctrl/Cmd+C';}
};
