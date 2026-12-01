/* Seam assessment is a visual-review aid, not a guarantee of seamlessness. */
(function(root){
'use strict';
function distance(data,a,b){
 let d=Math.abs(data[a+3]-data[b+3]);
 if(data[a+3]||data[b+3])for(let c=0;c<3;c++)d=Math.max(d,Math.abs(data[a+c]-data[b+c]));
 return d;
}
function verdict(result){
 const {mode='normal',tolerance=12}=result.options||{};
 if(mode==='strict')return result.horizontal.pass&&result.vertical.pass?'OK':'NG';
 let grade=0;
 for(const axis of [result.horizontal,result.vertical]){
  let unusual=0,severe=0;
  for(let i=0;i<axis.length;i++){
   // Local variation allows naturally changing sampled periodic patterns.
   const baseline=axis.internal[i],excess=axis.differences[i]-baseline*2-tolerance;
   if(excess>0)unusual++;
   if(excess>Math.max(24,tolerance*2))severe++;
  }
  if(severe/axis.length>=0.1)grade=2;
  else if(unusual>0)grade=Math.max(grade,1);
 }
 return ['OK','要確認','NG'][grade];
}
const api={distance,verdict};root.PukumoSeam=api;
if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
