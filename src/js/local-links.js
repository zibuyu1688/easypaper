// Keep clean public URLs usable when opening the exported folder offline.
if(location.protocol==='file:'){
 const base=new URL('../../',document.currentScript.src);
 for(const a of [...document.querySelectorAll('a[href^="/"]'),...document.getElementById('alternate-resources')?.content.querySelectorAll('a[href^="/"]')||[]]){
  const url=new URL(a.getAttribute('href'),base);
  const file=({'/':'index.html','/en':'en/index.html'})[url.pathname]||url.pathname.slice(1)+'.html';
  a.href=new URL(file+url.search,base).href
 }
}
