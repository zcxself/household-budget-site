# household-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/zcxself/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/zcxself/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

The Bennett Family Budget — a working household budget site: a monthly dashboard with income, spending and savings rate, a searchable transaction ledger, editable category budgets, a monthly bills tracker with mark-paid, the 50/30/20 rule measured live against real spending, savings goals with a month-by-month payoff forecast, spending reports with weekly spending and a savings-rate trend, and a what-if planner that recomputes the whole month live from sliders, all as static files that run offline with no network requests. Figures are sample data for a fictional household.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or serve `app/` with any static HTTP server — `app/index.html` is the front page. To build the submission output (what `main.ts` hands in):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Pages

- **Dashboard** — month switcher, income / spending / savings KPIs, spending donut, six-month cash-flow chart, budget alerts, recent transactions and a quick-add expense form.
- **Transactions** — the full November ledger with category, type and text filters, an add-transaction form, and per-row delete.
- **Budgets** — one card per category with budgeted vs spent, a progress bar and an editable monthly limit.
- **Bills** — every recurring monthly bill from the ledger, by due date, with a monthly fixed total, the next three bills due, and mark-paid.
- **50/30/20** — needs, wants and savings measured live against November income, with bars against the 50/30/20 targets.
- **Goals** — savings goals with progress, contributions, a new-goal form, and a savings forecast: months to finish each goal at $900 a month, one goal at a time.
- **Reports** — six-month trend, category breakdown with shares, weekly November spending, the savings-rate trend month by month, top merchants, and computed spending insights.
- **Planner** — a what-if planner: sliders for monthly income, the saving habit and cuts to dining out, entertainment and shopping, recomputing the month's savings rate, the 50/30/20 split and how fast every goal gets done, all live from the real November figures.

Changes are saved in the browser (localStorage), so the household's own figures persist between visits.

---

<sub>Entered on [make.fun](https://make.fun/?ref=hnzwb0g9&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
