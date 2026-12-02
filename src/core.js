(function(root){
  const templates = Object.freeze({
    'Troca de senha': {status:'Resolvido', closing:'Concluído'},
    'Informações gerais': {status:'Aguardando análise', closing:''},
    'Visita técnica': {status:'Pendente', closing:'', os:true}
  });
  function extract(text){
    const get = (label) => text.match(new RegExp('^'+label+':\\s*([^\\n]+)','mi'))?.[1].trim() || '';
    const data = {name:get('Cliente'),phone:get('Telefone'),code:get('Código'),protocol:get('Protocolo').replace(/^#/,''),origin:get('Origem')};
    if(!data.name || !/^\d+$/.test(data.code) || !/^\d+$/.test(data.protocol)) throw Error('Dados demonstrativos incompletos.');
    return data;
  }
  function build(data,type){
    const t=templates[type]; if(!t) throw Error('Categoria inválida.');
    return {...data,type,status:t.status,closing:t.closing,description:`Solicitante: ${data.name}\nTelefone: ${data.phone}\nProtocolo: #${data.protocol}\n\nMensagem quando o cliente entra em contato...`,resolution:t.closing?'Mensagem quando finaliza o contato...':'',service:t.os?'Descrição demonstrativa da ordem de serviço...':''};
  }
  function nextDayOff(days,now=new Date()){
    for(let i=0;i<=62;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i);if(days.includes(d.getDate()))return d;}
    return null;
  }
  function parseDays(value){
    const parts=String(value).trim().split(/[\s,;]+/).filter(Boolean);
    if(parts.some(p=>!/^\d{1,2}$/.test(p)||Number(p)<1||Number(p)>31)) throw Error('Informe dias de 1 a 31, separados por vírgulas.');
    return [...new Set(parts.map(Number))].sort((a,b)=>a-b);
  }
  function dayOffState(days,now=new Date()){
    const tomorrow=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
    return {today:days.includes(now.getDate()),tomorrow:days.includes(tomorrow.getDate()),next:nextDayOff(days,now)};
  }
  function ranking(records,name){return records.find(r=>r.name.trim().toLowerCase()===name.trim().toLowerCase())||null;}
  const api={templates,extract,build,nextDayOff,parseDays,dayOffState,ranking};
  if(typeof module!=='undefined')module.exports=api; else root.WorkflowCore=api;
})(globalThis);
