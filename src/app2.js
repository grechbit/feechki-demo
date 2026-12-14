(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* меню */
var navw=document.getElementById('navw'),tog=document.getElementById('tog'),panel=document.getElementById('panel');
function setMenu(o){navw.classList.toggle('open',o);tog.setAttribute('aria-expanded',o);tog.setAttribute('aria-label',o?'Закрити меню':'Відкрити меню');panel.setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':''}
tog.addEventListener('click',function(){setMenu(!navw.classList.contains('open'))});
panel.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

/* активний пункт меню */
var links=[].slice.call(document.querySelectorAll('.links a'));
var secIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s)secIO.observe(s)});

/* фільтри */
var chips=document.querySelectorAll('.chip'),cards=document.querySelectorAll('.card');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;
 cards.forEach(function(k){k.hidden=!(f==='all'||k.dataset.cat.split(' ').indexOf(f)>=0)})})});

/* поява секцій */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rise').forEach(function(el){io.observe(el)});

/* слоган по словах */
var tl=document.getElementById('tagline');
if(tl){(function split(node){[].slice.call(node.childNodes).forEach(function(n){
  if(n.nodeType===3){var f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p))}else{var s=document.createElement('span');s.className='w'+(node.classList&&node.classList.contains('r')?' r':'');s.textContent=p;f.appendChild(s)}});n.parentNode.replaceChild(f,n)}
  else if(n.nodeType===1&&n.tagName!=='BR')split(n)})})(tl);
 var words=[].slice.call(tl.querySelectorAll('.w'));
 if(reduce){words.forEach(function(w){w.classList.add('on')})}else{
  var tick=false;function upd(){tick=false;var line=window.innerHeight*0.72;words.forEach(function(w){if(w.getBoundingClientRect().top<line)w.classList.add('on')})}
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();}
}

/* 3D */
var T=window.THREE,F=window.Flora;if(!T||!F)return;
var ok=true;try{var tc=document.createElement('canvas');ok=!!(tc.getContext('webgl')||tc.getContext('experimental-webgl'))}catch(e){ok=false}
if(!ok)return;

var off=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});off.setPixelRatio(1);F.setup(off);
function snap(obj,size,cam){off.setSize(size,size);var s=F.scene();s.add(F.linearize(obj));off.render(s,cam);var u=off.domElement.toDataURL('image/png');s.traverse(function(m){if(m.geometry)m.geometry.dispose()});return u}
function bCam(){var c=new T.PerspectiveCamera(32,1,0.1,50);c.position.set(0,1.5,8.2);c.lookAt(0,-0.15,0);return c}
var jobs=[];
document.querySelectorAll('img[data-flower]').forEach(function(img){jobs.push(function(){var o={};if(img.dataset.base){o.base=img.dataset.base;o.tip=img.dataset.tip;if(img.dataset.edge)o.edge=img.dataset.edge}
 var k=img.dataset.flower,w=new T.Group(),c=new T.PerspectiveCamera(30,1,0.1,50);
 if(k==='leaves'){for(var i=0;i<5;i++){var l=F.leaf({seed:i*7+1,h:1.4,w:0.46});var q=new T.Group();q.add(l);l.rotation.x=0.35;q.rotation.z=-1.1+i*0.55;w.add(q)}w.position.y=-0.7;c.position.set(0,0,5.2)}
 else{var f=F[k](o);w.add(f);f.position.y=-0.25;w.rotation.x=k==='rose'?1.35:1.1;c.position.set(0,0,5.3)}
 c.lookAt(0,0,0);
 img.src=snap(w,420,c);img.classList.add('ready')})});
document.querySelectorAll('img[data-set]').forEach(function(img){jobs.push(function(){var b=F.bouquet(F.sets[img.dataset.set],{seed:img.dataset.set.length*13+3});b.rotation.x=0.16;b.rotation.y=+(img.dataset.ry||0);img.src=snap(b,520,bCam());img.classList.add('ready')})});
function run(){var j=jobs.shift();if(!j)return;try{j()}catch(e){console.error('job',e)}setTimeout(run,20)}
setTimeout(run,200);

})();
