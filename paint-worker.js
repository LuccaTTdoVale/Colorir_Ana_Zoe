'use strict';
// Keep the immutable region mask and drawing luminance on this worker.
let page=null;
self.onmessage=({data:m})=>{
 if(m.type==='init'){page={serial:m.serial,width:m.width,regions:new Uint16Array(m.regions),shades:new Uint8Array(m.shades)};return;}
 if(m.type!=='fill'||!page||page.serial!==m.serial)return;
 const {width,regions,shades}=page,{id,x0,y0,w,h}=m;
 const pixels=new Uint8ClampedArray(m.pixels),rgb=[1,3,5].map(p=>parseInt(m.color.slice(p,p+2),16));
 // Look-up table preserves the original line shading while replacing only the requested region.
 const lut=rgb.map(v=>Uint8Array.from({length:256},(_,a)=>Math.round(v*a/255)));
 for(let y=0;y<h;y++){let p=(y0+y)*width+x0,k=y*w*4;for(let x=0;x<w;x++,p++,k+=4){if(regions[p]!==id)continue;const a=shades[p];pixels[k]=lut[0][a];pixels[k+1]=lut[1][a];pixels[k+2]=lut[2][a];}}
 self.postMessage({type:'filled',job:m.job,pixels:pixels.buffer},[pixels.buffer]);
};
