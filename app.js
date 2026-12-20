const products = [
  {id:1,name:"Classic Embroidered Kurta",category:"Men",type:"Kurta Shalwar",price:4250,oldPrice:null,fabric:"Wash & wear",color:"Black",badge:"Bestseller",image:"assets/kurta.svg",image2:"assets/men.svg"},
  {id:2,name:"Ivory 2-Piece Set",category:"Women",type:"2-Piece",price:6800,oldPrice:null,fabric:"Premium lawn",color:"White",badge:"New",image:"assets/women.svg",image2:"assets/hero.svg"},
  {id:3,name:"Noor Heritage 3-Piece",category:"Women",type:"3-Piece",price:11500,oldPrice:null,fabric:"Silk & chiffon",color:"Beige",badge:"Limited",image:"assets/hero.svg",image2:"assets/women.svg"},
  {id:4,name:"Essential Black Hoodie",category:"Men",type:"Hoodie",price:3900,oldPrice:null,fabric:"Heavy cotton fleece",color:"Black",badge:null,image:"assets/men.svg",image2:"assets/kurta.svg"},
  {id:5,name:"Everyday Black Abaya",category:"Women",type:"Abaya",price:5200,oldPrice:null,fabric:"Nida fabric",color:"Black",badge:null,image:"assets/abaya.svg",image2:"assets/women.svg"},
  {id:6,name:"Ceremonial Waistcoat",category:"Men",type:"Waistcoat",price:4700,oldPrice:null,fabric:"Raw silk",color:"Beige",badge:"New",image:"assets/men.svg",image2:"assets/kurta.svg"},
  {id:7,name:"Mini Classic Kurta",category:"Kids",type:"Kurta Shalwar",price:2850,oldPrice:null,fabric:"Soft cotton",color:"White",badge:null,image:"assets/kids.svg",image2:"assets/kurta.svg"},
  {id:8,name:"Kids Festive 2-Piece",category:"Kids",type:"2-Piece",price:3200,oldPrice:null,fabric:"Cotton jacquard",color:"Beige",badge:"New",image:"assets/kids.svg",image2:"assets/hero.svg"}
];
let cart = JSON.parse(localStorage.getItem("noorCart") || "[]");
let selectedSize = "M";

const money = n => "Rs. " + n.toLocaleString("en-PK");
const app = document.getElementById("app");

function productCard(p) {
  return `<article class="product-card">
    <div class="product-image" onclick="location.hash='product/${p.id}'">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <button class="quick-add" onclick="event.stopPropagation();quickAdd(${p.id})">Quick Add</button>
    </div>
    <div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span>${p.fabric}</span><strong>${money(p.price)}</strong></div></div>
  </article>`;
}

