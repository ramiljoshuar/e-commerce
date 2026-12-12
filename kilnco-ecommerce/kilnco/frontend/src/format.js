// Change the currency here to switch it everywhere.
const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const money = (n) => fmt.format(Number(n));
