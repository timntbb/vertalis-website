export const plans = {
  contract: {
    name:"Commercial contract review & redlining",
    href:"/services/contracts-transactions/contract-drafting-review",
    intro:"A customer or supplier sent you a contract. Find out what you’re agreeing to, what could cost you money and which changes to request before signing.",
    description:"Texas business contract review from $750. Compare written risk assessments, attorney redlines and review of related agreements or counterproposals.",
    tiers:[
      {name:"Contract review", price:750, id:"contract-review", lead:"You want to understand the deal before signing.", items:["Review of the agreed document, typically a straightforward contract of about 10 pages or fewer","Written summary of obligations, financial exposure and recommended changes","Up to 30 minutes with Tim to discuss the findings"]},
      {name:"Review & redlining", price:1250, id:"contract-redlines", lead:"You want a revised draft to send back.", items:["Everything in contract review","Tracked changes in Word, replacement language and comments where useful","Negotiation priorities and possible concessions"]},
      {name:"Comprehensive review", price:2500, id:"contract-comprehensive", lead:"Several documents govern the deal or you expect a counterproposal.", items:["Review and redlining across the agreed set of documents and exhibits","Negotiation strategy session","One review of the other party’s responsive revisions within scope"]},
    ],
    action:"Compare contract review options",
  },
  lease: {
    name:"Commercial lease review",
    href:"/services/contracts-transactions/commercial-leases",
    intro:"Before you commit to a location, estimate what the space will cost and identify the lease terms you want changed. These packages are for Texas commercial tenants.",
    description:"Texas commercial lease review for tenants from $1,500. Compare redlining and negotiation fees, review a personal guarantee and estimate occupancy costs.",
    tiers:[
      {name:"Lease review", price:1500, id:"lease-review", lead:"You want to know what the space could cost you and your business.", items:["Lease, standard exhibits and ordinary associated personal guarantee","Written risk assessment and financial obligation summary","Attorney walkthrough of the findings"]},
      {name:"Review & redlining", price:1900, id:"lease-redlines", lead:"You’ll take proposed changes back to the landlord.", items:["Everything in lease review","Tracked changes to the lease and proposed revisions to the guarantee, if applicable","Negotiation priorities for your discussion with the landlord"]},
      {name:"Lease negotiation", price:3500, id:"lease-negotiation", lead:"You want Tim to handle negotiations with the landlord’s counsel.", items:["Lease review and redlining","Direct communication and up to two negotiation rounds, each covering one consolidated response to a landlord draft","Comparison of the final signing version against agreed changes"]},
    ],
    action:"Compare tenant review options",
  },
};
export type Kind = keyof typeof plans;
export const usd = (n:number) => "$"+n.toLocaleString("en-US",{maximumFractionDigits:0});
export function reviewProject(kind:Kind) {
  const p=plans[kind];
  return {...p, options:p.tiers.map(t=>({label:t.name,price:usd(t.price)+"+",href:p.href+"#"+t.id}))};
}