function home() {
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy"><p class="eyebrow">The Eid Collection</p><h1>Tradition,<br>made modern.</h1><p>Thoughtfully crafted eastern wear for every celebration. Timeless silhouettes in fabrics made to feel exceptional.</p><div class="hero-actions"><a class="btn" href="#shop">Shop the collection</a><a class="btn btn-outline" href="#shop" data-category="Women">Explore women</a></div></div>
      <div class="hero-image"><img src="assets/hero.svg" alt="Woman wearing elegant traditional clothing"></div>
    </section>
    <section class="category-strip">
      <article class="category-card" onclick="location.hash='shop';setTimeout(()=>filterCategory('Women'),20)"><img src="assets/women.svg" alt="Women collection"><span>Women</span><i>→</i></article>
      <article class="category-card" onclick="location.hash='shop';setTimeout(()=>filterCategory('Men'),20)"><img src="assets/men.svg" alt="Men collection"><span>Men</span><i>→</i></article>
      <article class="category-card" onclick="location.hash='shop';setTimeout(()=>filterCategory('Kids'),20)"><img src="assets/kids.svg" alt="Kids collection"><span>Kids</span><i>→</i></article>
    </section>
    <section class="section"><div class="section-head"><h2>Most Loved</h2><a class="text-link" href="#shop">View all</a></div><div class="product-grid">${products.slice(0,4).map(productCard).join("")}</div></section>
    <section class="story"><img src="assets/men.svg" alt="Man wearing formal eastern wear"><div class="story-copy"><p class="eyebrow">The NOOR edit</p><h2>Designed for moments that matter.</h2><p>From intimate gatherings to grand celebrations, discover pieces with considered details and effortless grace.</p><a class="text-link" href="#shop">Discover the edit</a></div></section>`;
}

function shop(initialCategory="") {
  app.innerHTML = `
    <div class="shop-page"><section class="shop-hero"><div><h1>Shop Collection</h1><p>Modern eastern wear, made for every occasion</p></div></section>
    <div class="shop-layout"><aside class="filters" id="filters">
      <div class="filter-group"><div class="filter-title">Category <span>−</span></div>${["Women","Men","Kids"].map(c=>`<label class="filter-option"><input type="checkbox" value="${c}" onchange="applyFilters()"> ${c}</label>`).join("")}</div>
      <div class="filter-group"><div class="filter-title">Size <span>−</span></div>${["S","M","L","XL"].map(s=>`<label class="filter-option"><input type="checkbox" value="${s}" onchange="applyFilters()"> ${s}</label>`).join("")}</div>
      <div class="filter-group"><div class="filter-title">Price <span>−</span></div><label class="filter-option"><input type="radio" name="price" value="all" checked onchange="applyFilters()"> All prices</label><label class="filter-option"><input type="radio" name="price" value="under5000" onchange="applyFilters()"> Under Rs. 5,000</label><label class="filter-option"><input type="radio" name="price" value="5000to8000" onchange="applyFilters()"> Rs. 5,000 – 8,000</label><label class="filter-option"><input type="radio" name="price" value="over8000" onchange="applyFilters()"> Over Rs. 8,000</label></div>
      <div class="filter-group"><div class="filter-title">Color <span>−</span></div>${["Black","White","Beige"].map(c=>`<label class="filter-option"><span class="swatch" style="background:${c==='White'?'#fff':c==='Beige'?'#d6c9b5':'#171714'}"></span><input type="checkbox" value="${c}" onchange="applyFilters()"> ${c}</label>`).join("")}</div>
    </aside><div><div class="shop-toolbar"><button class="shop-mobile-filter" onclick="toggleMobileFilters()">Filter</button><select id="sortSelect" onchange="applyFilters()"><option value="featured">Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select></div><div class="product-grid shop-products" id="shopProducts">${products.map(productCard).join("")}</div></div></div></div>`;
  if(initialCategory) setTimeout(()=>filterCategory(initialCategory),30);
}

function filterCategory(category) {
  document.querySelectorAll('.filters input[type=checkbox]').forEach(input => {
    if(["Women","Men","Kids"].includes(input.value)) input.checked = input.value===category;
  });
  applyFilters();
}
function applyFilters() {
  let list=[...products];
  const categoryFilters=[...document.querySelectorAll('.filters input[type=checkbox]:checked')].map(i=>i.value);
  const cats=categoryFilters.filter(v=>["Women","Men","Kids"].includes(v));
  const colors=categoryFilters.filter(v=>["Black","White","Beige"].includes(v));
  if(cats.length) list=list.filter(p=>cats.includes(p.category));
  if(colors.length) list=list.filter(p=>colors.includes(p.color));
  const price=document.querySelector('input[name=price]:checked')?.value;
  if(price==="under5000") list=list.filter(p=>p.price<5000);
  if(price==="5000to8000") list=list.filter(p=>p.price>=5000&&p.price<=8000);
  if(price==="over8000") list=list.filter(p=>p.price>8000);
  const sort=document.getElementById("sortSelect")?.value;
  if(sort==="low") list.sort((a,b)=>a.price-b.price); if(sort==="high") list.sort((a,b)=>b.price-a.price);
  document.getElementById("shopProducts").innerHTML=list.length?list.map(productCard).join(""):`<p>No pieces match these filters.</p>`;
}
function toggleMobileFilters(){ document.querySelector(".filters").style.display=document.querySelector(".filters").style.display==="block"?"none":"block"; }

function detail(id) {
  const p=products.find(x=>x.id===Number(id)) || products[0];
  app.innerHTML=`<div class="detail-page"><div class="breadcrumb"><a href="#home">Home</a><span>/</span><a href="#shop">${p.category}</a><span>/</span>${p.name}</div><div class="detail-grid">
    <div class="detail-gallery"><img src="${p.image}" alt="${p.name} front view"><img src="${p.image2}" alt="${p.name} detail view"></div>
    <div class="detail-info"><p class="eyebrow">${p.category} · ${p.type}</p><h1>${p.name}</h1><div class="detail-price">${money(p.price)}</div><p class="detail-description">${p.fabric} crafted in a refined silhouette, designed for comfort and an elegant finish.</p>
      <div class="option-block"><div class="option-head"><span>Select size</span><span class="size-guide" onclick="alert('Size guide: S 36, M 38, L 40, XL 42')">Size guide</span></div><div class="size-options">${["S","M","L","XL"].map(s=>`<button class="size-option ${s==="M"?"active":""}" onclick="selectSize(this,'${s}')">${s}</button>`).join("")}</div></div>
      <div class="detail-actions"><button class="btn" onclick="addToCart(${p.id},selectedSize)">Add to bag</button><button class="btn btn-outline" onclick="whatsappOrder(${p.id})">WhatsApp order</button></div>
      <div class="accordion"><div class="accordion-row"><span>Fabric & details</span><span>+</span></div><div class="accordion-row"><span>Delivery & easy exchange</span><span>+</span></div><div class="accordion-row"><span>Care instructions</span><span>+</span></div></div>
    </div></div></div>`;
}
function selectSize(el,size){document.querySelectorAll(".size-option").forEach(b=>b.classList.remove("active"));el.classList.add("active");selectedSize=size;}

function checkout() {
  const subtotal=cart.reduce((sum,i)=>sum+(products.find(p=>p.id===i.id)?.price||0)*i.qty,0);
  app.innerHTML=`<div class="checkout"><div><h1>Checkout</h1><div class="checkout-section"><h2>Contact</h2><div class="form-grid"><div class="field full"><label>Email or mobile number</label><input type="text" placeholder="+92 300 0000000"></div></div></div><div class="checkout-section"><h2>Delivery address</h2><div class="form-grid"><div class="field"><label>First name</label><input></div><div class="field"><label>Last name</label><input></div><div class="field full"><label>Address</label><input placeholder="House, street, area"></div><div class="field"><label>City</label><input></div><div class="field"><label>Province</label><select><option>Punjab</option><option>Sindh</option><option>Khyber Pakhtunkhwa</option><option>Balochistan</option><option>Islamabad</option></select></div></div></div><div class="checkout-section"><h2>Payment method</h2><label class="payment-option"><input type="radio" name="payment" checked> Cash on Delivery</label><label class="payment-option"><input type="radio" name="payment"> JazzCash</label><label class="payment-option"><input type="radio" name="payment"> Easypaisa</label></div><button class="btn" style="width:100%;margin-top:24px" onclick="placeOrder()">Place order</button></div><aside class="order-summary"><h2>Order Summary</h2>${cart.map(i=>{const p=products.find(p=>p.id===i.id);return `<div class="summary-line"><span>${p.name} × ${i.qty}</span><b>${money(p.price*i.qty)}</b></div>`}).join("")}<div class="summary-line"><span>Delivery</span><b>${subtotal>=5000?"Free":"Rs. 250"}</b></div><div class="summary-line total"><span>Total</span><span>${money(subtotal+(subtotal>=5000||!subtotal?0:250))}</span></div></aside></div>`;
}
function placeOrder(){alert("Thank you! Your order has been placed.");cart=[];saveCart();renderCart();location.hash="home";}

function contact(){app.innerHTML=`<div class="contact"><div class="contact-copy"><p class="eyebrow">Customer care</p><h1>We’re here to help.</h1><p>Questions about sizing, fabric, delivery or an existing order? Our team usually replies within one working day.</p><p><b>WhatsApp</b><br>+92 300 1234567<br><br><b>Email</b><br>hello@noor.com.pk</p></div><form class="contact-form" onsubmit="event.preventDefault();alert('Thank you. We will be in touch soon.')"><h2>Send us a message</h2><div class="field"><label>Name</label><input required></div><div class="field"><label>Email or mobile</label><input required></div><div class="field"><label>Message</label><textarea required></textarea></div><button class="btn">Send message</button></form></div>`;}

function winterClearance() {
  const saleProducts = products.slice(0, 6);
  app.innerHTML = `
    <div class="sale-page">
      <section class="sale-hero">
        <div class="sale-copy">
          <p class="eyebrow">Limited time · Winter Clearance</p>
          <h1>Winter clearance<br><span>up to 40% off.</span></h1>
          <p>Refresh your wardrobe with selected eastern wear at exceptional prices. Warm layers and timeless pieces for the season.</p>
          <div class="countdown" id="saleCountdown">
            <div class="countdown-item"><strong id="days">00</strong><span>Days</span></div>
            <div class="countdown-item"><strong id="hours">00</strong><span>Hours</span></div>
            <div class="countdown-item"><strong id="minutes">00</strong><span>Minutes</span></div>
            <div class="countdown-item"><strong id="seconds">00</strong><span>Seconds</span></div>
          </div>
          <a class="btn" href="#shop">Shop clearance</a>
        </div>
        <div class="sale-image"><img src="assets/hero.svg" alt="Winter clearance collection"></div>
      </section>
      <section class="sale-products">
        <div class="section-head"><h2>Winter Sale Edit</h2><a class="text-link" href="#shop">View all</a></div>
        <div class="product-grid">${saleProducts.map(p => {
          const salePrice = Math.round(p.price * (p.id % 2 ? 0.7 : 0.6) / 10) * 10;
          return `<article class="product-card">
            <div class="product-image" onclick="location.hash='product/${p.id}'">
              <span class="badge">${p.id % 2 ? "30% Off" : "40% Off"}</span>
              <img src="${p.image}" alt="${p.name}" loading="lazy">
              <button class="quick-add" onclick="event.stopPropagation();quickAdd(${p.id})">Quick Add</button>
            </div>
            <div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span>${p.fabric}</span><div class="sale-price"><span class="old">${money(p.price)}</span><strong>${money(salePrice)}</strong></div></div></div>
          </article>`;
        }).join("")}</div>
      </section>
    </div>`;
  startSaleCountdown();
}

function startSaleCountdown() {
  const target = new Date();
  target.setFullYear(2027, 0, 31);
  target.setHours(23, 59, 59, 0);
  const update = () => {
    const now = new Date();
    let diff = Math.max(0, target - now);
    if (document.getElementById("saleCountdown")) {
      document.getElementById("days").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
      diff %= 86400000;
      document.getElementById("hours").textContent = String(Math.floor(diff / 3600000)).padStart(2, "0");
      diff %= 3600000;
      document.getElementById("minutes").textContent = String(Math.floor(diff / 60000)).padStart(2, "0");
      diff %= 60000;
      document.getElementById("seconds").textContent = String(Math.floor(diff / 1000)).padStart(2, "0");
    }
  };
  update();
  clearInterval(window.saleCountdownTimer);
  window.saleCountdownTimer = setInterval(update, 1000);
}

function addToCart(id,size="M"){const key=id+"-"+size;const item=cart.find(i=>i.key===key);if(item)item.qty++;else cart.push({key,id,size,qty:1});saveCart();renderCart();showToast("Added to bag");openCart();}
function quickAdd(id){addToCart(id,"M");}
function removeCart(key){cart=cart.filter(i=>i.key!==key);saveCart();renderCart();}
function changeQty(key,delta){const item=cart.find(i=>i.key===key);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(i=>i.key!==key);saveCart();renderCart();}
function saveCart(){localStorage.setItem("noorCart",JSON.stringify(cart));}
function renderCart(){
  document.getElementById("cartCount").textContent=cart.reduce((n,i)=>n+i.qty,0);
  const items=document.getElementById("cartItems"),footer=document.getElementById("cartFooter");
  if(!cart.length){items.innerHTML=`<div class="empty-cart">Your bag is currently empty.</div>`;footer.innerHTML=`<button class="btn" onclick="closeCart();location.hash='shop'">Continue shopping</button>`;return;}
  items.innerHTML=cart.map(i=>{const p=products.find(p=>p.id===i.id);return `<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><p>Size: ${i.size} · ${p.fabric}</p><div class="qty"><button onclick="changeQty('${i.key}',-1)">−</button><span>${i.qty}</span><button onclick="changeQty('${i.key}',1)">+</button></div></div><div><button class="remove" onclick="removeCart('${i.key}')">×</button><p>${money(p.price*i.qty)}</p></div></div>`}).join("");
  const subtotal=cart.reduce((n,i)=>n+(products.find(p=>p.id===i.id).price*i.qty),0);
  footer.innerHTML=`<div class="subtotal"><span>Subtotal</span><b>${money(subtotal)}</b></div><button class="btn" onclick="closeCart();location.hash='checkout'">Checkout</button>`;
}
function whatsappOrder(id){const p=products.find(x=>x.id===id);const text=encodeURIComponent(`Hi NOOR, I want to order ${p.name} in size ${selectedSize}.`);window.open(`https://wa.me/923001234567?text=${text}`,"_blank");}

function showToast(text){const t=document.getElementById("toast");t.textContent=text;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800);}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");document.getElementById("overlay").classList.add("open");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");document.getElementById("overlay").classList.remove("open");}

