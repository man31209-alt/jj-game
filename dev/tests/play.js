const { chromium } = require('playwright');
(async () => {
  const SC=(process.argv[2]||'.');
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:812,height:375},deviceScaleFactor:2,hasTouch:true}); const errs=[];
  p.on('pageerror', e => errs.push(String(e.stack||e).slice(0,300))); p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text().slice(0,200))});
  await p.goto('http://localhost:8770/index.html'); await p.waitForTimeout(900);
  await p.screenshot({path:SC+'/jj8_title.png'});
  const ui=await p.evaluate(()=>({lvls:document.querySelectorAll('.lvlBtn').length,btns:[...document.querySelectorAll('button')].map(b=>b.textContent.trim().slice(0,18)).slice(0,24)}));
  console.log(JSON.stringify(ui));
  const run=async(lv,tries)=>p.evaluate(([lv,tries])=>{const J=__jj;let win=0;for(let k=0;k<tries;k++){J.start(lv);let n=0;while(J.state==='play'&&n<60*150){if(Math.random()<.035)J.jump();if(Math.random()<.04)J.shoot();J.step(1);n++}if(J.state!=='play'&&J.hearts>0)win++}return win+'/'+tries+' state '+J.state},[lv,tries]);
  for(const lv of [0,3,5,6]) console.log('level',lv+1,await run(lv,6));
  // unlock everything, look at dress-up and a boss fight frame
  await p.evaluate(()=>{localStorage.setItem('jj_coins','700');localStorage.setItem('jj_rainbow','true')}); await p.reload(); await p.waitForTimeout(800);
  await p.screenshot({path:SC+'/jj8_title_unlocked.png'});
  const dress=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Dress/i.test(x.textContent));if(b){b.click();return true}return false}); await p.waitForTimeout(500);
  if(dress) await p.screenshot({path:SC+'/jj8_dress.png'});
  await p.evaluate(()=>{const J=__jj;J.start(7);let n=0;while(J.state==='play'&&n<60*20){if(Math.random()<.04)J.jump();J.step(1);n++}}); await p.waitForTimeout(300);
  await p.screenshot({path:SC+'/jj8_endless.png'});
  console.log('endless', await p.evaluate(()=>__jj.state+' x'+Math.round(__jj.P.x)));
  await p.evaluate(()=>{const J=__jj;J.start(6);let n=0;while(J.state==='play'&&n<60*200&&!(J.boss&&J.boss.angry)){if(Math.random()<.035)J.jump();if(Math.random()<.08)J.shoot();J.step(1);n++}}); await p.waitForTimeout(300);
  await p.screenshot({path:SC+'/jj8_boss.png'});
  console.log('boss', await p.evaluate(()=>JSON.stringify({state:__jj.state,angry:__jj.boss&&__jj.boss.angry,hp:__jj.boss&&__jj.boss.hp})));
  console.log('errs',errs.length,errs.slice(0,3).join(' | ')); await b.close();
})();
