(function(){
var KEY='farkiya_cart_v2';
function menu(){return window.FARKIYA_MENU||[]}
function find(s){return menu().find(function(x){return x.slug===s})}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function save(c){try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}}
function isObj(it){return typeof it.price==='object'}
function variants(it){return isObj(it)?Object.keys(it.price):[null]}
function unit(it,v){return isObj(it)?Number(it.price[v]):Number(it.price)}
function k(s,v){return s+'|'+(v||'')}
function a(x){return String(x).replace(/"/g,'&quot;')}

function items(){
  var c=load(),out=[];
  Object.keys(c).forEach(function(key){
    var e=c[key],it=find(e.slug);
    if(!it||!(e.qty>0))return;
    var p=unit(it,e.variant);
    if(!(p>0))return;
    out.push({key:key,slug:e.slug,variant:e.variant||null,qty:e.qty,
      name:it.name+(e.variant?' ('+e.variant+')':''),price:p,sub:p*e.qty});
  });
  return out;
}
function count(){return items().reduce(function(n,i){return n+i.qty},0)}
function total(){return items().reduce(function(n,i){return n+i.sub},0)}
function clear(){save({});refresh()}

function change(s,v,d){
  var it=find(s);if(!it)return;
  if(isObj(it)){if(!v)v=it.price.Full!==undefined?'Full':Object.keys(it.price)[0]}else v=null;
  var c=load(),key=k(s,v),q=((c[key]&&c[key].qty)||0)+d;
  if(q>30)q=30;
  if(q<=0)delete c[key];else c[key]={slug:s,variant:v,qty:q};
  save(c);refresh();
}

function drawCtl(el){
  var s=el.getAttribute('data-cart-slug'),it=find(s);if(!it)return;
  var c=load(),h='';
  variants(it).forEach(function(v){
    var q=(c[k(s,v)]&&c[k(s,v)].qty)||0;
    var at=' data-slug="'+a(s)+'"'+(v?' data-v="'+a(v)+'"':'');
    if(q>0){
      h+='<div class="fcx-row">'+(v?'<span class="fcx-v">'+v+'</span>':'')+
        '<button class="fcx-b" data-fcx="dec"'+at+'>−</button><span class="fcx-q">'+q+
        '</span><button class="fcx-b" data-fcx="inc"'+at+'>+</button></div>';
    }else{
      h+='<div class="fcx-row"><button class="fcx-add" data-fcx="inc"'+at+'>'+
        (v?'+ '+v+' ₹'+it.price[v]:'+ Add')+'</button></div>';
    }
  });
  el.innerHTML=h;
}

function refresh(){
  var n=count();
  document.querySelectorAll('[data-cart-count]').forEach(function(b){
    b.textContent=n>0?n:'';b.style.display=n>0?'':'none';
  });
  document.querySelectorAll('.fc-ctl[data-cart-slug]').forEach(drawCtl);
  document.dispatchEvent(new Event('fcart:change'));
}

document.addEventListener('click',function(e){
  var ctl=e.target.closest('.fc-ctl');
  if(ctl){e.preventDefault();e.stopPropagation()}
  var b=e.target.closest('[data-fcx]');
  if(!b)return;
  e.preventDefault();e.stopPropagation();
  change(b.getAttribute('data-slug'),b.getAttribute('data-v'),b.getAttribute('data-fcx')==='inc'?1:-1);
},true);

var st=document.createElement('style');
st.textContent='.fcx-row{display:flex;align-items:center;gap:8px;margin-top:8px}'+
'.fcx-v{font-size:12px;color:#e6bd70;min-width:38px;font-weight:600}'+
'.fcx-add{flex:1;border:1px solid #e6bd70;background:transparent;color:#e6bd70;border-radius:10px;padding:7px 10px;font-weight:700;font-size:13px;cursor:pointer}'+
'.fcx-b{width:32px;height:32px;border-radius:10px;border:0;background:#e6bd70;color:#111;font-size:18px;font-weight:800;cursor:pointer}'+
'.fcx-q{min-width:22px;text-align:center;font-weight:700}';
document.head.appendChild(st);

/* Cart ke bagal me "Sign in" / customer ka naam */
function injectAccount(){
  var cl=document.querySelector('.cart-link[href="cart.html"]');
  if(!cl||document.querySelector('[data-acc]'))return;
  var n='';
  try{n=localStorage.getItem('farkiya_cust_name')||''}catch(e){}
  var acc=document.createElement('a');
  acc.className='cart-link';
  acc.setAttribute('data-acc','1');
  acc.href='account.html';
  acc.style.fontSize='.85em';
  acc.textContent=n?'👤 '+n.split(' ')[0].slice(0,10):'👤 Sign in';
  var w=document.createElement('span');
  w.style.cssText='display:flex;align-items:center;gap:14px';
  cl.parentNode.insertBefore(w,cl);
  w.appendChild(acc);
  w.appendChild(cl);
}

window.addEventListener('storage',refresh);
window.FCart={add:function(s,v){change(s,v,1)},change:change,items:items,count:count,total:total,clear:clear,refresh:refresh};
function start(){injectAccount();refresh()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
