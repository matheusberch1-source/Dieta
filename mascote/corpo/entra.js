import { buildModel, POSES } from './character/index.js';
import { compileModel } from './riv/compile.js';
export const fazCorpo = (p, cores) => compileModel(buildModel(p, cores));
export { POSES };
