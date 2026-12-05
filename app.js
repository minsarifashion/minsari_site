(function(){
var M=window.MINSARI;
window.KSh=function(n){return 'KSh '+Number(n).toLocaleString('en-KE');};
window.prod=function(id){return M.products.find(function(p){return p.id===id;});};
// cart (saved in this browser)
var mem=[];
window.getCart=function(){try{return JSON.parse(localStorage.getItem('minsari_cart')||'[]');}catch(e){return mem;}};
window.setCart=function(c){mem=c;try{localStorage.setItem('minsari_cart',JSON.stringify(c));}catch(e){}updCount();};
window.inCart=function(id,size){var f=getCart().find(function(i){return i.id===id&&i.size===size;});return f?f.qty:0;};
window.canAdd=function(id,size){var p=prod(id);return Math.max(0,(p.stock[size]||0)-inCart(id,size));};
window.addToCart=function(id,size,qty){var p=prod(id),room=canAdd(id,size);if(room<=0){toast('Sorry, no more '+size+' in stock. All '+p.stock[size]+' are already in your bag.');return false;}
 if(qty>room){qty=room;toast('Only '+room+' more available in '+size+'.');}
 var c=getCart();var f=c.find(function(i){return i.id===id&&i.size===size;});if(f)f.qty+=qty;else c.push({id:id,size:size,qty:qty});setCart(c);track('AddToCart',{content_ids:[p.code],content_name:p.name,value:p.price*qty,currency:'KES'});openDrawer();return true;};
// tidy cart against current stock (e.g. after stock changes)
window.fixCart=function(){var c=getCart().filter(function(i){var p=prod(i.id);return p&&(p.stock[i.size]||0)>0;});c.forEach(function(i){var mx=prod(i.id).stock[i.size];if(i.qty>mx)i.qty=mx;});setCart(c);return c;};
// ad source: remember utm tags from the ad link
try{var q=new URLSearchParams(location.search);var s=q.get('utm_content')||q.get('utm_campaign');if(s)localStorage.setItem('minsari_src',s);}catch(e){}
window.adSource=function(){try{return localStorage.getItem('minsari_src')||'';}catch(e){return '';}};
// Meta Pixel helper (no-op until Pixel is added in pixel.js)
window.track=function(ev,data){try{if(window.fbq)fbq('track',ev,data||{});}catch(e){}};
window.waLink=function(msg){return 'https://wa.me/'+M.whatsapp+'?text='+encodeURIComponent(msg);};
window.toast=function(t){var el=document.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';document.body.appendChild(el);}el.textContent=t;el.style.display='block';clearTimeout(window._tt);window._tt=setTimeout(function(){el.style.display='none';},2600);};
function updCount(){var n=getCart().reduce(function(a,i){return a+i.qty;},0);document.querySelectorAll('.cart-count').forEach(function(e){e.textContent=n;});}
var WA_SVG='<svg viewBox="0 0 32 32"><path d="M16 3C9 3 3.3 8.7 3.3 15.7c0 2.5.7 4.9 2 6.9L3 29l6.6-2.2c1.9 1.1 4.1 1.6 6.4 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1.3 1.3-3.8-.3-.4c-1.1-1.8-1.7-3.8-1.7-5.8C5.3 9.9 10.1 5.1 16 5.1s10.7 4.8 10.7 10.7S21.9 26.2 16 26.2zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';
var MSGS=['FREE DELIVERY ON COATS','PAY ON DELIVERY IN NAIROBI','WE BRING TWO SIZES TO TRY','VISIT US: STARMALL, TOM MBOYA STREET'];
var HEAD='<div class="topbar"><span id="tb">'+MSGS[0]+'</span></div>'+
'<header id="hdr"><div class="wrap"><a class="logo" href="index.html"><img src="img/logo.png" alt="Minsari"><span>MINSARI</span></a>'+
'<nav class="main">'+
 '<div class="dd"><a href="shop.html">New in <i>▾</i></a><div class="menu"><a href="shop.html">View all</a><a href="product.html?id=brown">Brown Belted Coat</a><a href="product.html?id=black">Black Belted Coat</a><a href="product.html?id=shorts">Pleated Shorts</a></div></div>'+
 '<div class="dd"><a href="shop.html?cat=coats">Coats <i>▾</i></a><div class="menu"><a href="shop.html?cat=coats">All coats</a><a href="shop.html?cat=teddy">Teddy coats</a><a href="shop.html?cat=belted">Belted coats</a></div></div>'+
 '<a href="shop.html?cat=shorts">Shorts</a><a href="index.html#story">Our story</a><a href="policies.html#contact">Contact</a></nav>'+
'<div class="icons"><a class="cart-ico" href="#" onclick="openDrawer();return false;">BAG <b class="cart-count">0</b></a><button class="burger" aria-label="Menu" onclick="document.querySelector(\'nav.main\').classList.toggle(\'open\')">☰</button></div></div></header>'+
'<div class="scrim" onclick="closeDrawer()"></div><aside class="drawer" aria-label="Your bag"><div class="dh"><b>YOUR BAG</b><button onclick="closeDrawer()" aria-label="Close">✕</button></div><div class="di" id="di"></div><div class="df"><div class="tot big"><span>Subtotal</span><span id="dsub"></span></div><p style="font-size:12px;color:#777;margin:4px 0 12px">Coats delivered free. Shorts delivery calculated at checkout.</p><a class="btn" style="width:100%" href="checkout.html">Checkout</a><button class="btn light" style="width:100%;margin-top:8px" onclick="closeDrawer()">Continue shopping</button></div></aside>';
window.renderDrawer=function(){var c=getCart(),sub=0,el=document.getElementById('di');if(!el)return;
 el.innerHTML=c.length?c.map(function(i,k){var p=prod(i.id);sub+=p.price*i.qty;return '<div class="sum-item"><img src="img/'+p.imgs[0]+'.jpg" alt=""><div><b>'+p.name+'</b><br><span style="color:#777">'+i.size+'</span><div class="qty sm"><button data-k="'+k+'" data-d="-1">−</button><span>'+i.qty+'</span><button data-k="'+k+'" data-d="1">+</button></div></div><div>'+KSh(p.price*i.qty)+'</div></div>';}).join(''):'<p style="color:#777;padding:20px 0">Your bag is empty.</p>';
 document.getElementById('dsub').textContent=KSh(sub);
 el.querySelectorAll('button[data-k]').forEach(function(b){b.onclick=function(){changeQty(+b.dataset.k,+b.dataset.d);renderDrawer();};});};
window.changeQty=function(k,d){var c=getCart(),i=c[k];if(!i)return;var mx=prod(i.id).stock[i.size]||0;i.qty+=d;if(i.qty>mx){i.qty=mx;toast('Only '+mx+' available in '+i.size+'.');}if(i.qty<=0)c.splice(k,1);setCart(c);};
window.openDrawer=function(){renderDrawer();document.body.classList.add('dopen');};
window.closeDrawer=function(){document.body.classList.remove('dopen');};
var FOOT='<footer><div class="wrap"><div class="cols">'+
'<div><h4>MINSARI FASHION</h4><p>Premium women\'s coats and statement pieces, delivered in Nairobi and across Kenya.</p></div>'+
'<div><h4>SHOP</h4><p><a href="shop.html">Shop all</a><br><a href="product.html?id=camel">Camel Teddy Coat</a><br><a href="product.html?id=cream">Cream Teddy Coat</a><br><a href="product.html?id=brown">Brown Belted Coat</a><br><a href="product.html?id=black">Black Belted Coat</a><br><a href="product.html?id=shorts">Pleated Shorts</a></p></div>'+
'<div><h4>HELP</h4><p><a href="policies.html#shipping">Shipping & delivery</a><br><a href="policies.html#returns">Returns & exchanges</a><br><a href="policies.html#sizes">Size guide</a><br><a href="policies.html#privacy">Privacy</a></p></div>'+
'<div id="contact"><h4>VISIT / CONTACT</h4><p>Starmall, 2nd floor, shop B8<br>Tom Mboya Street, Nairobi CBD<br>Mon–Sat 9am–7pm, closed Sundays<br><a href="https://wa.me/'+M.whatsapp+'">WhatsApp +254 110 989 983</a><br><a href="mailto:minsarifashion@gmail.com">minsarifashion@gmail.com</a><br><a href="https://instagram.com/minsarifashion">Instagram @minsarifashion</a></p></div>'+
'</div><div class="copy">© 2026 Minsari Fashion · Nairobi, Kenya</div></div></footer>'+
'<a class="wa-float" aria-label="WhatsApp us" href="'+waLink('Hi Minsari, I have a question.')+'" target="_blank">'+WA_SVG+'</a>';
document.addEventListener('DOMContentLoaded',function(){
 var h=document.getElementById('site-head');if(h)h.innerHTML=HEAD;
 var f=document.getElementById('site-foot');if(f)f.innerHTML=FOOT;
 fixCart();updCount();
 // rotating announcement bar
 var ti=0,tb=document.getElementById('tb');setInterval(function(){if(!tb)return;tb.classList.add('out');setTimeout(function(){ti=(ti+1)%MSGS.length;tb.textContent=MSGS[ti];tb.classList.remove('out');},400);},3500);
 // header shadow + shrink on scroll
 var hd=document.getElementById('hdr');window.addEventListener('scroll',function(){if(hd)hd.classList.toggle('scrolled',window.scrollY>40);},{passive:true});
 // reveal on scroll
 window.reveal=function(){var els=document.querySelectorAll('.rv:not(.in)');if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');});return;}
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12});els.forEach(function(e){io.observe(e);});};
 setTimeout(reveal,50);
 // VVIP list popup: once per visitor, after 12s, not on checkout
 var seen=false;try{seen=localStorage.getItem('minsari_vvip');}catch(e){}
 if(!seen&&!/checkout/.test(location.pathname))setTimeout(showVVIP,12000);
});
function showVVIP(){try{localStorage.setItem('minsari_vvip','1');}catch(e){}
 var d=document.createElement('div');d.className='modal';d.innerHTML='<div class="mbox"><img src="img/vvip.jpg" alt=""><div class="mc"><button class="mx" aria-label="Close">✕</button><div class="eyebrow">Minsari insiders</div><h3>JOIN THE VVIP LIST</h3><p>Be first to hear about new coats, restocks of your size and private offers.</p><label class="f"><span>Full name</span><input id="vn"></label><label class="f"><span>Phone (WhatsApp)</span><input id="vp" type="tel" placeholder="07XX XXX XXX"></label><label class="f"><span>Your size (optional)</span><select id="vs"><option></option><option>S</option><option>M</option><option>L</option><option>XL</option></select></label><button class="btn" style="width:100%" id="vj">Join the VVIP list</button><button class="lnk" id="vno">No thanks</button></div></div>';
 document.body.appendChild(d);setTimeout(function(){d.classList.add('show');},20);
 function close(){d.classList.remove('show');setTimeout(function(){d.remove();},300);}
 d.querySelector('.mx').onclick=close;d.querySelector('#vno').onclick=close;d.onclick=function(e){if(e.target===d)close();};
 d.querySelector('#vj').onclick=function(){var n=d.querySelector('#vn').value.trim(),p=d.querySelector('#vp').value.trim();if(!n||!p){toast('Please add your name and phone');return;}
  track('CompleteRegistration',{content_name:'VVIP list'});window.open(waLink('Hi Minsari, please add me to the VVIP list.\nName: '+n+'\nPhone: '+p+(d.querySelector('#vs').value?'\nSize: '+d.querySelector('#vs').value:'')),'_blank');close();};}
window.showVVIP=showVVIP;
window.SIZE_TABLES={
coat:'<table class="size"><tr><th>Size</th><th>UK</th><th>EU</th><th>Chest width</th><th>Shoulder</th><th>Sleeve</th><th>Length</th></tr><tr><td>S</td><td>8</td><td>36</td><td>43.3</td><td>20.9</td><td>22.0</td><td>46.7</td></tr><tr><td>M</td><td>10</td><td>38</td><td>44.9</td><td>21.3</td><td>22.4</td><td>47.0</td></tr><tr><td>L</td><td>12</td><td>40</td><td>46.5</td><td>21.7</td><td>22.8</td><td>47.4</td></tr><tr><td>XL</td><td>14</td><td>42</td><td>48.0</td><td>22.0</td><td>23.0</td><td>47.8</td></tr></table><p style="font-size:12px;color:#777;margin-top:6px">Garment measurements in inches. Relaxed fit. Not sure? In Nairobi we bring two sizes to try.</p>',
shorts:'<table class="size"><tr><th>Size</th><th>Kenyan</th><th>UK</th><th>Waist</th><th>Hip</th><th>Length</th></tr><tr><td>S</td><td>28</td><td>8</td><td>26.8</td><td>36.6</td><td>15.9</td></tr><tr><td>M</td><td>30</td><td>10</td><td>28.3</td><td>38.2</td><td>16.3</td></tr><tr><td>L</td><td>32</td><td>12</td><td>30.7</td><td>40.6</td><td>16.7</td></tr><tr><td>XL</td><td>34</td><td>14</td><td>33.1</td><td>42.9</td><td>17.1</td></tr></table><p style="font-size:12px;color:#777;margin-top:6px">Measurements in inches. Between sizes? The tie belt adjusts the waist.</p>'};
})();
window.pcardHTML=function(p){var left=Object.values(p.stock).reduce(function(a,b){return a+b;},0);
 var badge=left===0?'<span class="badge">SOLD OUT</span>':(left<=3?'<span class="badge red">ONLY '+left+' LEFT</span>':'');
 return '<a class="pcard rv" href="product.html?id='+p.id+'"><div class="imgb">'+badge+'<img src="img/'+p.imgs[0]+'.jpg" alt="'+p.name+'" loading="lazy">'+(p.imgs[1]?'<img class="alt" src="img/'+p.imgs[1]+'.jpg" alt="" loading="lazy">':'')+'<span class="qa">VIEW & CHOOSE SIZE</span></div><div class="n">'+p.name+'</div><div class="c">'+p.code+'</div><div class="p">'+KSh(p.price)+'</div>'+(p.type==='coat'?'<div class="tag">Free delivery</div>':'')+'</a>';};
window.makeTrack=function(el){var w=el.closest('.rowwrap');if(!w)return;w.querySelectorAll('.narrow').forEach(function(b){b.onclick=function(){el.scrollBy({left:(b.classList.contains('l')?-1:1)*el.clientWidth*0.8,behavior:'smooth'});};});};
