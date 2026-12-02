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
  function ranking(records,name){return records.find(r=>r.name.trim().toLowerCase()===name.trim().toLowerCase())||null;}
  const api={templates,extract,build,nextDayOff,ranking};
  if(typeof module!=='undefined')module.exports=api; else root.WorkflowCore=api;
})(globalThis);
