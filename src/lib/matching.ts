export type MatchResult = { score:number; visual:number; semantic:number; location:number; temporal:number; category:number; classification:'Strong candidate'|'Possible candidate'|'Weak candidate'; positives:string[]; contradictions:string[]; explanation:string }

const cosineTokens = (a:string,b:string) => { const pa=a.toLower.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); const pb=b.toLower.toLower.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); const set=new Set([...pa,...pb]); const av=[...set].map(x=>pa.filter(y=>y===x).length); const bv=[...set].map(x=>pb.filter(y=>y===x).length); const dot=av.reduce((n,x,i)=>n+x*bv[i],0); const mag=(v:number[])=>Math.sqrt(v.reduce((n,x)=>n+x*x,0)); return dot/(mag(av)*mag(bv)||1) }
export function haversine(a:[number,number],b:[number,number]) { const R=6371, rad=(n:number)=>n*Math.PI/180, dLat=rad(b[0]-a[0]), dLon=rad(b[1]-a[1]); const h=Math.sin(dLat/2)**2+Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(dLon/2)**2; return R*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h)) }

export function calculateMatch(a:any,b:any):MatchResult {
  const category=a.category===b.category?1:0
  const semantic=Math.min(1,.25+cosineTokens(`${a.title} ${a.description} ${a.brand||''} ${a.color||''}`,`${b.title} ${b.description} ${b.brand||''} ${b.color||''}`)*1.8)
  const distance=haversine(a.coordinates,b.coordinates); const location=distance<3?1:distance<10?.72:distance<30?.38:.12
  const da=new Date(a.date).getTime(), db=new Date(b.date).getTime(); const hours=Math.abs(da-db)/36e5; const temporal=hours<72?1:hours<168?.65:.25
  const visual=(category+semantic*.55)/1.55
  const score=Math.round((visual*.35+semantic*.30+location*.20+temporal*.10+category*.05)*100)
  const positives:string[]=[]; if(category) positives.push(`Category: both are ${a.category}`); if(semantic>.55) positives.push('Descriptions contain overlapping identifying attributes'); if(location>.65) positives.push(`Locations are approximately ${distance.toFixed(1)} km apart`); if(temporal>.65) positives.push('Lost and found dates are temporally close')
  const contradictions:string[]=[]; if(location<.38) contradictions.push('Geographical separation is significant'); if(temporal<.5) contradictions.push('The reports have a substantial time gap'); if(!category) contradictions.push('Item categories do not match')
  const classification=score>=72?'Strong candidate':score>=48?'Possible candidate':'Weak candidate'
  return {score,visual:Math.round(visual*100),semantic:Math.round(semantic*100),location:Math.round(location*100),temporal:Math.round(temporal*100),category:Math.round(category*100),classification,positives,contradictions,explanation:`The report pairing scores ${score}/100 using normalized fallback attribute and distance signals. This is a candidate-ranking estimate, not proof of ownership.`}
}
