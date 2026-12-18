// One mount per page. All user-provided values stay local to this document.
function startFinn(root) {
  const one=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
  const life=new AbortController(), listen=(el,name,cb)=>el.addEventListener(name,cb,{signal:life.signal});
  const scenes=['Neighborhood bakery','Furniture workshop','Local flower shop'];
  const menu=one('.menu'), nav=one('#ff-menu');
  function setNav(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
  listen(menu,'click',()=>{const open=!nav.classList.contains('open');setNav(open);if(open)nav.querySelector('a').focus({preventScroll:true})});
  listen(root,'click',e=>{if(!e.target.closest('.menu'))setNav(false)});
  listen(document,'keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setNav(false);menu.focus()}});
  listen(root,'focusin',e=>{if(!e.target.closest('.mastline'))setNav(false)});
  const photos=all('.photos img');
  let current=0;
  function scene(idx){
    current=(idx+3)%3;
    photos.forEach((p,i)=>{p.classList.toggle('current',i===current);p.setAttribute('aria-hidden',String(i!==current))});
    one('#scene').textContent=scenes[current];
    one('.sceneLink').setAttribute('aria-label','Try the '+scenes[current].toLowerCase()+' pricing example')
  }
  listen(one('.next'),'click',()=>scene(current+1));listen(one('.prev'),'click',()=>scene(current-1));
  const captures=['/finn-architect/intake.jpg','/finn-architect/sample.jpg','/finn-architect/launch.jpg'];
  const labels=['Skill, ZIP code and budget','The South Philadelphia sample report','The 11-day launch checklist'];
  const steps=all('.stepList details'), screen=one('.screen img'), viewer=one('.viewer'),reader=one('.reader');
  steps.forEach((d,i)=>listen(d,'toggle',()=>{
    if(!d.open)return;
    steps.forEach(other=>{if(other!==d)other.open=false});
    screen.src=captures[i];screen.alt='Foundry Finn screen. '+labels[i];one('#captureName').textContent=labels[i];
  }));
  for(const d of [reader,viewer]){
    listen(d.querySelector('.close'),'click',()=>d.close());
    listen(d,'click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}});
  }
  listen(one('.screen'),'click',()=>{
    const img=one('.zoom img');img.src=screen.src;img.alt=screen.alt;one('#piclabel').textContent=one('#captureName').textContent;
    viewer.showModal();one('.zoom').scrollLeft=(one('.zoom').scrollWidth-one('.zoom').clientWidth)/2;
  });
  all('[data-read]').forEach(a=>listen(a,'click',e=>{
    if(!reader.showModal||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();reader.showModal();reader.scrollTop=0;
  }));
  const ticks=all('.chapterList input');
  const count=()=>{one('.chapterList output').textContent=ticks.filter(t=>t.checked).length+' of '+ticks.length+' days complete'};
  ticks.forEach(t=>listen(t,'change',count));
  const escapeText=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function save(title,file,body,status){
    const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>'+escapeText(title)+' | Foundry Finn</title><style>body{margin:3rem auto;padding:0 6%;max-width:48rem;background:#fffcf6;color:#0c203a;font:17px/1.58 system-ui,sans-serif;overflow-wrap:anywhere}h1,h2,summary{font:normal 2em/1.1 Georgia,serif}h2,summary{font-size:1.55em}summary{cursor:pointer}details,section{border-top:1px solid #c1a979;padding:1rem 0}label{display:block;padding:.3rem 0}label:has(:checked){text-decoration:line-through}input{margin-right:.6rem}p{margin:.6rem 0}a{color:inherit}header{font:1.5rem Georgia,serif;color:#785318}footer{border-top:1px solid #c1a979;padding-top:1rem;margin-top:2rem}@media print{summary,h2{break-after:avoid}label,li{break-inside:avoid}}</style></head><body><header>Foundry Finn</header><main><h1>'+escapeText(title)+'</h1>'+body+'</main><footer>Foundry Finn by Think Tank Solutions AI. <a href="https://foundry-finn.vercel.app/finn/app">Open the free planner</a></footer></body></html>';
    const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=UTF-8'}));
    const a=document.createElement('a');a.href=url;a.download=file;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
    status.textContent='Download requested. If it does not start, open this page in your browser.';
  }
  listen(one('.printSample'),'click',()=>{
    const clone=one('.chapterList').cloneNode(true);clone.querySelectorAll('details').forEach(d=>d.open=true);
    clone.querySelectorAll('input').forEach((box,i)=>{box.toggleAttribute('checked',ticks[i].checked);box.disabled=true});
    clone.querySelectorAll('summary span').forEach(s=>s.append(' '));
    save('Passyunk Pressure — sample blueprint','Foundry-Finn-Sample.html','<p>South Philadelphia, PA 19148. Under $500. Abridged illustrative example. Figures are not verified market data. Checkmarks record your progress at the time of download.</p>'+clone.innerHTML+'<p><a href="https://foundry-finn.vercel.app/plans/sample">Open the complete sample</a></p>',one('#sampleStatus'))
  });
  const presets=[
    ['A dozen pastries',12,1.5,20,50,'A dozen pastries for a local office. Include the box and cleanup time in your costs.'],
    ['A custom oak shelf',38,3,28,145,'A made-to-measure shelf. Include hardware and finishing supplies, then count measuring and sanding time.'],
    ['A seasonal bouquet',21,0.75,24,55,'A wrapped bouquet for pickup. Include ribbon, trimmed stems and time spent arranging it.'],
    ['',0,1,0,0,'Describe one order or job. Include setup, travel and cleanup time, plus any supplies you use.']
  ];
  const form=one('form'),inputs=Array.from(form.querySelectorAll('input')),choices=all('.choices button'),status=one('#saved');
  const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
  const money=cents=>usd.format(cents/100);
  let selected=0;
  function compute(){
    status.textContent='';
    const valid=inputs.every(el=>el.validity.valid&&el.value.trim()!=='');
    const [offer,hoursCost,time,rate,price]=inputs.map(i=>i.value.trim());
    const box=one('.result');
    if(!valid){
      one('#base').textContent=one('#net').textContent='—';one('#netLabel').textContent='Left per order';
      one('#verdict').textContent='Enter an offer and valid amounts. Time must be greater than zero.';one('.bar').hidden=true;one('.bar').style.display='none';box.removeAttribute('data-loss');return;
    }
    const supplies=Math.round(Number(hoursCost)*100), labor=Math.round(Math.round(Number(time)*100)*Math.round(Number(rate)*100)/100);
    const total=supplies+labor, ask=Math.round(Number(price)*100), diff=ask-total;
    one('#base').textContent=money(total);one('#net').textContent=money(Math.abs(diff));
    one('#netLabel').textContent=diff<0?'Short per order':'Left per order';
    box.toggleAttribute('data-loss',diff<0);
    one('#verdict').textContent=diff<0?'Increase your price by '+money(-diff)+' just to cover these costs.':diff===0?'This price covers materials and labor only.':'You have '+money(diff)+' left before overhead, fees and taxes.';
    const scale=Math.max(total,ask,1);one('.bar').hidden=false;one('.bar').style.display=ask||total?'flex':'none';
    const bars=all('.bar i');bars[0].style.width=(supplies/scale*100)+'%';bars[1].style.width=(labor/scale*100)+'%';
    return {offer,supplies,time,rate,labor,total,ask,diff};
  }
  function choose(i){
    selected=i;choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    inputs.forEach((el,j)=>{el.value=presets[i][j];el.setCustomValidity('')});
    one('#hint').textContent=presets[i][5];one('.context img').src=i===3?one('.brand img').src:photos[i].src;
    compute();
  }
  choices.forEach((b,i)=>listen(b,'click',()=>choose(i)));
  listen(one('.sceneLink'),'click',()=>{choose(current);one('#worksheet').scrollIntoView();choices[current].focus({preventScroll:true})});
  listen(one('.reset'),'click',()=>choose(selected));
  listen(form,'input',()=>{inputs[0].setCustomValidity('');compute()});
  listen(form,'submit',e=>{
    e.preventDefault();if(!inputs[0].value.trim())inputs[0].setCustomValidity('Describe one order or job.');
    if(!form.reportValidity())return;
    const v=compute();if(!v)return;
    const pairs=[['Materials',money(v.supplies)],['Hours per order',v.time],['Target hourly pay',usd.format(v.rate)],['Labor',money(v.labor)],['Materials and labor',money(v.total)],['Asking price',money(v.ask)],['Amount after materials and labor',money(v.diff)]];
    save('Pricing worksheet','Foundry-Finn-Worksheet.html','<h2>'+escapeText(v.offer)+'</h2><section>'+pairs.map(([label,val])=>'<p>'+label+' &nbsp; <strong>'+escapeText(val)+'</strong></p>').join('')+'</section><p>'+one('#verdict').textContent+'</p><p>Illustrative worksheet. These inputs do not represent local market research. Include overhead, fees and taxes before making a decision.</p>',status);
  });
  return ()=>life.abort();
}

export {startFinn};
