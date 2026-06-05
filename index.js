// DATA: PRODUCTS
// ============================
  const PRODUCTS = [
  {id:1, nome:'iPhone 14 Pro Max', preco:55900, categoria:'smartphone', desc:'Smartphone premium Apple com câmera avançada de 48MP. Original selado com garantia.', img:'./images/iphone14promax.jpg', badge:'Premium'},

  {id:2, nome:'JBL 2', preco:17000, categoria:'audio', desc:'Coluna portátil resistente à água IPX7. Som potente até 20h de bateria.', img:'images/jblgo.jpg', badge:'Novo'},

  {id:3, nome:'MacBook Pro M3', preco:50000, categoria:'computador', desc:'Laptop profissional Apple com chip M3. Para programação e design.', img:'./images/Mackbookair.jpg', badge:'Pro'},

  {id:4, nome:'Plasma 55" Smart TV', preco:27000, categoria:'eletro', desc:'Smart TV Android 4K 55 polegadas. Wi-Fi integrado.', img:'./images/plasma.jpg', badge:'4K'},

  {id:5, nome:'AirPods Pro 2ª Geração', preco:18500, categoria:'audio', desc:'Fones sem fio originais Apple com cancelamento de ruído activo.', img:'images/Airpods3geraçao.jpg', badge:'Original'},

  {id:6, nome:'PlayStation 5', preco:42000, categoria:'gaming', desc:'Console de última geração Sony. Gráficos 4K a 120fps.', img:'./images/ps5.jpg', badge:'Novo'},

  {id:7, nome:'Apple Watch Series 8', preco:38000, categoria:'relogio', desc:'Relógio inteligente com monitor cardíaco e ECG. Original Apple.', img:'./images/smartwacth.jpg', badge:'Original'},

  {id:8, nome:'Carregador Fast Charge 65W', preco:1500, categoria:'acessorio', desc:'Carregamento rápido USB-C para todos smartphones.', img:'images/fastcharge.jpg', badge:'Oferta'},

  {id:9, nome:'Carregador iPhone (Lightning)', preco:1200, categoria:'acessorio', desc:'Carregamento rápido original para dispositivos iOS.', img:'./images/carregadorios.jpg', badge:'preço de banana'},

  {id:10, nome:'Ring Light 26cm', preco:3000, categoria:'acessorio', desc:'Anel de luz LED profissional para fotografia e vídeo.', img:'./images/ringlight.jpg', badge:'Pichincha'},

  {id:11, nome:'Capas para Celulares', preco:500, categoria:'acessorio', desc:'Capas silicone premium para todos modelos. Brinde protector incluído!', img:'images/pastassilicone.jpg', badge:'Brinde'},

  {id:12, nome:'Geladeira 200L', preco:18500, categoria:'eletro', desc:'Frigorífico espaçoso para bebidas e alimentos. Eficiência A+.', img:'./images/geladeira.jpg', badge:'BEBA AGUA GELADA'},

  {id:13, nome:'JBL  3', preco:34500, categoria:'audio', desc:'Coluna portátil compacta com som potente e resistência à água.', img:'./images/JBL3.jpg', badge:'Mini'},

  {id:14, nome:'13 pro max', preco:43000, categoria:'smartphone', desc:'Iphone 13 pro max melhor e com mais qualidade', img:'images/iphone13.jpg', badge:'Novo'},

  {id:15, nome:'Carregador fast Charge', preco:1900, categoria:'acessorio', desc:'Carregador', img:'./images/carregadortypec.jpg', badge:'rapido'},

  {id:16, nome:'Laptop HP Pavilion', preco:17000, categoria:'computador', desc:'Laptop HP ideal para trabalho, estudo e programação.', img:'./images/laptophp.jpg', badge:'GOSTAE E PAGAR'},

  {id:17, nome:'Smartwatch Serie 10', preco:43500, categoria:'relogio', desc:'Relógio inteligente com monitor de saúde e notificações em tempo real.', img:'images/smartwatch2.jpg', badge:'serie 8'},

  {id:18, nome:'Micro Onda', preco:14500, categoria:'acessorio', desc:'micro onda inteligente com conexao wireless.', img:'./images/microondas2.jpg', badge:'Novo'},

  {id:19, nome:'iphone 6s', preco:3200, categoria:'acessorio', desc:'Celular bom com excelente memoria Nb: ja nao aceita Whatssap e nem atualiza Sistema.', img:'./images/iphone6s.jpg', badge:'1 Qualidade'},

  {id:20, nome:'Carregador USB Universal', preco:1000, categoria:'acessorio', desc:'Carregador USB compatível com vários dispositivos.', img:'images/cogan.jpg', badge:'original'},

  {id:21, nome:'iPhone 12 Pro Max', preco:34000, categoria:'smartphone', desc:'iPhone potente com excelente câmera e desempenho.', img:'./images/12promax.jpg', badge:'TECHNOLOGIA'},

  {id:22, nome:'Plasma 4K Android TV 50"', preco:24000, categoria:'eletro', desc:'Smart TV Android com resolução 4K e apps integrados.', img:'./images/plasma01.jpg', badge:'4K'},

  {id:23, nome:'Mercedes Bens CLS 200', preco:28000000, categoria:'carro', desc:'Mercendes Benz Super Novo Legal .', img:'images/MercedesC200.jpg', badge:'SPORT'},

  {id:25, nome:'Air Pods"', preco:2000, categoria:'electro', desc:'Auriculares Bluetooth', img:'./images/airpods1geraçao.jpg', badge:'original Apple'},

  {id:26, nome:'Cafeteira ', preco:12000, categoria:'electro', desc:'Mercedes Benz Super Novo Legal .', img:'./images/Cafetera.jpg', badge:'Quentinho'},

  {id:27, nome:'microondas', preco:12000, categoria:'electro', desc:'Microondas.', img:'images/microondas1.jpg', badge:'Negociavel'},

  {id:28, nome:'Samsung S25 Simples', preco:16000, categoria:'electro', desc:'Samsung S25 simples.', img:'./images/SamsungS25S.jpg', badge:'Negociavel'},

  {id:29, nome:'BMW 320i MSPORT', preco:1800000, categoria:'Carro', desc:'BMW BI TURBO.', img:'./images/BMW.jpg', badge:'Negociavel'},

  {id:30, nome:'Iphone16E', preco:90000, categoria:'Telefone', desc:'APPLE', img:'images/iphone16E.jpg', badge:'4K'},

  {id:31, nome:'MOTO 4', preco:600000, categoria:'viatura', desc:'Moto 4 Motor 450 veneno da estrada.', img:'images/yamahayfz450.jpg', badge:'Pipocas'},

  {id:32, nome:'Iphone 17 pro max', preco:12000, categoria:'telefone', desc:'o mas recente da tecnologia Apple.', img:'./images/17promax.jpg', badge:'Negociavel'},

  {id:33, nome:'SAMSUNG S26 ULTRA', preco:120000, categoria:'Telegone', desc:'Ultimo lançamento da Technologia android', img:'./images/samsungS26.jpg', badge:'Negociavel'},

  {id:34, nome:'Iphone 17 Pro Max', preco:115000, categoria:'Carro', desc:'17 Disponivel na cor Laranja.', img:'./images/17laranja.jpg', badge:'Negociavel'},

  {id:35, nome:'S25ULTRA', preco:700000, categoria:'Telefone', desc:'APPLE', img:'./images/S25ULTRA.jpg', badge:'4K'},

  {id:36, nome:'Camera de Vigilancia', preco:7000, categoria:'electro', desc:'Microondas.', img:'images/CAMERA.jpg', badge:'4K'},
];

