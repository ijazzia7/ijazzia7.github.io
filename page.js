/* Films on project pages play silently while they are in view. */
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const eye=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!calm)e.target.play().catch(()=>{});else e.target.pause()}),{threshold:.25});
document.querySelectorAll('video[data-loop]').forEach(v=>{if(calm)v.controls=true;eye.observe(v)});
}
