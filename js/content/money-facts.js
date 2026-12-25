// money-facts.js = the numbers and formulas of the Financial Literacy course.
//
// ONCE A YEAR, IN NOVEMBER OR DECEMBER: the government announces the numbers for the next year.
// Look them up at the addresses below and change them here. The lessons and sliders then use the new ones.
// (Exercises name their own numbers, so they stay right. The tax exercise in level 2 says which year it uses.)
//   taxes and standard deduction   irs.gov, search for "tax inflation adjustments"
//   401(k), IRA, Roth IRA          irs.gov, search for "401(k) limit increases"
//   HSA                            irs.gov, search for "HSA Rev. Proc."
//   Social Security                ssa.gov/oact/cola/cbb.html
//   average credit card rate       federalreserve.gov/releases/g19
window.MB = window.MB || {};

(() => {
  const f = MB.moneyFacts = {
    year: 2027,
    checked: "December 2026",
    deduction: 16600, // standard deduction for a single person
    // Federal income tax for a single person: [from this taxable income, the rate]
    brackets: [[0, 0.10], [12800, 0.12], [52025, 0.22], [109125, 0.24], [208325, 0.32], [264550, 0.35], [661375, 0.37]],
    socialSecurity: 0.062, wageBase: 192300, medicare: 0.0145,
    limit401k: 25500, limitIra: 7500, hsaSelf: 4500, hsaFamily: 9000,
    rothFrom: 158000, rothTo: 173000,          // a single person above rothTo can't put money into a Roth IRA directly
    matchFull: 20500, matchNone: 35500,        // Saver's Match, single: full up to the first, nothing from the second
    cardRate: 22                               // average rate on cards that carry a balance, in percent
  };

  const dollars = (amount, cents = false) => {
    const digits = cents ? 2 : 0, size = Math.abs(amount).toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
    return `${amount < 0 && /[1-9]/.test(size) ? "−" : ""}$${size}`;
  };

  // Federal income tax of a single person with only a salary: every slice of the income has its own rate
  const tax = (salary, deduction = f.deduction) => {
    const taxable = Math.max(0, salary - deduction);
    return f.brackets.reduce((sum, [from, rate], i) => sum + Math.max(0, Math.min(taxable, f.brackets[i + 1]?.[0] ?? Infinity) - from) * rate, 0);
  };
  const topRate = (salary) => f.brackets.filter(([from]) => salary - f.deduction > from).pop()?.[1] || 0;
  const payroll = (salary) => Math.min(salary, f.wageBase) * f.socialSecurity + salary * f.medicare;

  // Money that grows. Interest is added every month. Gives back [[year, balance], ...]
  const grow = ({ start = 0, monthly = 0, rate, years }) => {
    const points = [[0, start]];
    let balance = start;
    for (let month = 1; month <= years * 12; month++) {
      balance = balance * (1 + rate / 1200) + monthly;
      if (month % 12 === 0) points.push([month / 12, balance]);
    }
    return points;
  };
  const last = (points) => points[points.length - 1][1];

  // The monthly payment that ends a loan exactly on time
  const payment = ({ amount, rate, years }) => (rate ? amount * (rate / 1200) / (1 - (1 + rate / 1200) ** (-years * 12)) : amount / (years * 12));

  // Pays one or more debts. debts = [{ balance, rate, pay }], extra = more money every month for the first debt on the list.
  // When a debt is gone, its payment moves to the next one. Gives up after 40 years.
  const payOff = (debts, extra = 0) => {
    const open = debts.map((one) => ({ ...one }));
    const budget = open.reduce((sum, one) => sum + one.pay, 0) + extra;
    const total = () => open.reduce((sum, one) => sum + one.balance, 0);
    const points = [[0, total()]];
    let interest = 0, months = 0;
    while (total() > 0.005 && months < 480) {
      months += 1;
      let money = budget;
      for (const one of open) { const cost = one.balance * one.rate / 1200; one.balance += cost; interest += cost; }
      for (const one of open) { const pay = Math.min(one.balance, one.pay, money); one.balance -= pay; money -= pay; }
      for (const one of open) { const pay = Math.min(one.balance, money); one.balance -= pay; money -= pay; }
      points.push([months, total()]);
    }
    return { months, interest, points, never: total() > 0.005 };
  };

  // The end of an axis: a round number a little above the highest value
  const top = (value) => {
    const size = 10 ** Math.floor(Math.log10(Math.max(1, value)));
    return [1, 1.5, 2, 3, 4, 5, 6, 8, 10].map((one) => one * size).find((one) => one >= value * 1.02) || 10 * size;
  };
  const span = (months) => (months < 24 ? MB.plural(months, "month") : `${(months / 12).toFixed(1)} years`);

  // Sliders that show their value the way people write it
  const slider = (show) => (id, label, min, max, step, value) => ({ id, label, min, max, step, value, show });
  MB.money = {
    dollars, tax, topRate, payroll, grow, last, payment, payOff, top, span,
    cash: slider((value) => dollars(value)), percent: slider((value) => `${value} %`), years: slider((value) => MB.plural(value, "year")), count: slider((value) => String(value))
  };
})();
