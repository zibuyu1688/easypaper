'use strict';
const $=id=>document.getElementById(id);
let en=document.documentElement.lang==='en';
const t=(zh,eng)=>en?eng:zh;
const papers=[
 ['grid','方格纸','Grid','#829cc9',10],
 ['lined','横线纸','Ruled','#789cc7',8],
 ['dots','点阵纸','Dots','#8981c5',5],
 ['cornell','康奈尔笔记','Cornell','#54a996',8],
 ['tian','田字格','Tian grid','#db847e',15],
 ['mi','米字格','Mi grid','#e69d65',15],
 ['music','五线谱','Music','#778399',3],
 ['hex','六边形网格','Hexagons','#669fc2',10],
 ['plain','空白纸','Blank','#8694ad',10],
 ['hui','回宫格','Hui grid','#d48479',20],
 ['nine','九宫格','Nine squares','#bb83b9',15],
 ['story','分镜纸','Storyboard','#7686af',8],
 ['sketch','草图纸','Sketch','#b09f7f',10],
 ['idea','创意记录纸','Ideas','#86a1b6',8],
 ['retro','复古笔记纸','Vintage','#ac8962',8,'#fff8e8'],
 ['journal','简约手账纸','Journal','#9b8bc8',7],
 ['kids','儿童绘画纸','Drawing','#e89974',10,'#fffcf2'],
 ['french','法式田字格','Seyès','#8989d1',2],
 ['plan','项目规划纸','Project plan','#6e9ea5',7],
 ['iso','等距网格','Isometric','#6aa9ae',10],
 ['student','学生笔记','Student notes','#6799bd',8],
 ['meeting','会议记录','Meeting notes','#7483b9',7],
 ['cross','交叉格','Crosses','#9594cc',7]
];
const sizes={A4:[210,297],A5:[148,210],A3:[297,420],A6:[105,148],B5:[176,250],B4:[250,353],Letter:[215.9,279.4],Legal:[215.9,355.6],Tabloid:[279.4,431.8],Executive:[184.2,266.7]};
const initial={type:'grid',size:'A4',land:false,custom:[210,297],ink:papers[0][3],gap:10,weight:0.6,line:0,bg:'#ffffff',m:[15,15,15,15],linked:true};
let s=structuredClone(initial);
function data(id=s.type){return papers.find(p=>p[0]===id)}
function nameOf(id){return data(id)[en?2:1]}
function dims(a=s){const [x,y]=sizes[a.size]||a.custom;return a.land?[y,x]:[x,y]}
const rnd=n=>+n.toFixed(3);
function draw(a,mini=false){
 const {type:k,ink,bg,line}=a,[w,h]=mini?[60,39]:dims(a);
 const [top,right,bottom,left]=mini?[0,0,0,0]:a.m;
 const x=left,y=top,X=w-right,Y=h-bottom,W=X-x,H=Y-y;
 const g=mini?({tian:16,mi:16,nine:16,hui:16,music:2.2,dots:5,hex:12,french:1.6}[k]||6.5):a.gap;
 const weight=mini?.44:a.weight*25.4/96, shapes=[];
 function seg(x1,y1,x2,y2,mode=line,mul=1){
   shapes.push([rnd(x1),rnd(y1),rnd(x2),rnd(y2),mode,rnd(weight*mul)])
 }
 function rect(l,b,r,d,m=1){
  seg(l,b,r,b,line,m);seg(r,b,r,d,line,m);seg(l,d,r,d,line,m);seg(l,b,l,d,line,m)
 }
 function rows(l,b,r,d,step=g,mode=line,mul=1){
   for(let i=b;i<=d+.001;i+=step)seg(l,i,r,i,mode,mul)
 }
 function cols(l,b,r,d,step=g){
   for(let i=l;i<=r+.001;i+=step)seg(i,b,i,d)
 }
 const nx=mini?Math.ceil(W/g):Math.floor(W/g),ny=mini?Math.ceil(H/g):Math.floor(H/g),l=x+(W-nx*g)/2,r=l+nx*g,u=y+(H-ny*g)/2,v=u+ny*g;
 switch(k){
  case 'plain':break;
  case 'student':{
    const b=y+Math.min(2*g,H*.3);
    seg(x,b,X,b,line,1.5);
    rows(x,b+g,X,Y);
    seg(x+Math.min(g,W*.25),b,x+Math.min(g,W*.25),Y,line,.7);
    break
  }
  case 'meeting':{
    const z=Math.min(4*g,H*.24);
    seg(x,y+z,X,y+z,line,1.4);seg(x,Y-z,X,Y-z,line,1.4);
    seg(x+W/2,y,x+W/2,y+z,line,.8);seg(x,y+z/2,X,y+z/2,line,.8);
    rows(x,y+z+g,X,Y-z-.01);
    break
  }
  case 'grid': case 'tian':case 'mi':case 'nine':case 'hui':
    if(!nx||!ny)break;
    rows(l,u,r,v);cols(l,u,r,v);
    if(k==='grid')break;
    if(k!=='hui'){
      for(let f of k==='nine'?[1/3,2/3]:[.5]){
       rows(l,u+g*f,r,v,g,1,.7);
       for(let i=l+g*f;i<r;i+=g)seg(i,u,i,v,1,.7)
      }
    }
    if(k==='mi'||k==='hui')for(let i=l;i<r-.001;i+=g)for(let j=u;j<v-.001;j+=g){
      if(k==='mi'){seg(i,j,i+g,j+g,1,.68);seg(i+g,j,i,j+g,1,.68)}
      else rect(i+g*.2,j+g*.24,i+g*.8,j+g*.76,.7)
    }
    break;
  case 'dots':case 'cross':
    for(let i=l;i<=r+.001;i+=g)for(let j=u;j<=v+.001;j+=g){
     if(k==='dots')seg(i,j,i,j,3,mini?2.5:3.8);
     else {let z=g*.15;seg(i-z,j,i+z,j);seg(i,j-z,i,j+z)}
    }break;
  case 'music':{
    const count=Math.floor((H/g+5)/9);
    for(let n=0;n<count;n++){
      const yy=y+(H-(9*count-5)*g)/2+n*9*g;
      rows(x,yy,X,yy+4*g)
    }break
  }
  case 'cornell':case 'plan':case 'idea':{
    const b=y+H*.12,d=Y-H*.2,c=x+W*.28;
    seg(x,b,X,b,0,1.6);seg(c,b,c,d,0,1.6);seg(x,d,X,d,0,1.6);
    rows(c,b+g,X,d-.1);
    if(k==='plan'){rows(x,b+g,c,d-.1);seg(X-W*.18,b,X-W*.18,d)}
    if(k==='idea')rows(x,d+g,X,Y);
    break
  }
  case 'hex': case 'iso':{
    function clipped(a,b,c,d){
      let lo=0,hi=1;
      for(let [p,delta,min,max] of [[a,c-a,x,X],[b,d-b,y,Y]]){
       if(!delta){if(p<min||p>max)return;continue}
       let A=(min-p)/delta,B=(max-p)/delta;lo=Math.max(lo,Math.min(A,B));hi=Math.min(hi,Math.max(A,B))
      }
      if(hi>lo)seg(a+(c-a)*lo,b+(d-b)*lo,a+(c-a)*hi,b+(d-b)*hi)
    }
    const z=g/Math.sqrt(3);
    if(k==='iso'){
     cols(l,y,r,Y);
     for(let j=y-2*Math.ceil(W/g)*z;j<Y+W+z;j+=2*z){
      clipped(l-g,j,r+g,j+(nx+2)*z);clipped(l-g,j,r+g,j-(nx+2)*z)
     }
    }else for(let j=y-3*z,n=0;j<Y+2*z;j+=1.5*z,n++)
      for(let i=x-g+(n%2)*g/2;i<=X+g;i+=g){
       clipped(i,j,i+g/2,j+z/2);clipped(i,j,i-g/2,j+z/2);clipped(i+g/2,j+z/2,i+g/2,j+1.5*z)
      }
    break
  }
  case 'story':{
    let bw=(W-g)/2,bh=bw*9/16;
    for(let j=y;j+bh<=Y;j+=bh+g*4)for(let i of [x,X-bw]){
     rect(i,j,i+bw,j+bh);rows(i,j+bh+g,i+bw,Math.min(Y,j+bh+3*g))
    }break
  }
  case 'sketch':case 'kids':
    rect(x,y,X,Y,2);
    if(k==='sketch')seg(x,Y-H*.12,X,Y-H*.12);
    else if(W>2*g&&H>2*g)rect(x+g,y+g,X-g,Y-g);
    break;
  case 'retro':case 'journal':
    rows(x,y+H*.12,X,Y);
    seg(x,y+H*.07,x+W*.3,y+H*.07,0,2);
    if(k==='retro')seg(x+W*.1,y,x+W*.1,Y);
    break;
  case 'french':cols(x,y,X,Y,g*4);
    for(let j=y,i=0;j<=Y;j+=g,i++)seg(x,j,X,j,line,i%4?.55:1.5);
    break;
  default:rows(x,u,X,v)
 }
 return {w,h,ink,bg,shapes}
}
function dash(mode,sw){return mode===1?[1.5,1]:mode===2?[0,Math.max(1,sw*3)]:[]}
function svg({w,h,ink,bg,shapes},mini=false){
 const paths=new Map();
 for(const [a,b,c,d,m,z] of shapes){
   const key=m+' '+z;
   if(!paths.has(key))paths.set(key,[]);
   paths.get(key).push('M'+a+' '+b+'L'+c+' '+d)
 }
 const strokes=Array.from(paths,([key,arr])=>{
   const [mode,z]=key.split(' ').map(Number),ds=dash(mode,z);
   return '<path d="'+arr.join('')+'" stroke-width="'+z+'" '+(ds.length?'stroke-dasharray="'+ds.join(' ')+'"':'')+(mode>=2?' stroke-linecap="round"':'')+'/>'
 }).join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" '+(mini?'preserveAspectRatio="xMidYMid slice"':'')+'><rect width="100%" height="100%" fill="'+bg+'"/><g fill="none" stroke="'+ink+'">'+strokes+'</g></svg>'
}
