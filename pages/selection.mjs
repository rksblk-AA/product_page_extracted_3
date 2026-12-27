import { SIZED_MODELS as models } from './models.mjs';

// A candidate must meet both limits. The enclosure check excludes duct transitions,
// service clearances and the combined footprint of any parallel arrangement.
export function shortlist(flow, space = [], kitchen = true) {
  if (!Number.isFinite(flow) || flow <= 0 || flow > Number.MAX_SAFE_INTEGER)
    return { status:'invalid', options:[] };
  if (space.some(n => n != null && (!Number.isFinite(n) || n <= 0)))
    return { status:'space', options:[] };
  if (!kitchen) return { status:'process', options:[] };
  const fits = m => [m.l,m.w,m.h].every((v,i) => space[i] == null || space[i] >= v);
  const direct = models.find(m => flow >= m.minCmh && flow <= m.maxCmh);
  const options = [];
  for (const model of models) {
    if (!fits(model)) continue;
    const count = Math.ceil(flow / model.maxCmh);
    if (count < 1 || count * model.minCmh > flow || count * model.maxCmh < flow) continue;
    options.push({model,count,perUnit:flow/count});
  }
  options.sort((a,b) => a.count-b.count || a.model.maxCmh-b.model.maxCmh);
  const status = direct ? (!fits(direct) ? 'fit' : direct.review ? 'review' : 'single') :
    flow < models[0].minCmh ? 'below' : flow > models.at(-1).maxCmh ? 'above' : 'gap';
  return {status,options};
}
