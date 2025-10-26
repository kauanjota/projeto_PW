
function createTable(el, headers, rows){ el.innerHTML=''; const thead=document.createElement('thead'); const tr=document.createElement('tr'); headers.forEach(h=>{ const th=document.createElement('th'); th.textContent=h; th.style.padding='6px'; th.style.textAlign='left'; tr.appendChild(th); }); thead.appendChild(tr); el.appendChild(thead); const tbody=document.createElement('tbody'); rows.forEach(r=>{ const trr=document.createElement('tr'); r.forEach(c=>{ const td=document.createElement('td'); td.textContent=c; td.style.padding='6px'; trr.appendChild(td); }); tbody.appendChild(trr); }); el.appendChild(tbody); }
const clients = JSON.parse(localStorage.getItem('clientes_mock')) || [];
const agend = JSON.parse(localStorage.getItem('agendamentos')) || [];
const nots = JSON.parse(localStorage.getItem('cancel_notifications')) || [];
const notifDiv = document.getElementById('notifications');
if(nots.length){ const box=document.createElement('div'); box.className='notice'; box.textContent = `⚠️ ${nots.length} cancelamento(s) recente(s).`; notifDiv.appendChild(box); const ul=document.createElement('ul'); nots.forEach(n=>{ const li=document.createElement('li'); li.textContent = n.mensagem + ' — ' + (new Date(n.data)).toLocaleString(); ul.appendChild(li); }); notifDiv.appendChild(ul); }
const clientsTable = document.getElementById('clientesTable');
createTable(clientsTable, ['ID','Nome','Email'], clients.map(c=>[c.id,c.nome,c.email]));
const agTable = document.getElementById('agendamentosTable');
const servs = [{ id:1,nome:'Corte de cabelo'},{id:2,nome:'Barba'},{id:3,nome:'Luzes'},{id:4,nome:'Alisamento'}];
createTable(agTable, ['ID','Cliente','Serviço','Data','Hora'], agend.map(a=>{ const cli = clients.find(c=>c.id===a.id_cliente) || {nome:'-'}; const serv = servs.find(s=>s.id===a.id_servico) || {nome:'-'}; return [a.id_agendamento, cli.nome, serv.nome, a.data, a.hora]; }));
document.getElementById('clearAgend').addEventListener('click', ()=>{ if(confirm('Limpar todos agendamentos?')){ localStorage.removeItem('agendamentos'); location.reload(); } });
document.getElementById('clearNot').addEventListener('click', ()=>{ if(confirm('Limpar notificações?')){ localStorage.removeItem('cancel_notifications'); location.reload(); } });
