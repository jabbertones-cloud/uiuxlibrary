import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {DEFAULT_VIEWPORTS,installReadOnlyRoutes} from '../../src/browser-adapter.mjs';
import {observeActionTrial} from './action-trial.mjs';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const origin='https://ezseller.smatdesigns.com',dir=mkdtempSync(join(tmpdir(),'interface-ezseller-first-action-'));
const styles='.seller-first-home .broad-ops-hero{padding-top:clamp(24px,4vw,56px)}.broad-hero-copy h1{max-width:21ch;font-size:clamp(2rem,5.2vw,4.5rem);line-height:1.02;margin-bottom:16px}.broad-hero-copy .instrument-label{margin-bottom:12px}.broad-hero-copy .lede{font-size:1rem;line-height:1.5}.broad-hero-copy .hero-email-form{margin-top:16px;margin-bottom:8px}.broad-hero-copy #hero-form-status{margin-top:8px}@media(max-width:620px){.broad-hero-copy h1{font-size:clamp(1.7rem,8vw,2.5rem)}.broad-hero-copy .instrument-label{margin-bottom:8px}.broad-hero-copy .hero-email-form{gap:8px}.broad-hero-copy .lede{margin-bottom:8px}}';
const copy='Connect Seller Central to ChatGPT, Claude or compatible AI clients. Investigate reimbursements, listing issues, missing FBA units and sales changes with Amazon evidence. Approve supported listing changes before submission.';
const b=await chromium.launch(),rows=[];
const hash=x=>createHash('sha256').update(x).digest('hex');
try{
 for(const v of DEFAULT_VIEWPORTS){
  const c=await b.newContext({viewport:{width:v.width,height:v.height},serviceWorkers:'block',acceptDownloads:false,reducedMotion:'reduce'});
  try{
   const events=[],fails=[];c.on('requestfailed',r=>{if(r.method()==='POST'){const u=new URL(r.url());fails.push({origin:u.origin,path:u.origin===origin&&u.pathname==='/events/acquisition'?u.pathname:'[other]',method:r.method(),type:r.resourceType()})}});
   await installReadOnlyRoutes(c,new Set([origin]),k=>events.push(k));
   const p=await c.newPage();const response=await p.goto(origin,{waitUntil:'domcontentloaded',timeout:20000});assert.ok(response?.ok());await p.waitForTimeout(300);
   const form=p.locator('.hero-email-form');
   const snapshot=()=>p.evaluate(()=>{const f=document.querySelector('.hero-email-form'),root=document.querySelector('main');return {form:f.outerHTML,links:[...root.querySelectorAll('a[href]')].map(a=>JSON.stringify([a.textContent.trim(),a.getAttribute('href')])).sort(),status:document.querySelector('#hero-form-status').textContent,proof:document.querySelector('.hero-outcome-line').textContent,price:document.querySelector('.hero-price-line').textContent}});
   const name='Email me a sign-in link';
   async function measure(label){
    const witness=await observeActionTrial(p,{role:'button',name});
    const trial=witness.trial;
    const size=await p.evaluate(()=>({width:innerWidth,scrollY,docWidth:document.documentElement.scrollWidth,font:getComputedStyle(document.querySelector('.broad-hero-copy h1')).fontSize}));
    let screenshot;
    if([320,390,1440].includes(v.width)){const path=dir+'/'+label+'-'+v.width+'.png';await p.screenshot({path,animations:'disabled'});screenshot={sha256:hash(readFileSync(path))}}
    const axe=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
    return {label,witness,trial,axeViolationIds:axe.violations.map(v=>v.id),overflow:size.docWidth>size.width+1,scrollY:size.scrollY,font:size.font,screenshot};
   }
   const baseline=await measure('baseline');
   const original=await snapshot();
   await p.evaluate(({styles,copy})=>{const style=document.createElement('style');style.textContent=styles;document.head.append(style);const hero=document.querySelector('.broad-hero-copy');hero.querySelector('.lede').textContent=copy;const f=hero.querySelector('.hero-email-form');const status=hero.querySelector('#hero-form-status');hero.querySelector('.lede').after(f,status);window.scrollTo(0,0);},{styles,copy});
   const changed=await snapshot();
   for(const k of Object.keys(original))assert.deepEqual(changed[k],original[k],'protected '+k+' at '+v.name);
   const candidate=await measure('candidate');
   assert.deepEqual(await snapshot(),original,'protected state after trial');
   assert.ok(fails.every(r=>r.path==='/events/acquisition'&&r.origin===origin),'unexpected write attempt');
   rows.push({viewport:v.name,width:v.width,height:v.height,baseline,candidate,protectedFormLinksPricingProofStatus:true,blockedWriteRequests:fails.length,otherBlocked:events.filter(x=>x==='blocked').length});
   console.log(JSON.stringify({viewport:v.name,before:baseline.witness.status,after:candidate.witness.status,trial:candidate.trial,font:[baseline.font,candidate.font]}));
  }finally{await c.close()}
 }
 writeFileSync(dir+'/comparison.json',JSON.stringify({origin,sourceMain:'6428d0bd60106d52c6d9b9bd238a568cf998e660',scope:'live DOM local mutation only, no requests submitted; not a source build or deploy',styles,copy,rows},null,2)+'\n');
 console.log('LOCAL_EVIDENCE='+dir);
 console.log(JSON.stringify({baselineAxe:rows.filter(x=>x.baseline.axeViolationIds.length).length,candidateAxe:rows.filter(x=>x.candidate.axeViolationIds.length).length,baseline:rows.filter(x=>x.baseline.witness.status==='IN_FIRST_VIEWPORT').length,candidate:rows.filter(x=>x.candidate.witness.status==='IN_FIRST_VIEWPORT').length,candidateActionable:rows.filter(x=>x.candidate.trial==='ACTIONABLE').length,candidateMisses:rows.filter(x=>x.candidate.witness.status!=='IN_FIRST_VIEWPORT').map(x=>[x.width,x.height,x.candidate.witness.box]),overflow:rows.filter(x=>x.candidate.overflow).length,protected:rows.every(x=>x.protectedFormLinksPricingProofStatus)}));
}finally{await b.close()}
