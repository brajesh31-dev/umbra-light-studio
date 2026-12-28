import {DEFAULT,normalize,geometry,edit} from './model.mjs';
const $=s=>document.querySelector(s);
const menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 const names={sphere:'Round in twilight',prism:'Planes at dusk',arch:'A passage of light'};
 const params=new URLSearchParams(location.search);let state=normalize({...DEFAULT,shape:params.get('shape')});
 const fields=['shape','direction','reach','intensity','softness','guide'],get=k=>document.getElementById(k),status=$('[data-status]'),shapeGroups=[...document.querySelectorAll('[data-shape-group]')];
 function render(){
  for(const key of fields){const el=get(key);if(key==='guide')el.checked=state.guide;else el.value=String(state[key])}
  const g=geometry(state),shadow=$('[data-shadow]'),marker=$('[data-light-marker]'),line=$('[data-guide-line]'),gradient=$('[data-highlight]');
  shadow.setAttribute('cx',String(g.shadowX));shadow.setAttribute('cy',String(g.shadowY));shadow.setAttribute('rx',String(g.shadowRX));shadow.setAttribute('transform','rotate('+g.shadowAngle+' '+g.shadowX+' '+g.shadowY+')');shadow.setAttribute('opacity',String(g.shadowOpacity));
  $('[data-blur]').setAttribute('stdDeviation',String(g.blur));gradient.setAttribute('cx',g.highlightX+'%');gradient.setAttribute('cy',g.highlightY+'%');$('[data-highlight-stop]').setAttribute('stop-opacity',String(g.highlightOpacity));
  marker.setAttribute('cx',String(g.markerX));marker.setAttribute('cy',String(g.markerY));line.setAttribute('x2',String(g.markerX));line.setAttribute('y2',String(g.markerY));$('[data-guide-group]').dataset.active=String(state.guide);
  shapeGroups.forEach(group=>group.dataset.active=String(group.dataset.shapeGroup===state.shape));
  for(const key of ['direction','reach','intensity','softness'])$('[data-'+key+'-value]').textContent=state[key]+(key==='direction'?'°':'%');
  $('[data-summary]').textContent=names[state.shape]+' / '+state.direction+'° direction / '+state.reach+' reach / '+state.intensity+' intensity / '+state.softness+' softness';
  $('[data-shadow-position]').textContent='Illustrative shadow center: '+g.shadowX+' / '+g.shadowY;
 }
 for(const key of fields){const el=get(key);el.addEventListener('input',()=>{state=edit(state,key,key==='guide'?el.checked:key==='shape'?el.value:Number(el.value));render();status.textContent='Visual study changed.'})}
 $('[data-reset]').addEventListener('click',()=>{state=normalize(DEFAULT);render();status.textContent='Original light study restored.'});render();bench.hidden=false;
}
