// descomprime a biblioteca de movimentos (uma vez só)
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS,EXTMeshoptCompression,KHRMeshQuantization} from '@gltf-transform/extensions';import {MeshoptDecoder} from 'meshoptimizer';import fs from 'fs';import path from 'path';
await MeshoptDecoder.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});const [,,de,para]=process.argv;fs.mkdirSync(para,{recursive:true});
for(const f of fs.readdirSync(de))if(/glb$/.test(f)){const d=await io.read(path.join(de,f));for(const e of d.getRoot().listExtensionsUsed())if(/meshopt/i.test(e.extensionName))e.dispose();await io.write(path.join(para,f),d)}
console.log(fs.readdirSync(para).length)
