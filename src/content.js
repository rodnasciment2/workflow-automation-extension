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
    const showRanking=async refresh=>{const r=await send({action:'ranking',refresh});const record=WorkflowCore.ranking(r.ranking||[],'Analista Demo');if(!record){$('ranking').textContent='Sem dados';return;}const day=WorkflowCore.nextDayOff(record.daysOff);$('ranking').textContent=`${record.shift} • ${record.position}º lugar • Próxima folga: ${day?.toLocaleDateString('pt-BR')||'—'}`;};
    $('refresh').onclick=run(()=>showRanking(true));run(()=>showRanking(false))();
  }else if(page.dataset.workflowDemo==='destination'&&location.pathname==='/demo/registros.html'){
    $('fill').onclick=run(async()=>{const {ticket}=await send({action:'load'});if(!ticket)throw Error('Prepare um atendimento primeiro.');for(const key of ['name','phone','code','protocol','origin','type','status','closing','description','resolution','service']){const el=$(key);if(!el)throw Error('Campo ausente: '+key);el.value=ticket[key]||'';el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}status('Formulário preenchido. Revise os dados. Nenhum envio real foi realizado.');});
    $('clear').onclick=run(async()=>{await send({action:'clear'});$('record').reset();status('Dados locais removidos.');});
  }else return;
  $('indicator').textContent='Extensão ativa';
})();