const NEWS = [
  {
    type: 'video',
    title: 'VAL Technology — Apresentação',
    desc: 'Veja como a inteligência artificial está a transformar smartphones modernos.',
    videoUrl: './videos/intro.mp4',
    icon: '🤖',
    date: '5 Jan 2026'
  },
  {
    type: 'video',
    title: 'Val Technology',
    desc: 'Veja como a inteligência artificial está a transformar smartphones modernos.',
    videoUrl: './videos/videomae.mp4',
    icon: '🤖',
    date: '5 Jan 2026'
  },
  {
    type: 'video',
    title: 'Valdemar',
    desc: 'Reportagem sobre o crescimento do setor tecnológico no país.',
    videoUrl: './videos/test.mp4',
    icon: '🇲🇿',
    date: '2 Jan 2026'
  },
  {
    type: 'video',
    title: 'Vídeo Teste',
    desc: 'Vídeo de demonstração.',
    videoUrl: './videos/apresentaçao.mp4',
    icon: '🎬',
    date: '5 Jan 2026'
  },
  {
    type: 'video',
    title: 'VAL Technology — Apresentação',
    desc: 'Veja como a inteligência artificial está a transformar smartphones modernos.',
    videoUrl: './videos/tecnologia.mp4',
    icon: '🤖',
    date: '5 Jan 2026'
  },
  {
    type: 'video',
    title: 'Val Technology',
    desc: 'Veja como a inteligência artificial está a transformar smartphones modernos.',
    videoUrl: './videos/test.mp4',
    icon: '🤖',
    date: '5 Jan 2026'
  },
  {
    type: 'video',
    title: 'Valdemar',
    desc: 'Reportagem sobre o crescimento do setor tecnológico no país.',
    videoUrl: './videos/valdemar.mp4',
    icon: '🇲🇿',
    date: '2 Jan 2026'
  },
  {
    type: 'video',
    title: 'Vídeo Teste',
    desc: 'Vídeo de demonstração.',
    videoUrl: './videos/valdemar.mp4',
    icon: '🎬',
    date: '5 Jan 2026'
  },
  {
    type: 'video',
    title: 'VAL Technology — Apresentação',
    desc: 'Veja como a inteligência artificial está a transformar smartphones modernos.',
    videoUrl: './videos/tecnologia.mp4',
    icon: '🤖',
    date: '5 Jan 2026'
  },
  {
    type: 'video',
    title: 'Val Technology',
    desc: 'Veja como a inteligência artificial está a transformar smartphones modernos.',
    videoUrl: './videos/store.mp4',
    icon: '🤖',
    date: '5 Jan 2026'
  },
];

