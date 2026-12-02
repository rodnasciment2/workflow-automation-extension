(()=>{
  if(location.port!=='8000')return;
  const page=document.querySelector('[data-workflow-demo]');if(!page)return;
  const $=id=>document.getElementById(id);
  const status=t=>$('feedback').textContent=t;
  const send=async message=>{const r=await chrome.runtime.sendMessage(message);if(!r||r.error)throw Error(r?.error||'Sem resposta da extensão.');return r;};
  const run=fn=>async()=>{try{await fn();}catch(e){status(e.message);}};
  if(page.dataset.workflowDemo==='source'&&location.pathname==='/demo/atendimento.html'){
    Object.keys(WorkflowCore.templates).forEach(t=>$('category').add(new Option(t,t)));
    $('capture').onclick=run(async()=>{const data=WorkflowCore.extract($('conversation').innerText);const payload=WorkflowCore.build(data,$('category').value);await send({action:'save',payload});status('Dados demonstrativos preparados. Abra Registros para preencher.');});
    let days=[], timer=null, alertedDate='', scheduledDate='';
    const localDate=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
    function celebrate(preview=false){
      if($('offCelebration'))return;
      const overlay=document.createElement('div');overlay.id='offCelebration';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Alerta de folga');
      const canvas=document.createElement('canvas');const panel=document.createElement('div');panel.className='off-panel';
      const heading=document.createElement('h2');heading.textContent='🎆 AMANHÃ VOCÊ ESTÁ DE FOLGA!';
      const message=document.createElement('p');message.textContent='Se prepare, aguente mais um pouco, AMANHÃ É FOLGAAAAAA!';
      const close=document.createElement('button');close.textContent='Bora fechar o turno!';
      if(preview){const label=document.createElement('small');label.textContent='Simulação de alerta';panel.append(label);}
      panel.append(heading,message,close);overlay.append(canvas,panel);document.body.append(overlay);close.focus();
      const ctx=canvas.getContext('2d');let particles=[],frame=0,burstTimer=null,autoClose=null;
      const resize=()=>{canvas.width=innerWidth;canvas.height=innerHeight;};resize();window.addEventListener('resize',resize);
      const burst=()=>{const x=canvas.width*(.15+Math.random()*.7),y=canvas.height*(.15+Math.random()*.45);for(let i=0;i<48;i++){const angle=i*Math.PI*2/48,speed=2+Math.random()*5;particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:1,color:`hsl(${Math.random()*360},90%,65%)`});}};
      const animate=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);particles=particles.filter(p=>p.life>0);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.07;p.life-=.015;ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,3,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;frame=requestAnimationFrame(animate);};
      const finish=()=>{clearInterval(burstTimer);clearTimeout(autoClose);cancelAnimationFrame(frame);window.removeEventListener('resize',resize);document.removeEventListener('keydown',escape);overlay.remove();$('previewOff').focus();};
      const escape=e=>{if(e.key==='Escape')finish();};close.onclick=finish;document.addEventListener('keydown',escape);
      if(ctx&&!matchMedia('(prefers-reduced-motion: reduce)').matches){burst();burstTimer=setInterval(burst,650);animate();}autoClose=setTimeout(finish,12000);
    }
    function updateNotice(){
      const now=new Date(),state=WorkflowCore.dayOffState(days,now),key=localDate(now),notice=$('offNotice');
      notice.className=state.tomorrow?'off-tomorrow':state.today?'off-today':'off-future';
      notice.textContent=state.tomorrow?'🚨 AMANHÃ VOCÊ ESTÁ DE FOLGA!':state.today?'🎉 Hoje é sua folga!':state.next?`📅 Próxima folga: ${state.next.toLocaleDateString('pt-BR')}`:'Nenhuma folga cadastrada.';
      if(timer&&(!state.tomorrow||scheduledDate!==key)){clearTimeout(timer);timer=null;}
      if(state.tomorrow&&!timer&&alertedDate!==key){scheduledDate=key;timer=setTimeout(()=>{timer=null;const current=new Date();if(localDate(current)===key&&WorkflowCore.dayOffState(days,current).tomorrow){alertedDate=key;celebrate();}},600000);}
    }
    const showRanking=async refresh=>{const r=await send({action:'ranking',refresh});const record=WorkflowCore.ranking(r.ranking||[],'Analista Demo');if(!record){$('ranking').textContent='Sem dados';return;}days=record.daysOff||[];$('daysOff').value=days.join(', ');$('ranking').textContent=`${record.shift} • ${record.position}º lugar`;updateNotice();};
    $('saveDays').onclick=run(async()=>{await send({action:'saveDays',days:WorkflowCore.parseDays($('daysOff').value)});await showRanking(false);status('Escala demonstrativa salva.');});
    $('previewOff').onclick=()=>celebrate(true);
    $('refresh').onclick=run(()=>showRanking(true));run(()=>showRanking(false))();setInterval(updateNotice,60000);
  }else if(page.dataset.workflowDemo==='destination'&&location.pathname==='/demo/registros.html'){
    $('fill').onclick=run(async()=>{const {ticket}=await send({action:'load'});if(!ticket)throw Error('Prepare um atendimento primeiro.');for(const key of ['name','phone','code','protocol','origin','type','status','closing','description','resolution','service']){const el=$(key);if(!el)throw Error('Campo ausente: '+key);el.value=ticket[key]||'';el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}status('Formulário preenchido. Revise os dados. Nenhum envio real foi realizado.');});
    $('clear').onclick=run(async()=>{await send({action:'clear'});$('record').reset();status('Dados locais removidos.');});
  }else return;
  $('indicator').textContent='Extensão ativa';
})();
