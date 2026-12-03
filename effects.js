/* V20: deterministic canvas textures, clipped to the existing drawing regions. */
(()=>{
 const GROUP='Efeitos mágicos', E={
 'fx-day':['Céu de dia','#63c5ff'], 'fx-night':['Céu estrelado','#233c96'], 'fx-sunshine':['Brilho dourado','#e9ae1e'], 'fx-grass':['Gramado mágico','#52b63d'], 'fx-ocean':['Oceano brilhante','#16aee7'], 'fx-candy':['Rosa glitter','#ed58b2'], 'fx-snow':['Neve encantada','#b9e7ff'], 'fx-galaxy':['Galáxia lilás','#7942c7'], 'fx-rainbow':['Arco-íris suave','#fca8ca'],
 'fx-sunset':['Pôr do sol','#ee8b79'], 'fx-aurora':['Aurora boreal','#36c7a5'], 'fx-sand':['Areia da praia','#dfbe83'], 'fx-wood':['Madeira','#a87042'], 'fx-marble':['Mármore','#e3dfe8'], 'fx-lava':['Lava vulcânica','#e85324'], 'fx-clouds':['Nuvens fofinhas','#92cff7'], 'fx-garden':['Jardim florido','#70b95b']};
 const isFX=v=>Object.prototype.hasOwnProperty.call(E,v), valid=v=>isFX(v)||/^#[0-9a-f]{6}$/i.test(v||'');
 groups[GROUP]=Object.keys(E);for(const k of ['Favoritas','Recentes'])groups[k]=Array.isArray(groups[k])?groups[k].filter(valid):[];
 cat.add(new Option(GROUP,GROUP));
 const tab=document.createElement('button');tab.type='button';tab.dataset.group=GROUP;tab.textContent=GROUP;tab.onclick=()=>{cat.value=GROUP;palette()};$('#color-tabs').append(tab);
 const N=240, tiles={};
 const sceneKeys=new Set(['fx-sunset','fx-aurora']);
 let skyCache=null;
 function drawSky(g,key,w,h){
  g.save();g.scale(w/1000,h/1000);
  let l=g.createLinearGradient(0,0,0,1000);
  const stops=key==='fx-sunset'?[[0,'#57469c'],[.28,'#b45fba'],[.55,'#f0809a'],[.8,'#ffb275'],[1,'#ffe8aa']]:[[0,'#101632'],[.45,'#1e315c'],[1,'#284d68']];
  for(const [at,col] of stops)l.addColorStop(at,col);g.fillStyle=l;g.fillRect(0,0,1000,1000);
  let seed=key==='fx-sunset'?81231:63564;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  if(key==='fx-sunset'){
   for(let i=0;i<13;i++){let x=rnd()*1000,y=130+rnd()*730,rx=35+rnd()*110,ry=8+rnd()*18;g.save();g.translate(x,y);g.scale(1,ry/rx);let a=g.createRadialGradient(0,0,0,0,0,rx);a.addColorStop(0,'#fff1ce80');a.addColorStop(.65,'#ffdbb54c');a.addColorStop(1,'#ffdbb500');g.fillStyle=a;g.fillRect(-rx,-rx,2*rx,2*rx);g.restore()}
  }else{
   for(let i=0;i<145;i++){let x=rnd()*1000,y=rnd()*1000,r=.6+rnd()*1.7;g.fillStyle=i%5===0?'#fffbd9c4':'#d3edffa0';g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
   for(let band=0;band<3;band++){
    for(let j=0;j<58;j++){let t=j/57;g.beginPath();for(let x=-10;x<=1010;x+=5){let y=205+band*160+115*Math.sin(x/225+band*.9)+43*Math.sin(x/99+band)+t*140;if(x===-10)g.moveTo(x,y);else g.lineTo(x,y)}g.strokeStyle=band===1?`rgba(153,113,255,${.045*Math.sin(t*Math.PI)})`:`rgba(${band===2?'100,228,255':'77,255,175'},${.075*Math.sin(t*Math.PI)})`;g.lineWidth=16;g.stroke()}
   }
  }
  g.restore();
 }
 function skyTexture(v){if(skyCache&&skyCache.key===v&&skyCache.w===c.width&&skyCache.h===c.height)return skyCache;let t=document.createElement('canvas');t.width=c.width;t.height=c.height;const g=t.getContext('2d',{willReadFrequently:true});drawSky(g,v,t.width,t.height);return skyCache={key:v,w:t.width,h:t.height,pixels:g.getImageData(0,0,t.width,t.height).data};}
 function makeTile(key){
  const t=document.createElement('canvas');t.width=t.height=N;const g=t.getContext('2d',{willReadFrequently:true});let seed=123456+Object.keys(E).indexOf(key)*8765;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  function gradient(a,b,c){const colors=[a,b,c].map(v=>v.slice(1).match(/../g).map(x=>parseInt(x,16))),im=g.createImageData(N,N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let t=(2+Math.cos(x/N*Math.PI*2)+Math.cos(y/N*Math.PI*2))/4,k=(y*N+x)*4,j=t<.5?0:1,f=t*2-j;for(let z=0;z<3;z++)im.data[k+z]=colors[j][z]*(1-f)+colors[j+1][z]*f;im.data[k+3]=255}g.putImageData(im,0,0)}
  function dot(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
  function spark(x,y,r,col){g.fillStyle=col;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x+1,y-1,x+r,y);g.quadraticCurveTo(x+1,y+1,x,y+r);g.quadraticCurveTo(x-1,y+1,x-r,y);g.quadraticCurveTo(x-1,y-1,x,y-r);g.fill()}
  function glitter(count,large,colors){for(let i=0;i<count;i++)dot(rand()*N,rand()*N,.4+rand()*2.3,colors[i%colors.length]);for(let i=0;i<large;i++)spark(12+rand()*(N-24),12+rand()*(N-24),4+rand()*8,'#ffffff')}
  switch(key){
   case 'fx-day':gradient('#389ef5','#81d4ff','#d1f3ff');for(let i=0;i<4;i++){let x=25+rand()*185,y=20+rand()*200;for(let j=0;j<4;j++)dot(x+j*8,y+Math.sin(j)*5,9+j%2*4,'#ffffffbb')}break;
   case 'fx-night':gradient('#101a4f','#263b91','#385db5');glitter(85,15,['#fff9d6','#9baef4','#ffffff']);break;
   case 'fx-sunshine':gradient('#fff4a6','#efb625','#d88a13');glitter(460,12,['#fff7cb','#ffffffbb','#f4d969','#c88c22']);break;
   case 'fx-candy':gradient('#ffb8e6','#ef64b9','#d63d9d');glitter(490,13,['#fff','#ffe5f7','#ffc5ee','#b83094']);break;
   case 'fx-galaxy':gradient('#171042','#7041b8','#ac49d4');for(let i=0;i<16;i++){let x=65+rand()*110,y=65+rand()*110,r=25+rand()*36;const l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,'#ec9cff55');l.addColorStop(1,'#ec9cff00');g.fillStyle=l;g.fillRect(0,0,N,N)}glitter(180,12,['#fff','#bafaff','#e8b9ff']);break;
   case 'fx-grass':gradient('#a0e77a','#5abf45','#28862f');for(let i=0;i<550;i++){let x=rand()*N,y=rand()*N,h=5+rand()*23;g.strokeStyle=['#3a9b37','#26762b','#a6e87d','#d2f69b'][i%4];g.lineWidth=1+rand()*2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+3,y-h*.6,x+(rand()-.5)*11,y-h);g.stroke()}break;
   case 'fx-ocean':gradient('#75e9ff','#17b6e8','#0875c6');for(let y=-16;y<N+25;y+=22){g.strokeStyle='#e0fcff99';g.lineWidth=2;g.beginPath();for(let x=0;x<=N;x+=3){let yy=y+5*Math.sin(x/17+y/21);if(x===0)g.moveTo(x,yy);else g.lineTo(x,yy)}g.stroke()}glitter(60,6,['#e1fcff','#ffffff99']);break;
   case 'fx-snow':gradient('#f7fcff','#d7f2ff','#b6def9');for(let i=0;i<15;i++){let x=12+rand()*216,y=12+rand()*216,r=4+rand()*7;g.strokeStyle='#fff';g.lineWidth=1.7;for(let a=0;a<6;a++){let ang=a*Math.PI/3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(ang)*r,y+Math.sin(ang)*r);g.stroke()}}glitter(130,5,['#fff','#f6fdff']);break;
   case 'fx-rainbow':{const colors=['#ff9acb','#ffd599','#fff5a0','#b5efb2','#9ae6fa','#bba7ff','#ff9acb'].map(v=>v.slice(1).match(/../g).map(x=>parseInt(x,16))),im=g.createImageData(N,N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let t=((x+y)%N)/N*6,j=Math.floor(t),f=t-j,k=(y*N+x)*4;for(let z=0;z<3;z++)im.data[k+z]=colors[j][z]*(1-f)+colors[j+1][z]*f;im.data[k+3]=255}g.putImageData(im,0,0);glitter(50,9,['#fff','#ffffff99']);break;}

   case 'fx-sunset': case 'fx-aurora': drawSky(g,key,N,N);break;
   case 'fx-sand':gradient('#f8e8c2','#e7c78f','#d8b37a');for(let i=0;i<1800;i++)dot(rand()*N,rand()*N,.4+rand()*1.1,['#fff4d3','#c79d62','#e0ba7b','#f4dcb0'][i%4]);break;
   case 'fx-wood':{gradient('#dfb17c','#b77d4a','#92572f');for(let j=-12;j<N;j+=3+rand()*6){g.strokeStyle=['#8b4c335e','#f7d5a66b','#6e3f2450'][Math.floor(rand()*3)];g.lineWidth=.7+rand()*2.8;g.beginPath();for(let x=0;x<=N;x+=3){let y=j+3*Math.sin(x/23+j*.07)+2*Math.sin(x/10+j*.06);if(!x)g.moveTo(x,y);else g.lineTo(x,y)}g.stroke()}break;}
   case 'fx-marble':{gradient('#fcfcff','#e8e5ee','#d5cfdc');for(let j=-160;j<N;j+=38+rand()*36){g.beginPath();for(let x=0;x<=N;x+=3){let y=j+x*.7+12*Math.sin(x/26+j)+4*Math.cos(x/7);if(!x)g.moveTo(x,y);else g.lineTo(x,y)}g.strokeStyle='#a69ab866';g.lineWidth=5;g.stroke();g.strokeStyle='#766b9366';g.lineWidth=1.1;g.stroke()}break;}
   case 'fx-lava':{gradient('#761827','#b92822','#401d34');let points=[];for(let y=-40;y<N+40;y+=36)for(let x=-40;x<N+40;x+=41)points.push([x+(rand()-.5)*30,y+(rand()-.5)*27]);for(let y=0;y<N;y+=2)for(let x=0;x<N;x+=2){let a=1e8,b=1e8;for(const p of points){let d=(p[0]-x)**2+(p[1]-y)**2;if(d<a){b=a;a=d}else if(d<b)b=d}let edge=Math.sqrt(b)-Math.sqrt(a);if(edge<5){g.fillStyle=edge<1.6?'#ffeb85':edge<3?'#ffb031':'#f35b20';g.fillRect(x,y,2,2)}}break;}
   case 'fx-clouds':{gradient('#69b9f2','#a8dcfc','#e2f5ff');for(let i=0;i<7;i++){let x=rand()*N,y=rand()*N;for(let j=0;j<5;j++)dot(x+j*9,y+Math.sin(j*1.2)*6,10+rand()*6,'#ffffffd9')}break;}
   case 'fx-garden':{gradient('#afe991','#75c45d','#3f9648');for(let i=0;i<240;i++){let x=rand()*N,y=rand()*N;g.strokeStyle=i%2?'#3a933b':'#c2ef9c';g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+3,y-7-rand()*7);g.stroke()}for(let i=0;i<34;i++){let x=10+rand()*220,y=10+rand()*220,r=2+rand()*2.8,col=['#ffb9d9','#fff','#cba2ff','#ffdc77'][i%4];for(let j=0;j<5;j++)dot(x+Math.cos(j*1.257)*r*1.5,y+Math.sin(j*1.257)*r*1.5,r,col);dot(x,y,r*.7,'#f6b33f')}break;}
  }return {pixels:g.getImageData(0,0,N,N).data,url:t.toDataURL('image/png')};
 }
 function tile(v){return tiles[v]||(tiles[v]=makeTile(v))}
 function preview(el,v){el.style.background=isFX(v)?`url(${tile(v).url}) center/cover`:v}
 function active(){for(const b of document.querySelectorAll('.quick-sw,.sw')){let v=b.dataset.color,on=v===color;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));b.style.setProperty('--check',contrast(isFX(v)?E[v][1]:v))}}
 const chooseSolid=choose;
 choose=function(v){if(!valid(v))return;if(!isFX(v)){chooseSolid(v.toLowerCase());}else{color=v;const hex=E[v][1];$('#custom').value=hex;$('#hex').value=hex.toUpperCase();$('#hex').setCustomValidity('');sliders.forEach((r,j)=>{r.value=parseInt(hex.slice(1+2*j,3+2*j),16);r.nextElementSibling.textContent=r.value});$('#color-confirm-label').textContent=E[v][0];}for(const id of ['sample','color-confirm-preview','selected-chip'])preview($('#'+id),color);active();updateCursor()};
 function swatch(v,quick=false){const b=document.createElement('button');b.type='button';b.className=quick?'quick-sw':'sw';b.dataset.color=v;let name=isFX(v)?E[v][0]:v.toUpperCase();b.title=name;b.setAttribute('aria-label',name);if(isFX(v))b.classList.add('fx-swatch');preview(b,v);b.onclick=()=>{choose(v);if(tool==='erase')document.querySelector('[data-t=fill]').click();else panMode(false)};return b}
 quickPalette=function(){const q=$('#quick-colors'),list=groups[cat.value]||[];q.replaceChildren();$('#quick-category').textContent=cat.value;$('#quick-hint').textContent=list.length>10?'Deslize para mais cores':'';if(!list.length){q.textContent='Escolha uma cor para começar.'}else list.forEach(v=>q.append(swatch(v,true)));active()};
 const families=[['Básicas',['Clássicas','Azuis','Verdes','Rosa e roxo','Vermelhos e vinhos','Amarelos e laranjas']],['Pessoas',['Tons de pele','Cabelos']],['Neutras',['Marrons e terrosos','Cinzas e neutros','Metálicos']],['Temas',['Natureza','Natal','Gelo e neve','Heroínas']],['Estilos',['Pastéis','Vibrantes','Neon']],['Recentes',['Recentes']]];
 const tabs=$('#color-tabs');tabs.replaceChildren();tabs.classList.add('compact-tabs');const main=document.createElement('div'),sub=document.createElement('div');main.className='family-tabs';sub.className='family-subtabs';tabs.append(main,sub);
 let familyLast={};const familyFor=v=>families.find(f=>f[1].includes(v))||families[0];
 for(const [name,list] of families){const b=document.createElement('button');b.type='button';b.dataset.family=name;b.textContent=name;b.onclick=()=>{cat.value=familyLast[name]||list[0];palette()};main.append(b)}
 function renderFamilies(){const [name,list]=familyFor(cat.value);if(!list.includes(cat.value))return;familyLast[name]=cat.value;for(const b of main.children){const on=b.dataset.family===name;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))}sub.replaceChildren();sub.hidden=list.length===1;for(const group of list){const b=document.createElement('button');b.type='button';b.dataset.group=group;b.textContent=group;b.classList.toggle('active',group===cat.value);b.setAttribute('aria-pressed',String(group===cat.value));b.onclick=()=>{cat.value=group;palette()};sub.append(b)}}
 let normalGroup='Clássicas';try{const g=localStorage.getItem('za-quick-group');if(g&&groups[g])cat.value=g}catch(e){}
 palette=function(){const root=$('#pal'),list=groups[cat.value]||[],fx=cat.value===GROUP;root.replaceChildren();root.classList.toggle('fx-grid',fx);$('#color-tabs').hidden=fx||cat.value==='Favoritas';if(!fx&&cat.value!=='Favoritas'){normalGroup=cat.value;renderFamilies()}for(const v of list){if(!valid(v))continue;let b=swatch(v);if(fx){let cell=document.createElement('div');cell.className='fx-cell';let label=document.createElement('span');label.textContent=E[v][0];cell.append(b,label);root.append(cell)}else root.append(b)}if(!list.length){root.textContent='Suas cores favoritas aparecem aqui.'}document.querySelectorAll('#color-tabs button[data-group]').forEach(b=>b.classList.toggle('active',b.dataset.group===cat.value));document.querySelectorAll('[data-mode]').forEach(b=>{let on=b.dataset.mode===(fx?'effects':cat.value==='Favoritas'?'favorites':'normal');b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});quickPalette();try{localStorage.setItem('za-quick-group',cat.value)}catch(e){};};
 function mode(v){cat.value=v==='effects'?GROUP:v==='favorites'?'Favoritas':normalGroup;palette()}
 function openMode(v){mode(v);if(!desktopMedia.matches&&!$('#colors-dialog').open)$('#colors-dialog').showModal()}
 document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(b.closest('#colors-dialog'))mode(b.dataset.mode);else openMode(b.dataset.mode)});
 $('#use-color').onclick=()=>{if(!isFX(color)){const v=normalizeColor($('#hex').value);if(!v){$('#hex').reportValidity();return}choose(v)}if(tool==='erase')document.querySelector('[data-t=fill]').click();else panMode(false);$('#colors-dialog').close()};
 // Keep effects as tokens through favorites, recent colors, selection and painting.
 $('#favorite').onclick=()=>{if(!groups.Favoritas.includes(color))groups.Favoritas.push(color);try{localStorage.setItem('za10-favs',JSON.stringify(groups.Favoritas))}catch(e){}mode('favorites')};
 $('#current').onclick=()=>{if(desktopMedia.matches){for(const node of [$('#color-tabs'),document.querySelector('.palette-hint'),$('#pal')])$('#mobile-palette-slot').append(node)}palette();$('#colors-dialog').showModal()};$('#colors-dialog').addEventListener('close',()=>{if(desktopMedia.matches){for(const node of [$('#color-tabs'),document.querySelector('.palette-hint'),$('#pal')])$('#desktop-palette-slot').append(node)}});
 function texture(v){const pix=tile(v).pixels,ratio=Math.max(.5,c.width/900);return (x,y)=>((Math.floor(y/ratio)%N)*N+Math.floor(x/ratio)%N)*4}
 function paintBox(x,y,w,h,id,check){const im=ctx.getImageData(x,y,w,h),d=im.data,cw=c.width,scene=sceneKeys.has(color),pix=scene?skyTexture(color).pixels:tile(color).pixels,at=scene?(x,y)=>(y*cw+x)*4:texture(color);for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const p=(y+yy)*cw+x+xx;if(regions[p]!==id||check&&!check(x+xx,y+yy))continue;const k=(yy*w+xx)*4,q=at(x+xx,y+yy),a=base.data[p*4]/255;d[k]=pix[q]*a;d[k+1]=pix[q+1]*a;d[k+2]=pix[q+2]*a;}ctx.putImageData(im,x,y);dirty=true}
 const plainFill=fill;fill=function(x,y){if(!isFX(color))return plainFill(x,y);if(fillJob||!ready)return;let p=y*c.width+x,id=regions[p],b=bounds.get(id);if(!id||!b||base.data[p*4]<75)return;paintBox(b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1,id);persist();sparkleAt(x,y)};
 const plainStroke=stroke;stroke=function(a,b){if(!isFX(color)||tool==='erase')return plainStroke(a,b);let r=+$('#size').value/2,x=Math.max(0,Math.floor(Math.min(a[0],b[0])-r-1)),y=Math.max(0,Math.floor(Math.min(a[1],b[1])-r-1)),w=Math.min(c.width-x,Math.ceil(Math.abs(a[0]-b[0])+2*r+3)),h=Math.min(c.height-y,Math.ceil(Math.abs(a[1]-b[1])+2*r+3)),dx=b[0]-a[0],dy=b[1]-a[1],len=dx*dx+dy*dy;paintBox(x,y,w,h,locked,(xx,yy)=>{const t=len?Math.max(0,Math.min(1,((xx-a[0])*dx+(yy-a[1])*dy)/len)):0;return (xx-a[0]-t*dx)**2+(yy-a[1]-t*dy)**2<=r*r})};
 $('#rail-redo').onclick=()=>$('#redo').click();$('#rail-minus').onclick=()=>setScale(Math.max(1,scale-.25));$('#foot-gallery').onclick=()=>$('#open-gallery').click();$('#foot-colors').onclick=()=>openMode('normal');$('#foot-effects').onclick=()=>openMode('effects');$('#foot-save').onclick=()=>$('#save').click();$('#foot-paint').onclick=()=>document.querySelector('[data-t=fill]').click();
 for(const holder of document.querySelectorAll('.mode-tabs')){const b=document.createElement('button');b.type='button';b.className='favorite-current';b.textContent='♡';b.title='Guardar cor ou efeito favorito';b.setAttribute('aria-label',b.title);b.onclick=()=>{if(!groups.Favoritas.includes(color)){groups.Favoritas.push(color);try{localStorage.setItem('za10-favs',JSON.stringify(groups.Favoritas))}catch(e){}}if(cat.value==='Favoritas')palette();b.textContent='♥';setTimeout(()=>{b.textContent='♡'},600)};holder.append(b)}
 function updateCursor(){delete c.dataset.cursor}
 const originalPan=panMode;panMode=function(v){originalPan(v);updateCursor()};
 document.querySelectorAll('[data-t],#pan').forEach(b=>b.addEventListener('click',updateCursor));
 function sparkleAt(x,y){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=c.getBoundingClientRect();const el=document.createElement('div');el.className='paint-sparkles';el.style.left=(r.left+x/c.width*r.width)+'px';el.style.top=(r.top+y/c.height*r.height)+'px';for(let j=0;j<6;j++){const star=document.createElement('span');star.textContent='✦';star.style.setProperty('--dx',Math.cos(j*Math.PI/3)*25+'px');star.style.setProperty('--dy',Math.sin(j*Math.PI/3)*25+'px');el.append(star)}document.body.append(el);setTimeout(()=>el.remove(),530)}
 palette();choose(color);updateCursor();
})();
