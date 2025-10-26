
const defaultClients = [
  { id: 1, nome: "Murilo Rodrigues", email: "murilo@email.com", senha: "123456" },
  { id: 2, nome: "João Silva", email: "joao@email.com", senha: "123456" }
];
if(!localStorage.getItem('clientes_mock')) localStorage.setItem('clientes_mock', JSON.stringify(defaultClients));

const loginForm = document.getElementById('loginForm');
const openRegister = document.getElementById('openRegister');
const registerModal = document.getElementById('registerModal');
const closeRegister = document.getElementById('closeRegister');
const registerForm = document.getElementById('registerForm');

openRegister.addEventListener('click', e=>{ e.preventDefault(); registerModal.classList.remove('hidden'); });
closeRegister.addEventListener('click', ()=> registerModal.classList.add('hidden'));

registerForm.addEventListener('submit', e=>{
  e.preventDefault();
  const nome = document.getElementById('rnome').value.trim();
  const email = document.getElementById('remail').value.trim();
  const senha = document.getElementById('rsenha').value.trim();
  if(!nome||!email||senha.length<6){ alert('Preencha corretamente'); return; }
  const clients = JSON.parse(localStorage.getItem('clientes_mock')) || [];
  if(clients.find(c=>c.email===email)){ alert('Email já cadastrado'); return; }
  const id = clients.length ? clients[clients.length-1].id + 1 : 1;
  clients.push({id,nome,email,senha});
  localStorage.setItem('clientes_mock', JSON.stringify(clients));
  alert('Conta criada. Faça login.');
  registerForm.reset();
  registerModal.classList.add('hidden');
});

loginForm.addEventListener('submit', e=>{
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const senha = document.getElementById('senha').value.trim();
  const clients = JSON.parse(localStorage.getItem('clientes_mock')) || [];
  const user = clients.find(c=>c.email===email && c.senha===senha);
  if(user){ localStorage.setItem('barbearia_user', JSON.stringify({id:user.id,nome:user.nome,email:user.email})); alert('Login OK'); window.location.href='agendar.html'; }
  else alert('Credenciais inválidas');
});
