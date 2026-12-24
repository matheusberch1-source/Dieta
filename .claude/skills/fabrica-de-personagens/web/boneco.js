// boneco: motor que dá vida ao personagem (rosto, mola, chão, mistura de movimentos)
import {Scene,PerspectiveCamera,WebGLRenderer,PMREMGenerator,DirectionalLight,NeutralToneMapping,Color,Vector2,Vector3,Quaternion,Matrix4,Euler,LatheGeometry,CylinderGeometry,TubeGeometry,CatmullRomCurve3,Sprite,SpriteMaterial,BufferGeometry,BufferAttribute,Mesh,MeshBasicMaterial,MeshStandardMaterial,Group,SphereGeometry,CircleGeometry,CanvasTexture,DoubleSide,SRGBColorSpace,AlwaysStencilFunc,EqualStencilFunc,ReplaceStencilOp,KeepStencilOp,MathUtils} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';import {MeshoptDecoder} from 'meshoptimizer/decoder';
const {clamp,lerp}=MathUtils,q0=new Quaternion(),q1=new Quaternion(),q2=new Quaternion(),v0=new Vector3(),v1=new Vector3(),v2=new Vector3(),v3=new Vector3(),EIX=[new Vector3(1,0,0),new Vector3(0,1,0),new Vector3(0,0,1)];
export const ROSTO={ // olho, sorriso, boca
 normal:{lid:.0,feliz:0,sob:0,brava:0,abre:.05,larg:.72,sor:.55},
 feliz:{lid:0,feliz:1,sob:.25,brava:0,abre:.80,larg:1,sor:.75},
 sorri:{lid:0,feliz:.12,sob:.1,brava:0,abre:.42,larg:.92,sor:.75},
 foco:{lid:.24,feliz:.0,sob:-.35,brava:.75,abre:.05,larg:.55,sor:.15},
 pensa:{lid:.12,feliz:0,sob:.35,brava:-.15,abre:.03,larg:.42,sor:.1},
 triste:{lid:.22,feliz:0,sob:.2,brava:-.9,abre:.06,larg:.55,sor:-.7},
 sono:{lid:1,feliz:0,sob:.05,brava:0,abre:.10,larg:.34,sor:.1},
 cansa:{lid:.42,feliz:0,sob:.1,brava:-.5,abre:.48,larg:.55,sor:.0},
 uau:{lid:-.12,feliz:0,sob:.9,brava:0,abre:.75,larg:.55,sor:.05},
 forca:{lid:.55,feliz:.25,sob:-.5,brava:1,abre:.34,larg:.85,sor:.25}};
