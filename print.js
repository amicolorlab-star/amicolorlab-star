function checkPrint(width, height, short, long, target) {
  if (![width,height,short,long,target].every(n => Number.isFinite(n) && n > 0))
    throw new Error('Dimensions and PPI must be positive');
  const [w,h] = width > height ? [long,short] : [short,long];
  const fill = Math.min(width/w,height/h);
  const fit = Math.max(width/w,height/h);
  return {
    pixels: [Math.round(w*target), Math.round(h*target)],
    fillPpi: fill, fitPpi: fit,
    cropPercent: 100*(1-fill/fit),
    margins: [(w-width/fit)/2,(h-height/fit)/2].map(x=>Math.max(0,x))
  };
}
if (typeof module !== 'undefined') module.exports = checkPrint;
