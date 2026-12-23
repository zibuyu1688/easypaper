const icons={
 pen:'M4 20l4.8-1L20 7.8a2.6 2.6 0 0 0 0-3.7l-.1-.1a2.6 2.6 0 0 0-3.7 0L5 15.2 4 20ZM14 6l4 4M12 20h8',
 grid:'M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 lang:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
 down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',arrow:'M4 12h16m-6-6 6 6-6 6',
 print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
 download:'M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4',
 undo:'M4 10h10a6 6 0 0 1 0 12h-3M9 5l-5 5 5 5',
 redo:'M20 10H10a6 6 0 0 0 0 12h3M15 5l5 5-5 5',
 expand:'M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4',
 shrink:'M4 8h4V4m8 0v4h4M4 16h4v4m8 0v-4h4',
 minus:'M5 12h14',plus:'M5 12h14M12 5v14',close:'M5 5l14 14M5 19 19 5',
 reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
 portrait:'M5 3h14v18H5z',land:'M3 5h18v14H3z',
 check:'m4 12 5 5 11-11',link:'M9 15l6-6M13 6l2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-5 0M11 18l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 5 0',
 unlink:'M13 6l2-2a4 4 0 0 1 6 6l-2 2M11 18l-2 2a4 4 0 0 1-6-6l2-2M3 3l18 18',
 fit:'M3 5v14M21 5v14M6 12h12M9 9l-3 3 3 3m6-6 3 3-3 3',
 tune:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0m8 10a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
 file:'M5 2h9l5 5v15H5zM14 2v6h5M9 13h6m-6 4h4',
 img:'M3 3h18v18H3zM4 17l6-6 4 4 2-2 5 5M16 8h.01',
 menu:'M3 6h18M3 12h18M3 18h18',
 layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 ruler:'M2 8h20v8H2zM6 8v4m4-4v2m4-2v4m4-4v2'
};
function icon(i,n=18){return '<svg aria-hidden="true" class="ico" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+icons[i]+'"/></svg>'}
function btn(action,inner,label='',cls='',attrs=''){
 return '<button data-act="'+action+'" class="'+cls+'" '+(label?'aria-label="'+label+'" title="'+label+'" ':'')+attrs+'>'+inner+'</button>'
}
const ib=(a,i,label,cls='',attrs='')=>btn(a,icon(i),label,cls,attrs);
let past=[],future=[],zoom=1,focused=false,tab=0,toastTimer;
function toast(msg){$('toast').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',2600)}
function selectPaper(id){
 const p=data(id);
 change({...s,type:id,ink:p[3],gap:p[4],bg:p[5]||'#ffffff',line:0});
 if(window.innerWidth<900){tab=1;mobileTabs()}
}
function card(p){
 const name=nameOf(p[0]),active=p[0]===s.type;
 const sample=svg(draw({...initial,type:p[0],bg:p[5]||'#fff',ink:p[3]},true),true);
 return btn('paper-'+p[0],'<span class="sample">'+sample+'</span><span>'+name+'</span>'+(active?'<i>'+icon('check',12)+'</i>':''),'','card'+(active?' chosen':''),'aria-pressed="'+active+'"')
}
function printMarkLink(mobile=false){
 const label=t('唛头打印','Shipping Labels');
 return '<a class="printmark" href="https://www.printmark.top/" target="_blank" rel="noopener" title="PrintMark · '+label+'">'+(mobile?icon('print'):'')+label+' ↗</a>'
}
function topbar(){
 document.documentElement.lang=en?'en':'zh-CN';

 $('nav').innerHTML=btn('editor',t('纸张编辑器','Editor'),'','active')+btn('library',t('模板库','Templates'))+btn('guide',t('使用指南','Guide'))+printMarkLink();
 $('actions').innerHTML=btn('language',icon('lang')+'<span>'+t('简体中文','English')+'</span>'+icon('down',14),t('语言','Language'),'lang','aria-haspopup="true"')+'<b></b>'+btn('print',icon('print')+'<span>'+t('打印','Print')+'</span>',t('打印','Print'),'outline')+btn('export',icon('download')+t('导出','Export')+icon('down',15),'','primary','aria-haspopup="true"')+ib('menu','menu',t('菜单','Menu'),'menu');
}
function templatePanel(){
 const common=papers.slice(0,8);if(!common.includes(data()))common[7]=data();
 $('choices').innerHTML='<div class="title"><h2>'+t('纸张模板','Paper templates')+'</h2></div><div class="cards">'+common.map(card).join('')+btn('library',icon('grid',16)+t('全部模板','All templates')+icon('right',14),'','all')+'</div>';
}
function mobileTabs(){
 $('tabs').innerHTML=btn('tab-0',icon('layers',16)+t('模板','Templates'),'',tab===0?'on':'')+btn('tab-1',icon('tune',16)+t('设置','Settings'),'',tab===1?'on':'');
 $('editor').classList.toggle('edit',!!tab)
}
function previewControls(){
 $('history').innerHTML=ib('undo','undo',t('撤销','Undo'),' ',past.length?'':'disabled')+ib('redo','redo',t('重做','Redo'),' ',future.length?'':'disabled');
 const [w,h]=dims();
 $('info').innerHTML='<strong>'+s.size.replace('custom',t('自定义','Custom'))+'</strong><span>'+w+' × '+h+' mm</span>';
 $('zoom').innerHTML=ib('minus','minus',t('缩小','Zoom out'),' ',zoom<=.4?'disabled':'')+btn('fit',Math.round(zoom*100)+'%',t('适应窗口','Fit page'))+ib('plus','plus',t('放大','Zoom in'),' ',zoom>=3?'disabled':'')+'<b></b>'+ib('focus',focused?'shrink':'expand',focused?t('退出专注模式','Exit focus mode'):t('专注模式','Focus mode'));
}
function ruler(length,vertical,scale){
 let result='',step=scale<1.4?10:5;
 for(let j=0;j<=length;j+=step){
   let p=j*scale,big=j%(step*4)===0,len=big?7:j%(step*2)===0?5:3;
   result+='<path stroke="#a4abc0" stroke-width=".8" d="'+(vertical?'M24 '+p+'h-'+len:'M'+p+' 24v-'+len)+'"/>';
   if(big)result+='<text x="'+(vertical?8:p)+'" y="'+(vertical?p+3:12)+'" text-anchor="middle" fill="#838ba1" font-size="10">'+j/10+'</text>'
 }
 $(vertical?'ry':'rx').innerHTML=result
}
function layout(){
 const el=$('viewport'),frame=$('frame'),[w,h]=dims(),mobile=innerWidth<900;
 const sw=el.clientWidth,sh=el.clientHeight;
 const scale=Math.max(.1,Math.min((sw-(mobile?42:100))/w,(sh-(mobile?100:145))/h)*zoom);
 frame.style.width=w*scale+'px';frame.style.height=h*scale+'px';
 frame.style.margin=Math.max(mobile?34:61,(sh-h*scale)/2-(10))+'px '+Math.max(mobile?20:49,(sw-w*scale)/2)+'px '+(mobile?59:82)+'px';
 ruler(w,false,scale);ruler(h,true,scale);
 el.scrollLeft=(el.scrollWidth-sw)/2;el.scrollTop=(el.scrollHeight-sh)/2
}
function preview(){
 const drawing=draw(s);
 $('sheet').innerHTML=svg(drawing);
 previewControls();layout()
}
function render(){topbar();templatePanel();mobileTabs();settings();preview()}
function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
function limits(){
 const [w,h]=dims();
 return [Math.min(60,Math.floor((Math.min(w,h)-40)/2)),Math.max(2,Math.ceil(Math.sqrt(w*h/18000)))]
}
function maxGap(){
 const [w,h]=dims(),[a,b,c,d]=s.m,W=w-b-d,H=h-a-c;
 if(s.type==='music')return Math.min(30,Math.floor(H/4));
 if(s.type==='kids')return Math.min(30,Math.floor((Math.min(W,H)-1)/2));
 return Math.min(50,W,H)
}
function normalize(){
 const [max,min]=limits();
 s.m=s.m.map(n=>clamp(n,0,max));s.gap=clamp(s.gap,min,maxGap());
}
function record(){past.push(structuredClone(s));if(past.length>70)past.shift();future=[]}
function change(next){
 if(JSON.stringify(s)===JSON.stringify(next))return;
 record();s=next;normalize();render()
}
function historyStep(a,b){if(a.length){b.push(s);s=a.pop();render()}}
function row(title,content){return '<div class="row"><span>'+title+'</span>'+content+'</div>'}
function field(key,value,unit,label,min,max,step=1){
 return '<label class="number"><input aria-label="'+label+'" type="number" data-num="'+key+'" value="'+value+'" step="'+step+'" min="'+min+'" max="'+max+'"><span>'+unit+'</span></label>'
}
function slider(key,label,min,max,step,unit){
 return '<div class="slider"><span>'+label+'</span><input aria-label="'+label+'" data-range="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+s[key]+'" style="--pct:'+100*(s[key]-min)/(max-min)+'%">'+field(key,s[key],unit,label,min,max,step)+'</div>'
}
function swatches(key){
 const ink=key==='ink',colors=ink?[data()[3],'#adb5c3','#485267','#9682d3','#63b69f','#ee8a89','#eeba61']:['#ffffff','#fff9ea','#faf3e7','#edf8f0','#eef6ff','#f4f0ff','#fff1f3'];
 return '<div class="colors">'+colors.map((c,i)=>btn(key+'-'+c,(s[key]===c?icon('check',15):''),c,'swatch '+(c===s[key]?'picked ':'')+(ink?'':'light'),'style="--color:'+c+'" aria-pressed="'+(c===s[key])+'"')).join('')+'<label class="customColor '+(colors.includes(s[key])?'':'picked')+'" title="'+t('自定义颜色','Custom color')+'"><input type="color" aria-label="'+t('自定义颜色','Custom color')+'" data-color="'+key+'" value="'+s[key]+'"><i style="background:'+(colors.includes(s[key])?'white':s[key])+'"></i></label></div>'
}
function settings(){
 const [max,min]=limits(),plain=s.type==='plain',dots=s.type==='dots';
 const orient=ib('portrait','portrait',t('纵向','Portrait'),s.land?'':'on')+ib('land','land',t('横向','Landscape'),s.land?'on':'');
 const size='<label class="select"><select id="size" aria-label="'+t('纸张尺寸','Paper size')+'">'+[...Object.keys(sizes),'custom'].map(k=>'<option value="'+k+'" '+(k===s.size?'selected':'')+'>'+(k==='custom'?t('自定义','Custom'):k+'  ('+sizes[k].join(' × ')+ ' mm)')+'</option>').join('')+'</select>'+icon('down',15)+'</label>';
 const custom=s.size==='custom'?'<div class="customSize">'+field('w',s.custom[0],'mm',t('宽度','Width'),70,450)+'×'+field('h',s.custom[1],'mm',t('高度','Height'),70,600)+'</div>':'';
 const lines=[t('实线','Solid'),t('虚线','Dashed'),t('点线','Dotted')].map((name,i)=>btn('line-'+i,'<i class="stroke s'+i+'"></i>',name,i===s.line?'on':'','aria-pressed="'+(i===s.line)+'"')).join('');
 const labels=en?['Top','Right','Bottom','Left']:['上','右','下','左'];
 const margins='<div class="margins">'+[0,2,3,1].map(i=>'<div><span>'+labels[i]+'</span>'+field('m'+i,s.m[i],'mm',labels[i],0,max)+'</div>').join('')+'</div>';
 $('settings').innerHTML='<div class="title"><h2>'+t('纸张设置','Paper settings')+'</h2>'+btn('reset',icon('reset',15)+t('重置','Reset'),'','reset')+'</div>'+
 '<section>'+row(t('纸张尺寸','Size'),size)+custom+row(t('纸张方向','Orientation'),'<div class="group orient">'+orient+'</div>')+'</section>'+
 (plain?'':'<section><h3>'+t(dots?'点阵设置':'线条设置',dots?'Dot settings':'Line settings')+'</h3>'+
 (dots?'':row(t('线条样式','Style'),'<div class="group styles">'+lines+'</div>'))+
 slider('gap',t('间距','Spacing'),min,maxGap(),1,'mm')+slider('weight',t('粗细','Weight'),.1,2,.1,'px')+
 '<div class="palette">'+t(dots?'圆点颜色':'线条颜色',dots?'Dot color':'Line color')+swatches('ink')+'</div></section>')+
 '<section><h3>'+t('纸张颜色','Paper color')+'</h3>'+swatches('bg')+'</section>'+
 (plain?'':'<section><div class="title"><h3>'+t('页边距','Margins')+'</h3>'+ib('link',s.linked?'link':'unlink',s.linked?t('取消边距联动','Unlink margins'):t('同步四边','Link margins'),s.linked?'linked':'','aria-pressed="'+s.linked+'"')+'</div>'+margins+'</section>')
}
function dialog(library){
 const head=library?t('模板库','Templates'):t('使用指南','Guide');
 const help=[
 [t('选择纸张','Choose a template'),t('点击缩略图切换纸型。切换模板会采用新模板的线条、间距和配色，保留纸张尺寸、方向与边距。','Select a pattern to apply its spacing, lines and colors. Paper size, orientation and margins stay the same.')],
 [t('调整尺寸与边距','Adjust size and margins'),t('在纸张设置里选择标准尺寸或输入自定义宽高。点击链条图标可单独调整四边。方格会自动居中，留白可能略大于设定值。','Choose a preset or enter a custom size. Unlink margins to edit each side. Full cells are centered and may add extra white space.')],
 [t('查看细节','Check the details'),t('标尺单位为厘米。100% 表示整页适应窗口，缩放不影响导出。使用 ⌘ / Ctrl + Z 撤销，按住 Shift 重做。','Rulers show centimeters. 100% fits the page to the window. Zoom never affects output. Use ⌘ / Ctrl + Z to undo, add Shift to redo.')],
 [t('下载与打印','Download and print'),t('PDF 保留矢量线条，PNG 按 300 dpi 生成。打印时请选择对应纸张、实际大小（100%），关闭页眉页脚，检查打印机的可打印范围。','PDF preserves vector lines. PNG is rendered at 300 dpi. Print on matching paper at actual size (100%) without headers and footers. Check your printer margins.')]
 ];
 $('modal').className=library?'library':'guide';
 $('modal').innerHTML='<div class="title"><h2>'+head+'</h2>'+ib('close','close',t('关闭','Close'))+'</div>'+(library?'<div class="cards">'+papers.map(card).join('')+'</div>':help.map(([h,p])=>'<h3>'+h+'</h3><p>'+p+'</p>').join('')+'<a href="mailto:support@easypaper.me">support@easypaper.me</a><footer>'+siteLinks()+'</footer>');
 $('modal').setAttribute('aria-label',head);$('modal').showModal()
}
function popup(action,anchor){
 const el=$('popup'),r=anchor.getBoundingClientRect();
 el.innerHTML=action==='language'?btn('zh','简体中文'+(!en?icon('check'):''))+btn('en','English'+(en?icon('check'):'')):action==='export'?btn('pdf',icon('file')+t('导出 PDF','Export PDF'))+btn('png',icon('img')+t('导出 PNG','Export PNG')):btn('library',icon('grid')+t('模板库','Templates'))+btn('guide',icon('book')+t('使用指南','Guide'))+printMarkLink(true)+btn(en?'zh':'en',icon('lang')+t('English','简体中文'));
 el.style.top=r.bottom+9+'px';el.style.right=Math.max(10,innerWidth-r.right)+'px';if(el.showPopover)el.showPopover();else el.style.display='block'
}
function focusMode(){
 focused=!focused;document.body.classList.toggle('focused',focused);previewControls();layout()
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-act]');if(!button)return;
 const act=button.dataset.act,[key,v]=act.split('-');
 if($('popup').hidePopover)$('popup').hidePopover();else $('popup').style.display='none';
 if($('modal').open)$('modal').close();
 switch(key){
  case 'editor':if(focused)focusMode();zoom=1;previewControls();layout();break;
  case 'tab':tab=+v;mobileTabs();break;
  case 'paper':selectPaper(v);break;
  case 'language':case 'menu':case 'export':popup(key,button);break;
  case 'library':case 'guide':dialog(key==='library');break;
  case 'zh':case 'en':
    if((key==='en')!==en){
      en=key==='en';
      const template=$('alternate-resources'),active=document.querySelector('.resources');
      active.replaceWith(template.content.firstElementChild);
      template.content.append(active);
      render()
    }
    break;
  case 'reset':zoom=1;change(structuredClone(initial));previewControls();layout();break;
  case 'undo':historyStep(past,future);break;
  case 'redo':historyStep(future,past);break;
  case 'line':change({...s,line:+v});break;
  case 'bg':case 'ink':change({...s,[key]:v});break;
  case 'portrait':case 'land':change({...s,land:key==='land'});break;
  case 'link':change({...s,linked:!s.linked,m:s.linked?s.m:Array(4).fill(s.m[0])});break;
  case 'plus':case 'minus':case 'fit':
    zoom=key==='fit'?1:clamp(rnd(zoom+(key==='plus'?.1:-.1)),.4,3);previewControls();layout();break;
  case 'focus':focusMode();break;
  case 'print':printPaper();break;
  case 'pdf':exportPdf();break;
  case 'png':exportPng();break
 }
});
$('modal').onclick=e=>{if(e.target===$('modal')&&!e.target.contains(document.elementFromPoint(e.clientX,e.clientY)?.parentNode)) {
 const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()
}};
let sliding=false;
$('settings').addEventListener('input',e=>{
 const a=e.target,key=a.dataset.range;
 if(key){
  if(!sliding){record();sliding=true}
  s[key]=+a.value;a.style.setProperty('--pct',100*(+a.value-a.min)/(a.max-a.min)+'%');
  a.parentElement.querySelector('input[type=number]').value=a.value;
  preview()
 }
});
$('settings').addEventListener('change',e=>{
 const a=e.target,{num,color,range}=a.dataset;
 if(range){sliding=false;return}
 if(color)change({...s,[color]:a.value});
 if(a.id==='size')change({...s,size:a.value});
 if(num){
  const next=structuredClone(s);
  if(!a.value){a.value=a.defaultValue;return}
  const n=rnd(clamp(Math.round(+a.value/a.step)*a.step,+a.min,+a.max));
  if(num[0]==='m'){
    if(s.linked)next.m.fill(n);else next.m[+num[1]]=n
  }else if(num==='w'||num==='h')next.custom[num==='w'?0:1]=n;
  else next[num]=n;
  a.value=n;
  if(JSON.stringify(s)!==JSON.stringify(next)){
    record();s=next;normalize();preview();
    for(let input of $('settings').querySelectorAll('[data-num]')){
     const k=input.dataset.num;
     input.value=k[0]==='m'?s.m[+k[1]]:k==='w'?s.custom[0]:k==='h'?s.custom[1]:s[k];
     if(k[0]==='m')input.max=limits()[0];
     if(k==='gap'){input.min=limits()[1];input.max=maxGap()}
    }
    for(let bar of $('settings').querySelectorAll('[data-range]')){
     let k=bar.dataset.range;
     if(k==='gap'){bar.min=limits()[1];bar.max=maxGap()}
     bar.value=s[k];bar.style.setProperty('--pct',100*(s[k]-bar.min)/(bar.max-bar.min)+'%')
    }
  }
 }
});
document.addEventListener('keydown',e=>{
 if($('modal').open)return;
 if(e.key==='Escape'&&focused&&(!$('popup').showPopover||!$('popup').matches(':popover-open')))focusMode();
 if(e.target.matches('input,select')){if(e.key==='Enter')e.target.blur();return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){
   e.preventDefault();e.shiftKey?historyStep(future,past):historyStep(past,future)
 }
});
function siteLinks(){
 const local=location.protocol==='file:';
 const base=local?document.body.dataset.root+(en?'en/':''):(en?'/en/':'/');
 const links=en?[['templates','Templates'],['guide','Full guide'],['privacy-en','Privacy'],['terms-en','Terms']]:[['templates','模板库'],['guide','完整指南'],['privacy-cn','隐私政策'],['terms-cn','使用条款']];
 return links.map(([url,title])=>'<a href="'+base+url+(local?'.html':'')+'">'+title+'</a>').join('')+
  '<a href="https://www.aitool365.com/" target="_blank" rel="noopener noreferrer">'+t('电商人 AI 导航','AI tools')+'</a>'
}
// Preserve published template links in both languages.
function loadTemplate(search){
 const query=new URLSearchParams(search);
 const aliases=new Map(Object.entries({
  blank:'plain',dot:'dots',mizige:'mi',huigongge:'hui',jiugongge:'nine',chinesetianzi:'tian',
  isometric:'iso',hexagonal:'hex',seyes:'french',crossgrid:'cross',student_note:'student',
  meeting_note:'meeting',project_planning:'plan',storyboard:'story',creative_log:'idea',
  vintage:'retro',vintage_note:'retro',minimalist_planner:'journal',minimal_journal:'journal',
  children_template:'kids',children_drawing:'kids'
 }));
 const key=query.get('type');
 const p=data(aliases.get(key)||key);
 if(!p)return;
 const param=(key,fallback,min,max)=>{
  const v=Number(query.get(key));
  return Number.isFinite(v)&&v>=min&&v<=max?v:fallback
 };
 s={...s,type:p[0],ink:p[3],bg:p[5]||s.bg,gap:param('spacing',p[4],1,50),weight:param('width',s.weight,.1,2)};
 normalize()
}
loadTemplate(location.search);
new ResizeObserver(layout).observe($('desk'));
render();
