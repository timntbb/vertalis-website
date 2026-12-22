// Values enter as dollars and percentages. Round each allocation to whole cents.
export function exposure(values: string[]) {
  if (values.length !== 6 || values.some((v, i) =>
    !/^\d+(\.\d{1,2})?$/.test(v) || Number(v) > ([1, 3, 4].includes(i) ? 100 : 1e9)
  )) return null;
  const [volume, rate, sales, reserve, recovery, fees] = values.map(v => Math.round(Number(v) * 100));
  const portion = (cents: number, bps: number) => Math.round(cents * bps / 10000);
  const monthly = portion(volume, rate);
  const commission = portion(sales, rate);
  const seller = sales - commission;
  const scenarios = [0, reserve, 10000].map(bps => {
    const held = portion(seller, bps);
    const released = seller - held;
    const recovered = portion(released, recovery);
    const loss = released - recovered + fees;
    return { held, released, recovered, loss, months: monthly ? loss / monthly : null };
  });
  return { monthly, commission, seller, debit: sales + fees, scenarios };
}