const CHAT_RESPONSES = {
  'produto':['Temos smartphones, laptops, gaming, áudio, acessórios e mais! Clica em 🛍️ Produtos para ver o catálogo completo.','Os nossos produtos são 100% originais e selados com garantia. Ver catálogo →'],
  'horário':['Funcionamos de Segunda a Sábado, das 08:00 às 18:30. Ao Domingo estamos disponíveis via WhatsApp!'],
  'entrega':['Entregamos em Nampula e arredores. Pedidos online são processados em 24-48h. Contacta-nos pelo WhatsApp para zonas específicas.'],
  'whatsapp':['Clica aqui para falar diretamente connosco: https://wa.me/258878352004 — Respondemos em minutos!'],
  'preço':['Os preços estão visíveis em cada produto. Aceitamos M-Pesa, E-Mola, transferência e pagamento na entrega!'],
  'garantia':['Todos os produtos têm garantia. Caso tenha algum problema, traga o produto à loja ou fale connosco pelo WhatsApp.'],
  'default':['Obrigado pela mensagem! Para assistência imediata, fala connosco pelo WhatsApp: +258 87 835 2004 😊','Podes também ver todos os nossos produtos e serviços no menu acima. Estamos aqui para ajudar!']
};

// ============================
// STATE
// ============================
let cart = JSON.parse(localStorage.getItem('vt_cart')||'[]');
let users = JSON.parse(localStorage.getItem('vt_users')||'[]');
let session = JSON.parse(localStorage.getItem('vt_session')||'null');
let orders = JSON.parse(localStorage.getItem('vt_orders')||'[]');
let selectedPayment = 'mpesa';

