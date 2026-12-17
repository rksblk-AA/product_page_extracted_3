// The project brief and existing site take precedence over conflicting catalogue rows.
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
  const tier = h / 680;
  const slug = 'aesp-' + number;
  return {
    number, id:'AESP '+number, slug, url:'/products/'+slug+'/',
    minCmh,maxCmh,l,w,h,tier,power:supply,
    tierLabel:['','Single-Floor','Double-Floor','Three-Floor'][tier],
    minCfm:Math.round(minCmh*CMH_TO_CFM), maxCfm:Math.round(maxCmh*CMH_TO_CFM)
  };
});
