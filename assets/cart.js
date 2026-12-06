(function(){
var KEY='farkiya_cart_v1';
var MENU=window.FARKIYA_MENU||[],BY={};
MENU.forEach(function(x){BY[x.slug]=x});
var cart=load(),sheet=null;
function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');return o&&typeof o==='object'?o:{}}catch(e){return{}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function key(s,v){return s+'|'+(v||'')}
function isVar(i){return typeof i.price==='object'}
function unit(i,v){return isVar(i)?i.price[v]:i.price}
function qty(s,v){return cart[key(s,v)]||0}
function qtyAll(i){return isVar(i)?qty(i.slug,'Half')+qty(i.slug,'Full'):qty(i.slug,'')}
function setQty(s,v,n){var k=key(s,v);if(n<=0)delete cart[k];else cart[k]=Math.min(n,99);save();refresh()}
function lines(){var out=[];Object.keys(cart).forEach(function(k){var p=k.split('|'),i=BY[p[0]];if(!i)return;var u=unit(i,p[1]);if(typeof u!=='number')return;out.push({i:i,v:p[1],q:cart[k],u:u})});return out}
function totals(){var c=0,t=0;lines().forEach(function(l){c+=l.q;t+=l.q*l.u});return{count:c,total:t}}
function label(l){return l.i.name+(l.v?' ('+l.v+')':'')}
function stepper(s,v,n){return'<div class="fc-step"><button data-act="dec" data-slug="'+s+'" data-v="'+v+'" aria-label="Remove one">\u2212</button><b>'+n+'</b><button data-act="inc" data-slug="'+s+'" data-v="'+v+'" aria-label="Add one">+</button></div>'}
function row(i,v){var n=qty(i.slug,v);return'<div class="fc-row"><span>'+v+' \u00b7 \u20b9'+unit(i,v)+'</span>'+(n?stepper(i.slug,v,n):'<button class="fc-add sm" data-act="inc" data-slug="'+i.slug+'" data-v="'+v+'">ADD +</button>')+'</div>'}
function ctlHTML(i,mode){
if(isVar(i)){
if(mode==='detail')return row(i,'Half')+row(i,'Full');
var a=qtyAll(i);
return'<button class="fc-add" data-act="pick" data-slug="'+i.slug+'">'+(a?'In cart ('+a+') \u00b7 Edit':'SELECT +')+'</button>';
}
var n=qty(i.slug,'');
if(!n)return'<button class="fc-add" data-act="inc" data-slug="'+i.slug+'" data-v="">'+(mode==='detail'?'ADD TO CART':'ADD +')+'</button>';
return stepper(i.slug,'',n);
}
var bar,ov,panel;
function build(){
var st=document.createElement('style');
st.textContent='.fc-ctl{margin-top:10px}.fc-add{width:100%;border:1px solid #f2d394;background:linear-gradient(135deg,#f4d99e,#c99a4c);color:#15130e;border-radius:10px;padding:9px 10px;font-weight:900;font-size:12px;letter-spacing:.5px;cursor:pointer;font-family:inherit}.fc-add.sm{width:auto;padding:8px 18px}.fc-ctl.detail .fc-add{padding:15px;font-size:14px;border-radius:999px}.fc-step{display:flex;align-items:center;justify-content:space-between;border:1px solid #e6bd70;border-radius:10px;overflow:hidden;background:#151a15}.fc-step button{width:42px;height:36px;background:#1d241d;color:#e6bd70;border:0;font-size:20px;font-weight:900;cursor:pointer;font-family:inherit}.fc-step b{flex:1;text-align:center;color:#fff7e8;font-size:15px}.fc-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;color:#fff7e8;font-weight:700}.fc-row .fc-step{min-width:132px}#fc-bar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:50;display:none;align-items:center;justify-content:space-between;gap:10px;border:1px solid #f2d394;background:linear-gradient(135deg,#f4d99e,#c99a4c);color:#15130e;border-radius:16px;padding:15px 18px;font-weight:900;font-size:14px;box-shadow:0 10px 34px #000a;cursor:pointer;font-family:inherit;max-width:560px;margin:0 auto}#fc-bar.on{display:flex}body.fc-has{padding-bottom:90px}#fc-ov{position:fixed;inset:0;z-index:60;background:#000b;display:none;align-items:flex-end;justify-content:center}#fc-ov.on{display:flex}.fc-panel{width:min(560px,100%);max-height:88vh;overflow:auto;background:#111711;border:1px solid #343c31;border-radius:22px 22px 0 0;padding:20px 18px calc(22px + env(safe-area-inset-bottom,0px));color:#fff7e8;font-family:inherit}.fc-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}.fc-head h2{font:24px Georgia,serif;color:#e6bd70;margin:0}.fc-x{background:none;border:1px solid #343c31;color:#fff7e8;width:36px;height:36px;border-radius:50%;font-size:16px;cursor:pointer}.fc-line{display:grid;grid-template-columns:1fr auto;gap:8px 12px;align-items:center;padding:12px 0;border-bottom:1px solid #2a3228}.fc-name{font-weight:700;font-size:15px}.fc-sub{color:#b9b4a6;font-size:12px;margin-top:3px}.fc-lc{display:flex;align-items:center;gap:8px}.fc-lc .fc-step{width:124px}.fc-rm{background:none;border:0;color:#d98a7a;font-size:13px;cursor:pointer;padding:6px;font-family:inherit}.fc-total{display:flex;justify-content:space-between;align-items:center;font-size:20px;font-weight:900;color:#f5d99d;margin:16px 0}.fc-go{display:flex;align-items:center;justify-content:center;border:1px solid #f2d394;background:linear-gradient(135deg,#f4d99e,#c99a4c);color:#15130e;border-radius:999px;padding:15px;font-weight:900;letter-spacing:1px;text-decoration:none;font-size:14px}.fc-clear{display:block;margin:14px auto 0;background:none;border:0;color:#b9b4a6;font-size:13px;text-decoration:underline;cursor:pointer;font-family:inherit}.fc-empty{color:#b9b4a6;text-align:center;padding:26px 0}';
document.head.appendChild(st);
bar=document.createElement('button');bar.id='fc-bar';bar.setAttribute('data-act','open');
ov=document.createElement('div');ov.id='fc-ov';
panel=document.createElement('div');panel.className='fc-panel';ov.appendChild(panel);
document.body.appendChild(bar);document.body.appendChild(ov);
}
function renderSheet(){
if(!sheet){ov.classList.remove('on');document.body.style.overflow='';return}
ov.classList.add('on');document.body.style.overflow='hidden';
if(sheet.type==='pick'){
var i=BY[sheet.slug];if(!i){sheet=null;return renderSheet()}
panel.innerHTML='<div class="fc-head"><h2>'+esc(i.name)+'</h2><button class="fc-x" data-act="close" aria-label="Close">\u2715</button></div>'+row(i,'Half')+row(i,'Full')+'<div style="height:10px"></div><button class="fc-add" data-act="close" style="padding:14px;border-radius:999px;font-size:14px">DONE</button>';
return;
}
var L=lines(),T=totals();
if(!L.length){panel.innerHTML='<div class="fc-head"><h2>Your Cart</h2><button class="fc-x" data-act="close" aria-label="Close">\u2715</button></div><div class="fc-empty">Your cart is empty.</div>';return}
var h='<div class="fc-head"><h2>Your Cart</h2><button class="fc-x" data-act="close" aria-label="Close">\u2715</button></div>';
var msg='Hello Farkiya Food Junction, I would like to order:\n';
L.forEach(function(l,n){
h+='<div class="fc-line"><div><div class="fc-name">'+esc(label(l))+'</div><div class="fc-sub">\u20b9'+l.u+' \u00d7 '+l.q+' = \u20b9'+(l.u*l.q)+'</div></div><div class="fc-lc">'+stepper(l.i.slug,l.v,l.q)+'<button class="fc-rm" data-act="rm" data-slug="'+l.i.slug+'" data-v="'+l.v+'" aria-label="Remove item">Remove</button></div></div>';
msg+=(n+1)+'. '+label(l)+' x'+l.q+' = \u20b9'+(l.u*l.q)+'\n';
});
msg+='Total: \u20b9'+T.total+'\nPlease confirm availability.';
h+='<div class="fc-total"><span>Total</span><span>\u20b9'+T.total+'</span></div>';
h+='<a class="fc-go" target="_blank" rel="noopener" href="https://wa.me/'+(window.WHATSAPP||'')+'?text='+encodeURIComponent(msg)+'">ORDER ON WHATSAPP \u2197</a>';
h+='<button class="fc-clear" data-act="clear">Clear cart</button>';
panel.innerHTML=h;
}
function refresh(){
if(!bar)return;
var els=document.querySelectorAll('[data-cart-slug]');
for(var n=0;n<els.length;n++){var i=BY[els[n].getAttribute('data-cart-slug')];if(i)els[n].innerHTML=ctlHTML(i,els[n].getAttribute('data-mode')||'card')}
var T=totals();
bar.innerHTML='<span>\ud83d\uded2 View Cart \u00b7 '+T.count+(T.count===1?' item':' items')+'</span><span>\u20b9'+T.total+'</span>';
bar.classList.toggle('on',T.count>0&&!sheet);
document.body.classList.toggle('fc-has',T.count>0);
renderSheet();
}
function init(){
build();
document.addEventListener('click',function(e){
if(e.target===ov){sheet=null;refresh();return}
var t=e.target.closest&&e.target.closest('[data-act]');if(!t)return;
e.preventDefault();e.stopPropagation();
var a=t.getAttribute('data-act'),s=t.getAttribute('data-slug'),v=t.getAttribute('data-v')||'';
if(a==='inc')setQty(s,v,qty(s,v)+1);
else if(a==='dec')setQty(s,v,qty(s,v)-1);
else if(a==='rm')setQty(s,v,0);
else if(a==='pick'){sheet={type:'pick',slug:s};refresh()}
else if(a==='open'){sheet={type:'cart'};refresh()}
else if(a==='close'){sheet=null;refresh()}
else if(a==='clear'){if(confirm('Remove all items from the cart?')){cart={};save();refresh()}}
},true);
window.addEventListener('storage',function(e){if(e.key===KEY){cart=load();refresh()}});
refresh();
}
window.FCart={refresh:refresh};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
