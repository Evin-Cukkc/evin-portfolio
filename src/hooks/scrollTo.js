export function scrollTo(id){
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({behavior:reduce?'auto':'smooth'});
}
