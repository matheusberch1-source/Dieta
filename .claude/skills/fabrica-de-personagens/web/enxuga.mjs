// GLB cheio -> leve: simplifica cada peça sem perder a forma, junta por material e comprime (meshoptimizer + glTF-Transform)
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {weld,joinPrimitives,reorder,meshopt,prune,quantize} from '@gltf-transform/functions';
import {MeshoptSimplifier as Z,MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';import fs from 'fs';
await Z.ready;await MeshoptEncoder.ready;await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
for(let i=2;i<process.argv.length;i+=2){const d=await io.read(process.argv[i]);let tri=0;
for(const m of d.getRoot().listMeshes()){const ps=m.listPrimitives();for(const p of ps){
 const pos=p.getAttribute('POSITION').getArray(),nor=p.getAttribute('NORMAL').getArray(),cor=p.getAttribute('COLOR_0').getArray(),n=pos.length/3,at=new Float32Array(n*6),ix=new Uint32Array(p.getIndices().getArray()),alvo=p.getExtras().alvo;
 for(let k=0;k<n;k++){at.set(nor.subarray(k*3,k*3+3),k*6);at.set(cor.subarray(k*4,k*4+3),k*6+3)}
 if(ix.length/3>alvo){const [r]=Z.simplifyWithAttributes(ix,pos,3,at,6,[.55,.55,.55,.9,.9,.9],null,alvo*3,.05,['LockBorder']);p.getIndices().setArray(new Uint32Array(r))}
 tri+=p.getIndices().getCount()/3;p.setExtras({})}
 if(ps.length>1){const j=joinPrimitives(ps);ps.forEach(p=>{m.removePrimitive(p);p.dispose()});m.addPrimitive(j)}}
await d.transform(prune(),weld(),reorder({encoder:MeshoptEncoder}),meshopt({encoder:MeshoptEncoder,level:'medium',quantizePosition:14,quantizeNormal:8,quantizeColor:8,quantizeWeight:8}));
await io.write(process.argv[i+1],d);console.log(process.argv[i+1],tri|0,'tri',(fs.statSync(process.argv[i+1]).size/1024|0)+' KB')}
