export const agreementPath = "/services/company-ownership/operating-agreements";
export const costPath = "/insights/texas-llc-operating-agreement-cost";
export const tiers = [
  { members:"1 member", price:500, focus:"Who can handle payroll or sign a renewal if you’re unavailable?" },
  { members:"2 or 3 members", price:1200, focus:"If one owner contributes cash and another runs the business, how will each be paid?" },
  { members:"4 or more members", price:1800, startingAt:true, focus:"Which decisions need a larger vote, and does the vote depend on ownership percentages or head count?" },
];
export const dollars = (price:number) => "$"+price.toLocaleString("en-US");
export const fees = tiers.map(t=>dollars(t.price)+(t.startingAt ? "+" : ""));
