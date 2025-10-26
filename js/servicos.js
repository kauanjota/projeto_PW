
const servicos = [
  { id: 1, nome: "Corte de cabelo", valor: 40.00 },
  { id: 2, nome: "Barba", valor: 25.00 },
  { id: 3, nome: "Luzes", valor: 80.00 },
  { id: 4, nome: "Alisamento", valor: 100.00 }
];
function formatMoney(v){ return 'R$ ' + v.toFixed(2).replace('.',','); }
const list = document.getElementById('servicosList');
servicos.forEach(s=>{
  const div = document.createElement('div'); div.className='servico';
  div.innerHTML = `<h4>${s.nome}</h4><p>${formatMoney(s.valor)}</p><button class="btn" data-id="${s.id}">Agendar</button>`;
  list.appendChild(div);
});
document.querySelectorAll('.servico .btn').forEach(b=> b.addEventListener('click', ()=>{ const id=b.getAttribute('data-id'); window.location.href=`agendar.html?servico=${id}`; }));
