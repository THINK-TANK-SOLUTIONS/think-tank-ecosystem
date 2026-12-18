import type { BusinessPlan } from './plan-types';

type Reference=NonNullable<BusinessPlan["sources"]>[number];
const present=(...items:unknown[])=>items.every(x=>typeof x==="string"&&x.trim().length>0);
export function readSources(raw:unknown): Reference[] {
  if(!Array.isArray(raw))return [];
  const out:Reference[]=[];
  for(const value of raw){
    if(!value||typeof value!=="object")continue;
    const {title,url,claim,date}=value;
    if(!present(title,url,claim,date)||!/^\d{4}-\d{2}-\d{2}$/.test(date))continue;
    try{
      const href=new URL(url);
      if(href.protocol!=="https:"||href.username||href.password)continue;
      if(new Date(date).toISOString().slice(0,10)!==date||date>new Date().toISOString().slice(0,10))continue;
      out.push({title,url:href.href,claim,date});
    }catch{continue}
  }
  return out;
}

// Structural gate only. A source entry is never proof that its linked claim is correct.
export function checkBlueprint(p:BusinessPlan, zip:string, fixture=false) {
  const bad:string[]=[];
  const need=(condition:boolean,section:string)=>{if(!condition)bad.push(section)};
  const hasSteps=(item:{steps:string[]})=>item.steps.length>0&&present(...item.steps);
  need(p.zip===zip&&present(p.title,p.niche,p.city,p.state)&&p.city!=="your city","location");
  need(present(p.executiveSummary.headline,p.executiveSummary.localMarketSize,p.executiveSummary.opportunity),"summary");
  need(present(p.marketValidation.demographics,p.marketValidation.pricingGaps),"local market");
  need(p.businessModel.tiers.length===3&&p.businessModel.tiers.every(t=>present(t.name,t.price,t.includes))&&present(p.businessModel.rationale),"pricing");
  need(present(p.targetCustomer.persona)&&p.targetCustomer.locations.some(x=>present(x)),"customer");
  need(p.growthStrategy.channels.length===10&&p.growthStrategy.channels.every(t=>present(t.name,t.firstAction,t.tactic)),"outreach");
  need(p.brand.names.some(x=>present(x))&&p.brand.taglines.some(x=>present(x))&&present(p.brand.logoDirection),"brand");
  need(p.launchTimeline.length===14&&p.launchTimeline.every((v,i)=>v.day===i+1&&hasSteps(v)&&present(v.action,v.where,v.doneWhen)),"14-day schedule");
  need(p.techStack.length>0&&p.techStack.every(t=>present(t.tool,t.purpose)&&hasSteps(t)),"tools");
  need(present(p.aiPlaybook.dailyRoutine)&&p.aiPlaybook.prompts.some(t=>present(t.prompt,t.title)),"AI prompts");
  need(p.legal.items.length>0&&p.legal.items.every(t=>hasSteps(t)&&present(t.item,t.notes)),"legal setup");
  need(p.nextSteps.length>=8&&p.nextSteps.length<=12&&p.nextSteps.every(t=>hasSteps(t)&&present(t.task,t.doneWhen,t.due)),"next steps");
  need(p.implementation.length===6&&p.implementation.every(t=>hasSteps(t)&&present(t.title,t.doneWhen)),"implementation");
  if(!fixture)need(readSources(p.sources).length>0,"dated research sources");
  if(bad.length)throw new Error("Finn could not complete your report. Check or retry these items — "+bad.join(", ")+". No new report was saved.");
}