function route(){
  const hash=location.hash.slice(1)||"home";
  if(hash==="home")home();else if(hash==="shop")shop();else if(hash.startsWith("product/"))detail(hash.split("/")[1]);else if(hash==="cart")openCart();else if(hash==="checkout")checkout();else if(hash==="contact")contact();else if(hash==="winter-clearance")winterClearance();
  window.scrollTo({top:0,behavior:"instant"});
  document.querySelector(".nav").classList.remove("open");
}
window.addEventListener("hashchange",route);
document.getElementById("cartBtn").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
const search=document.getElementById("searchOverlay");
document.getElementById("searchBtn").addEventListener("click",()=>{search.classList.add("open");search.setAttribute("aria-hidden","false");setTimeout(()=>document.getElementById("searchInput").focus(),350)});
document.getElementById("searchClose").addEventListener("click",()=>{search.classList.remove("open");search.setAttribute("aria-hidden","true")});
document.getElementById("searchInput").addEventListener("input",e=>{const q=e.target.value.toLowerCase();if(q.length>2){location.hash="shop";setTimeout(()=>{const list=products.filter(p=>(p.name+" "+p.type+" "+p.fabric+" "+p.category).toLowerCase().includes(q));document.getElementById("shopProducts").innerHTML=list.map(productCard).join("")||"<p>No matches found.</p>";search.classList.remove("open");},30)}});
document.querySelectorAll("[data-category]").forEach(a=>a.addEventListener("click",()=>setTimeout(()=>{if(location.hash.startsWith("#shop")||location.hash==="")filterCategory(a.dataset.category)},30)));
renderCart();route();
