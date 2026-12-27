// Website specifications confirmed by the manufacturer on 27 December 2026.
// Catalogue 2.0 p.5 agrees through 315. Page 7 differs. Neither table lists 420.
export const CMH_TO_CFM = 1 / (60 * 0.3048 ** 3);
const rows = [
  // Model, min CMH, max CMH, length, width, height (mm)
  [35, 3000, 4000, 720, 550, 680],
  [70, 6500, 7500, 1240, 550, 680],
  [105, 10000, 10500, 1760, 550, 680],
  [140, 13500, 14500, 1240, 550, 1360],
  [210, 20500, 21500, 1760, 550, 1360],
  [280, 27500, 28500, 1760, 550, 2040],
  [315, 31000, 32000, 1760, 550, 2040],
  [420, 41500, 42500, 2280, 550, 2040],
];
const supply = '220/240V 50Hz 1ph';
export const AESP_MODELS = rows.map(([number,minCmh,maxCmh,l,w,h]) => {
  const pending = minCmh == null;
  const tier = pending ? null : h / 680;
  const slug = 'aesp-' + number;
  return {
    number, id:'AESP '+number, slug, url:'/products/'+slug+'/',
    suction:number===105 ? {inner:'1500 × 490 mm',outer:'1600 × 590 mm'} : null,
    pending, review:pending,
    minCmh,maxCmh,l,w,h,tier,power:pending ? null : supply,
    tierLabel:pending ? null : ['','Single-Floor','Double-Floor','Three-Floor'][tier],
    minCfm:pending ? null : Math.round(minCmh*CMH_TO_CFM), maxCfm:pending ? null : Math.round(maxCmh*CMH_TO_CFM)
  };
});
export const SIZED_MODELS = AESP_MODELS.filter(m=>!m.pending);
