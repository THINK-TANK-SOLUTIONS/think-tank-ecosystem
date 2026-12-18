import {test} from 'node:test';
import assert from 'node:assert/strict';
import {samplePlan} from '../src/data/sample-plan.ts';
import {checkBlueprint,readSources} from '../src/lib/check-blueprint.ts';
import {snapshotOgIdentity,injectGrokPwaHead} from '../scripts/grok-pwa-shared.mjs';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const ref={url:'https://foundry-finn.vercel.app/plans/sample',date:'2026-01-01',title:'Test fixture',claim:'For structural testing only'};
const complete=()=>({...structuredClone(samplePlan),sources:[ref]});
test('source sample passes the complete structure check in isolated fixture mode',()=>checkBlueprint(samplePlan,'19148',true));
test('complete fixture with dated reference passes structural checks',()=>checkBlueprint(complete(),'19148'));
test('source-free example rejected in normal mode',()=>assert.throws(()=>checkBlueprint(samplePlan,'19148'),/dated research/));
test('reject wrong ZIP',()=>assert.throws(()=>checkBlueprint(complete(),'08401'),/location/));
test('new report is validated before the first INSERT',()=>{
 const source=readFileSync(new URL('../src/lib/plans.functions.ts',import.meta.url),'utf8');
 const pos=source.indexOf('checkBlueprint(plan, data.zip');
 assert.ok(pos>0 && pos<source.indexOf('INSERT INTO business_plans'));
});
test('invalid or future-dated reference records do not count',()=>{
 const broken=[{date:'2026-02-30'},{date:'2099-12-31'},{url:'invalid'},{url:'data:text/plain,example'},{claim:''},{title:'  '}];
 assert.deepEqual(readSources([null,...broken.map(change=>({...ref,...change})),ref]),[ref]);
});
for(const [section,breakIt] of Object.entries({
 summary:p=>p.executiveSummary.headline='',
 'local market':p=>p.marketValidation.demographics='',
 pricing:p=>p.businessModel.tiers.pop(),
 customer:p=>p.targetCustomer.persona=' ',
 outreach:p=>p.growthStrategy.channels.pop(),
 brand:p=>p.brand.names=[],
 '14-day schedule':p=>p.launchTimeline.pop(),
 tools:p=>p.techStack=[],
 'AI prompts':p=>p.aiPlaybook.prompts=[],
 'legal setup':p=>p.legal.items=[],
 'next steps':p=>p.nextSteps=[],
 implementation:p=>p.implementation.pop()
})){
 test('reject incomplete '+section,()=>{const p=complete();breakIt(p);assert.throws(()=>checkBlueprint(p,'19148'), new RegExp(section))});
}
test('real custom share image and Foundry Finn title take precedence',()=>{
 const {site}=snapshotOgIdentity(fileURLToPath(new URL('../',import.meta.url)));
 const html=injectGrokPwaHead('<html><head><title>Old</title></head></html>',{host:'foundry-finn.vercel.app',site});
 assert.match(html,/og:title" content="Foundry Finn/);assert.ok(html.includes('https://foundry-finn.vercel.app/og.jpg'));assert.ok(html.includes('og:description'));assert.ok(html.includes('og:type" content="website'));
});
