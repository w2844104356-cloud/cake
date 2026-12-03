import{a as le,b as ve,c as H,d as ce,e as ye,f as we,g as L,h as B,i as oe,j as F,k as be,l as Me,m as ae,n as Se,o as Te,p as Ae,q as de}from"./part-DEMEGGGE.js";function Pe(d,v,g){let M={alpha:!0,antialias:!g,powerPreference:"high-performance",stencil:!1},e=d.getContext("webgl2",M)||d.getContext("webgl",M);if(!e)throw Error("此浏览器无法创建 3D 画布。请在系统浏览器中打开，或启用图形加速后重试。");let k=typeof WebGL2RenderingContext!="undefined"&&e instanceof WebGL2RenderingContext,y,c=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision?"highp":"mediump",s=new WeakMap,p=new WeakMap,w=new WeakMap,P=new Set,z=1,_=new we,G=new ye;function R(n){if(s.has(n))return s.get(n);let i=e.createProgram(),a="precision "+c+` float;
`,S=[[e.VERTEX_SHADER,`attribute vec3 position,normal,color;attribute vec2 uv;uniform mat4 modelViewMatrix,projectionMatrix,modelMatrix;uniform mat3 normalMatrix;
`+n.vertexShader],[e.FRAGMENT_SHADER,n.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor.rgb=mix(12.92*gl_FragColor.rgb,1.055*pow(max(gl_FragColor.rgb,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),gl_FragColor.rgb));")]];for(let[r,l]of S){let f=e.createShader(r);e.shaderSource(f,a+l),e.compileShader(f),e.attachShader(i,f),e.deleteShader(f)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error("渲染程序初始化失败 "+e.getProgramInfoLog(i));let x=[],T={};for(let r=0;r<e.getProgramParameter(i,e.ACTIVE_ATTRIBUTES);r++){let l=e.getActiveAttrib(i,r).name;x.push([l,e.getAttribLocation(i,l)])}for(let r=0;r<e.getProgramParameter(i,e.ACTIVE_UNIFORMS);r++){let l=e.getActiveUniform(i,r).name;T[l]=e.getUniformLocation(i,l)}let A={id:i,attributes:x,locations:T};return s.set(n,A),A}function Y(n,i){let a=p.get(n);a?e.bindBuffer(i,a):(a=e.createBuffer(),p.set(n,a),e.bindBuffer(i,a),e.bufferData(i,n,e.STATIC_DRAW))}function C(n,i){var A;let a=w.get(n.geometry);a||(a=n.geometry,!y&&((A=a.index)==null?void 0:A.array)instanceof Uint32Array&&(a=a.toNonIndexed()),w.set(n.geometry,a));let b=n.material,{id:E,attributes:S,locations:x}=R(b);e.useProgram(E),_.multiplyMatrices(i.matrixWorldInverse,n.matrixWorld);for(let[r,l]of[["modelViewMatrix",_],["modelMatrix",n.matrixWorld],["projectionMatrix",i.projectionMatrix]])x[r]&&e.uniformMatrix4fv(x[r],!1,l.elements);x.normalMatrix&&e.uniformMatrix3fv(x.normalMatrix,!1,G.getNormalMatrix(_).elements);for(let r in v)x[r]&&e.uniform1f(x[r],v[r].value);let T=new Set;for(let[r,l]of S){let f=a.getAttribute(r);f&&(T.add(l),Y(f.array,e.ARRAY_BUFFER),e.enableVertexAttribArray(l),e.vertexAttribPointer(l,f.itemSize,e.FLOAT,!1,0,0))}for(let r of P)T.has(r)||e.disableVertexAttribArray(r);P=T,e.colorMask(b.colorWrite,b.colorWrite,b.colorWrite,b.colorWrite),e.depthMask(b.depthWrite),b.side===0?e.enable(e.CULL_FACE):e.disable(e.CULL_FACE),b.transparent?(e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE)):e.disable(e.BLEND),b.polygonOffset?(e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1,2)):e.disable(e.POLYGON_OFFSET_FILL),a.index?(Y(a.index.array,e.ELEMENT_ARRAY_BUFFER),e.drawElements(e.TRIANGLES,a.index.count,a.index.array instanceof Uint32Array?e.UNSIGNED_INT:e.UNSIGNED_SHORT,0)):e.drawArrays(n.isPoints?e.POINTS:e.TRIANGLES,0,Math.min(a.drawRange.count,a.attributes.position.count))}function j(){y=k||e.getExtension("OES_element_index_uint"),s=new WeakMap,p=new WeakMap,w=new WeakMap,P=new Set,e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.clearColor(0,0,0,0)}return j(),{reset:j,compile:R,setPixelRatio(n){z=n},setSize(n,i){d.width=Math.max(1,Math.round(n*z)),d.height=Math.max(1,Math.round(i*z)),e.viewport(0,0,d.width,d.height)},render(n,i){e.depthMask(!0),e.colorMask(!0,!0,!0,!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);for(let a of n)a.visible&&C(a,i)}}}var Be={};async function _e(d){let v;try{return v=new Worker(new URL("./worker.js",Be.url),{type:"module"}),await new Promise((g,M)=>{v.onmessage=e=>g(e.data),v.onerror=e=>{e.preventDefault(),M(Error(e.message))},v.postMessage(d)})}catch{let{prepare:g}=await import("./part-PUN42BTF.js");return g(d)}finally{v==null||v.terminate()}}var V=21.25,fe=`
uniform float flowX,flowZ;
float streak(float alignment){
 float t=max(0.,.5+.5*alignment);
 float t2=t*t,t4=t2*t2;
 return t4*t4*t4;
}
float wetTime(vec3 p,float route){
 if(route<0.)return 3.10*(1.+route)/${V.toFixed(2)};
 float radius=length(p.xz);
 vec2 front=vec2(flowX,flowZ);
 vec2 unit=p.xz/max(radius,.00001);
 vec2 dir=vec2(dot(unit,front),dot(unit,vec2(-flowZ,flowX)));
 float back=.5-.5*dir.x;
 vec2 right=vec2(.942755,.333487),left=vec2(.426660,-.904412);
 float channel=max(streak(dot(dir,right)),max(.79*streak(dot(dir,left)),.62*streak(dot(dir,vec2(-.912438,.409214)))));
 float top=6.60+.58*back+.16*(1.-channel);
 float shoulder=top+3.94-.94*channel+.21*back;
 float ledge=shoulder+1.72+.12*back;
 float foot=ledge+4.20-1.12*channel+.29*back;
 float t;
 if(route<=1.){
  t=mix(3.10,top,route)+max(0.,p.y-2.055)*2.8;
 }else if(route<=2.){
  t=mix(top,shoulder,route-1.);
 }else if(route<=3.){
  t=mix(shoulder,ledge,route-2.);
 }else if(route<=4.){
  t=mix(ledge,foot,route-3.);
 }else{
  // Start at the wall, then spread along the plate from the first two contact points.
  vec2 pointOnPlate=dir*radius;
  float nearSpill=14.4344+3.68*length(pointOnPlate-1.61*right);
  float sideSpill=15.210+3.68*length(pointOnPlate-1.61*left);
  t=min(foot+3.68*max(0.,radius-1.61),min(nearSpill,sideSpill));
  t+=max(0.,.054-p.y)*1.6;
 }
 return min(t/${V.toFixed(2)},.9999);
}
`;function ke({pos:d,norm:v,params:g,route:M},e){let k=new B;for(let[s,p]of[["position",d],["normal",v],["seed",g],["route",M]])k.setAttribute(s,new L(p,s==="route"?1:3));let y=new F({uniforms:e,transparent:!0,depthWrite:!1,blending:H,vertexShader:`attribute vec3 seed;attribute float route;uniform float elapsed,pixel,scaleHint,restore;
 varying float energy,hue;
 ${fe}
 void main(){
 vec3 p=position;
 float lane=floor(seed.y*4.),grain=fract(seed.y*4.);
 float transition=restore>0.?wetTime(position,route)-restore:1.;
 float travel=1.65+.49*grain+.33*step(1.17,position.y);
 float t=clamp((elapsed-seed.x+travel)/travel,0.,1.);
 if(t<=.01 || elapsed<1.5 || transition<-.009){energy=0.;hue=0.;gl_Position=vec4(3.,3.,2.,1.);gl_PointSize=1.;return;}
 float arc=0.;
 if(t<1.){
 float settle=smoothstep(.12,1.,t);
 float targetAngle=atan(p.z,p.x+.00001);
 float source=lane*1.570796+.72*seed.x+.23*sin(seed.x*1.13+lane);
 float winding=atan(sin(targetAngle-source),cos(targetAngle-source));
 arc=sin(t*3.14159);
 float twist=mix(.88,1.84,smoothstep(7.,13.,seed.x));
 float spin=source+winding*settle-twist*(1.-settle)+.07*arc*sin(lane+9.*t);
 float launchRadius=2.35+.42*sin(seed.x*.66+lane)+.38*grain;
 float rad=mix(launchRadius,length(p.xz),settle)+arc*.20;
 // Tight filaments fan out into the sampled shells; decorations arrive on high arcs.
 float lift=mix(.18,.55,smoothstep(12.,15.,seed.x));
 float flightY=mix(-.10+.15*grain,position.y,settle)+lift*arc;
 p=mix(vec3(rad*cos(spin),flightY,rad*sin(spin)),position,smoothstep(.94,1.,t));
 }
 vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;
 float front=dot(normalize(normalMatrix*normal),vec3(0.,0.,1.));
 float rim=1.-abs(front);
 float shimmer=.90+.10*sin(elapsed*1.8+seed.y*64.);
 energy=smoothstep(.01,.56,t)*(.17+.83*smoothstep(-.27,.66,front))*(.51+.49*seed.y)*shimmer;
 energy*=restore<=0.?1.:smoothstep(-.007,.009,transition);
 float flash=exp(-abs(elapsed-seed.x)*4.)+.8*exp(-abs(transition)*110.)*step(.001,restore);
 energy*=1.46+.52*rim+.52*min(2.,seed.z*.28)+flash;
 energy*=.76+.37*max(0.,dot(normalize(normal),normalize(vec3(-.51,.68,.53))));
 float pulse=.5+.5*cos(seed.x*5.6+lane-elapsed*4.9);
 energy+=arc*(.38+1.12*pulse*pulse)*smoothstep(.02,.33,t);
 hue=mix(seed.y,.17+.77*pulse,arc);
 gl_PointSize=clamp(scaleHint*(.0094+.0115*pow(seed.y,3.)+.0018*min(3.,seed.z))*pixel,.9,8.5*pixel)*(1.+.24*flash);
 if(t<=.01||elapsed<1.5||energy<.005)gl_Position=vec4(3.,3.,2.,1.);
 }`,fragmentShader:`varying float energy,hue;void main(){
 vec2 xy=gl_PointCoord-.5;float d2=4.*dot(xy,xy);if(d2>1.)discard;
 vec3 col=mix(vec3(1.,.62,.31),vec3(1.,.97,.87),smoothstep(.13,.9,hue));
 float falloff=1.-d2;
 float core=falloff*falloff*falloff,halo=.36*falloff*falloff;
 gl_FragColor=vec4(col,clamp(energy*(core+halo),0.,1.));
 }`}),c=new ae(k,y);return c.frustumCulled=!1,c.updateDrawRange=s=>{let p=0,w=M.length;for(;p<w;){let P=p+w>>>1;g[P*3]<=s+2.47?p=P+1:w=P}k.setDrawRange(0,p)},c}async function Ze(){let d=document.querySelector("#stage"),v=document.querySelector("#sky"),g=document.querySelector("#wick"),M=document.querySelector("article"),e=document.querySelector("#status"),k=new Me,y=new Te,c=new be;k.add(c),c.rotation.y=-.065;let s=Object.fromEntries(["elapsed","pixel","scaleHint","restore","light","ignition","flowX","flowZ"].map(t=>[t,{value:0}])),p=matchMedia("(pointer: coarse)").matches||innerWidth<640,w=Pe(d,s,p);performance.mark("context-ready");let z=await _e(p?44e3:158e3),_=new B;for(let[t,o]of Object.entries(z.surface))t==="index"?_.setIndex(new L(o,1)):_.setAttribute(t,new L(o,t==="kind"||t==="route"?1:3));performance.mark("geometry-ready");let G=document.createElement("div");G.className="bloom",d.before(G);let R=document.createElement("div");R.className="ember",d.after(R);let Y=new F({uniforms:s,vertexColors:!0,side:p?le:ve,vertexShader:`attribute float kind,route;varying vec3 point,nrm,tint;varying float type,arrival;uniform float restore;
 ${fe}
 void main(){
 arrival=restore<1.?wetTime(position,route):0.;
 point=position;nrm=mat3(modelMatrix)*normal;tint=color;type=kind;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`varying vec3 point,nrm,tint;varying float type,arrival;uniform float restore,light;
 void main(){
 float wet=restore>=1.?1.:restore-arrival;
 if(restore<.0001||wet<0.)discard;
 vec3 n=normalize(nrm),view=normalize(vec3(.06,.25,1.)),key=normalize(vec3(-.52,.80,.56));
 float cream=1.-step(.5,type),pearl=1.-step(.4,abs(type-4.)),metal=1.-step(.4,abs(type-3.)),fruit=1.-step(.4,abs(type-5.));
 float flower=1.-step(.4,abs(type-2.)),tray=1.-step(.4,abs(type-1.));
 float az=atan(point.z,point.x+.00001),radial=length(point.xz);
 float strokes=point.y*173.+2.25*sin(az*2.+point.y*5.)+1.25*sin(az*5.-point.y*4.);
 float broad=sin(strokes*.29+.8*sin(az*2.));
 float fine=(sin(strokes)+.26*sin(strokes*2.1))*(.65+.35*sin(az*3.+point.y*12.));
 float side=1.-smoothstep(.48,.94,abs(n.y));
 n=normalize(n+vec3(0.,cream*side*(.087*fine+.057*broad),0.));
 float spatula=sin(radial*82.+2.4*sin(az*2.+radial));
 n=normalize(n+cream*(1.-side)*.025*spatula*vec3(cos(az),0.,sin(az)));
 float ndl=dot(n,key), facing=max(0.,dot(n,view));
 float wrap=clamp((ndl+.24)/1.24,0.,1.);
 float contact=1.-.28*exp(-abs(point.y-1.174)*19.-abs(radial-1.11)*7.);
 contact-=.22*exp(-abs(point.y-.073)*22.-abs(radial-1.61)*8.);
 // Soft grounding immediately beneath each alternating fruit and piped rosette.
 float arc=sin(8.*(az-.16))*.10;
 contact-=.31*exp(-abs(point.y-2.055)*35.-65.*((radial-.816)*(radial-.816)+arc*arc));
 vec3 lit=vec3(.245,.216,.214)+vec3(.70,.635,.55)*wrap
       +vec3(.085,.105,.135)*max(0.,n.x)+vec3(.075,.062,.047)*max(0.,n.y);
 float blush=smoothstep(2.06,2.34,point.y);
 vec3 albedo=tint*mix(vec3(1.),mix(vec3(.67,.46,.49),vec3(1.14,.96,.72),blush),fruit);
 albedo*=1.+cream*(.009*broad+.007*fine)*side;
 vec3 col=albedo*lit*contact;
 float halfDot=max(0.,dot(n,normalize(key+view)));
 float rough=.5+.5*sin(az*4.+point.y*9.);
 col+=vec3(.96,.86,.74)*pow(halfDot,10.+rough*5.)*(.021*cream+.037*flower+.10*fruit+.048*tray);
 vec3 refl=reflect(-view,n);
 float softbox=smoothstep(.20,.87,dot(refl,normalize(vec3(-.65,.69,.33))));
 float rimLight=pow(1.-facing,2.5);
 col+=fruit*((.14*softbox+.045*rimLight)*vec3(1.,.42,.31)
    +.14*pow(halfDot,27.)*vec3(.96,.80,.68));
 col=mix(col,albedo*(.24+.32*wrap)+vec3(.71,.49,.26)*softbox+
   vec3(.12,.089,.053)*smoothstep(-.2,.9,refl.y),metal);
 col+=pearl*(vec3(.24,.21,.18)*softbox+rimLight*vec3(.085,.086,.12));
 col+=tray*vec3(.079,.073,.064)*softbox;
 float candleLight=light*exp(-length(point-vec3(0.,2.92,0.))*2.25);
 col+=tint*vec3(.78,.37,.105)*candleLight;
 // A narrow meniscus and a broader receding sheen follow the same arrival map.
 float meniscus=exp(-wet*185.);
 float sheen=exp(-wet*36.)*(.35+.65*pow(1.-max(dot(n,view),0.),2.));
 col+=vec3(.85,.43,.14)*meniscus+vec3(.34,.22,.13)*sheen;
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}),C=new oe(_,Y);c.add(C);let j=new F({uniforms:s,side:le,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float ignition;void main(){
  if(ignition<1. && fract(dot(floor(gl_FragCoord.xy),vec2(.75487767,.56984029)))>ignition)discard;
  gl_FragColor=vec4(0.);
 }`}),n=new B;n.setAttribute("position",_.getAttribute("position")),n.setIndex(new L(z.shell,1));let i=new oe(n,j);i.renderOrder=-1,c.add(i);let a=ke(z.dust,s);a.renderOrder=2,c.add(a);function b(){let t=p?4200:13500,o=new Float32Array(t*3),u=491;for(let q=0;q<o.length;q++)u=Math.imul(u,1664525)+1013904223>>>0,o[q]=u/4294967296;let W=new B;W.setAttribute("position",new L(o,3));let U=new F({uniforms:s,transparent:!0,depthWrite:!1,blending:H,vertexShader:`
 uniform float elapsed,restore,pixel,scaleHint;varying float opacity, warmth;
 void main(){
 vec3 s=position;float t=elapsed;float z=fract(s.y+.024*t*(.35+s.x));
 bool ring=s.x<.66;float a=s.z*6.28318+t*.09;
 float r=ring?2.04+.49*z+.26*pow(s.x/.66,4.)*sin(a*3.+z*6.):1.58+.67*z+.34*sin(s.x*42.+t*.16);
 float h=ring?.04+.105*sin(a+z*4.)+.44*pow(z,4.):z*2.88;
 if(!ring)a=7.4*z+.26*sin(z*9.+t*.13)+(s.z-.5)*(.4+1.35*s.y)+t*.12;
 vec3 p=vec3(r*cos(a),h,r*sin(a));
 // During formation, part of the orbit dust travels in three braided feeders.
 // Each filament contracts toward the active tier, then withdraws at the wick.
 float braid=(1.-smoothstep(16.7,18.1,t))*step(.52,s.x);
 float strand=floor(3.*s.z),scatter=fract(3.*s.z)-.5;
 float along=fract(s.y+t*(.30+.018*strand));
 float target=.055+1.10*smoothstep(4.8,8.6,t)+.885*smoothstep(8.45,12.6,t)
                +.16*smoothstep(14.4,16.5,t)+.58*smoothstep(16.5,17.6,t);
 float lip=2.11-.50*smoothstep(4.8,6.,t)-.51*smoothstep(8.6,10.,t)
           -.30*smoothstep(13.8,15.7,t)-.73*smoothstep(16.4,17.5,t);
 float path=t*.83+strand*2.0944+along*2.65+.13*sin(along*6.+strand);
 float envelope=sin(3.14159*along);
 float ribbon=20.*along-2.2*t+scatter*1.4;
 float radius=mix(2.68+.23*cos(t*.68+strand),lip,along)+envelope*.12*cos(ribbon)+scatter*.075;
 float altitude=mix(-.09,target,smoothstep(.05,1.,along))+envelope*(.33+.075*sin(ribbon))+scatter*.072;
 p=mix(p,vec3(radius*cos(path),altitude,radius*sin(path)),braid);
 float emerge=smoothstep(1.5,3.8,t);
 float heightGate=1.-smoothstep(max(.05,(t-3.)*.21),max(.15,(t-3.)*.21+.36),p.y);
 opacity=emerge*heightGate*(.26+.74*pow(s.z,3.))*(ring?1.18:.99)*sin(3.14159*z)*(.62+.38*sin(s.y*54.+t*.75));
 float knot=pow(.5+.5*cos(12.*along-2.6*t+strand),5.);
 opacity=mix(opacity,emerge*envelope*(.38+.85*knot)*(.55+.45*s.x),braid);
 warmth=mix(s.x,.23+.72*knot,braid);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=clamp((.008+.025*pow(s.y,7.))*scaleHint*pixel,.85,8.5*pixel);
 }`,fragmentShader:"varying float opacity,warmth;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(mix(vec3(1.,.52,.18),vec3(1.,.88,.72),warmth),opacity*(.91*exp(-3.*r*r)+.22*exp(-1.5*r*r)));}"}),D=new ae(W,U);return D.frustumCulled=!1,D.renderOrder=3,D}let E=b();c.add(E);let S=new oe(new Se(.84,1),new F({uniforms:s,transparent:!0,depthWrite:!1,blending:H,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float elapsed,ignition;void main(){
 vec2 p=(q-vec2(.5,.30))/max(.015,ignition);float t=elapsed;
 float h=p.y/(.29+.014*sin(t*6.)+.008*sin(t*10.1));
 float x=p.x-.025*h*h*sin(t*4.2)-.014*h*sin(t*6.9);
 float r=.048*pow(max(0.,sin(clamp(h,0.,1.)*3.14159)),.63)*(1.35-.95*h);
 float core=(1.-smoothstep(r*.69,r+.002,abs(x)))*step(0.,h)*step(h,1.);
 float halo=exp(-length(vec2(p.x*1.2,p.y-.093))*15.);
 vec3 c=mix(vec3(1.,.55,.15),vec3(1.,.96,.76),.5+.5*(1.-h));
 gl_FragColor=vec4(c*core+vec3(1.,.46,.10)*halo,ignition*clamp(core+.69*halo,0.,1.));}`}));S.position.set(.008,de+.196,0),S.renderOrder=4,c.add(S);let x=1,T=0,A=0,r,l,f,m=0,O=null,N=null,re=0,I=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t));function X(){r=d.clientWidth,l=d.clientHeight;let t=Math.min(devicePixelRatio||1,p?1.12:1.65,Math.sqrt(16e5/(r*l)))*Math.max(x,1/Math.min(1.65,devicePixelRatio||1));w.setPixelRatio(t),w.setSize(r,l,!1),f=Math.max(4.36,4.68*l/r);let o=r/l;Object.assign(y,{left:-f*o/2,right:f*o/2,top:f/2,bottom:-f/2,near:.1,far:40}),y.position.set(0,4.42,11),y.lookAt(0,1.37,0),y.updateProjectionMatrix(),y.updateMatrixWorld(),s.pixel.value=t,s.scaleHint.value=l/f}let ie=19.5,ne=.85,me=1.35,Z=0,h=null,$=!1;function pe(){if(!h)return;let{target:t,id:o}=h;h=null,t.hasPointerCapture(o)&&t.releasePointerCapture(o),document.body.classList.remove("dragging")}function ze(t){h||!t.isPrimary||t.button!==0||($=!1,h={id:t.pointerId,target:t.currentTarget,startX:t.clientX,startY:t.clientY,heading:Z,moved:!1},t.currentTarget.setPointerCapture(t.pointerId))}function Ee(t){if(!h||t.pointerId!==h.id)return;let o=t.clientX-h.startX,u=t.clientY-h.startY;!h.moved&&Math.hypot(o,u)<5||(h.moved=!0,$=!0,Z=h.heading+o*Ae/Math.max(300,Math.min(r*.85,720)),document.body.classList.add("dragging"))}for(let t of[d,g]){t.addEventListener("pointerdown",ze),t.addEventListener("pointermove",Ee);for(let o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,u=>{(h==null?void 0:h.id)===u.pointerId&&pe()})}function Le(t){if(m<ie||O!==null||t.detail>0&&$)return;O=m;let o=Math.PI/2+c.rotation.y;s.flowX.value=Math.cos(o),s.flowZ.value=Math.sin(o),g.hidden=!0,document.body.classList.remove("waiting"),se()}g.addEventListener("click",Le),document.querySelector("#replay").addEventListener("click",()=>{pe(),Z=0,$=!1,m=0,O=null,N=null,se()});let ue=new ce,ge=new ce;function K(t,o){return o.set(0,t,0),c.localToWorld(o),o.project(y),[(o.x+1)*r/2,(1-o.y)*l/2]}function se(){let t=O===null?-1:m-O,o=Math.max(0,Math.min(1,(t-ne)/V)),u=t-ne-V,W=I(u/2.15),U=r/l<.93,D=1-(U?.12:.09)*W;c.rotation.y=Z-.065+.034*Math.sin(Math.min(m,ie)*.31),c.scale.setScalar(D),c.position.x=U?0:-.151*f*(r/l)*W,c.position.y=U?.17*f*W:0,S.quaternion.copy(c.quaternion).invert().multiply(y.quaternion),c.updateMatrixWorld();let[q,Fe]=K(.045,ue),[Re,Ce]=K(de+.09,ge),ee=l/f*D;G.style.cssText="left:"+q+"px;top:"+Fe+"px;width:"+ee*5.26+"px;height:"+ee*1.39+"px;opacity:"+I((m-1.5)/3.5),R.style.cssText="left:"+Re+"px;top:"+Ce+"px;width:"+ee*1.12+"px;height:"+ee*1.12+"px;opacity:"+I(t/me)*(.95+.05*Math.sin(m*7)),s.elapsed.value=m,s.restore.value=o,s.ignition.value=I(t/me),s.light.value=s.ignition.value*(.96+.04*Math.sin(m*7)),i.visible=t>0&&o<1,C.visible=o>0,a.visible=m>=1.5&&o<1,E.visible=m>=1.5,S.visible=t>=0,a.visible&&a.updateDrawRange(m);let te=m>=ie&&O===null;if(g.hidden=!te,document.body.classList.toggle("waiting",te),te){let[We,xe]=K(2.8,ge),[,De]=K(2.05,ue);g.style.left=We+"px",g.style.top=xe-7+"px",g.style.height=Math.max(44,De-xe+14)+"px"}let Oe=I((u-1.45)/1.25),Ie=I((u-2.03)/1.42);M.hidden=u<1.45,M.style.setProperty("--title",Oe),M.style.setProperty("--caption",Ie),document.body.dataset.phase=t<0?te?"waiting":m<1.5?"night":m<8.5?"foundation":m<12.5?"upper":m<17.5?"decoration":"settling":t<ne?"ignition":u<0?"material":u<2.15?"moving":"greeting",w.render([i,C,a,E,S],y)}let Q=!1;function he(t){if(!(document.hidden||Q)){if(N!==null){let o=(t-N)/1e3;if(m+=o,o<.25&&(T+=o,A++),A>=36){let u=p?.68:.76;T/A>1/29&&x>u&&(x=Math.max(u,x-.1),X()),T=0,A=0}}N=t,se(),re=requestAnimationFrame(he)}}function J(){cancelAnimationFrame(re),N=null,!Q&&!document.hidden&&(re=requestAnimationFrame(he))}d.addEventListener("webglcontextlost",t=>{t.preventDefault(),Q=!0,J(),e.textContent="正在恢复三维画面…"}),d.addEventListener("webglcontextrestored",()=>{w.reset(),X(),Q=!1,e.textContent="",J()}),document.addEventListener("visibilitychange",J),addEventListener("resize",X),X();for(let t of[a,E,C,i,S])w.compile(t.material);performance.mark("shaders-ready"),J()}export{Ze as start};
