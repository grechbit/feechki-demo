/* Flora — процедурні 3D-квіти на three.js r128 */
(function(){
var T=window.THREE;
function C(h){return new T.Color(h)}
function rnd(seed){var s=seed||1;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}

/* пелюстка: основа в (0,0,0), довжина вздовж +Y, увігнутість до центру */
function petalGeo(w,h,cup,curl,ruffle,r){
  var g=new T.PlaneGeometry(w,h,8,12);g.translate(0,h/2,0);
  var p=g.attributes.position,col=[],ph=r()*6.28;
  for(var i=0;i<p.count;i++){
    var x=p.getX(i),y=Math.max(0,p.getY(i)),t=Math.min(1,y/h),u=x/(w/2);
    var tt=Math.min(1,t);var wf=Math.max(Math.pow(Math.sin(Math.PI*Math.min(0.999,Math.pow(tt,0.55)*0.82+0.03)),0.55),0.12);if(tt>0.82)wf*=Math.sqrt(Math.max(0,1-Math.pow((tt-0.82)/0.18,2))*0.85+0.15);
    x*=wf;
    var z=-cup*u*u*(w*0.5)*wf + curl*Math.pow(t,3)*h*0.55 + ruffle*Math.sin(u*7+ph+t*4)*t*w*0.12;
    z+= -0.12*cup*Math.sin(Math.PI*t)*h*0.3;
    p.setXYZ(i,x,y,z);
  }
  g.computeVertexNormals();return g;
}
function colorize(g,base,tip,edge){
  var p=g.attributes.position,h=0,cols=[];
  for(var i=0;i<p.count;i++)h=Math.max(h,p.getY(i));
  var cb=C(base),ct=C(tip),ce=C(edge||tip),c=new T.Color();
  for(i=0;i<p.count;i++){
    var t=Math.min(1,Math.max(0,p.getY(i)/h));c.copy(cb).lerp(ct,Math.pow(t,0.7));
    if(t>0.85)c.lerp(ce,(t-0.85)/0.15*0.6);
    cols.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(cols,3));return g;
}
var MAT={};
function mat(key,opts){
  if(!MAT[key])MAT[key]=new T.MeshStandardMaterial(Object.assign({vertexColors:true,side:T.DoubleSide,roughness:0.62,metalness:0},opts||{}));
  return MAT[key];
}
function petalMesh(w,h,cup,curl,ruffle,base,tip,edge,r){
  var g=colorize(petalGeo(w,h,cup,curl,ruffle,r),base,tip,edge);
  var m=new T.Mesh(g,mat('petal',{roughness:0.55,emissive:0x2a0610,emissiveIntensity:0.35}));m.castShadow=false;return m;
}
function place(m,a,tilt,rad,y){
  var g=new T.Group();g.add(m);m.rotation.x=tilt;g.rotation.y=a;
  g.position.set(Math.sin(a)*rad,y||0,Math.cos(a)*rad);return g;
}

var Flora={
  rose:function(o){o=o||{};var r=rnd(o.seed||7),g=new T.Group(),N=o.n||22,b=o.base||'#7a0d22',t=o.tip||'#c81d3f',e=o.edge;
    for(var i=0;i<N;i++){var k=i/N,a=i*2.399+r()*0.2,s=0.28+0.95*Math.pow(k,0.8);
      var m=petalMesh(0.8*s+0.18,0.62*s+0.16,1.25-0.6*k,0.1+1.1*Math.pow(k,2),0.12*k,b,t,e,r);
      g.add(place(m,a,0.08+1.05*Math.pow(k,1.4),0.02+0.06*k,-0.05*k));}
    var bud=new T.Mesh(new T.SphereGeometry(0.11,12,10),new T.MeshStandardMaterial({color:C(b),roughness:0.6}));bud.scale.set(1,1.5,1);bud.position.y=0.12;g.add(bud);
    return g;},
  peony:function(o){o=o||{};var r=rnd(o.seed||3),g=new T.Group(),b=o.base||'#d9648a',t=o.tip||'#fcd5e1',e=o.edge||'#fff2f6';
    var rings=[[10,1.0,1.2,0.08],[9,0.85,0.9,0.06],[8,0.7,0.6,0.04],[7,0.52,0.33,0.02],[5,0.36,0.15,0]];
    rings.forEach(function(R,ri){for(var k=0;k<R[0];k++){var a=k/R[0]*6.283+ri*0.4+r()*0.3;
      var m=petalMesh(0.8*R[1]+r()*0.1,0.72*R[1],0.95,0.3,0.45,b,t,e,r);g.add(place(m,a,R[2]+r()*0.15,R[3],0.02*ri));}});
    return g;},
  chrys:function(o){o=o||{};var r=rnd(o.seed||19),g=new T.Group(),b=o.base||'#d99a1e',t=o.tip||'#ffd36b',e=o.edge;
    var rings=[[30,1.0,1.45],[26,0.9,1.2],[22,0.78,0.95],[18,0.64,0.7],[14,0.5,0.45],[10,0.36,0.25]];
    rings.forEach(function(R,ri){for(var k=0;k<R[0];k++){var a=k/R[0]*6.283+ri*0.37+r()*0.08;
      var m=petalMesh(0.13*R[1]+0.03,0.78*R[1],0.9,0.25+0.2*ri/6,0.05,b,t,e,r);g.add(place(m,a,R[2]+(r()-0.5)*0.12,0.02,0.015*ri));}});
    return g;},
  tulip:function(o){o=o||{};var r=rnd(o.seed||5),g=new T.Group(),b=o.base||'#c23a5a',t=o.tip||'#f27a98';
    for(var k=0;k<6;k++){var a=k/6*6.283+(k%2?0.5:0),inner=k%2;
      var m=petalMesh(0.5,1.05-inner*0.08,1.05,-0.12,0.02,b,t,o.edge,r);g.add(place(m,a,0.1+inner*0.03,0.08-inner*0.03,0));}
    return g;},
  daisy:function(o){o=o||{};var r=rnd(o.seed||11),g=new T.Group(),N=o.n||20;
    for(var k=0;k<N;k++){var a=k/N*6.283+r()*0.1;var m=petalMesh(0.13,0.62,0.4,-0.15,0,o.base||'#f3eee6',o.tip||'#ffffff',null,r);g.add(place(m,a,1.4+r()*0.12,0.1,0));}
    var c=new T.Mesh(new T.SphereGeometry(0.17,16,12),new T.MeshStandardMaterial({color:C(o.center||'#f2b51c'),roughness:0.9}));c.scale.set(1,0.45,1);c.position.y=0.04;g.add(c);
    return g;},
  leaf:function(o){o=o||{};var r=rnd(o.seed||13);var m=petalMesh(o.w||0.42,o.h||1.5,0.45,0.35,0.05,o.base||'#1f4a2b',o.tip||'#4f8a4a',null,r);
    m.material=mat('leaf',{roughness:0.7,emissive:0x0f2a14,emissiveIntensity:0.6});return m;},
  stem:function(from,to,rad){var mid=from.clone().lerp(to,0.5);mid.x*=1.15;mid.z*=1.15;
    var c=new T.CatmullRomCurve3([from,mid,to]);var m=new T.Mesh(new T.TubeGeometry(c,12,rad||0.035,6,false),mat('stem',{vertexColors:false,color:C('#4a7a43'),roughness:0.7}));return m;},
  lights:function(scene){
    scene.add(new T.HemisphereLight(0xfff6ef,0xb7c9a8,0.75));
    var d=new T.DirectionalLight(0xffffff,1.15);d.position.set(3,5,4);scene.add(d);
    var f=new T.DirectionalLight(0xffd9e6,0.45);f.position.set(-4,2,-2);scene.add(f);
    scene.add(new T.AmbientLight(0xffffff,0.42));},
  wrap:function(col1,col2){var g=new T.Group();
    var pts=[];for(var i=0;i<=12;i++){var t=i/12;pts.push(new T.Vector2(0.1+1.3*Math.pow(t,1.2),-2.3+2.15*t));}
    var lat=new T.LatheGeometry(pts,48);
    var pa=lat.attributes.position;for(i=0;i<pa.count;i++){var y=pa.getY(i),x=pa.getX(i),z=pa.getZ(i),ang=Math.atan2(x,z);pa.setY(i,y+Math.sin(ang*5)*0.08*(y+2.3)/2.3);}
    lat.computeVertexNormals();
    var m1=new T.Mesh(lat,new T.MeshStandardMaterial({color:C(col1||'#b4835a'),side:T.DoubleSide,roughness:0.95}));
    var lat2=lat.clone();lat2.scale(0.9,1,0.9);lat2.translate(0,0.08,0);
    var m2=new T.Mesh(lat2,new T.MeshStandardMaterial({color:C(col2||'#f1c4cf'),side:T.DoubleSide,roughness:0.9}));
    g.add(m1,m2);
    var rib=new T.Mesh(new T.TorusGeometry(0.47,0.06,10,40),new T.MeshStandardMaterial({color:C('#e2577f'),roughness:0.4}));rib.rotation.x=Math.PI/2;rib.position.y=-1.55;g.add(rib);
    var bow=new T.Mesh(new T.TorusGeometry(0.2,0.05,8,24),rib.material);bow.position.set(0,-1.55,0.5);bow.scale.set(1.4,0.8,1);g.add(bow);
    var bow2=bow.clone();bow2.position.x=0.25;bow2.rotation.z=0.6;g.add(bow2);bow.position.x=-0.25;bow.rotation.z=-0.6;
    return g;},
  /* букет: heads = [{type,opts},...] */
  bouquet:function(heads,o){o=o||{};var r=rnd(o.seed||17),g=new T.Group(),n=heads.length,R=o.R||1.0;
    var base=new T.Vector3(0,-1.2,0);
    for(var i=0;i<n;i++){
      var k=(i+0.5)/n,phi=Math.acos(1-k*(o.spread||0.8)),th=i*2.399;
      var dir=new T.Vector3(Math.sin(phi)*Math.cos(th),Math.cos(phi),Math.sin(phi)*Math.sin(th));
      var pos=dir.clone().multiplyScalar(R);pos.y+=0.22;
      var h=Flora[heads[i].type](Object.assign({seed:i*31+7},heads[i].opts||{}));
      var s=heads[i].s||(heads[i].type==='peony'?0.66:heads[i].type==='daisy'?0.5:heads[i].type==='tulip'?0.6:0.6);
      h.scale.setScalar(s*(0.92+r()*0.16));h.position.copy(pos);
      var q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().lerp(new T.Vector3(0,1,0),0.25).normalize());h.quaternion.copy(q);
      if(heads[i].type==='tulip')h.position.y-=0.25;
      g.add(h);if(heads[i].type!=='daisy'){var cx=new T.Mesh(new T.SphereGeometry(0.14,12,10),mat('calyx',{vertexColors:false,color:C('#3f7a3c'),roughness:0.7}));cx.scale.set(1,0.8,1);h.add(cx);cx.position.y=0.02;}
      g.add(Flora.stem(pos.clone().multiplyScalar(0.92),base,0.03));
    }
    var L=o.leaves||10;for(i=0;i<L;i++){var a=i/L*6.283+r()*0.3,lf=Flora.leaf({seed:i*5+3,h:0.8+r()*0.4,w:0.38});
      var lg=new T.Group();lg.add(lf);lf.rotation.x=1.25+r()*0.25;lg.rotation.y=a;lg.position.set(Math.sin(a)*0.85,-0.05,Math.cos(a)*0.85);g.add(lg);}
    if(o.wrap!==false)g.add(Flora.wrap(o.wrap1,o.wrap2));
    return g;},
  scene:function(){var s=new T.Scene();Flora.lights(s);return s;},
  setup:function(renderer){renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=0.88;renderer.outputEncoding=T.sRGBEncoding;},
  /* гамма-корекція вершинних кольорів (sRGB→linear) */
  linearize:function(obj){obj.traverse(function(m){if(m.isMesh&&m.geometry.attributes.color&&!m.geometry.userData.lin){var c=m.geometry.attributes.color;for(var i=0;i<c.array.length;i++)c.array[i]=Math.pow(c.array[i],2.2);m.geometry.userData.lin=1;c.needsUpdate=true;}
    if(m.isMesh&&m.material&&m.material.color&&!m.material.userData.lin){m.material.color.convertSRGBToLinear();m.material.userData.lin=1;}});return obj;}
};

/* набори букетів */
var R=function(b,t,e){return {type:'rose',opts:{base:b,tip:t,edge:e}}},P=function(b,t,e){return {type:'peony',opts:{base:b,tip:t,edge:e}}},
    Tu=function(b,t){return {type:'tulip',opts:{base:b,tip:t}}},D=function(c){return {type:'daisy',opts:{center:c}}};
Flora.sets={
  hero:[P('#c4426e','#f39ab4','#fbd2de'),R('#a8183e','#e9557a'),P('#d24f35','#fb9a7e','#ffc6b3'),R('#bf4a70','#f59cb5'),D(),Tu('#d93c63','#ff9bb3'),R('#9c1234','#e23a5e'),D(),P('#d76a8e','#f9bccd'),Tu('#f0a12f','#ffd66e'),R('#d9c7b4','#f7efe4')],
  red:[R('#5e0718','#c8183b'),R('#650a1c','#d0203f'),R('#5a0616','#c2163a'),R('#6e0b20','#d82445'),R('#5e0718','#cc1a3d'),R('#660a1d','#c8183b'),R('#5e0718','#d41f40'),R('#5e0718','#c8183b'),R('#6e0b20','#ca1c3e')],
  pink:[R('#b63a62','#f08fab'),R('#ad3159','#ec85a3'),R('#bf4a70','#f59cb5'),R('#ad3159','#ee8eaa'),R('#b63a62','#f4a1b8'),R('#b0365e','#ef90ab'),R('#bf4a70','#f59cb5'),R('#ad3159','#ec85a3'),R('#b63a62','#f08fab')],
  peony:[P('#c4426e','#f39ab4','#fbd2de'),P('#cc5079','#f5a6bd','#fcd9e3'),P('#b9395f','#ee8eab','#f9c7d6'),P('#c4426e','#f39ab4','#fbd2de'),P('#d76a8e','#f9bccd','#fde4eb'),R('#e3d3c8','#fbf3ec')],
  tulips:[Tu('#d93c63','#ff9bb3'),Tu('#f0a12f','#ffd66e'),Tu('#e4507a','#ffc2d1'),Tu('#f7f0e6','#ffffff'),Tu('#d93c63','#ff9bb3'),Tu('#f0a12f','#ffd66e'),Tu('#e4507a','#ffc2d1'),Tu('#f7f0e6','#ffffff'),Tu('#d93c63','#ff9bb3'),Tu('#f0a12f','#ffd66e')],
  mix:[P('#c4426e','#f39ab4'),R('#bf4a70','#f59cb5'),D(),Tu('#d93c63','#ff9bb3'),R('#a8183e','#e9557a'),D(),P('#d24f35','#fb9a7e'),D(),Tu('#f0a12f','#ffd66e')],
  field:[D(),D('#e8a316'),D(),{type:'tulip',s:0.38,opts:{base:'#f0a12f',tip:'#ffd66e'}},D(),D('#e8a316'),D(),{type:'tulip',s:0.38,opts:{base:'#7b5cc4',tip:'#b9a3ef'}},D(),D()],
  white:[R('#d9c7b4','#f7efe4'),P('#dccbb9','#f8f1e7','#fffaf3'),R('#d2bfac','#f4ebdf'),D(),P('#dfcfbd','#faf3ea'),R('#d9c7b4','#f7efe4'),D(),R('#d2bfac','#f4ebdf')],
  coral:[P('#d24f35','#fb9a7e','#ffc6b3'),R('#d8604a','#fca48a'),P('#dc5a3f','#fda386','#ffcbb8'),R('#e07a5c','#ffb497'),P('#d24f35','#fb9a7e'),R('#d8604a','#fca48a'),D()]
};
window.Flora=Flora;
})();
