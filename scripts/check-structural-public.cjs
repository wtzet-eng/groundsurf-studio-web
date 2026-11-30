'use strict';
const assert=require('node:assert/strict'), crypto=require('node:crypto'), fs=require('node:fs');
const {chromium,firefox}=require('playwright-core');
const base=new URL(process.env.GS_SITE_BASE||'http://127.0.0.1:4189/');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const app='structural/GroundSurf-Studio-0.12.0-preview2.4-PORTABLE-OFFLINE.html';
(async()=>{
for(const [name,engine,opts] of [['Chromium',chromium,{args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}],['Firefox',firefox,{}]]){
 const browser=await engine.launch({headless:true,...opts});
 try{
  const p=await browser.newPage({viewport:{width:1440,height:950},acceptDownloads:true});p.setDefaultTimeout(20000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
  const get=async s=>{const r=await p.request.get(new URL(s,base).href);assert.equal(r.status(),200,s);return r};
  const m=await(await get('structural/release-manifest.json')).json();assert.equal(m.version,'0.12.0-preview.2.4');assert.equal(m.commit,'f9fde7733297c88c44397633f00fd20aa1a04fad');
  const bytes=new Map();for(const e of m.artifacts){const b=await(await get('structural/'+e.name)).body();assert.equal(b.length,e.bytes);assert.equal(hash(b),e.sha256,e.name);bytes.set(e.name,b)}
  for(const s of ['trial-0.10.1.html','trial/release-manifest.json','privacy/','preview/','app/'])await get(s);
  await p.goto(base.href);await p.getByRole('heading',{name:'GroundSurf Studio',exact:true}).waitFor();await p.getByText('0.12.0 · Structural Geology Preview 2.4',{exact:true}).waitFor();
  for(const w of [390,1440]){await p.setViewportSize({width:w,height:950});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile overflow')}
  const link=p.getByRole('link',{name:'Download offline HTML',exact:true});const [d]=await Promise.all([p.waitForEvent('download'),link.click()]);assert.equal(hash(fs.readFileSync(await d.path())),hash(bytes.get(app.split('/').pop())));
  await p.getByRole('link',{name:'Open Studio',exact:true}).click();
  assert.equal(p.url(),new URL(app,base).href);
  assert.match(await p.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content'),/connect-src 'none'/);
  const btn=t=>p.getByRole('button',{name:t,exact:true});
  await btn('Projects').click();
  await p.getByLabel('Open complete GroundSurf Studio project ZIP').setInputFiles({name:'Deep-basin-structural-project.zip',mimeType:'application/zip',buffer:bytes.get('Deep-basin-structural-project.zip')});
  await btn('Restore structure Reference sedimentary succession').waitFor();
  await btn('Restore structure 60° fault · -80 m throw').click();await p.getByText('Restored 60° fault · -80 m throw · geometry identity verified.',{exact:true}).waitFor();
  await p.locator('[data-structural-blocks="L,R"][data-grid-cells="0"]').waitFor({state:'attached'});
  await btn('Review quality 60° fault · -80 m throw').click();await btn('Approve structural quality assessment').click();
  const report=p.getByLabel('Structural quality result');await report.getByLabel('Dip-slip solid audit').waitFor();
  const [q]=await Promise.all([p.waitForEvent('download'),report.getByRole('button',{name:'Save structural quality result',exact:true}).click()]);
  const result=JSON.parse(fs.readFileSync(await q.path(),'utf8'));assert.ok(Math.abs(result.dipping.heaveM-46.18802153517)<1e-5);assert.ok(Math.abs(result.dipping.slipM-92.37604307034)<1e-5);assert.ok(Math.abs(result.bodies.reduce((a,x)=>a+x.volumeM3,0)-3372800000)<1);
  assert.deepEqual(errors,[]);
  console.log('PASS',name,'manifest, previous versions, responsive page, identical download, hosted app, deep-basin scenario and exact quality result');
 }finally{await browser.close()}
}
})().catch(e=>{console.error(e);process.exitCode=1});
