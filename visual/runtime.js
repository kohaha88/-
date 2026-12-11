export const loaders = {
 gsap:()=>import('gsap'),
 lucide:()=>import('lucide'),
 rive:()=>import('@rive-app/canvas'),
 lottie:()=>import('lottie-web'),
 chart:()=>import('chart.js/auto'),
 pixi:()=>import('pixi.js'),
 iconify:()=>import('@iconify/iconify'),
 anime:()=>import('animejs'),
 cytoscape:()=>import('cytoscape'),
 particles:async()=>{const {tsParticles}=await import('@tsparticles/engine');const {loadSlim}=await import('@tsparticles/slim');await loadSlim(tsParticles);return tsParticles;}
};
const cache=new Map();
export function loadVisual(name){if(!loaders[name])return Promise.reject(new Error('Unknown visual module: '+name));if(!cache.has(name))cache.set(name,loaders[name]().catch(e=>{cache.delete(name);throw e}));return cache.get(name);}
