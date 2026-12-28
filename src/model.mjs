export const SHAPES=Object.freeze(['sphere','prism','arch']);
export const DEFAULT=Object.freeze({shape:'sphere',direction:45,reach:60,intensity:70,softness:40,guide:true});
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
export function normalize(raw={}){
 const r=raw&&typeof raw==='object'?raw:{};
 const range=(k,min,max,step=1)=>typeof r[k]==='number'&&Number.isFinite(r[k])?clamp(Math.round(r[k]/step)*step,min,max):DEFAULT[k];
 return {shape:SHAPES.includes(r.shape)?r.shape:DEFAULT.shape,direction:range('direction',0,360,15),reach:range('reach',0,100),intensity:range('intensity',0,100),softness:range('softness',0,100),guide:r.guide!==false}
}
const round=x=>Math.round(x*100)/100||0;
export function geometry(raw){
 const s=normalize(raw),a=s.direction*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a),distance=s.reach*1.5;
 return {markerX:round(400+dx*260),markerY:round(340+dy*260),shadowX:round(400-dx*distance),shadowY:round(420-dy*distance),shadowAngle:(s.direction+180)%360,shadowRX:round(105+s.reach*.65),blur:round(s.softness*.16),shadowOpacity:round(.12+s.intensity*.0053),highlightX:round(50+dx*30),highlightY:round(50+dy*30),highlightOpacity:round(.15+s.intensity*.0085)}
}
export function edit(raw,key,value){return ['shape','direction','reach','intensity','softness','guide'].includes(key)?normalize({...normalize(raw),[key]:value}):normalize(raw)}