// ============================
// TOAST
// ============================
function toast(msg, type='info', duration=3500){
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  const icons = {success:'✅',error:'❌',info:'ℹ️'};
  t.className = `toast toast-${type}`;
  t.innerHTML = `<span class="toast-icon">${icons[type]||'ℹ️'}</span><span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(()=>{
    t.classList.add('removing');
    setTimeout(()=>t.remove(),400);
  },duration);
}

// ============================
// PAGE NAVIGATION
// ============================
function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  const pg = document.getElementById('page-'+name);
  if(pg) pg.classList.add('active');
  const btn = document.querySelector(`[data-page="${name}"]`);
  if(btn) btn.classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});

  if(name==='produtos') renderAllProducts(PRODUCTS);
  if(name==='carrinho') renderCart();
  if(name==='checkout') renderCheckout();
  if(name==='perfil') renderProfile();
  if(name==='noticias') renderNews();
  if(name==='home') {renderFeatured();animateCounters();}
}

// ============================
// PRODUCTS RENDER
// ============================
function productCard(p){
  return `
  <div class="product-card" data-cat="${p.categoria}" data-id="${p.id}">
    ${p.badge?`<div class="product-badge">${p.badge}</div>`:''}
    <img class="product-img" src="${p.img}" alt="${p.nome}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80'">
    <div class="product-info">
      <div class="product-category">${getCatLabel(p.categoria)}</div>
      <div class="product-name">${p.nome}</div>
      <div class="product-desc">${p.desc}</div>
      <div class="product-price">${p.preco.toLocaleString('pt-MZ')} <small>MT</small></div>
      <button class="btn-add" onclick="addToCart(${p.id})">🛒 Adicionar ao Carrinho</button>
    </div>
  </div>`;
}

function getCatLabel(cat){
  const m={smartphone:'📱 Smartphone',audio:'🎧 Áudio',computador:'💻 Computador',eletro:'📺 Eletrodoméstico',gaming:'🎮 Gaming',relogio:'⌚ Relógio',acessorio:'🔌 Acessório'};
  return m[cat]||cat;
}

function renderAllProducts(list){
  document.getElementById('allProducts').innerHTML = list.length
    ? list.map(productCard).join('')
    : '<p style="color:var(--muted);padding:40px;text-align:center;font-size:16px">Nenhum produto encontrado.</p>';
}

function renderFeatured(){
  const featured = PRODUCTS.slice(0,5);
  document.getElementById('featuredProducts').innerHTML =
    featured.map(productCard).join('');
}

function filterCategory(cat){
  document.querySelectorAll('.active-filter').forEach(b=>b.classList.remove('active-filter'));
  event.target.classList.add('active-filter');
  if(cat==='todos') renderAllProducts(PRODUCTS);
  else renderAllProducts(PRODUCTS.filter(p=>p.categoria===cat));
}

function filterSearch(){
  const q = document.getElementById('searchInput').value.toLowerCase();
  if(!q){renderAllProducts(PRODUCTS);return;}
  const res = PRODUCTS.filter(p=>p.nome.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q));
  renderAllProducts(res);
  if(document.getElementById('page-home').classList.contains('active')){
    showPage('produtos');
    renderAllProducts(res);
  }
}

// ============================
// CART
// ============================
function addToCart(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  const ex = cart.find(x=>x.id===id);
  if(ex) ex.qty++;
  else cart.push({id,qty:1});
  saveCart();
  toast(`✅ ${p.nome} adicionado ao carrinho!`,'success');
  updateCartBadge();
}

function saveCart(){
  localStorage.setItem('vt_cart',JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge(){
  const total = cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartCount').textContent = total||'';
}

function renderCart(){
  const el = document.getElementById('cartContent');
  if(!cart.length){
    el.innerHTML = `<div class="empty-cart-msg">
      <div class="big-icon">🛒</div>
      <h3 style="font-size:20px;margin-bottom:10px">O teu carrinho está vazio</h3>
      <p style="color:var(--muted);margin-bottom:20px">Adiciona produtos para continuar</p>
      <button class="cta cta-primary" onclick="showPage('produtos')">🛍️ Ver Produtos</button>
    </div>`;
    return;
  }
  let total=0;
  const rows = cart.map(item=>{
    const p=PRODUCTS.find(x=>x.id===item.id);if(!p)return'';
    const sub=p.preco*item.qty; total+=sub;
    return `<div class="cart-row">
      <div class="cart-product">
        <img src="${p.img}" alt="${p.nome}" onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?w=80&q=60'">
        <strong>${p.nome}</strong>
      </div>
      <span>${p.preco.toLocaleString('pt-MZ')} MT</span>
      <div style="display:flex;align-items:center;gap:8px">
        <button onclick="changeQty(${p.id},-1)" style="background:rgba(255,255,255,0.08);border:none;color:var(--text);width:28px;height:28px;border-radius:8px;cursor:pointer;font-size:16px">−</button>
        <span style="font-weight:700;min-width:20px;text-align:center">${item.qty}</span>
        <button onclick="changeQty(${p.id},1)" style="background:rgba(255,255,255,0.08);border:none;color:var(--text);width:28px;height:28px;border-radius:8px;cursor:pointer;font-size:16px">+</button>
      </div>
      <span class="col-subtotal" style="font-weight:700;color:var(--cyan)">${sub.toLocaleString('pt-MZ')} MT</span>
      <button class="btn-remove" onclick="removeFromCart(${p.id})">🗑️</button>
    </div>`;
  }).join('');
  el.innerHTML = `
    <div class="cart-header-row">
      <span>Produto</span><span>Preço</span><span>Qtd</span>
      <span class="col-subtotal">Subtotal</span><span></span>
    </div>
    ${rows}
    <div class="cart-footer-box">
      <p style="color:var(--muted);font-size:13px">Total do Pedido</p>
      <div class="cart-total">${total.toLocaleString('pt-MZ')} <span style="font-size:16px">MT</span></div>
      <button class="cta cta-primary" style="width:100%;justify-content:center" onclick="goCheckout()">💳 Finalizar Compra</button>
      <button class="cta cta-secondary" style="width:100%;justify-content:center;margin-top:10px" onclick="showPage('produtos')">← Continuar a Comprar</button>
    </div>`;
}

function changeQty(id, delta){
  const item = cart.find(x=>x.id===id);
  if(!item) return;
  item.qty = Math.max(1, item.qty+delta);
  saveCart();
  renderCart();
}

function removeFromCart(id){
  cart = cart.filter(x=>x.id!==id);
  saveCart();
  renderCart();
  toast('Item removido do carrinho','info');
}

function goCheckout(){
  if(!session){toast('Precisas de estar logado para comprar!','error');showPage('login');return;}
  showPage('checkout');
}

// ============================
// CHECKOUT
// ============================
function renderCheckout(){
  if(!session){showPage('login');return;}
  if(!cart.length){showPage('produtos');return;}
  let total=0;
  const lines = cart.map(item=>{
    const p=PRODUCTS.find(x=>x.id===item.id);if(!p)return'';
    const sub=p.preco*item.qty; total+=sub;
    return `<div class="summary-line"><span>${item.qty}× ${p.nome}</span><span style="font-weight:600">${sub.toLocaleString('pt-MZ')} MT</span></div>`;
  }).join('');
  document.getElementById('checkoutSummary').innerHTML = lines;
  document.getElementById('checkoutTotal').textContent = total.toLocaleString('pt-MZ')+' MT';
  if(session) document.getElementById('co-nome').value = session.nome||'';
}

function selectPayment(el, method){
  document.querySelectorAll('.payment-option').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  el.querySelector('input').checked = true;
  selectedPayment = method;
}

function submitOrder(e){
  e.preventDefault();
  const nome = document.getElementById('co-nome').value;
  const morada = document.getElementById('co-morada').value;
  let total=0;
  const itens = cart.map(item=>{
    const p=PRODUCTS.find(x=>x.id===item.id);
    if(p) total+=p.preco*item.qty;
    return {id:item.id,qty:item.qty,nome:p?p.nome:'',preco:p?p.preco:0};
  });
  const num = 'VT-'+Math.floor(Math.random()*90000+10000);
  const order = {
    num, data:new Date().toLocaleDateString('pt-PT'),
    hora:new Date().toLocaleTimeString('pt-PT'),
    usuario:session.email, nome,morada,
    itens, total, status:'Pendente',
    metodo:selectedPayment
  };
  orders.push(order);
  localStorage.setItem('vt_orders',JSON.stringify(orders));
  cart=[];saveCart();
  showInvoice(order);
}

function showInvoice(order){
  document.getElementById('invoiceDate').textContent = order.data+' às '+order.hora;
  document.getElementById('invoiceNum').textContent = order.num;
  document.getElementById('invoiceTotalDisplay').textContent = order.total.toLocaleString('pt-MZ')+' MT';
  const payLabels={mpesa:'M-Pesa',emola:'E-Mola',transferencia:'Transferência Bancária',dinheiro:'Pagamento na Entrega'};
  document.getElementById('invoicePayMethod').textContent = '💳 Método: '+( payLabels[order.metodo]||order.metodo);
  document.getElementById('invoiceLines').innerHTML = order.itens.map(i=>
    `<div class="invoice-line"><span>${i.qty}× ${i.nome}</span><span>${(i.preco*i.qty).toLocaleString('pt-MZ')} MT</span></div>`
  ).join('');
  document.getElementById('invoiceModal').classList.add('open');
}

function closeInvoice(){
  document.getElementById('invoiceModal').classList.remove('open');
  toast('Obrigado pela tua compra! 🎉','success',5000);
  showPage('perfil');
}

function printInvoice(){
  const modal = document.querySelector('.modal');
  const win = window.open('','_blank');
  win.document.write(`<!DOCTYPE html><html><head><title>Fatura VAL-Technology</title>
  <style>
    body{font-family:Arial,sans-serif;max-width:500px;margin:40px auto;padding:20px;color:#333}
    .logo{font-size:22px;font-weight:900;text-align:center;margin-bottom:4px;color:#00bcd4}
    .header{text-align:center;border-bottom:2px solid #00bcd4;padding-bottom:16px;margin-bottom:20px}
    .line{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #eee;font-size:14px}
    .total{display:flex;justify-content:space-between;font-size:20px;font-weight:900;padding:16px 0;color:#00bcd4}
    .footer{text-align:center;margin-top:24px;font-size:12px;color:#999}
  </style></head><body>
  <div class="header">
    <div class="logo"> VAL-TECHNOLOGY STORE</div>
    <p style="font-size:12px;color:#666">Nampula, Faina, Moçambique | +258 87 835 2004</p>
    <p style="font-size:12px;color:#666">${document.getElementById('invoiceDate').textContent}</p>
  </div>
  <p style="font-size:12px;color:#666;font-weight:bold">FATURA Nº ${document.getElementById('invoiceNum').textContent}</p>
  ${document.getElementById('invoiceLines').innerHTML.replace(/style="[^"]*"/g,'')}
  <div class="total"><span>TOTAL</span><span>${document.getElementById('invoiceTotalDisplay').textContent}</span></div>
  <p style="font-size:13px;color:#666">${document.getElementById('invoicePayMethod').textContent}</p>
  <div class="footer">
    <p>Obrigado pela sua preferência!</p>
    <p>VAL-Technology Store © 2026 — mugasvaldemar@gmail.com</p>
  </div>
  </body></html>`);
  win.document.close();
  win.print();
}

// ============================
// AUTH
// ============================
function switchAuthTab(tab){
  document.getElementById('tabLogin').classList.toggle('active',tab==='login');
  document.getElementById('tabRegister').classList.toggle('active',tab==='register');
  document.getElementById('loginForm').style.display = tab==='login'?'block':'none';
  document.getElementById('registerForm').style.display = tab==='register'?'block':'none';
}

function doLogin(e){
  e.preventDefault();
  const email = document.getElementById('l-email').value.trim().toLowerCase();
  const senha = document.getElementById('l-senha').value;
  const user = users.find(u=>u.email===email&&u.senha===senha);
  if(!user){toast('Email ou senha incorretos!','error');return;}
  session = user;
  localStorage.setItem('vt_session',JSON.stringify(session));
  updateAuthNav();
  toast(`Bem-vindo de volta, ${user.nome}! 🎉`,'success');
  showPage('home');
}

function doRegister(e){
  e.preventDefault();
  const nome = document.getElementById('r-nome').value.trim();
  const email = document.getElementById('r-email').value.trim().toLowerCase();
  const senha = document.getElementById('r-senha').value;
  const senha2 = document.getElementById('r-senha2').value;
  if(senha!==senha2){toast('As senhas não coincidem!','error');return;}
  if(users.find(u=>u.email===email)){toast('Este email já está registado!','error');return;}
  const user = {nome,email,senha,isAdmin:false,criadoEm:new Date().toLocaleDateString('pt-PT')};
  users.push(user);
  localStorage.setItem('vt_users',JSON.stringify(users));
  session = user;
  localStorage.setItem('vt_session',JSON.stringify(session));
  updateAuthNav();
  toast(`Cadastro realizado com sucesso! Bem-vindo, ${nome}! 🎉`,'success',5000);
  showPage('home');
}

function doLogout(){
  session=null;
  localStorage.removeItem('vt_session');
  updateAuthNav();
  toast('Sessão terminada. Até breve!','info');
  showPage('home');
}

function updateAuthNav(){
  const el = document.getElementById('authNav');
  if(session){
    el.innerHTML = `<button class="nav-btn" onclick="showPage('perfil')" style="color:var(--cyan)">👤 ${session.nome.split(' ')[0]}</button>`;
  } else {
    el.innerHTML = `<button class="nav-btn btn-login-nav" onclick="showPage('login')">Entrar</button>`;
  }
}

function renderProfile(){
  if(!session){showPage('login');return;}
  document.getElementById('profileAvatar').textContent = session.nome.charAt(0).toUpperCase();
  document.getElementById('profileName').textContent = session.nome;
  document.getElementById('profileEmail').textContent = session.email;
  document.getElementById('profileRole').textContent = session.isAdmin?'👑 Administrador':'✅ Cliente Verificado';
  const userOrders = orders.filter(o=>o.usuario===session.email);
  const list = document.getElementById('ordersList');
  if(userOrders.length){
    list.innerHTML = userOrders.reverse().map(o=>`
      <div class="order-item">
        <div>
          <strong style="font-size:14px">Pedido ${o.num}</strong><br>
          <small style="color:var(--muted)">${o.data} — ${o.itens.length} item(ns)</small>
        </div>
        <div style="text-align:right">
          <span class="status-badge status-${o.status==='Pendente'?'pendente':'entregue'}">${o.status}</span><br>
          <span style="font-size:13px;color:var(--cyan);font-weight:700">${o.total.toLocaleString('pt-MZ')} MT</span>
        </div>
      </div>`).join('');
  }
}

// ============================
// NEWS — VERSÃO CORRIGIDA
// ============================
function renderNews(){
  document.getElementById('newsGrid').innerHTML = NEWS.map(n => {

    if(n.type === 'video'){
      return `
        <div class="news-card">
          <video class="news-video" controls preload="metadata">
            <source src="${n.videoUrl}" type="video/mp4">
            <source src="${n.videoUrl}" type="video/quicktime">
            O teu browser não suporta vídeo.
          </video>
          <div class="news-body">
            <div class="news-tag">${n.icon} Vídeo</div>
            <h3>${n.title}</h3>
            <p>${n.desc}</p>
            <div class="news-meta">📅 ${n.date}</div>
          </div>
        </div>`;
    }

    return `
      <div class="news-card">
        <div class="news-img-placeholder" style="background:${n.color||'var(--bg3)'}">
          ${n.icon}
        </div>
        <div class="news-body">
          <div class="news-tag">${n.tag}</div>
          <h3>${n.title}</h3>
          <p>${n.desc}</p>
          <div class="news-meta">📅 ${n.date}</div>
        </div>
      </div>`;

  }).join('');
}

// ============================
// CHATBOT
// ============================
let chatOpen = false;
function toggleChat(){
  chatOpen = !chatOpen;
  document.getElementById('chatWindow').classList.toggle('open',chatOpen);
  document.getElementById('chatToggle').textContent = chatOpen?'✕':'🤖';
}
function quickChat(msg){
  document.getElementById('chatInput').value = msg;
  sendChat();
}
function sendChat(){
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if(!msg) return;
  addChatMsg(msg,'user');
  input.value='';
  showTyping();
  setTimeout(()=>{
    removeTyping();
    const key = Object.keys(CHAT_RESPONSES).find(k=>msg.toLowerCase().includes(k));
    const responses = CHAT_RESPONSES[key]||CHAT_RESPONSES['default'];
    const reply = responses[Math.floor(Math.random()*responses.length)];
    if(reply.includes('wa.me')){
      addChatMsg('Clica aqui para falar diretamente connosco 👇','bot');
      const body=document.getElementById('chatBody');
      const a=document.createElement('a');
      a.href='https://wa.me/258878352004';a.target='_blank';
      a.className='cta cta-orange';a.style.cssText='display:inline-flex;font-size:12px;padding:8px 14px;margin:4px 0;text-decoration:none;border-radius:10px';
      a.textContent='💬 Abrir WhatsApp';
      const wrap=document.createElement('div');wrap.className='chat-msg bot';wrap.appendChild(a);
      body.appendChild(wrap);body.scrollTop=body.scrollHeight;
    } else {
      addChatMsg(reply,'bot');
    }
  },1000+Math.random()*800);
}
function addChatMsg(text,type){
  const body=document.getElementById('chatBody');
  const d=document.createElement('div');d.className=`chat-msg ${type}`;
  d.innerHTML=`<div class="chat-bubble">${text}</div>`;
  body.appendChild(d);body.scrollTop=body.scrollHeight;
}
function showTyping(){
  const body=document.getElementById('chatBody');
  const d=document.createElement('div');d.className='chat-msg bot';d.id='typingIndicator';
  d.innerHTML='<div class="chat-bubble"><div class="chat-typing"><span></span><span></span><span></span></div></div>';
  body.appendChild(d);body.scrollTop=body.scrollHeight;
}
function removeTyping(){
  const t=document.getElementById('typingIndicator');if(t)t.remove();
}

// ============================
// CONTACT FORM
// ============================
function sendContactForm(e){
  e.preventDefault();
  toast('Mensagem enviada! Responderemos em breve. 📩','success',5000);
  e.target.reset();
}

// ============================
// NEWSLETTER
// ============================
function subscribeNewsletter(){
  const email = document.getElementById('newsletterEmail').value;
  if(!email){toast('Introduz o teu email!','error');return;}
  toast(`Subscrito com sucesso! Bem-vindo à nossa newsletter 📬`,'success');
  document.getElementById('newsletterEmail').value='';
}

// ============================
// COUNTERS ANIMATION
// ============================
function animateCounters(){
  const targets = [{id:'counter1',end:500,suffix:'+'},{id:'counter2',end:50,suffix:'+'},{id:'counter3',end:4,suffix:''},{id:'counter4',end:1200,suffix:'+'}];
  targets.forEach(({id,end,suffix})=>{
    const el=document.getElementById(id);
    if(!el||el._done)return;el._done=true;
    let cur=0;const inc=Math.ceil(end/60);
    const t=setInterval(()=>{
      cur=Math.min(cur+inc,end);
      el.textContent=cur.toLocaleString()+suffix;
      if(cur>=end)clearInterval(t);
    },30);
  });
}

// ============================
// MINI PLAYER (PICTURE-IN-PICTURE FLUTUANTE)
// ============================
 
// Estado do mini player
const miniPlayer = {
  active: false,
  src: '',
  title: '',
  time: 0,
  paused: false
};
 
// Cria o elemento do mini player no DOM (chamado uma só vez no init)
function createMiniPlayer(){
  if(document.getElementById('miniPlayer')) return;
  const el = document.createElement('div');
  el.id = 'miniPlayer';
  el.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 320px;
    background: #1a1a1a;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 8px 32px rgba(0,0,0,0.6);
    z-index: 99999;
    display: none;
    flex-direction: column;
    cursor: grab;
    user-select: none;
    border: 1px solid rgba(255,255,255,0.1);
  `;
  el.innerHTML = `
    <div id="miniPlayerBar" style="
      display:flex;align-items:center;justify-content:space-between;
      padding:8px 10px;background:#111;cursor:grab;gap:8px;
    ">
      <span id="miniPlayerTitle" style="font-size:12px;color:#ccc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1"></span>
      <div style="display:flex;gap:6px;flex-shrink:0">
        <button onclick="expandMiniPlayer()" title="Expandir" style="
          background:rgba(255,255,255,0.1);border:none;color:#fff;
          width:26px;height:26px;border-radius:6px;cursor:pointer;font-size:13px;
        ">⤢</button>
        <button onclick="closeMiniPlayer()" title="Fechar" style="
          background:rgba(255,0,0,0.3);border:none;color:#fff;
          width:26px;height:26px;border-radius:6px;cursor:pointer;font-size:14px;
        ">✕</button>
      </div>
    </div>
    <div style="position:relative;">
      <video id="miniPlayerVideo" style="width:100%;display:block;max-height:180px;background:#000;" controls>
        <source id="miniPlayerSource" src="" type="video/mp4">
      </video>
    </div>
  `;
  document.body.appendChild(el);
  makeMiniPlayerDraggable(el);
}
 
// Torna o mini player arrastável
function makeMiniPlayerDraggable(el){
  const bar = el.querySelector('#miniPlayerBar');
  let dragging = false, startX, startY, origLeft, origBottom;
 
  bar.addEventListener('mousedown', e => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    const rect = el.getBoundingClientRect();
    origLeft = rect.left;
    origBottom = window.innerHeight - rect.bottom;
    el.style.cursor = 'grabbing';
    e.preventDefault();
  });
 
  document.addEventListener('mousemove', e => {
    if(!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const newLeft = Math.max(0, Math.min(window.innerWidth - el.offsetWidth, origLeft + dx));
    const newBottom = Math.max(0, Math.min(window.innerHeight - el.offsetHeight, origBottom - dy));
    el.style.left = newLeft + 'px';
    el.style.right = 'auto';
    el.style.bottom = newBottom + 'px';
  });
 
  document.addEventListener('mouseup', () => {
    dragging = false;
    el.style.cursor = 'grab';
  });
 
  // Suporte touch (mobile)
  bar.addEventListener('touchstart', e => {
    const t = e.touches[0];
    startX = t.clientX; startY = t.clientY;
    const rect = el.getBoundingClientRect();
    origLeft = rect.left;
    origBottom = window.innerHeight - rect.bottom;
    dragging = true;
  }, {passive:true});
 
  document.addEventListener('touchmove', e => {
    if(!dragging) return;
    const t = e.touches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    const newLeft = Math.max(0, Math.min(window.innerWidth - el.offsetWidth, origLeft + dx));
    const newBottom = Math.max(0, Math.min(window.innerHeight - el.offsetHeight, origBottom - dy));
    el.style.left = newLeft + 'px';
    el.style.right = 'auto';
    el.style.bottom = newBottom + 'px';
  }, {passive:true});
 
  document.addEventListener('touchend', () => { dragging = false; });
}
 
// Abre o mini player com um vídeo
function openMiniPlayer(src, title, currentTime){
  const el = document.getElementById('miniPlayer');
  const video = document.getElementById('miniPlayerVideo');
  const source = document.getElementById('miniPlayerSource');
  const titleEl = document.getElementById('miniPlayerTitle');
 
  miniPlayer.src = src;
  miniPlayer.title = title;
 
  source.src = src;
  titleEl.textContent = title;
  video.load();
  video.currentTime = currentTime || 0;
  video.play().catch(()=>{});
 
  el.style.display = 'flex';
  miniPlayer.active = true;
}
 
// Fecha o mini player
function closeMiniPlayer(){
  const el = document.getElementById('miniPlayer');
  const video = document.getElementById('miniPlayerVideo');
  video.pause();
  el.style.display = 'none';
  miniPlayer.active = false;
  miniPlayer.src = '';
}
 
// Expande — volta à página de notícias e retoma o vídeo original
function expandMiniPlayer(){
  const video = document.getElementById('miniPlayerVideo');
  const time = video.currentTime;
  const src = miniPlayer.src;
  closeMiniPlayer();
  showPage('noticias');
  // Após renderizar, resume o vídeo correspondente na página
  setTimeout(() => {
    const videos = document.querySelectorAll('.news-video');
    videos.forEach(v => {
      const s = v.querySelector('source');
      if(s && s.src.includes(src.replace('./', ''))){
        v.currentTime = time;
        v.play().catch(()=>{});
        v.scrollIntoView({behavior:'smooth', block:'center'});
      }
    });
  }, 150);
}


// ============================
// INIT
// ============================
(function init(){
  updateCartBadge();
  updateAuthNav();
  renderFeatured();
  setTimeout(animateCounters,400);
  document.querySelectorAll('.nav-btn').forEach(b=>{
    b.addEventListener('click',function(){
      this.style.transform='scale(0.93)';
      setTimeout(()=>this.style.transform='',200);
    });
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      document.getElementById('invoiceModal').classList.remove('open');
    }
  });
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting) en.target.style.animationPlayState='running';
    });
  },{threshold:0.1});
  document.querySelectorAll('.product-card').forEach(c=>{
    c.style.animationPlayState='paused';
    observer.observe(c);
  });
})();