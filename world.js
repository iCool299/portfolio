/* The 3D world: retro TVs in deep blue space. Text and the film window are in page.js, content in projects.js.
   Stops of the camera: 0 home, 1-5 types of work, 6 about, 7 contact. */
(()=>{
const Q=s=>document.querySelector(s),T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cv=Q('#gl');let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'})}catch(e){document.body.className='';return}document.body.classList.add('on');
R.autoClear=true;R.toneMapping=T.NoToneMapping;R.outputColorSpace=T.LinearSRGBColorSpace;
/* the palette: every colour in the scene comes from here or from the sky and planet below */
const C={night:'#040a1c',violet:'#1540e6',lime:'#2fb4f5',pink:'#0f5cff',blue:'#0a1c5e',white:'#d9e6fb',mint:'#5fd4ff',glow:'#8fe3ff'};
const INK=[C.glow,'#ffffff',C.mint,'#6aa8ff','#ffffff'];
const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,400);
const NOISE=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 L(vec3 c){return pow(c,vec3(2.2));}`;
/* full-screen passes */
const quad=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);qs.add(quad);quad.frustumCulled=false;
const pass=(m,t)=>{quad.material=m;R.setRenderTarget(t);R.render(qs,qc)};
const pm=(f,u)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;'+f});
/* sky, painted once into a texture */
const sky=new T.WebGLRenderTarget(2048,1024,{type:T.HalfFloatType,depthBuffer:false,wrapS:T.RepeatWrapping});
pass(pm(NOISE+`void main(){float a=(u.x-.5)*6.28318,b=(u.y-.5)*3.14159;vec3 d=vec3(sin(a)*cos(b),sin(b),-cos(a)*cos(b));
vec3 q=d*2.1+vec3(0,3,1);float w=fb(q*1.3),n=fb(q+vec3(w*2.2,w*1.1,0.)),m=fb(q*2.2+n*2.);
vec3 c=mix(L(vec3(.01,.022,.07)),L(vec3(.03,.075,.22)),smoothstep(.3,.62,n));c=mix(c,L(vec3(.07,.21,.58)),smoothstep(.46,.74,n)*smoothstep(.25,.65,m));c+=L(vec3(.2,.5,.95))*pow(smoothstep(.5,.85,n*.6+m*.5),2.)*.4;
vec3 g=d*210.;float s=h3(floor(g));c+=step(.9985,s)*smoothstep(.45,.0,length(fract(g)-.5))*2.;gl_FragColor=vec4(c,1.);}`,{}),sky);
const dome=new T.Mesh(new T.SphereGeometry(300,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{m:{value:sky.texture}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D m;varying vec3 d;void main(){vec3 n=normalize(d);gl_FragColor=vec4(textureLod(m,vec2(atan(n.x,-n.z)/6.28318+.5,asin(n.y)/3.14159+.5),0.).rgb,1.);}'}));scene.add(dome);
/* planet and rings */
const tm={value:0},planet=new T.Group();planet.position.set(9,-21,-50);planet.rotation.set(.42,0,-.3);scene.add(planet);
const vsW='varying vec3 p,n,w;void main(){p=position;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}';
planet.add(new T.Mesh(new T.SphereGeometry(25,96,64),new T.ShaderMaterial({uniforms:{t:tm},vertexShader:vsW,fragmentShader:NOISE+`uniform float t;varying vec3 p,n,w;void main(){vec3 q=p*.07;float f=n3(q*2.+t*.02),b=n3(vec3(q.y*5.5+f*1.3,f*1.2,2.)),k=n3(vec3(q.y*19.+f*3.,f,5.));
vec3 c=mix(L(vec3(.05,.13,.4)),L(vec3(.16,.38,.8)),smoothstep(.2,.7,b));c=mix(c,L(vec3(.5,.74,.98)),smoothstep(.55,.85,k)*.55);c=mix(c,L(vec3(.03,.07,.26)),smoothstep(.62,.9,1.-b)*.75);
vec3 v=normalize(cameraPosition-w);float l=dot(n,normalize(vec3(-.62,.78,.12)));c*=.018+.8*pow(smoothstep(-.12,1.,l),1.35);float r=pow(1.-max(dot(n,v),0.),3.);c+=L(vec3(.3,.62,1.))*r*2.4*smoothstep(-.15,.75,l);gl_FragColor=vec4(c,1.);}`})));
const ring=new T.Mesh(new T.RingGeometry(31,56,160,1),new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,vertexShader:vsW,fragmentShader:NOISE+`varying vec3 p,n,w;void main(){float r=length(p.xy),a=n3(vec3(r*1.1,0.,0.)),b=n3(vec3(r*4.2,3.,0.));vec3 c=mix(L(vec3(.06,.16,.46)),L(vec3(.42,.63,.94)),a*.6+b*.5);gl_FragColor=vec4(c*.5,smoothstep(31.,33.,r)*smoothstep(56.,47.,r)*(.35+.6*a));}`}));ring.rotation.x=-1.42;planet.add(ring);
/* air around the planet and the sun coming up behind its edge */
planet.add(new T.Mesh(new T.SphereGeometry(28.5,96,64),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:vsW,fragmentShader:NOISE+'varying vec3 p,n,w;void main(){vec3 v=normalize(cameraPosition-w);float a=max(-dot(n,v),0.),l=dot(n,normalize(vec3(-.62,.78,.12)));gl_FragColor=vec4(L(vec3(.25,.6,1.))*pow(smoothstep(0.,.48,a),2.6)*1.5*smoothstep(-.1,.9,l),1.);}'})));
const sun=new T.Group();scene.add(sun);
/* studio reflections for the glossy plastic */
{const e=new T.Scene();e.background=new T.Color(C.night).multiplyScalar(1.4);const b=(c,i,x,y,z,w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}));m.position.set(x,y,z);e.add(m)};
b('#ffffff',5.5,0,9,4,7,.3,2.2);b('#cfd6ff',2.6,-3,3,10,1,6,.3);b('#1f7bff',3.4,-10,0,2,.3,8,5);b('#2f63ff',4.4,10,1,1,.3,9,6);b('#1c4fc0',1.4,0,-9,0,24,.3,24);b('#0c2c86',1.2,0,0,-12,24,12,.3);
scene.environment=new T.PMREMGenerator(R).fromScene(e,.03).texture}
const dl=(c,i,x,y,z)=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)};dl('#fff6ec',1.75,-4,7,5);scene.add(new T.AmbientLight('#a9c6ff',.5));dl('#2f8cff',3,-7,-2,-3);dl('#6fa6ff',3.4,7,3,-4);
/* parts */
const paint=c=>new T.MeshPhysicalMaterial({color:c,roughness:.34,clearcoat:1,clearcoatRoughness:.07}),M={violet:paint(C.violet),lime:paint(C.lime),pink:paint(C.pink),blue:paint(C.blue),white:paint(C.white),dark:new T.MeshPhysicalMaterial({color:'#0a0c16',roughness:.2,clearcoat:1,clearcoatRoughness:.05}),chrome:new T.MeshStandardMaterial({color:'#d3e0f5',metalness:1,roughness:.16}),
gl:new T.MeshBasicMaterial({color:new T.Color(C.glow).multiplyScalar(1.5)}),gp:new T.MeshBasicMaterial({color:new T.Color('#4f9dff').multiplyScalar(1.5)})};
function rbox(w,h,d,r,s=4){r=Math.min(r,w/2,h/2,d/2)*.999;const n=s*2+1,g=new T.BoxGeometry(1,1,1,n,n,n),p=g.attributes.position,N=g.attributes.normal,b=[w/2-r,h/2-r,d/2-r],o=.5/n,v=V();
for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)],g=q.map(Math.sign);v.set(...q.map((a,j)=>a-g[j]*o)).normalize();N.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,b[0]*g[0]+v.x*r,b[1]*g[1]+v.y*r,b[2]*g[2]+v.z*r)}return g}
const put=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
const knob=(g,x,y,z,r,m)=>{const k=new T.Group();k.position.set(x,y,z);k.rotation.x=Math.PI/2;put(k,new T.CylinderGeometry(r,r*1.08,.12,36),M.chrome);put(k,new T.CylinderGeometry(r*.84,r*.84,.14,36),M.dark);const b=put(k,rbox(r*.32,.1,r*1.4,.03,2),m,0,.1);b.rotation.y=.6;b.userData.a=.6;g.add(k);k.userData.bar=b;return k};
const ant=(g,x,y,rz,l,m)=>{const a=new T.Group();a.position.set(x,y,-.35);a.rotation.z=rz;put(a,new T.CylinderGeometry(.025,.035,l,10),M.chrome,0,l/2);put(a,new T.SphereGeometry(.085,18,14),m,0,l);g.add(a);return a};
const vents=(g,x,y,z,w,n,st,m)=>{for(let i=0;i<n;i++)put(g,rbox(w,st*.42,.05,.018,1),m,x,y-i*st,z)};
function word(s,ink){const c=document.createElement('canvas');c.width=768;c.height=560;const x=c.getContext('2d'),l=s.split('\n');let f=420;x.textAlign='center';x.textBaseline='middle';const F=()=>x.font=f+'px Anton,Impact,sans-serif';F();const w=Math.max(...l.map(t=>x.measureText(t).width));f*=Math.min(660/w,1,440/(f*l.length*1.0));F();x.fillStyle=ink;l.forEach((t,i)=>x.fillText(t,384,290+(i-(l.length-1)/2)*f*1.12));
x.strokeStyle=ink;x.lineWidth=4;x.globalAlpha=.8;for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const X=384-a*335,Y=280-b*235;x.beginPath();x.moveTo(X+a*34,Y);x.lineTo(X,Y);x.lineTo(X,Y+b*34);x.stroke()}const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
const FS=`uniform sampler2D a,b,c0;uniform float vm,t,mx,st,as,sa,on;varying vec2 u;varying vec3 n,w;float r(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
void main(){vec2 q=abs(u-.5)*vec2(as,1.);vec2 e=q-vec2(as*.5,.5)+.13;float d=length(max(e,0.))+min(max(e.x,e.y),0.)-.13;if(d>0.)discard;
float tear=step(.86,r(vec2(floor(u.y*22.),floor(t*26.))))*st;vec2 v=u+vec2((r(vec2(floor(u.y*40.),t))-.5)*.16*st+tear*.12,st*.05*sin(t*40.));
vec2 f=v-.5;if(sa>as)f.x*=as/sa;else f.y*=sa/as;f=f*.97+.5;vec3 c=pow(mix(texture2D(a,f).rgb,texture2D(c0,f).rgb,vm),vec3(2.2))*1.12;
vec4 k=texture2D(b,v);vec3 W=vec3(.003,.007,.018)+pow(k.rgb,vec3(2.2))*k.a*1.9+.02*(1.-length(u-.5));vec3 g=mix(W,c,mx);
float s=r(floor(u*vec2(230.,170.))+fract(t*7.)*91.);g=mix(g,vec3(s*s*1.2)*vec3(.85,.9,1.1),st*.8);g*=.93+.07*sin(u.y*620.);g*=smoothstep(0.,-.09,d)*.75+.25;g*=on;
vec3 V=normalize(cameraPosition-w);float fr=pow(1.-max(dot(n,V),0.),3.);vec3 R=reflect(-V,n);g+=vec3(.55,.75,1.)*smoothstep(.55,.95,R.y)*.35+vec3(.15,.4,1.)*fr*.5;g+=vec3(.9,.95,1.)*smoothstep(.03,.0,abs(R.x-.52+R.y*.2))*smoothstep(.1,.5,R.y)*.25;gl_FragColor=vec4(g,1.);}`;
function screen(g,w,h,x,y,z){const G=new T.PlaneGeometry(w,h,28,22),p=G.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/w*2,b=p.getY(i)/h*2;p.setZ(i,.13*(1-a*a)*(1-b*b)+.02)}G.computeVertexNormals();
const m=new T.ShaderMaterial({uniforms:{a:{value:null},b:{value:null},c0:{value:null},vm:{value:0},t:tm,mx:{value:0},st:{value:0},as:{value:w/h},sa:{value:1.6},on:{value:1}},vertexShader:'varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:FS});
put(g,rbox(w+.24,h+.24,.2,.09),M.chrome,x,y,z-.1);put(g,rbox(w+.17,h+.17,.24,.1),M.dark,x,y,z-.1);const s=put(g,G,m,x,y,z+.025);s.userData.w=w;s.userData.h=h;return s}
/* five sets */
const build=[g=>{put(g,rbox(3.4,2.35,1.5,.2,6),M.violet);const s=screen(g,2.25,1.82,-.42,.02,.8);put(g,rbox(.72,2.02,.16,.08),M.dark,1.24,.02,.74);const k=[knob(g,1.24,.68,.86,.24,M.gl),knob(g,1.24,.08,.86,.24,M.gl)];vents(g,1.24,-.32,.83,.5,6,.09,M.chrome);put(g,new T.SphereGeometry(.05,14,10),M.gl,1.24,-.88,.83);ant(g,-.35,1.15,.5,1,M.gl);ant(g,.35,1.15,-.55,1.05,M.gl);return[s,k]},
g=>{put(g,rbox(2.9,2.75,1.4,.18,6),M.lime);const s=screen(g,2.42,1.88,0,.3,.75);const k=[knob(g,-1.13,-1.03,.75,.19,M.gp),knob(g,1.13,-1.03,.75,.19,M.gp)];put(g,rbox(1.7,.34,.14,.05),M.dark,0,-1.03,.7);for(let i=0;i<9;i++)put(g,rbox(.14,.24,.12,.03,2),i<2?M.pink:M.white,-.7+i*.175,-1.03,.79);ant(g,-1.1,1.35,.16,.6,M.gp);return[s,k]},
g=>{const b=put(g,new T.SphereGeometry(1.62,56,40),M.pink,0,.05,-.35);b.scale.set(1.08,1,.78);put(g,rbox(2.72,2.12,.5,.2,6),M.white,0,0,.62);const s=screen(g,2.3,1.74,0,.03,.92);const h=put(g,new T.TorusGeometry(.62,.075,18,48,Math.PI),M.pink,0,1.46,-.2);put(g,new T.CylinderGeometry(.55,1.02,.5,48),M.chrome,0,-1.72,-.15);const k=[knob(g,1.5,-.2,.2,.17,M.gl)];k[0].rotation.z=-1.1;return[s,k]},
g=>{put(g,rbox(3.7,2.3,1.4,.16,6),M.white);const s=screen(g,2.4,1.86,0,0,.75);for(const x of[-1.53,1.53]){put(g,rbox(.42,1.98,.1,.05),M.dark,x,0,.68);vents(g,x,.42,.74,.36,18,.078,M.chrome);[M.pink,M.blue,M.lime].forEach((m,i)=>put(g,rbox(.36,.09,.06,.02,2),m,x,.86-i*.12,.73));const h=put(g,new T.TorusGeometry(.42,.06,14,36,Math.PI),M.chrome,x*1.21,0,0);h.rotation.z=x>0?-Math.PI/2:Math.PI/2}return[s,[]]},
g=>{put(g,rbox(3.1,2.75,1.4,.3,7),M.blue);const s=screen(g,2.5,1.8,0,.3,.75);put(g,rbox(1.5,.4,.14,.06),M.dark,-.45,-1.02,.7);for(let i=0;i<4;i++){put(g,rbox(.03,.28,.05,.01,1),M.chrome,-1+i*.36,-1.02,.78);put(g,rbox(.16,.08,.1,.02,2),[M.gl,M.white,M.gp,M.white][i],-1+i*.36,-1.02+[.07,-.06,.02,.09][i],.81)}const k=[knob(g,.92,-1.02,.75,.22,M.gl)];for(const x of[-.95,.95]){const l=put(g,new T.CylinderGeometry(.1,.06,.5,18),M.chrome,x,-1.55,0);l.rotation.z=x*.25}const o=put(g,new T.TorusGeometry(.36,.035,12,44),M.chrome,0,1.8,-.3);return[s,k]}];
/* pictures are decoded in the background and sent to the graphics card one per frame, so nothing stops the page */
const imgs={},upq=[];let ticking=false;const up=x=>new Promise(ok=>{if(ticking)upq.push([x,ok]);else{R.initTexture(x);ok(x)}});
const pic=id=>imgs[id]||(imgs[id]=fetch('img/tv/'+id+'.webp').then(q=>{if(!q.ok)throw 0;return q.blob()}).then(b=>createImageBitmap(b,{imageOrientation:'flipY'})).then(im=>{const x=new T.Texture(im);x.flipY=false;x.needsUpdate=true;return x}).catch(()=>new T.TextureLoader().loadAsync('img/'+id+'.jpg')).then(up).catch(()=>{delete imgs[id];return null}));
const WIDE=[[-6.4,.7,0,.3,.06],[-3.1,2.5,-1.6,.14,-.09],[.15,.75,.9,-.04,.07],[3.5,2.6,-1.4,-.16,-.05],[6.6,.75,0,-.3,.08]],TALL=[[-1.95,5.6,0,.16,.07],[1.95,4.9,-.8,-.14,-.08],[-1.85,2,.6,.12,-.05],[1.95,1.35,0,-.15,.06],[-.1,-1.6,.8,.05,-.05]];
const flareT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');for(const[w,h]of[[126,2.4],[2.4,126],[22,22]]){x.save();x.translate(128,128);x.scale(w,h);const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#fff');g.addColorStop(.35,'rgba(190,215,255,.55)');g.addColorStop(1,'rgba(150,180,255,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore()}return new T.CanvasTexture(c)})();
let tvs=[];
const sunS=[[30,'#1b5cff',.32],[12,'#8cc6ff',.8],[3,'#ffffff',7]].map(([z,c,o])=>{const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.18,'rgba(255,255,255,.5)');g.addColorStop(.5,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const m=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(k),color:new T.Color(c).multiplyScalar(o),blending:T.AdditiveBlending,transparent:true,depthWrite:false}));m.scale.setScalar(z);sun.add(m);return m});
/* fine dust between the camera and the sets */
const DN=260,dust=new T.Points(new T.BufferGeometry(),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:tm,o:{value:V()},s:{value:1}},vertexShader:'uniform float t,s;uniform vec3 o;attribute float k;varying float a;void main(){vec3 q=position+vec3(t*.12*k,t*.05+sin(t*.3+k*20.)*.3,0.);q=mod(q-o+vec3(11.,8.,24.),vec3(22.,16.,24.))-vec3(11.,8.,24.);vec4 m=viewMatrix*vec4(q+o,1.);float d=-m.z;a=(.25+.75*k)*smoothstep(.6,2.5,d)*smoothstep(24.,12.,d)*(.6+.4*sin(t*1.3+k*40.));gl_PointSize=s*(.6+k)*9./max(d,.8);gl_Position=projectionMatrix*m;}',fragmentShader:'varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.22,.45,.9)*a*smoothstep(1.,.1,r),1.);}'}));
{const p=new Float32Array(DN*3),k=new Float32Array(DN);for(let i=0;i<DN;i++){p[i*3]=Math.random()*22;p[i*3+1]=Math.random()*16;p[i*3+2]=Math.random()*24;k[i]=Math.random()}dust.geometry.setAttribute('position',new T.BufferAttribute(p,3));dust.geometry.setAttribute('k',new T.BufferAttribute(k,1));dust.frustumCulled=false;scene.add(dust)}
function makeTvs(){tvs=build.map((b,i)=>{const g=new T.Group(),o=new T.Group();o.add(g);scene.add(o);const[s,k]=b(g),u=s.material.uniforms,v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.preload='auto';v.setAttribute('playsinline','');
const f=new T.Sprite(new T.SpriteMaterial({map:flareT,blending:T.AdditiveBlending,transparent:true,depthTest:false,depthWrite:false}));f.position.set(-1.35,1.02,.95);f.scale.setScalar(0);g.add(f);
const x=new T.VideoTexture({});x.image=v;x.update=()=>{};x.generateMipmaps=false;u.c0.value=x;
const t={o,g,s,k,u,v,f,i,x,cards:GROUPS[i][2],ch:0,wc:word(WORDS[i],INK[i]),st:0,mx:0,mxT:0,kick:0,dir:1,hit:-9,n:0,src:'',live:0,fresh:0,hold:0};u.b.value=t.wc;g.traverse(m=>m.userData.tv=t);s.userData.scr=1;k.forEach(K=>K.traverse(m=>m.userData.knob=K));return t})}
/* a new project on a TV: static, then its picture, then its own film. Nothing from the film before can show. */
function tune(t,c,first){t.ch=(c+t.cards.length)%t.cards.length;const id=t.cards[t.ch],n=++t.n;t.id=id;if(!first){t.st=1;t.hold=1}
return Promise.all([pic(id),first?0:wait(.09)]).then(([p])=>{if(n!=t.n)return;t.v.pause();t.live=t.fresh=0;t.u.vm.value=0;if(p)t.u.a.value=p;t.hold=0;if(!first){t.st=1;play();ahead(t)}})}
/* frames of the film: only the newest one is sent on, see feed() */
function frames(t){const n=++t.fn||(t.fn=1),v=t.v;if(v.requestVideoFrameCallback){const f=()=>{if(n!=t.fn)return;t.fresh=1;v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f)}else{let last=-1;const f=()=>{if(n!=t.fn)return;if(v.readyState>1&&v.currentTime!=last&&v.currentTime>0){last=v.currentTime;t.fresh=1}setTimeout(f,33)};f()}}
let turn=0;function feed(){for(let k=0;k<5;k++){const t=tvs[(turn+k)%5];if(t.fresh&&t.v.readyState>1&&t.src==t.id){t.fresh=0;t.x.needsUpdate=true;t.live=1;turn=(turn+k+1)%5;return}}}
function start(t){if(t.src!=t.id){t.src=t.id;t.v.src='loop/'+t.id+'.mp4';frames(t)}t.v.play().catch(()=>{})}
/* what comes next on this TV is fetched before it is asked for */
function ahead(t){const n=t.cards.length;clearTimeout(ahead.w);ahead.w=setTimeout(()=>{for(const d of[1,2,-1])pic(t.cards[(t.ch+d+n)%n]);setTimeout(()=>{if(tvs[at-1]==t&&!dlg.open)fetch('loop/'+t.cards[(t.ch+1)%n]+'.mp4',{priority:'low'}).catch(()=>{})},900)},350)}
/* contact: one set that says hello */
const AX=44,KX=70;let hello;
function makeHello(){const o=new T.Group(),g=new T.Group();o.add(g);scene.add(o);const[s]=build[2](g),u=s.material.uniforms;u.a.value=u.b.value=word('HELLO',C.glow);hello={o,g,u,kick:0,st:0}}
/* debris */
const deb=[];let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const DG=rbox(1,1.25,.9,.2,3),DM=['violet','lime','pink','blue','white'].map(k=>{const m=new T.InstancedMesh(DG,M[k],36);m.frustumCulled=false;scene.add(m);return m});
const dum=new T.Object3D();
function scatter(){seed=7;deb.length=0;const P=tall?TALL:WIDE;DM.forEach((m,j)=>{for(let i=0;i<36;i++){let p,n=0;do{const near=i<4;p=near?V((rnd()-.5)*30,(rnd()-.5)*18,2+rnd()*4):V((rnd()-.5)*44,(rnd()-.42)*26,-3-rnd()*24);n++}while(n<30&&P.some(q=>Math.hypot(p.x-q[0],p.y-q[1])<(p.z>-2?5.2:2.6)&&p.z>-6));deb.push({m,i,p,s:.16+rnd()*rnd()*.95,r:V(rnd()*6,rnd()*6,rnd()*6),w:V(rnd()-.5,rnd()-.5,rnd()-.5)})}})}
/* camera stops */
let W=1,H=1,tall=false,at=0,qual=Math.min(devicePixelRatio||1,1.6);
const cur={p:V(0,0,30),q:new T.Quaternion(),f:35},m4=new T.Matrix4();
function stop(i,close){const ha=Math.tan(35/2*Math.PI/180),as=W/H;if(i==0&&tall){/* phones: the TVs sit between the menu and the name, whatever the height */
const T=Math.max(...TALL.map(p=>p[1]))+1.75,B=Math.min(...TALL.map(p=>p[1]))-1.75,top=54,bot=Math.min(H*.72,document.querySelector('#home h1').getBoundingClientRect().top+W*.02),d=Math.max(9/2/ha/as,(T-B)*H/(bot-top)/2/ha),px=2*d*ha/H,y=(T+B)/2-(H/2-(top+bot)/2)*px;return{p:V(0,y+.4,d),l:V(0,y,0)}}
if(i==0){const d=Math.max(18.2/2/ha/as,11/2/ha);return{p:V(0,.1,d),l:V(0,-.55,0)}}
if(i==6)return{p:V(AX,1,13),l:V(AX+3,-.6,-12)};
const K=i==7?hello:null,t=tvs[i-1]||K,o=t.o.userData.b,q=t.o.rotation,n=V(0,0,1).applyEuler(q),r=V(1,0,0).applyEuler(q),up=V(0,1,0);if(close){t.o.position.copy(o);t.o.updateMatrixWorld(true);const c=t.s.getWorldPosition(V());return{p:c.clone().addScaledVector(n,1.15),l:c}}
const d=K?(tall?Math.max(4.6/2/ha/as,8/2/ha):Math.max(5.4/2/ha,9/2/ha/as)):tall?Math.max(4.3/2/ha/as,7/2/ha):Math.max(4.5/2/ha,7.6/2/ha/as),h=d*ha;const l=o.clone();if(tall)l.addScaledVector(up,-h*(K?.42:.3));else l.addScaledVector(r,-h*as*.3);return{p:l.clone().addScaledVector(n,d).add(V(0,.12*d*.5,0)),l}}
const look=s=>new T.Quaternion().setFromRotationMatrix(m4.lookAt(s.p,s.l,V(0,1,0)));
let mv=null,arr=0;const aw=V();const whip=x=>x<.5?Math.pow(2*x,3.4)/2:1-Math.pow(2-2*x,4.2)/2;
function fly(s,T0,o={}){return new Promise(ok=>{if(mv)mv.ok();const dx=s.p.clone().sub(cur.p);mv={a:{p:cur.p.clone(),q:cur.q.clone()},b:{p:s.p,q:look(s)},t:0,T:still?.001:T0,roll:(o.roll??.42)*(dx.x>0?-1:1),bow:Math.min(dx.length()*.22,3)*(o.bow??1),ok}})}
/* sections */
const secs=['home','shot','about','contact'].map(i=>document.getElementById(i)),sec=i=>secs[i==0?0:i<6?1:i-4],NAMES=['home',...GROUPS.map(g=>g[0].toLowerCase().replace(/\W+/g,'-')),'about','contact'];
const seg=[...document.querySelectorAll('#seg button')],navb=[...document.querySelectorAll('nav [data-go]')],shot=Q('#shot');let intro=true,easy=false,dive=false,lock=0,skip=false;
const bars=b=>document.body.classList.toggle('cine',!!b&&!still);
const cid=t=>t.cards[t.ch],wait=s=>new Promise(r=>setTimeout(r,s*1000));
function cap(t){const c=card(cid(t));shot.querySelector('h2').textContent=WORDS[t.i].replace('\n',' ');shot.querySelector('b').textContent=c.title;shot.querySelector('span').textContent=/project|Social/.test(c.client)?'':c.client;Q('#watch').textContent=c.films?'Watch':'View'}
function text(){const s=intro?null:sec(at);secs.forEach(e=>{e.classList.toggle('in',e==s);e.inert=e!=s});if(s)document.body.dataset.s=s.id}
function mark(){navb.forEach(b=>{const g=+b.dataset.go;b.setAttribute('aria-current',g==at||(g==1&&at>0&&at<6))});seg.forEach((b,i)=>b.setAttribute('aria-current',i+1==at));const s=seg[at-1];if(s)s.parentNode.scrollTo({left:s.offsetLeft-s.parentNode.clientWidth/2+s.offsetWidth/2,behavior:still?'auto':'smooth'})}
function hitTv(t,film=true){t.kick=1;t.dir=-t.dir;t.hit=now;if(film){t.u.b.value=t.wc;t.mx=t.mxT=0;t.st=.5;clearTimeout(t.w);t.w=setTimeout(()=>{t.st=1;t.mxT=1},still?0:620)}}
const on=t=>!dive&&!dlg.open&&!intro&&!document.hidden&&(at==0?!easy:at==t.i+1);let pw=[];
function play(){pw.forEach(clearTimeout);pw=[];tvs.forEach(t=>{if(!on(t))t.v.pause();else if(at)start(t);else pw.push(setTimeout(()=>on(t)&&start(t),t.i*220))})}
function go(i){if(dive)return;if(intro){window.goTo=i;return}i=Math.max(0,Math.min(7,i));if(i==at&&!skip)return;skip=false;const was=at;at=i;lock=performance.now();mark();document.body.style.setProperty('--d',i>=was?1:-1);history.replaceState(null,'',i?'#'+NAMES[i]:location.pathname);
secs.forEach(e=>e.classList.remove('in'));const s=stop(i),T0=s.p.distanceTo(cur.p)>30?.85:i==0?.7:.56;fly(s,T0);const t=tvs[i-1];
setTimeout(()=>{if(at!=i)return;if(t)hitTv(t);if(i==7)hello.kick=hello.st=1},still?0:T0*560);
tvs.forEach(t=>{if(t.i!=i-1){clearTimeout(t.w);t.mxT=1}});setTimeout(()=>{if(at==i){if(t){cap(t);ahead(t)}text();play()}},still?0:T0*700)}
window.fly=go;addEventListener('hashchange',()=>{const i=Math.max(0,NAMES.indexOf(location.hash.slice(1)));if(!dlg.open)go(i)});seg.forEach((b,i)=>b.onclick=()=>go(i+1));
function open(){const i=window.goTo??Math.max(0,NAMES.indexOf(location.hash.slice(1)));intro=false;at=i;tvs.forEach(t=>t.mx=t.mxT=1);const s=stop(i);cur.p.copy(s.p);cur.q.copy(look(s));if(tvs[i-1])cap(tvs[i-1]);mark();text()}
/* going into the screen */
const dlg=Q('#dlg'),fl=Q('#fl');
async function watch(){const t=tvs[at-1];if(dive||!t)return;dive=true;bars(1);shot.classList.remove('in');t.st=.6;await fly(stop(at,true),.42,{roll:.12,bow:0});fl.style.transition='none';fl.style.opacity=.95;show(card(cid(t)));t.v.pause();requestAnimationFrame(()=>{fl.style.transition='opacity .35s';fl.style.opacity=0})}
window.filmClosed=()=>{last=0;if(!dive)return play();dive=false;bars(0);const t=tvs[at-1];t.st=1;t.kick=.6;fly(stop(at),.5,{roll:.1,bow:0});setTimeout(()=>{text();play()},still?0:300)};
Q('#watch').onclick=watch;
function change(){const t=tvs[at-1];if(!t||dive)return;clearTimeout(t.w);t.mxT=1;t.kick=.45;t.k.forEach(k=>k.userData.bar.userData.a-=1.05);tune(t,t.ch+1);cap(t)}
Q('#ch').onclick=change;
/* input */
let quiet=0;addEventListener('wheel',e=>{if(dlg.open||dive||e.ctrlKey)return;const n=performance.now(),gap=n-quiet;quiet=n;if(Math.abs(e.deltaY)<8)return;if(at==6){const a=secs[2],end=e.deltaY>0?a.scrollTop+a.clientHeight>=a.scrollHeight-3:a.scrollTop<=2;if(!end){lock=n-300;return}}if(n-lock<680||(gap<90&&n-lock<1150))return;go(at+(e.deltaY>0?1:-1))},{passive:true});
addEventListener('keydown',e=>{if(dlg.open||dive||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(at==6&&/ArrowDown|ArrowUp|Page/.test(k)&&secs[2].scrollHeight>secs[2].clientHeight+3)return;if(k=='ArrowRight'||k=='ArrowDown'||k=='PageDown')go(at+1);else if(k=='ArrowLeft'||k=='ArrowUp'||k=='PageUp')go(at-1);else if(k=='Escape'||k=='Home')go(0);else if(k=='End')go(7);else return;e.preventDefault()});
const ptr=new T.Vector2(),par=new T.Vector2(),ray=new T.Raycaster();let dn=null,hov=null,hovT=0;
const pick=e=>{ray.setFromCamera(new T.Vector2(e.clientX/W*2-1,1-e.clientY/H*2),cam);const h=ray.intersectObjects(tvs.map(t=>t.o),true).find(h=>h.object.isMesh);return h&&h.object.userData};
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){ptr.set(e.clientX/W*2-1,1-e.clientY/H*2);hov=e.target==cv?{clientX:e.clientX,clientY:e.clientY}:null}});
addEventListener('pointerdown',e=>{if(!dlg.open)dn={x:e.clientX,y:e.clientY,c:e.target==cv,s:e.target.closest?.('#seg')}});addEventListener('pointercancel',()=>dn=null);
addEventListener('pointerup',e=>{if(!dn)return;const x=e.clientX-dn.x,y=e.clientY-dn.y,D=dn;dn=null;if(Math.hypot(x,y)>46){if(D.s||(at==6&&Math.abs(y)>Math.abs(x)))return;go(at+((Math.abs(x)>Math.abs(y)?x:y)<0?1:-1));return}if(!D.c)return;if(intro){go(0);return}if(at>5)return;const h=pick(e);if(!h)return;if(h.tv.i+1!=at)go(h.tv.i+1);else if(h.knob)change();else watch()});
/* picture pipeline: scene, glow, camera blur, focus */
const hf={type:T.HalfFloatType,depthBuffer:false},rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4});rt.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);
const bl=[4,8,16,32].map(k=>({k,a:new T.WebGLRenderTarget(4,4,hf),b:new T.WebGLRenderTarget(4,4,hf)}));
const mB=pm('uniform sampler2D s;uniform vec2 d;uniform float th;void main(){vec3 c=vec3(0);float w=0.;for(int i=-4;i<=4;i++){float f=float(i),g=exp(-f*f*.13);vec3 q=min(texture2D(s,u+d*f).rgb,vec3(6.));c+=q*g*mix(1.,smoothstep(.8,1.7,max(q.r,max(q.g,q.b))),th);w+=g;}gl_FragColor=vec4(c/w,1.);}',{s:{value:null},d:{value:new T.Vector2()},th:{value:0}});
const st1=new T.WebGLRenderTarget(4,4,hf),st2=new T.WebGLRenderTarget(4,4,hf);
const soft={a:new T.WebGLRenderTarget(4,4,hf),b:new T.WebGLRenderTarget(4,4,hf)};
const mF=pm(`uniform sampler2D s,z,g0,g1,g2,g3,sf,an;uniform mat4 iv,pv;uniform float sh,t,fd,pu;uniform vec2 px;float r(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23))+t)*43758.5);}
float lin(float d){return .1*400./(400.-d*399.9);}
void main(){float d=texture2D(z,u).r;vec4 w=iv*vec4(vec3(u,d)*2.-1.,1.);w/=w.w;vec4 q=pv*w;vec2 v=(u-(q.xy/q.w*.5+.5))*sh;float l=length(v);if(q.w<=0.)v=vec2(0);else if(l>.1)v*=.1/l;int N=l>.002?24:1;
float j=r(gl_FragCoord.xy)-.5;vec3 c=vec3(0),b=vec3(0);float n=0.;for(int i=0;i<24;i++){if(i>=N)break;vec2 p=N>1?u+v*((float(i)+.5+j)/24.-.5):u;vec2 e=(p-.5)*pu*.012;c+=vec3(texture2D(s,p+e).r,texture2D(s,p).g,texture2D(s,p-e).b);if(i%3==0){b+=texture2D(sf,p).rgb;n+=1.;}}c/=float(N);b/=n;
float e=d;for(int i=0;i<8;i++){float a=float(i)*.7854;e=min(e,texture2D(z,u+vec2(cos(a),sin(a))*px*1.5).r);}float k=smoothstep(3.,20.,lin(e)-fd)*.85+smoothstep(2.,6.,fd-lin(d));c=mix(c,b,min(k,1.));
c+=texture2D(g0,u).rgb*.2+texture2D(g1,u).rgb*.2+texture2D(g2,u).rgb*.16+texture2D(g3,u).rgb*.12;float A=dot(texture2D(an,u).rgb,vec3(.3,.5,.2));c+=vec3(.05,.24,.8)*A*1.1;
float vg=dot(u-.5,u-.5);c*=1.12-vg*1.25;vec3 x=max(c-.75,0.);c=min(c,.75)+.25*(1.-exp(-x/.25*.6));c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(.41667))-.055,step(.0031308,c));{float y=dot(c,vec3(.3,.59,.11));c=mix(vec3(y),c,1.05);c=c+(c-.5)*(1.-abs(2.*c-1.))*.16;c+=vec3(-.004,.002,.012)*(1.-y);}c+=(r(gl_FragCoord.xy+3.)-.5)*.022;gl_FragColor=vec4(c,1.);}`,
{s:{value:rt.texture},z:{value:rt.depthTexture},sf:{value:soft.a.texture},an:{value:st1.texture},g0:{value:bl[0].a.texture},g1:{value:bl[1].a.texture},g2:{value:bl[2].a.texture},g3:{value:bl[3].a.texture},iv:{value:new T.Matrix4()},pv:{value:new T.Matrix4()},sh:{value:1},t:{value:0},fd:{value:10},pu:{value:0},px:{value:new T.Vector2()}});
const blur=(src,a,b,th,k)=>{mB.uniforms.th.value=th;mB.uniforms.s.value=src;mB.uniforms.d.value.set(k/a.width,0);pass(mB,b);mB.uniforms.th.value=0;mB.uniforms.s.value=b.texture;mB.uniforms.d.value.set(0,k/a.height);pass(mB,a)};
function size(){W=innerWidth;H=innerHeight;const was=tall;tall=W/H<1;R.setPixelRatio(qual);R.setSize(W,H,false);const w=Math.round(W*qual),h=Math.round(H*qual);rt.setSize(w,h);mF.uniforms.px.value.set(1/w,1/h);bl.forEach(x=>{x.a.setSize(Math.ceil(w/x.k),Math.ceil(h/x.k));x.b.setSize(Math.ceil(w/x.k),Math.ceil(h/x.k))});for(const x of[soft.a,soft.b])x.setSize(w>>1,h>>1);for(const x of[st1,st2])x.setSize(w>>3,h>>3);cam.aspect=W/H;
(tall?TALL:WIDE).forEach((p,i)=>{const o=tvs[i].o;o.userData.b=V(p[0],p[1],p[2]);o.position.copy(o.userData.b);o.rotation.set(0,p[3],0);o.userData.z=p[4]});hello.o.userData.b=V(KX,.5,0);hello.o.position.copy(hello.o.userData.b);hello.o.rotation.y=-.1;if(was!=tall||!deb.length)scatter();if(!intro&&!dive){const s=stop(at);if(mv)mv.b={p:s.p,q:look(s)};else{cur.p.copy(s.p);cur.q.copy(look(s))}}}
/* loop */
let now=0,last=0,pv=null,slow=0,cnt=0,acc=0,tried=0,prevAvg=0;const vp=new T.Matrix4(),rq=new T.Quaternion(),Z=V(0,0,1),frm={n:0,ms:0};window.__w={frm,bench(n){const g=R.getContext(),b=new Uint8Array(4),t=performance.now();for(let i=0;i<n;i++){step(.001);draw(.016);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b)}return(performance.now()-t)/n},get at(){return at},get tv(){return tvs.map(t=>({id:t.id,film:decodeURI(t.v.currentSrc).split('/').pop().slice(0,-4),live:t.live,vm:t.u.vm.value,hold:t.hold,paused:t.v.paused,pic:!!t.u.a.value}))},get q(){return{qual,easy,queue:upq.length}}};
function step(dt){now+=dt;tm.value=now%600;
if(mv){mv.t+=dt/mv.T;const x=Math.min(mv.t,1),e=whip(x),s=Math.sin(Math.PI*e);cur.p.lerpVectors(mv.a.p,mv.b.p,e);cur.p.z+=s*mv.bow;cur.q.slerpQuaternions(mv.a.q,mv.b.q,e);cur.q.multiply(rq.setFromAxisAngle(Z,s*mv.roll));cur.f=35+s*11;if(x>=1){const o=mv.ok;mv=null;arr=now;o()}}
par.lerp(ptr,1-Math.exp(-dt*5));cam.fov=cur.f;cam.quaternion.copy(cur.q);const d=still?0:Math.min((now-arr)*.05,.45)*(mv?0:1);cam.position.copy(cur.p);cam.translateZ(-d);if(!still&&!mv&&!dive){const h=Math.min((now-arr)*.5,1);cam.translateX(Math.sin(now*.23)*.16*h);cam.translateY(Math.sin(now*.31+1.)*.07*h);cam.rotateZ(Math.sin(now*.19)*.006*h)}if(!still&&!dive){cam.translateX(par.x*.35);cam.translateY(par.y*.22);cam.rotateY(par.x*.03);cam.rotateX(-par.y*.02)}cam.updateProjectionMatrix();cam.updateMatrixWorld();dome.position.copy(cam.position);planet.position.x=9+cam.position.x*.86;planet.updateMatrixWorld();sun.position.set(planet.position.x-17.6,planet.position.y+19.6,planet.position.z-4);dust.material.uniforms.o.value.copy(cam.position);dust.material.uniforms.s.value=H*qual/90;dome.updateMatrixWorld();
const D=still?0:1;const S=at&&at<6&&!intro?tvs[at-1].o.userData.b:null;tvs.forEach((t,i)=>{const b=t.o.userData.b;aw.copy(b);if(S&&i!=at-1){const x=b.x-S.x,y=b.y-S.y;if(tall){aw.y+=y<0?-7:y<1.2?1:4;aw.x+=x<0?-1.6:1.6}else{aw.x+=x<0?-10:4.5;aw.y+=y<0?-.5:2.6}aw.z-=1.5}t.o.position.lerp(aw,still?1:1-Math.exp(-dt*7));t.kick*=Math.exp(-dt*5.5);const a=(now-t.hit),sel=at==i+1&&!intro,k=t.kick*Math.cos(a*17)*D;t.g.rotation.set(Math.sin(now*.9+i*2)*.035*D-(sel?par.y*.12:0)*D+k*.12,Math.sin(now*.7+i)*.06*D+(sel?par.x*.2:0)*D+k*.3*t.dir,t.o.userData.z+Math.sin(now*.8+i*1.7)*.025*D+k*.34*t.dir);t.g.position.y=Math.sin(now*1.1+i*1.3)*.07*D;t.g.scale.setScalar(1+t.kick*.06*D);
t.st*=Math.exp(-dt*7);t.mx+=(t.mxT-t.mx)*(1-Math.exp(-dt*22));if(t.hold)t.st=Math.max(t.st,.8);if(t.live)t.u.vm.value+=(1-t.u.vm.value)*(1-Math.exp(-dt*9));t.u.st.value=t.st*(still?.0:1);t.u.mx.value=t.mx;const f=Math.max(0,1-Math.abs(a-.22)/.38);t.f.scale.setScalar(f*f*1.9*D);t.f.material.rotation=a*.6;t.k.forEach(K=>{const b=K.userData.bar;b.rotation.y+=(b.userData.a-b.rotation.y)*(1-Math.exp(-dt*16))})});
tvs.forEach(t=>t.o.visible=cam.position.x<AX-10);{const t=hello;t.o.visible=cam.position.x>AX+4;t.kick*=Math.exp(-dt*5.5);t.st*=Math.exp(-dt*7);t.u.st.value=still?0:t.st;const k=t.kick*Math.cos((1-t.kick)*8)*D;t.g.position.y=Math.sin(now*1.1)*.07*D;t.g.rotation.set(Math.sin(now*.9)*.03*D-par.y*.1*D,Math.sin(now*.7)*.06*D+par.x*.16*D+k*.45,.06+k*.3)}
for(const b of deb){dum.position.copy(b.p);const wx=Math.round((cam.position.x-b.p.x)/44);dum.position.x+=wx*44;if(wx&&b.p.z>-3)dum.position.z-=9;dum.position.y+=Math.sin(now*.5+b.r.x)*.2*D;dum.rotation.set(b.r.x+b.w.x*now*D,b.r.y+b.w.y*now*D,b.r.z+b.w.z*now*D);dum.scale.setScalar(b.s);dum.updateMatrix();b.m.setMatrixAt(b.i,dum.matrix)}DM.forEach(m=>m.instanceMatrix.needsUpdate=true)}
function draw(dt){vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);const F=mF.uniforms;F.pv.value.copy(pv||vp);pv=(pv||new T.Matrix4()).copy(vp);F.iv.value.copy(vp).invert();F.sh.value=still?0:Math.min(1/44/Math.max(dt,.004),2.2);F.t.value=now%10;F.pu.value=mv?Math.sin(Math.PI*Math.min(mv.t,1)):0;
const fo=tvs[at-1]||(at==7?hello:null),tg=fo&&!mv?fo.o.position.distanceTo(cam.position):0;F.fd.value+=((tg||(at||intro?9:(tall?26:17)))-F.fd.value)*.2;
R.setRenderTarget(rt);R.render(scene,cam);blur(rt.texture,soft.a,soft.b,0,.8);bl.forEach((x,i)=>blur(i?bl[i-1].a.texture:soft.a.texture,x.a,x.b,i?0:1,1.1));mB.uniforms.th.value=0;[[bl[1].a,st2,1.5],[st2,st1,5],[st1,st2,13],[st2,st1,3]].forEach(([a,b,k])=>{mB.uniforms.s.value=a.texture;mB.uniforms.d.value.set(k/b.width,0);pass(mB,b)});pass(mF,null)}
/* lower the sharpness only when it really makes the page faster */
let top=qual;function guard(ms){if(mv||intro||ms>200)return;acc+=ms;if(++cnt<50)return;const a=acc/cnt;acc=cnt=0;frm.ms=a;if(tried==2)return;if(tried==1&&a>prevAvg*.88){qual=top;tried=2;size();return}tried=0;if(a>21&&qual>.75&&frm.cost>7.5){/* a fast computer with a slow display is left alone */prevAvg=a;tried=1;qual=Math.max(.7,qual*.78);size()}else if(a>40&&!easy&&frm.cost>7.5){easy=true;play()}}
function tick(t){requestAnimationFrame(tick);if(dlg.open&&fl.style.opacity=='0'){last=0;return}const ms=last?t-last:16;last=t;frm.n++;if(upq.length){const[x,ok]=upq.shift();R.initTexture(x);ok(x)}else feed();if(hov&&t-hovT>90&&!mv){cv.style.cursor=at<6&&pick(hov)?.tv?'pointer':'';hov=null;hovT=t}const dt=Math.min(ms/1000,.1);step(dt);draw(dt);guard(ms)}
/* start: a still picture of this scene is on the page already. Everything is made ready behind it, then it fades into the live one. */
(async()=>{await Promise.race([document.fonts.load('100px Anton'),wait(1.5)]).catch(()=>{});makeTvs();makeHello();size();
const first=Promise.all(tvs.map(t=>tune(t,0,1)));
{const q=new T.Scene();[mB,mF].forEach(m=>{const o=new T.Mesh(quad.geometry,m);o.frustumCulled=false;q.add(o)});R.setRenderTarget(rt);const a=R.compileAsync(scene,cam);R.setRenderTarget(null);await Promise.race([Promise.all([a,R.compileAsync(q,qc)]),wait(6)])}
await Promise.race([first,wait(4)]);
/* every set is drawn once now, so no first visit has to wait. The same frames show how sharp this computer can go. */
const see=i=>{const s=stop(i);cur.p.copy(s.p);cur.q.copy(look(s));step(0);draw(.016)};see(7);await wait(0);see(0);
const g=R.getContext(),px=new Uint8Array(4),sync=()=>g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);sync();const t0=performance.now();for(let i=0;i<3;i++){see(0);sync()}const c=(performance.now()-t0)/3;if(c>13){top=qual=Math.max(.7,qual*Math.sqrt(13/c));size()}frm.cost=c;
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(size,120)});open();step(0);draw(.016);ticking=true;requestAnimationFrame(tick);document.body.classList.add('live');
setTimeout(()=>{play();if(at&&at<6)ahead(tvs[at-1])},450);
/* the other pictures come later, one at a time */
await wait(3);for(const t of tvs)for(const c of t.cards.slice(1)){while(mv||dlg.open)await wait(.3);await pic(c);await wait(.12)}})();
document.addEventListener('visibilitychange',()=>{last=0;if(!intro)play()});
/* if the graphics card drops the page, show the still picture and start again */
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();document.body.classList.remove('live')});cv.addEventListener('webglcontextrestored',()=>{const f=()=>dlg.open?setTimeout(f,500):location.reload();f()});
})();
