const mockRanking = [{name:'Analista Demo',shift:'Turno 5',position:4,daysOff:[3,5,9,15]}];
async function syncRanking(){const {demoDaysOff}=await chrome.storage.local.get('demoDaysOff');await chrome.storage.local.set({ranking:mockRanking.map(r=>({...r,daysOff:demoDaysOff??r.daysOff})),updatedAt:new Date().toISOString()});}
chrome.runtime.onInstalled.addListener(()=>{chrome.alarms.create('refresh-demo',{periodInMinutes:2880});syncRanking();});
chrome.alarms.onAlarm.addListener(a=>{if(a.name==='refresh-demo')syncRanking();});
chrome.action.onClicked.addListener(()=>chrome.tabs.create({url:'http://localhost:8000/demo/atendimento.html'}));
chrome.runtime.onMessage.addListener((req,sender,reply)=>{
  let u;try{u=new URL(sender.url);}catch{return;}
  if(!['localhost','127.0.0.1'].includes(u.hostname)||u.port!=='8000'||!['/demo/atendimento.html','/demo/registros.html'].includes(u.pathname))return;
  (async()=>{
    if(req.action==='save'&&u.pathname.endsWith('atendimento.html')){await chrome.storage.local.set({ticket:req.payload});return {ok:true};}
    if(req.action==='load'&&u.pathname.endsWith('registros.html'))return await chrome.storage.local.get('ticket');
    if(req.action==='saveDays'&&u.pathname.endsWith('atendimento.html')){if(!Array.isArray(req.days)||!req.days.every(d=>Number.isInteger(d)&&d>=1&&d<=31))throw Error('Escala inválida.');await chrome.storage.local.set({demoDaysOff:[...new Set(req.days)].sort((a,b)=>a-b)});await syncRanking();return {ok:true};}
    if(req.action==='ranking'){if(req.refresh)await syncRanking();return await chrome.storage.local.get(['ranking','updatedAt']);}
    if(req.action==='clear'){await chrome.storage.local.remove('ticket');return {ok:true};}
    throw Error('Ação inválida.');
  })().then(reply,e=>reply({error:e.message}));return true;
});