const N=22;// pontos na boca
export class Boneco{
 constructor(gltf,clips){const e=this.e=gltf.scene.userData;this.g=new Group();this.g.add(gltf.scene);this.b={};this.m={};this.clips=clips;this.t=0;this.f={...ROSTO.normal};this.alvo={...ROSTO.normal};this.olha=new Vector2();this.olhaA=new Vector2();this.pisca=0;this.prox=1.5;this.fala=0;this.mast=0;
  gltf.scene.traverse(o=>{if(o.isBone||/^(root|hips|spine|chest|head|jaw|hair|ear|clav|arm|hand|fing|leg|foot|tail)/.test(o.name))this.b[o.name]=o;if(o.isMesh){this.m[o.material.name]=o;o.frustumCulled=false}});
  this.ossos=Object.values(this.b);this.pos0=new Map(this.ossos.map(b=>[b,b.position.clone()]));this.uT={value:0};
  const pele=this.pele=new MeshStandardMaterial({vertexColors:true,roughness:.62});this.borda(pele);
  for(const n in this.m){const o=this.m[n];if(/fogo/.test(n)){o.material=this.chama(n==='fogo'?e.fogoH:e.fogoR);continue}o.material=n==='nariz'?Object.assign(pele.clone(),{roughness:.25}):/sobr/.test(n)?new MeshStandardMaterial({vertexColors:true,roughness:.8}):pele;}
  this.rosto();this.mola=[];this.atual=null;this.antes=null;this.mix=1;this.poseA=new Map();for(const b of this.ossos)this.poseA.set(b,new Quaternion());this.hipA=[0,0,0];
  g_updateRest(this)}
 borda(m){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float bd=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.2);outgoingLight+=diffuseColor.rgb*vec3(1.,.72,.45)*bd*.85;
  #include <opaque_fragment>`)}}
 chama([y0,h]){const m=new MeshBasicMaterial({vertexColors:true,toneMapped:false}),T=this.uT;m.onBeforeCompile=s=>{s.uniforms.uT=T;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position;float k=clamp((position.y-(${y0.toFixed(3)}))/${h.toFixed(3)},0.,1.3);float kk=k*k;
  transformed.x+=${h.toFixed(3)}*kk*(.10*sin(uT*6.3-position.y*7.)+.055*sin(uT*10.7+position.z*9.-position.y*11.));transformed.z+=${h.toFixed(3)}*kk*.07*sin(uT*7.9+position.x*8.-position.y*6.);transformed.y+=${h.toFixed(3)}*k*(.075*sin(uT*8.6+position.x*13.)+.05*sin(uT*13.1+position.z*15.));`)};return m}
 // ---------- rosto ----------
 z(x,y){const m=this.e.mapa,u=clamp((x-m.x0)/(m.x1-m.x0),0,1)*(m.nx-1),v=clamp((y-m.y0)/(m.y1-m.y0),0,1)*(m.ny-1),i=Math.min(u|0,m.nx-2),j=Math.min(v|0,m.ny-2),a=u-i,b=v-j,z=m.z,k=j*m.nx+i;return(z[k]*(1-a)+z[k+1]*a)*(1-b)+(z[k+m.nx]*(1-a)+z[k+m.nx+1]*a)*b}
 rosto(){const e=this.e,R=e.R,C=this.cara=new Group(),hd=this.b.head;C.position.fromArray(e.hc).sub(worldRest(hd,this));C.scale.setScalar(R);hd.add(C);
  this.olhos=[1,-1].map(s=>{const x=s*e.olho,y=.285,rx=.150,ry=.195,g=new BufferGeometry(),nx=20,ny=22,P=[],U=[],I=[],Q=[];
   for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx*2-1,v=j/ny*2-1,k=Math.max(Math.abs(u),Math.abs(v)),l=Math.hypot(u,v)||1,a=u/l*k,b=v/l*k,px=x+a*rx,py=y+b*ry;P.push(px,py,this.z(px,py)+.004+.062*Math.sqrt(Math.max(0,1-(a*a+b*b))));U.push(a,b);Q.push(px,py,this.z(px,py)+.007)}
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;I.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1)}
   g.setAttribute('position',new BufferAttribute(new Float32Array(P),3));g.setAttribute('uv',new BufferAttribute(new Float32Array(U),2));g.setIndex(I);g.computeVertexNormals();{const h=new BufferGeometry();h.setAttribute('position',new BufferAttribute(new Float32Array(Q),3));h.setIndex(I);h.computeVertexNormals();g.setAttribute('aP',h.attributes.position);g.setAttribute('aN',h.attributes.normal)}
   const u={uG:{value:new Vector2()},uL:{value:0},uH:{value:0},uC:{value:new Color().fromArray(e.creme)},uA:{value:s},uB:{value:0}},m=new MeshStandardMaterial({roughness:.12});m.defines={USE_UV:''};
   m.onBeforeCompile=q=>{Object.assign(q.uniforms,u);q.vertexShader='attribute vec3 aP,aN;uniform float uB;\n'+q.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(mix(normal,aN,uB));').replace('#include <begin_vertex>','vec3 transformed=mix(position,aP,uB);');q.fragmentShader='uniform vec2 uG;uniform float uL,uH,uA;uniform vec3 uC;\nfloat tamp;\n'+q.fragmentShader.replace('#include <color_fragment>',`
    vec2 o=vUv;float w=fwidth(o.y)*1.1+.004;vec2 c=o-uG*vec2(.26,.24)-vec2(-uA*.05,.0);float r=length(c*vec2(.84,1.));
    vec3 k=mix(vec3(.97,.95,.92),vec3(.80,.72,.68),smoothstep(.45,1.,o.y));
    k=mix(vec3(.13,.045,.02)+vec3(.42,.15,.03)*smoothstep(.15,-.65,c.y),k,smoothstep(.70-w,.70+w,r));k=mix(vec3(.012,.006,.006),k,smoothstep(.47-w,.47+w,r));
    float a1=length((c-vec2(.24,.28))*vec2(1.,.9)),a2=length(c-vec2(-.24,-.28));k=mix(vec3(1.6),k,smoothstep(.17-w,.17+w,a1));k=mix(vec3(1.05),k,smoothstep(.075-w,.075+w,a2)*.8+.2);
    float x2=o.x*o.x;float cima=mix(1.10,-.46-.0*x2,clamp(uL,-.2,1.))-x2*mix(.18,-.42,clamp(uL,0.,1.));float baixo=mix(-1.25,.42,uH)-x2*mix(-.1,1.05,uH);cima=mix(cima,max(cima,.98),uH*(1.-clamp(uL,0.,1.)));
    float fecha=smoothstep(-w,w,o.y-cima)+smoothstep(w,-w,o.y-baixo);tamp=clamp(fecha,0.,1.);
    float linha=smoothstep(.13+w+.07*max(uL,0.),.13-w+.07*max(uL,0.),abs(o.y-cima-.02))*step(.02,uL+.05)*(1.-uH);float lh=smoothstep(.17+w,.17-w,abs(o.y-baixo-.10+.05*x2)-.11*(1.-x2))*smoothstep(.35,.9,uH)*smoothstep(1.0,.92,abs(o.x));
    float aro=smoothstep(.90-w*2.,.955,length(o))*smoothstep(-.55,.25,o.y)*(1.-uH);
    k=mix(k,uC,tamp);if(uH>.6)k=mix(k,uC,step(baixo,o.y)*smoothstep(.6,.95,uH));k=mix(k,vec3(.045,.012,.01),clamp(linha+lh+aro*(1.-tamp),0.,1.)*1.);diffuseColor.rgb=k;tamp=max(tamp,smoothstep(.6,.95,uH));`).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.10,.62,tamp);')};
   const o=new Mesh(g,m);o.frustumCulled=false;C.add(o);o.u=u;return o});
  // boca: máscara no ponto certo da pele; dentro há fundo, dentes e língua de verdade
  const mk=(ord,cor,extra={})=>{const g=new BufferGeometry(),m=new MeshStandardMaterial({color:cor,roughness:.45,side:DoubleSide,...extra});const o=new Mesh(g,m);o.renderOrder=ord;o.frustumCulled=false;C.add(o);return o};
  const st={stencilWrite:true,stencilRef:1,stencilFunc:EqualStencilFunc,stencilZPass:KeepStencilOp,depthTest:false,depthWrite:false,transparent:true};
  this.masc=mk(1,'#2a0508',{stencilWrite:true,stencilRef:1,stencilFunc:AlwaysStencilFunc,stencilZPass:ReplaceStencilOp,transparent:true,depthWrite:false,roughness:.9});
  this.lingua=mk(2,'#ef6f6c',st);this.dentes=mk(3,'#fffaf0',{...st,roughness:.2});this.dentesB=mk(3,'#fffaf0',{...st,roughness:.2});this.labio=mk(4,'#4a1410',{roughness:.5,transparent:true,depthWrite:false});
  const pos=(o,n,ix)=>{o.geometry.setAttribute('position',new BufferAttribute(new Float32Array(n*3),3));o.geometry.setAttribute('normal',new BufferAttribute(new Float32Array(n*3),3));o.geometry.setIndex(ix)};
  const fita=(n)=>{const I=[];for(let i=0;i<n-1;i++)I.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);return I};
  this.ML=7;pos(this.masc,N*this.ML,(()=>{const I=[],M=this.ML;for(let i=0;i<N-1;i++)for(let r=0;r<M-1;r++){const a=i*M+r;I.push(a,a+1,a+M,a+1,a+M+1,a+M)}return I})());
  pos(this.dentes,N*2,fita(N));pos(this.dentesB,N*2,fita(N));pos(this.lingua,N*2,fita(N));
  this.LL=6;const n2=N*2;pos(this.labio,n2*this.LL,(()=>{const I=[];for(let i=0;i<n2;i++)for(let k=0;k<this.LL;k++){const a=i*this.LL+k,b=i*this.LL+(k+1)%this.LL,c=((i+1)%n2)*this.LL+k,d=((i+1)%n2)*this.LL+(k+1)%this.LL;I.push(a,b,c,b,d,c)}return I})());
  this.boca()}
 boca(){const f=this.f,W=.44*f.larg,ab=Math.max(0,f.abre),yc=-.345+(1-Math.min(1,ab*1.3))*-.03,S=f.sor*.115,cima=[],baixo=[];
  for(let i=0;i<N;i++){const u=i/(N-1)*2-1,a=u*u;cima.push([u*W,yc+S*(a*1.5-.5)-(1-a)*.012*ab]);baixo.push([u*W,yc+S*(a*1.5-.5)-Math.pow(Math.max(0,1-Math.pow(Math.abs(u),2.3)),.62)*(.30*ab)-.002])}
  const B=[...cima,...baixo.slice().reverse()],z=(x,y,d=.006)=>this.z(x,y)+d,P=(o,i,x,y,d,nx=0,ny=0,nz=1)=>{const a=o.geometry.attributes;a.position.setXYZ(i,x,y,z(x,y,d));a.normal.setXYZ(i,nx,ny,nz)},n2=N*2;
  for(let i=0;i<N;i++)for(let r=0;r<this.ML;r++){const k=r/(this.ML-1);P(this.masc,i*this.ML+r,cima[i][0],lerp(cima[i][1],baixo[i][1],k),.009)}
  const hd=Math.min(.085,.30*ab*.42),hb=Math.max(0,ab-.55)*.11;for(let i=0;i<N;i++){const u=i/(N-1)*2-1,[x,y]=cima[i],[xb,yb]=baixo[i],c=1-Math.pow(Math.abs(u),5)*.55;P(this.dentes,i*2,x,y+.02,.008,u*.5,.2);P(this.dentes,i*2+1,x*.97,y-hd*c,.008,u*.5,-.5);
   P(this.dentesB,i*2,xb*.86,yb-.02,.008,u*.5,.3);P(this.dentesB,i*2+1,xb*.86,yb+hb*c*.6,.008,u*.5,.6);
   const lw=W*.62*u,ly=yc-S*.5-.30*ab;P(this.lingua,i*2,lw,ly-.05,.008,u*.4,-.2);P(this.lingua,i*2+1,lw,ly+(.115*ab)*Math.sqrt(Math.max(0,1-u*u*.98))-Math.exp(-u*u*60)*.012*ab,.008,u*.7,.75)}
  const gr=.0165+.004*ab,L=this.LL;for(let i=0;i<n2;i++){const [x,y]=B[i],a=B[(i+n2-1)%n2],b=B[(i+1)%n2];let tx=b[0]-a[0],ty=b[1]-a[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;const canto=(i%N===0||i%N===N-1)?.75:1;for(let k=0;k<L;k++){const t=k/L*6.283,c=Math.cos(t)*gr*canto,s=Math.sin(t)*gr*canto*.7;P(this.labio,i*L+k,x-ty*c,y+tx*c,.004+s,-ty*Math.cos(t),tx*Math.cos(t),Math.sin(t))}}
  for(const o of[this.masc,this.dentes,this.dentesB,this.lingua,this.labio]){o.geometry.attributes.position.needsUpdate=true;o.geometry.attributes.normal.needsUpdate=true}
  this.dentes.visible=this.lingua.visible=ab>.12;this.dentesB.visible=hb>.01}
 cara_(n){this.alvo={...ROSTO[n]||ROSTO.normal};return this}
 // ---------- movimentos ----------
 toca(n,{mistura=.28,laco=true,vel=1}={}){const c=this.clips[n];if(!c||this.atual?.c===c&&laco)return this;for(const b of this.ossos)this.poseA.get(b).copy(b.quaternion);this.hipA=this.hipN?[...this.hipN]:null;this.mix=0;this.dmix=mistura;this.atual={c,n,t:0,laco,vel};return this}
 pose(dt){const a=this.atual;if(!a)return;const c=a.c;a.t+=dt*a.vel;let F=a.t*c.fps;const n=c.n;if(a.laco)F%=(n-1);else if(F>=n-1){F=n-1;if(!a.fim){a.fim=true;this.aoFim?.(a.n)}}
  const i=Math.min(F|0,n-2),k=F-i;this.mix=Math.min(1,this.mix+dt/this.dmix);const e=this.mix*this.mix*(3-2*this.mix);
  for(const n of SOLTOS)this.b[n]?.quaternion.identity();for(const l of'LR')for(const n of['armL','hand']){const o=this.b[n+l];o.position.copy(this.pos0.get(o))}
  for(const o in c.r){const b=this.b[o];if(!b)continue;const r=c.r[o];q0.fromArray(r,i*4);q1.fromArray(r,(i+1)*4);q0.slerp(q1,k);if(e<1)b.quaternion.copy(this.poseA.get(b)).slerp(q0,e);else b.quaternion.copy(q0)}
  const h=[0,1,2,3].map(j=>lerp(c.h[i*4+j],c.h[(i+1)*4+j],k));this.hipN=this.hipA&&e<1?h.map((x,j)=>lerp(this.hipA[j],x,e)):h}
 // corpo mais largo que o do ator: mão não entra na barriga nem na cabeça
 desvia(){const e=this.e,b=this.b;for(let v=0;v<2;v++)for(const l of'LR'){if(l===this.livre)continue;for(const [nome,raio] of[['hand',.10],['armL',.06]]){this.g.updateWorldMatrix(false,true);const p=b[nome+l].getWorldPosition(v0);for(const el of e.bate||[]){const o=b[el.o];q0.copy(o.getWorldQuaternion(q1)).invert();v1.copy(p).sub(o.getWorldPosition(v2)).applyQuaternion(q0);v3.fromArray(el.c);v1.sub(v3);const rx=el.r[0]+raio,ry=el.r[1]+raio,rz=el.r[2]+raio,d=Math.hypot(v1.x/rx,v1.y/ry,v1.z/rz);if(d>=1||d<.05)continue;
    v1.multiplyScalar(1/d);v1.add(v3).applyQuaternion(q1).add(v2);this.gira(b['armU'+l],p,v1);break}}}}
 alcanca(l,alvo,peso=1,lado=.5){const b=this.b,A=b['armU'+l],B=b['armL'+l],H=b['hand'+l],s=l==='L'?1:-1;this.g.updateWorldMatrix(false,true);const a=A.getWorldPosition(new Vector3()),e=B.getWorldPosition(new Vector3()),h=H.getWorldPosition(new Vector3());let L1=a.distanceTo(e),L2=e.distanceTo(h),t=h.clone().lerp(alvo,peso),d=t.clone().sub(a);const est=clamp(d.length()/((L1+L2)*.97),1,1.6);if(est>1.001){B.position.copy(this.pos0.get(B)).multiplyScalar(est);H.position.copy(this.pos0.get(H)).multiplyScalar(est);L1*=est;L2*=est;A.updateWorldMatrix(false,true);B.getWorldPosition(e);H.getWorldPosition(h)}const D=clamp(d.length(),Math.abs(L1-L2)*1.02+.02,(L1+L2)*.995);d.normalize();
  const x=(L1*L1-L2*L2+D*D)/(2*D),y=Math.sqrt(Math.max(0,L1*L1-x*x)),dir=new Vector3(s*lado,-1,-.15).applyQuaternion(b.chest.getWorldQuaternion(q1));dir.addScaledVector(d,-dir.dot(d)).normalize();const ne=a.clone().addScaledVector(d,x).addScaledVector(dir,y),nh=a.clone().addScaledVector(d,D);
  if(peso<1)ne.lerp(e,1-peso);this.gira(A,e,ne);this.gira(B,H.getWorldPosition(new Vector3()),nh)}
 segura(obj,l='R'){this.solta(l);if(!obj)return;(this.itens??={})[l]=obj;const M=this.e.mao,s=l==='L'?1:-1;obj.position.set(s*.7071*M*.95-s*.7071*M*.42,-.7071*M*.95-.7071*M*.42,0);obj.rotation.set(0,0,0);obj.scale.setScalar(M/.215);this.b['hand'+l].add(obj)}
 // vira a mão: dedos para f, polegar para u
 vira(l,f,u,peso){const s=l==='L'?1:-1,d=new Vector3(s*.7071,-.7071,0),z=new Vector3(0,0,1),B=new Matrix4().makeBasis(d,z,d.clone().cross(z)),x=f.clone().normalize(),y=u.clone().addScaledVector(x,-u.dot(x)).normalize(),A=new Matrix4().makeBasis(x,y,x.clone().cross(y)),h=this.b['hand'+l],q=new Quaternion().setFromRotationMatrix(A.multiply(B.transpose()));q.premultiply(this.g.getWorldQuaternion(q1));h.quaternion.slerp(h.parent.getWorldQuaternion(new Quaternion()).invert().multiply(q),peso);h.updateWorldMatrix(false,true)}
 // ação com começo, meio e fim: mão pega, leva à boca, mastiga ou bebe
 come(obj,{vezes=3,bebe=false,fim}={}){let u=0;const D=bebe?3.4:.6+vezes*1.25+.5;this.solta('R');this.cara_('normal');const M=this.e.mao,R=this.e.R,v=new Vector3(),w=new Vector3(),e0=M/.215*1.3;let mord=0;obj.removeFromParent();this.g.add(obj);this.livre='R';
  this.age=dt=>{u+=dt;const pes=clamp(u/.42,0,1)*clamp((D-u)/.35,0,1);let p;if(bebe)p=clamp((u-.35)/.55,0,1)*clamp((D-.45-u)/.45,0,1);else{const c=(u-.45)/1.25,q=c-Math.floor(c);p=c<0||c>=vezes?0:clamp(q/.26,0,1)*clamp((.70-q)/.24,0,1);if(c>=0&&c<vezes&&q>.42&&mord<=Math.floor(c)){mord++;this.mast=.75;obj.userData.morde?.(mord/vezes)}}
   const s=p*p*(3-2*p),pe=pes*pes*(3-2*pes);if(bebe)this.b.head.quaternion.multiply(q2.setFromAxisAngle(EIX[0],-.20*s));this.g.updateWorldMatrix(false,true);const inv=new Matrix4().copy(this.g.matrixWorld).invert();
   this.boca3(v).applyMatrix4(inv);w.set(-.62,-.52,.95).multiplyScalar(R).applyMatrix4(this.cara.matrixWorld).applyMatrix4(inv);
   const tam=(bebe?.30:obj.userData.tam??.22)*e0,dir=new Vector3(.12,1,-.05).lerp(bebe?new Vector3(.42,-.34,-.84):new Vector3(.55,.18,-.80),s).normalize(),item=w.clone().lerp(v.clone().addScaledVector(dir,-tam),s);
   const f=new Vector3(.25,.15,1).lerp(new Vector3(.05,.95,.35),s);f.addScaledVector(dir,-f.dot(dir)).normalize();const palma=f.clone().cross(dir).negate(),of=f.clone().multiplyScalar(M*.80).addScaledVector(palma,M*.55).addScaledVector(dir,(bebe?.05:.09)*e0),mao=item.clone().sub(of);
   this.alcanca('R',mao.applyMatrix4(this.g.matrixWorld),pe,.8);this.vira('R',f,dir,pe);this.b.fingR.quaternion.slerp(q2.setFromAxisAngle(EIX[2],1.15),pe);
   const h=this.b.handR.getWorldPosition(new Vector3()).applyMatrix4(inv);obj.position.copy(h).add(of);obj.quaternion.setFromUnitVectors(EIX[1],dir);
   obj.scale.setScalar(Math.max(.001,e0*pe*(!bebe&&mord>=vezes?.001:1)));this.alvo.abre=bebe?.05+.16*s:.05+(this.mast>0?0:.75*s);this.alvo.larg=bebe?.40:.72;this.alvo.lid=bebe?.45*s:0;this.alvo.sob=.3*s;
   if(u>=D){this.age=null;this.livre=null;this.solta('R');this.cara_('feliz');fim?.()}};(this.itens??={}).R=obj;return this}
 solta(l){const o=this.itens?.[l];if(o){o.removeFromParent();delete this.itens[l]}}
 boca3(v=new Vector3()){return v.set(0,-.36,this.z(0,-.36)+.10).applyMatrix4(this.cara.matrixWorld)}
 sentado(k){const b=this.b,e=this.e,G=this.g.scale.y;this.chao(true);for(const l of'LR'){const s=l==='L'?1:-1,F=b['foot'+l],p=F.getWorldPosition(new Vector3()),lo=this.g.worldToLocal(p.clone());const a=lo.clone();a.y=e.pe[1];this.gira(b['legU'+l],p,p.clone().lerp(this.g.localToWorld(a),k));const w=new Quaternion().setFromEuler(new Euler(0,s*.42,0)).premultiply(this.g.getWorldQuaternion(new Quaternion()));F.quaternion.slerp(F.parent.getWorldQuaternion(new Quaternion()).invert().multiply(w),k);F.updateWorldMatrix(false,true);if(l===this.livre)continue;
   const kp=clamp((1.35-e.perna)*1.6,0,.75),j=b['legL'+l].getWorldPosition(new Vector3()).lerp(F.getWorldPosition(new Vector3()),kp),t=j.add(new Vector3(-s*.02-s*.05*kp,e.rj*.9+.07-.05*kp,.05+.10*kp).multiplyScalar(G).applyQuaternion(this.g.quaternion));this.alcanca(l,t,k*.97,.9);this.vira(l,new Vector3(-s*.35,-.55,.8),new Vector3(-s,.1,-.2),k*.9)}}
 gira(o,de,para){const c=o.getWorldPosition(new Vector3()),a=de.clone().sub(c).normalize(),d=para.clone().sub(c).normalize();q2.setFromUnitVectors(a,d);const w=o.getWorldQuaternion(new Quaternion()),pw=o.parent.getWorldQuaternion(new Quaternion()).invert();o.quaternion.copy(pw.multiply(q2.multiply(w)));o.updateWorldMatrix(false,true)}
 chao(sent){const b=this.b,e=this.e,h=this.hipN||[0,1,0,0];const H=b.hips;H.position.set(h[0]*e.perna,h[1]*e.perna,h[2]*e.perna);this.g.updateWorldMatrix(false,true);let m=9;const inv=this.g.matrixWorld;const y=(n,r,dy=0,dz=0)=>{v0.set(0,dy,dz).applyMatrix4(b[n].matrixWorld);v0.sub(v1.setFromMatrixPosition(inv));m=Math.min(m,v0.y/this.g.scale.y-r)};
  if(!sent)for(const l of'LR'){y('foot'+l,.055,-e.pe[1]+.055,e.pe[2]);y('foot'+l,.055,-e.pe[1]+.055,-.10);y('legL'+l,e.rj);y('hand'+l,.12);y('armL'+l,.14)}
  for(const s of e.bate||[]){v0.fromArray(s.c).applyMatrix4(b[s.o].matrixWorld);v0.sub(v1.setFromMatrixPosition(inv));m=Math.min(m,v0.y/this.g.scale.y-s.r[1]*.97)}
  H.position.y+=Math.max(0,h[3])*e.perna-m}
 // ---------- vida por cima do movimento ----------
 vive(dt,t){const b=this.b,add=(o,ax,a)=>o&&o.quaternion.multiply(q2.setFromAxisAngle(EIX[ax],a));
  const r=Math.sin(t*1.75),resp=this.folego||1;b.chest.scale.setScalar(1+.012*r*resp);b.spine.scale.set(1+.010*r*resp,1,1+.016*r*resp);b.head.scale.setScalar(1/(1+.012*r*resp));
  const l=this.olha;l.lerp(this.olhaA,1-Math.exp(-dt*7));add(b.head,1,l.x*.42);add(b.head,0,-l.y*.26);add(b.head,2,Math.sin(t*.9)*.018);
  // orelha e rabo com mola
  for(const [n,ax,k,am,f] of MOLAS){const o=b[n];if(!o)continue;let s=this.mola[n+ax];const alvo=o.parent.getWorldQuaternion(q0);const w=ax===1?2*(alvo.y*alvo.w+alvo.x*alvo.z):2*(alvo.x*alvo.w);if(!s)s=this.mola[n+ax]={p:w,v:0};s.v+=((w-s.p)*k-s.v*am)*dt;s.p+=s.v*dt;add(o,ax,clamp((s.p-w)*f,-.7,.7))}
  const cal=this.rabo??1;for(let i=0;i<8;i++){const o=b['tail'+i];o.quaternion.multiply(q2.setFromAxisAngle(EIX[1],Math.sin(t*1.5*cal-i*.55)*.055*(1+i*.12)*cal));o.quaternion.multiply(q2.setFromAxisAngle(EIX[0],Math.sin(t*1.1-i*.5+1)*.035))}
  add(b.earL,2,Math.max(0,Math.sin(t*.73))**24*.16*Math.sin(t*22));add(b.earR,2,Math.max(0,Math.sin(t*.61+2))**24*.16*Math.sin(t*21))}
 face(dt,t){const f=this.f,a=this.alvo,k=1-Math.exp(-dt*11);for(const n in a)f[n]=lerp(f[n],a[n],k);let ab=f.abre;if(this.fala>0){this.fala-=dt;f.abre=lerp(f.abre,.12+.55*Math.abs(Math.sin(t*9.5)*Math.sin(t*5.3+1)),.75)}if(this.mast>0){this.mast-=dt;f.abre=.05+.16*Math.max(0,Math.sin(t*13));f.larg=.62+.06*Math.sin(t*13)}
  this.prox-=dt;if(this.prox<0){this.pisca=1;this.prox=2+Math.random()*3.6;if(Math.random()<.18)this.prox=.24}let p=0;if(this.pisca>0){this.pisca-=dt/.17;p=Math.sin(Math.max(0,this.pisca)*Math.PI)}
  this.boca();f.abre=this.fala>0||this.mast>0?f.abre:ab;for(const o of this.olhos){o.u.uL.value=Math.max(f.lid,p);o.u.uH.value=f.feliz;o.u.uB.value=Math.max(clamp(Math.max(f.lid,p),0,1),f.feliz)*.9;o.u.uG.value.copy(this.olha)}
  for(const [l,s] of[['L',1],['R',-1]]){const o=this.m['sobr'+l];if(!o)continue;const M=this.sob??={},g=M[l]??=(()=>{const ge=desquantiza(o,this),n=new Mesh(ge,o.material);n.frustumCulled=false;o.visible=false;this.cara.add(n);const p=ge.attributes.position,b=new Float32Array(p.array);for(let i=0;i<p.count;i++)b[i*3+2]-=this.z(b[i*3],b[i*3+1]);return{p,b}})();
   const br=f.brava,dy=f.sob*.055-Math.max(0,br)*.05-Math.max(f.lid,0)*.02,an=s*br*.30,dx=-s*Math.max(0,br)*.02,K=dy*31+an*7;if(Math.abs((g.k??9)-K)<.004)continue;g.k=K;const c=Math.cos(an),e=Math.sin(an),p=g.p.array,q=g.b;for(let i=0;i<p.length;i+=3){const x=q[i]-s*.35,y=q[i+1]-.54;p[i]=s*.35+dx+x*c-y*e;p[i+1]=.54+dy+x*e+y*c;p[i+2]=this.z(p[i],p[i+1])+q[i+2]}g.p.needsUpdate=true}
  const jw=this.b.jaw;}
 anda(dt){dt=Math.min(dt,.05);this.t+=dt;const t=this.t;this.uT.value=t;this.pose(dt);this.vive(dt,t);if(this.atual?.n==='senta')this.sentado(this.mix);this.age?.(dt);this.desvia();const st=this.atual?.n==='senta';if(st){const y=this.b.hips.position.y;this.chao();const y1=this.b.hips.position.y;this.b.hips.position.y=lerp(y1,y,this.mix)}else this.chao();this.extra?.(dt,t);this.face(dt,t)}
}
const SOLTOS=['earL','earR','hair','jaw',...Array.from({length:8},(_,i)=>'tail'+i)];
const MOLAS=[['earL',1,190,9,.7],['earR',1,190,9,.7],['earL',0,190,9,.6],['earR',0,190,9,.6],['tail0',1,60,6,.35],['tail2',1,48,5,.4],['tail4',1,40,4.5,.45],['tail2',0,48,5,.35],['hair',0,120,8,.6]];
function worldRest(b){const v=new Vector3();for(let o=b;o&&!o.isScene&&o.type!=='Group';o=o.parent)v.add(o.position);return v}
function g_updateRest(){}
function desquantiza(o,B){const g=o.geometry.clone(),p=g.attributes.position,a=new Float32Array(p.count*3),n=g.attributes.normal,nn=new Float32Array(p.count*3),e=B.e,i=o.geometry.attributes.skinIndex,bi=o.skeleton.bones.indexOf(B.b.head),M=o.skeleton.boneInverses[bi],w=worldRest(B.b.head);
 for(let k=0;k<p.count;k++){v0.fromBufferAttribute(p,k).applyMatrix4(M).add(w);a[k*3]=(v0.x-e.hc[0])/e.R;a[k*3+1]=(v0.y-e.hc[1])/e.R;a[k*3+2]=(v0.z-e.hc[2])/e.R;v0.fromBufferAttribute(n,k).normalize().toArray(nn,k*3)}
 const r=new BufferGeometry();r.setAttribute('position',new BufferAttribute(a,3));r.setAttribute('normal',new BufferAttribute(nn,3));const c=g.attributes.color,cc=new Float32Array(p.count*3);for(let k=0;k<p.count;k++){cc[k*3]=c.getX(k);cc[k*3+1]=c.getY(k);cc[k*3+2]=c.getZ(k)}r.setAttribute('color',new BufferAttribute(cc,3));r.setIndex(g.index);return r}
// ---------- coisas para a mão ----------
const mat=(c,r=.4,x={})=>new MeshStandardMaterial({color:c,roughness:r,...x});
export const COISAS={
 agua(){const g=new Group(),L=(p,m)=>{const o=new Mesh(new LatheGeometry(p.map(q=>new Vector2(...q)),24),m);g.add(o);return o};L([[0,-.25],[.10,-.25],[.115,-.23],[.115,.0],[.105,.03],[.115,.06],[.105,.14],[.05,.20],[.05,.23]],mat('#5cc4f2',.08,{transparent:true,opacity:.88}));L([[0,.215],[.06,.215],[.06,.285],[.045,.295],[0,.295]],mat('#2468d8',.4));L([[.117,-.12],[.117,-.02]],mat('#ffffff',.5));return g},
 halter(){const g=new Group(),c=(r,h,x,m)=>{const o=new Mesh(new CylinderGeometry(r,r,h,24),m);o.rotation.x=Math.PI/2;o.position.z=x;g.add(o)};c(.035,.5,0,mat('#c9ced6',.25,{metalness:.6}));for(const s of[1,-1]){c(.15,.09,s*.21,mat('#2b2f38',.45));c(.115,.07,s*.285,mat('#ff7a1a',.45))}return g},
 banana(){const g=new Group();g.userData.tam=.27;const P=[[-.24,.10],[-.16,-.02],[-.02,-.08],[.13,-.03],[.22,.10]].map(p=>new Vector3(p[1]*1.2,p[0]*1.3,0)),geo=new TubeGeometry(new CatmullRomCurve3(P),28,.078,10),p=geo.attributes.position;const o=new Mesh(geo,mat('#ffd23a',.45)),a=new Mesh(new SphereGeometry(.045,10,8),mat('#5d3b1a',.7));a.position.copy(P[4]);o.scale.set(1,1,1);const b=a.clone();b.position.copy(P[0]);b.scale.setScalar(.8);g.add(o,a,b);const n=geo.index.count;o.userData={};g.userData.morde=k=>{geo.setDrawRange(0,Math.floor(n*(1-k*.8)/60)*60);a.visible=false};return g},
 emoji(e){const c=document.createElement('canvas');c.width=c.height=192;const x=c.getContext('2d');x.font='150px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,96,104);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;const s=new Sprite(new SpriteMaterial({map:t,toneMapped:false,transparent:true})),g=new Group();s.scale.setScalar(.46);g.add(s);g.userData.morde=k=>{x.globalCompositeOperation='destination-out';x.beginPath();for(let i=0;i<4;i++)x.arc(30+i*14+k*70,20+i*26,26,0,7);x.fill();t.needsUpdate=true};return g}};
// ---------- palco ----------
export class Palco{
 constructor(cv,{dpr=2}={}){const r=this.r=new WebGLRenderer({canvas:cv,antialias:true,alpha:true,stencil:true,preserveDrawingBuffer:!!self.FOTO_,powerPreference:'low-power'});r.setPixelRatio(dpr);r.toneMapping=NeutralToneMapping;r.toneMappingExposure=1.02;const s=this.s=new Scene(),p=new PMREMGenerator(r);s.environment=p.fromScene(new RoomEnvironment(),.04).texture;p.dispose();s.environmentIntensity=.55;
  const k=this.sol=new DirectionalLight('#fff3e0',2.1);k.position.set(2,4,5);s.add(k);const b=this.contra=new DirectionalLight('#ffc890',1.3);b.position.set(-3,3,-4);s.add(b);this.c=new PerspectiveCamera(24,1,.1,100);
  const cv2=document.createElement('canvas');cv2.width=cv2.height=128;const x=cv2.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(30,12,6,.55)');g.addColorStop(.5,'rgba(30,12,6,.22)');g.addColorStop(1,'rgba(30,12,6,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
  const m=this.sombra=new Mesh(new CircleGeometry(1,32),new MeshBasicMaterial({map:new CanvasTexture(cv2),transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.renderOrder=-1;s.add(m)}
 tamanho(w,h){this.r.setSize(w,h,false);this.c.aspect=w/h;this.c.updateProjectionMatrix()}
 enquadra(H,{gira=0,alto=.1,perto=1,cy=.5}={}){const D=H/perto/(2*Math.tan(this.c.fov*Math.PI/360));this.c.position.set(Math.sin(gira)*D,H*cy+D*alto,Math.cos(gira)*D);this.c.lookAt(0,H*cy,0)}
 desenha(b){if(b){const p=b.b.hips.getWorldPosition(v0),e=b.e,a=clamp(1-(p.y-e.perna)*.25,.35,1.1);this.sombra.position.set(p.x,.004,p.z+.05);const l=(e.larg||1.1)*(1.35-a*.2);this.sombra.scale.set(l,l*.8,1);this.sombra.material.opacity=a}this.r.render(this.s,this.c)}
}
export const carrega=async(url,clips)=>{const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);const g=typeof url==='string'?await l.loadAsync(url):await l.parseAsync(url,'');return new Boneco(g,clips)};
// movimentos: quaternions em 16 bits
export const abreMovs=(j,buf)=>{const a=new Int16Array(buf.buffer??buf,buf.byteOffset??0,(buf.byteLength)>>1),out={};for(const n in j.c){const c=j.c[n],r={};let o=c.o;for(const b of c.b){const f=new Float32Array(c.n*4);if(c.fixo?.includes(b)){for(let i=0;i<c.n*4;i++)f[i]=a[o+i%4]/32767;o+=4}else{for(let i=0;i<c.n*4;i++)f[i]=a[o+i]/32767;o+=c.n*4}r[b]=f}const h=new Float32Array(c.n*4);for(let i=0;i<c.n*4;i++)h[i]=a[o+i]/4096;out[n]={n:c.n,fps:c.fps,r,h}}return out};
