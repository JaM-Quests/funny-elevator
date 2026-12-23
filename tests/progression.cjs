const vm=require('vm'),fs=require('fs'),assert=require('assert');
const src=fs.readFileSync('dist/index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const mockCtx=new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get(t,k){return t[k]||(()=>{})}});
const els={},make=()=>({style:{},listeners:{},classList:{add(){},remove(){}},addEventListener(n,f){this.listeners[n]=f},getContext:()=>mockCtx});const document={getElementById:id=>els[id]||(els[id]=make()),createElement:make,querySelectorAll:()=>[],addEventListener(){}};
let timers=new Map(),seq=0;const sb={document,window:{addEventListener(){}},requestAnimationFrame(){},setTimeout:(fn,delay)=>{timers.set(++seq,{fn,delay});return seq},clearTimeout:id=>timers.delete(id),console};vm.createContext(sb);vm.runInContext(src,sb);const run=code=>vm.runInContext(code,sb);
function fireMain(){const id=run('timer'),t=timers.get(id);assert(t);timers.delete(id);t.fn()}
run('begin()');assert.equal(run('state'),'travel');fireMain();assert.equal(run('state'),'playing');
for(let i=0;i<5;i++){
 assert.equal(run('idx'),i);
 // An actual update step detects a moving Pupsik overlapping the player.
 run('active=true;ghost.x=p.x;ghost.y=p.y;update(.035)');
 assert.equal(run('state'),'caught');assert.equal(els.overlay.hidden,false);assert.equal(els.replaySound.hidden,false);
 assert(els.eyebrow.textContent.includes('Этаж пройден'));assert.equal(timers.get(run('timer')).delay,2700);
 const old=run('timer');run('update(.035)');assert.equal(run('timer'),old);
 // Both the automatic timer and the button advance exactly one floor.
 if(i%2===0)fireMain();else els.start.listeners.click();
 if(i<4){assert.equal(run('state'),'travel');assert.equal(els.overlay.hidden,true);fireMain();assert.equal(run('idx'),i+1);assert.equal(run('state'),'playing')}else{assert.equal(run('state'),'won');assert.equal(els.start.textContent,'Сыграть снова')}
}
els.start.listeners.click();fireMain();assert.equal(run('idx'),0);assert.equal(run('state'),'playing');
console.log('Pupsik contact completes all five floors; automatic and manual advance; final victory and restart: OK');
for(let i=0;i<5;i++){
 const result=run(`(()=>{reset(${i});state='playing';p.x=5.5;p.y=7.5;let ticks=0;while(state==='playing'&&ticks<2400){update(.05);ticks++}return {state,seconds:ticks*.05}})()`);
 assert.equal(result.state,'caught');console.log('Floor '+(i+1)+' Pupsik reaches waiting player:',result.seconds.toFixed(1)+'s');
}
