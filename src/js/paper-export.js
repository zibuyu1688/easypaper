// Vector PDF. Input geometry in millimetres, PDF media box in points.
function pdfBytes({w,h,bg,ink,shapes}){
 const pt=72/25.4;
 const rgb=c=>c.slice(1).match(/../g).map(hex=>rnd(parseInt(hex,16)/255)).join(' ');
 let ops=[pt+' 0 0 -'+pt+' 0 '+h*pt+' cm',rgb(bg)+' rg','0 0 '+w+' '+h+' re f',rgb(ink)+' RG'];
 let style='';
 for(const [x,y,X,Y,m,z] of shapes){
  const id=m+' '+z;
  if(id!==style){
   if(style)ops.push('S');
   ops.push(z+' w '+(m>=2?1:0)+' J ['+dash(m,z).join(' ')+'] 0 d');style=id
  }
  ops.push(x+' '+y+' m '+X+' '+Y+' l')
 }
 if(style)ops.push('S');
 const content=ops.join('\n')+'\n';
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count 1 /Kids [3 0 R] >>','<< /Type /Page /Parent 2 0 R /Resources << >> /MediaBox [0 0 '+rnd(w*pt)+' '+rnd(h*pt)+'] /Contents 4 0 R >>','<< /Length '+content.length+' >>\nstream\n'+content+'endstream'];
 let out='%PDF-1.4\n',xref='xref\n0 5\n0000000000 65535 f \n';
 objects.forEach((obj,i)=>{xref+=String(out.length).padStart(10,'0')+' 00000 n \n';out+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'});
 return out+xref+'trailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n'+out.length+'\n%%EOF\n'
}
function save(blob,ext,name){
 const a=document.createElement('a');a.download='EasyPaper-'+name+'.'+ext;a.href=URL.createObjectURL(blob);
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
const fileName=()=>nameOf(s.type)+'-'+s.size;
function exportPdf(){save(new Blob([pdfBytes(draw(s))],{type:'application/pdf'}),'pdf',fileName())}
// Set the PNG physical resolution to 11811 pixels/metre (300 dpi).
function png300(buffer){
 const src=new Uint8Array(buffer),chunk=new Uint8Array([0,0,0,9,112,72,89,115,0,0,46,35,0,0,46,35,1,0,0,0,0]);
 let crc=-1;
 for(let b of chunk.subarray(4,17)){
  crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
 }
 new DataView(chunk.buffer).setUint32(17,~crc);
 let parts=[src.slice(0,33),chunk],view=new DataView(buffer);
 for(let p=33;p<src.length;){
  let end=p+12+view.getUint32(p);
  if(view.getUint32(p+4)!==0x70485973)parts.push(src.subarray(p,end));p=end
 }
 return new Blob(parts,{type:'image/png'})
}
async function exportPng(){
 const [w,h]=dims(),name=fileName(),canvas=document.createElement('canvas');
 canvas.width=Math.round(w*300/25.4);canvas.height=Math.round(h*300/25.4);
 const im=new Image(),url=URL.createObjectURL(new Blob([svg(draw(s)).replace('<svg ','<svg width="'+canvas.width+'" height="'+canvas.height+'" ')],{type:'image/svg+xml'}));
 try{
  im.src=url;await im.decode();
  canvas.getContext('2d').drawImage(im,0,0);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve));
  save(png300(await blob.arrayBuffer()),'png',name)
 }catch{toast(t('PNG 导出失败，请尝试缩小纸张或导出 PDF。','PNG failed. Try a smaller size or export PDF.'))}
 finally{URL.revokeObjectURL(url)}
}
function printPaper(){
 const [w,h]=dims();
 $('printStyle').textContent='@page { size: '+w+'mm '+h+'mm; margin:0 } @media print {#print{width:'+w+'mm;height:'+h+'mm}}';
 $('print').innerHTML=svg(draw(s));window.print()
}
window.addEventListener('beforeprint',()=>{if(!$('print').innerHTML){const [w,h]=dims();$('printStyle').textContent='@page{size:'+w+'mm '+h+'mm;margin:0}';$('print').innerHTML=svg(draw(s))}});
window.addEventListener('afterprint',()=>{$('print').innerHTML='';$('printStyle').textContent=''});
