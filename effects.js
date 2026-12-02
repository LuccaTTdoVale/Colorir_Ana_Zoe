(()=>{
  const EFFECT_GROUP='Efeitos mágicos';
  const EFFECTS={
    'fx-night':{name:'Céu estrelado',base:'#294a9f',preview:'linear-gradient(180deg,#0f1f4f 0%,#294a9f 55%,#4f7fe6 100%)'},
    'fx-sunshine':{name:'Brilho dourado',base:'#f6c83d',preview:'linear-gradient(180deg,#ffe88d 0%,#f6c83d 55%,#ff9f2b 100%)'},
    'fx-grass':{name:'Gramado mágico',base:'#48a63d',preview:'linear-gradient(180deg,#83da68 0%,#48a63d 65%,#2f7e31 100%)'},
    'fx-ocean':{name:'Oceano brilhante',base:'#2f9dff',preview:'linear-gradient(180deg,#a4e9ff 0%,#2f9dff 45%,#0065c7 100%)'},
    'fx-candy':{name:'Rosa glitter',base:'#ff79c8',preview:'linear-gradient(180deg,#ffd1ef 0%,#ff79c8 60%,#c63c8f 100%)'},
    'fx-snow':{name:'Neve encantada',base:'#dff4ff',preview:'linear-gradient(180deg,#ffffff 0%,#dff4ff 55%,#b7ddff 100%)'},
    'fx-galaxy':{name:'Galáxia lilás',base:'#7a4cff',preview:'linear-gradient(180deg,#1f1b53 0%,#7a4cff 55%,#d255ff 100%)'},
    'fx-rainbow':{name:'Arco-íris suave',base:'#ff9ec9',preview:'linear-gradient(90deg,#ff96b5 0%,#ffc26b 17%,#fff289 34%,#9fe58c 51%,#86dcff 68%,#a691ff 85%,#ff9edb 100%)'}
  };
  const EFFECT_KEYS=Object.keys(EFFECTS);
  if(!groups[EFFECT_GROUP]) groups[EFFECT_GROUP]=EFFECT_KEYS.slice();

  if(![...cat.options].some(o=>o.value===EFFECT_GROUP)) cat.add(new Option(EFFECT_GROUP,EFFECT_GROUP));
  if(!$('#color-tabs').querySelector(`[data-group="${EFFECT_GROUP}"]`)){
    const tab=document.createElement('button');
    tab.dataset.group=EFFECT_GROUP;
    tab.textContent=EFFECT_GROUP;
    tab.onclick=()=>{cat.value=EFFECT_GROUP;palette()};
    $('#color-tabs').append(tab);
  }

  const solidRe=/^#[0-9a-f]{6}$/i;
  const isEffect=v=>Object.prototype.hasOwnProperty.call(EFFECTS,String(v));
  const isSolid=v=>solidRe.test(String(v));
  const info=v=>isEffect(v)?EFFECTS[v]:null;
  const hexToRgb=hex=>hex.match(/\w\w/g).map(v=>parseInt(v,16));
  const rgbToCss=rgb=>`rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
  const clamp=v=>Math.max(0,Math.min(255,Math.round(v)));
  const mix=(a,b,t)=>[clamp(a[0]+(b[0]-a[0])*t),clamp(a[1]+(b[1]-a[1])*t),clamp(a[2]+(b[2]-a[2])*t)];
  const hash=(x,y,s=0)=>{const n=Math.sin(x*12.9898+y*78.233+s*37.719)*43758.5453123;return n-Math.floor(n)};
  const contrastToken=v=>contrast(isEffect(v)?EFFECTS[v].base:v);
  const representative=v=>isEffect(v)?EFFECTS[v].base:v;
  function applyPreview(el,v){
    el.style.background=isEffect(v)?EFFECTS[v].preview:v;
    el.style.backgroundImage='';
    if(isEffect(v)) el.style.background=EFFECTS[v].preview;
  }
  function syncActiveSwatches(token){
    document.querySelectorAll('.quick-sw,.sw').forEach(b=>{
      const active=b.dataset.color===token;
      b.classList.toggle('active',active);
      b.setAttribute('aria-pressed',String(active));
      b.style.setProperty('--check',contrastToken(b.dataset.color||'#ffffff'));
    });
  }

  const baseChoose=choose;
  choose=function(v){
    if(isEffect(v)){
      color=v;
      const baseHex=EFFECTS[v].base;
      const rgb=hexToRgb(baseHex);
      $('#custom').value=baseHex;
      $('#hex').value=baseHex.toUpperCase();
      $('#hex').setCustomValidity('');
      sliders.forEach((r,j)=>{r.value=rgb[j];r.nextElementSibling.textContent=r.value});
      $('#sample').style.background=EFFECTS[v].preview;
      $('#color-confirm-preview').style.background=EFFECTS[v].preview;
      $('#color-confirm-label').textContent=EFFECTS[v].name;
      $('#selected-chip').style.background=EFFECTS[v].preview;
      syncActiveSwatches(v);
      return;
    }
    if(!isSolid(v)) return;
    baseChoose(v.toLowerCase());
    $('#sample').style.background=v;
    $('#color-confirm-preview').style.background=v;
    $('#selected-chip').style.background=v;
    $('#color-confirm-label').textContent=v.toUpperCase();
    syncActiveSwatches(v.toLowerCase());
  };

  function makeSwatch(btn, token, label){
    btn.type='button';
    btn.className=btn.className||'sw';
    btn.dataset.color=token;
    btn.setAttribute('aria-label',label);
    btn.title=label;
    applyPreview(btn,token);
    btn.onclick=()=>choose(token);
  }

  quickPalette=function(){
    const q=$('#quick-colors'),group=cat.value;
    const values=group==='Clássicas'
      ? [...quickColors,...groups[group].filter(v=>!quickColors.some(([q])=>q===v)).map(v=>[v,v.toUpperCase()])]
      : (groups[group]||[]).map(v=>[v,isEffect(v)?EFFECTS[v].name:v.toUpperCase()]);
    q.replaceChildren();
    q.setAttribute('aria-label','Cores rápidas: '+group);
    $('#quick-category').textContent=group;
    $('#quick-hint').textContent=values.length>10?'Deslize para mais cores':'';
    if(!values.length){
      const msg=document.createElement('span');
      msg.className='quick-empty';
      msg.textContent=group==='Favoritas'?'Adicione uma cor favorita.':'Suas cores usadas aparecerão aqui.';
      q.append(msg);
    }
    values.forEach(([token,name])=>{
      const b=document.createElement('button');
      b.className='quick-sw';
      makeSwatch(b,token,name);
      q.append(b);
    });
    q.scrollLeft=0;
    choose(color);
  };

  palette=function(){
    $('#pal').replaceChildren();
    const list=groups[cat.value]||[];
    list.forEach(token=>{
      const b=document.createElement('button');
      makeSwatch(b,token,isEffect(token)?EFFECTS[token].name:token.toUpperCase());
      $('#pal').append(b);
    });
    document.querySelectorAll('#color-tabs button').forEach(b=>{
      const active=b.dataset.group===cat.value;
      b.classList.toggle('active',active);
      b.setAttribute('aria-pressed',String(active));
    });
    if(!list.length){
      const msg=document.createElement('div');
      msg.className='empty-palette';
      msg.textContent=cat.value==='Favoritas'?'Guarde suas cores favoritas em Criar minha cor.':'As cores usadas na pintura aparecem aqui.';
      $('#pal').append(msg);
    }
    quickPalette();
    try{localStorage.setItem('za-quick-group',cat.value)}catch(e){}
  };

  function sampleEffect(token,x,y){
    const fx=EFFECTS[token];
    const base=hexToRgb(fx.base);
    switch(token){
      case 'fx-night':{
        const t=y/Math.max(1,c.height-1);
        let rgb=mix([16,28,78],[78,127,230],0.15+0.75*t);
        if(hash(Math.floor(x/4),Math.floor(y/4),1)>0.986 && ((x+y)&1)===0) return [255,248,195];
        if(hash(Math.floor(x/9),Math.floor(y/9),2)>0.992) return [255,255,255];
        return mix(rgb,base,0.18);
      }
      case 'fx-sunshine':{
        const t=(Math.sin((x+y)*0.08)+1)/2;
        let rgb=mix([255,237,134],[246,180,54],0.35+0.45*t);
        if(hash(Math.floor(x/7),Math.floor(y/7),3)>0.987) return [255,255,215];
        return rgb;
      }
      case 'fx-grass':{
        let rgb=mix([130,219,103],[46,128,55],0.25+0.65*(y/Math.max(1,c.height)));
        const blade=((x*3+y*5)%17<2)||((x*5+y*2)%29===0);
        if(blade) rgb=mix(rgb,[235,255,195],0.3);
        if(hash(Math.floor(x/10),Math.floor(y/10),4)>0.996) return [255,242,170];
        return rgb;
      }
      case 'fx-ocean':{
        const t=y/Math.max(1,c.height-1);
        let rgb=mix([164,233,255],[0,101,199],0.18+0.78*t);
        const wave=(Math.sin(x*0.15+y*0.08)+Math.sin(x*0.05))*0.5;
        if(wave>0.72) rgb=mix(rgb,[255,255,255],0.45);
        return rgb;
      }
      case 'fx-candy':{
        let rgb=mix([255,216,240],[255,105,180],0.25+0.55*((x+y)%40/40));
        if(hash(Math.floor(x/8),Math.floor(y/8),5)>0.991) return [255,255,255];
        if(hash(Math.floor(x/12),Math.floor(y/12),6)>0.994) return [255,187,220];
        return rgb;
      }
      case 'fx-snow':{
        let rgb=mix([255,255,255],[190,225,255],0.2+0.35*(y/Math.max(1,c.height)));
        if(hash(Math.floor(x/6),Math.floor(y/6),7)>0.989) return [255,255,255];
        return rgb;
      }
      case 'fx-galaxy':{
        const t=(Math.sin(x*0.06)+Math.cos(y*0.05)+2)/4;
        let rgb=mix([38,31,95],[183,78,255],0.28+0.58*t);
        if(hash(Math.floor(x/5),Math.floor(y/5),8)>0.988) return [255,255,255];
        if(hash(Math.floor(x/11),Math.floor(y/11),9)>0.994) return [147,232,255];
        return rgb;
      }
      case 'fx-rainbow':{
        const stripe=Math.abs(Math.floor((x+y)/9))%7;
        const stripes=[[255,150,181],[255,194,107],[255,242,137],[159,229,140],[134,220,255],[166,145,255],[255,158,219]];
        return stripes[stripe];
      }
      default:
        return base;
    }
  }

  const originalFillSync=fillSync;
  fillSync=function(x,y){
    if(!isEffect(color)) return originalFillSync(x,y);
    let w=c.width,p0=y*w+x;
    if(base.data[p0*4]<75) return;
    let id=regions[p0],b=bounds.get(id);
    if(!id||!b) return;
    const [x0,y0,x1,y1]=b,ww=x1-x0+1,hh=y1-y0+1;
    const im=ctx.getImageData(x0,y0,ww,hh),d=im.data;
    for(let yy=0;yy<hh;yy++){
      for(let xx=0;xx<ww;xx++){
        const p=(y0+yy)*w+x0+xx;
        if(regions[p]!==id) continue;
        const k=(yy*ww+xx)*4;
        const alpha=base.data[p*4]/255;
        const rgb=sampleEffect(color,x0+xx,y0+yy);
        d[k]=Math.round(rgb[0]*alpha);
        d[k+1]=Math.round(rgb[1]*alpha);
        d[k+2]=Math.round(rgb[2]*alpha);
      }
    }
    ctx.putImageData(im,x0,y0);
    dirty=true;
  };

  const originalStroke=stroke;
  stroke=function(a,b){
    if(tool==='erase' || !isEffect(color)) return originalStroke(a,b);
    const r=+$('#size').value/2,w=c.width,h=c.height;
    const x=Math.max(0,Math.floor(Math.min(a[0],b[0])-r-1));
    const y=Math.max(0,Math.floor(Math.min(a[1],b[1])-r-1));
    const ww=Math.min(w-x,Math.ceil(Math.abs(a[0]-b[0])+2*r+3));
    const hh=Math.min(h-y,Math.ceil(Math.abs(a[1]-b[1])+2*r+3));
    const im=ctx.getImageData(x,y,ww,hh),dx=b[0]-a[0],dy=b[1]-a[1],len=dx*dx+dy*dy;
    for(let j=0;j<hh;j++){
      for(let i2=0;i2<ww;i2++){
        const p=(y+j)*w+x+i2;
        if(regions[p]!==locked) continue;
        const t=len?Math.max(0,Math.min(1,((x+i2-a[0])*dx+(y+j-a[1])*dy)/len)):0;
        if(Math.hypot(x+i2-a[0]-t*dx,y+j-a[1]-t*dy)>r) continue;
        const k=(j*ww+i2)*4;
        const rgb=sampleEffect(color,x+i2,y+j);
        const alpha=base.data[p*4]/255;
        im.data[k]=Math.round(rgb[0]*alpha);
        im.data[k+1]=Math.round(rgb[1]*alpha);
        im.data[k+2]=Math.round(rgb[2]*alpha);
      }
    }
    ctx.putImageData(im,x,y);
    dirty=true;
  };

  const originalFill=fill;
  fill=function(x,y){
    if(isEffect(color)){
      if(fillJob||!ready) return;
      fillSync(x,y);
      persist();
      return;
    }
    return originalFill(x,y);
  };

  quickPalette();
  choose(color);
})();
