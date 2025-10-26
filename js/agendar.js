
const servicos = [
  { id: 1, nome: "Corte de cabelo", valor: 40.00 },
  { id: 2, nome: "Barba", valor: 25.00 },
  { id: 3, nome: "Luzes", valor: 80.00 },
  { id: 4, nome: "Alisamento", valor: 100.00 }
];
function formatMoney(v){ return 'R$ ' + v.toFixed(2).replace('.',','); }
const servicoSelect = document.getElementById('servicoSelect');
const agendarForm = document.getElementById('agendarForm');
const listaAgendamentos = document.getElementById('listaAgendamentos');
servicos.forEach(s=>{ const opt=document.createElement('option'); opt.value=s.id; opt.textContent=`${s.nome} - ${formatMoney(s.valor)}`; servicoSelect.appendChild(opt); });
const params = new URLSearchParams(window.location.search);
if(params.get('servico')) servicoSelect.value = params.get('servico');
function getAg(){ return JSON.parse(localStorage.getItem('agendamentos')) || []; }
function saveAg(a){ localStorage.setItem('agendamentos', JSON.stringify(a)); }
function isAvailable(id_servico,data,hora){ const ag=getAg(); return !ag.some(x=>x.id_servico==id_servico && x.data===data && x.hora===hora); }
function loadAgend(){ const user = JSON.parse(localStorage.getItem('barbearia_user')); const ag=getAg(); listaAgendamentos.innerHTML=''; if(!user){ listaAgendamentos.innerHTML='<li>Faça login para ver seus agendamentos.</li>'; return; } const mine = ag.filter(x=>x.id_cliente===user.id); if(mine.length===0){ listaAgendamentos.innerHTML='<li>Nenhum agendamento.</li>'; return; } mine.forEach(a=>{ const serv = servicos.find(s=>s.id===a.id_servico); const li=document.createElement('li'); li.textContent=`${a.data} ${a.hora} — ${serv ? serv.nome : 'Serviço'}`; const btn=document.createElement('button'); btn.className='btn ghost'; btn.textContent='Desmarcar'; btn.style.marginLeft='8px'; btn.addEventListener('click', ()=>{ if(!confirm('Deseja realmente desmarcar?')) return; const all=getAg(); const idx=all.findIndex(x=>x.id_agendamento===a.id_agendamento); if(idx>-1){ all.splice(idx,1); saveAg(all); const not = JSON.parse(localStorage.getItem('cancel_notifications')) || []; const user = JSON.parse(localStorage.getItem('barbearia_user')); not.push({id:Date.now(),mensagem:`Cliente ${user ? user.nome : 'Usuário'} desmarcou ${a.data} ${a.hora}`, data:new Date().toISOString()}); localStorage.setItem('cancel_notifications', JSON.stringify(not)); alert('Agendamento desmarcado.'); loadAgend(); } }); li.appendChild(btn); listaAgendamentos.appendChild(li); }); }
agendarForm.addEventListener('submit', e=>{ e.preventDefault(); const id_servico=parseInt(servicoSelect.value,10); const data=document.getElementById('data').value; const hora=document.getElementById('hora').value; if(!data||!hora){ alert('Preencha data e hora'); return; } const user = JSON.parse(localStorage.getItem('barbearia_user')); if(!user){ alert('Faça login antes de agendar'); window.location.href='index.html'; return; } if(!isAvailable(id_servico,data,hora)){ alert('❌ Horário não disponível. Escolha outro.'); return; } const ag=getAg(); const novo = { id_agendamento: ag.length ? ag[ag.length-1].id_agendamento + 1 : 1, id_cliente: user.id, id_servico, data, hora }; ag.push(novo); saveAg(ag); alert('✅ Horário agendado com sucesso!'); agendarForm.reset(); loadAgend(); });
loadAgend();
