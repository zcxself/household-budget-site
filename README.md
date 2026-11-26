# household-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/zcxself/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/zcxself/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

The Bennett Family Budget — a working household budget site: a monthly dashboard with income, spending and savings rate, a searchable transaction ledger, editable category budgets, savings goals and spending reports, all as static files that run offline with no network requests. Figures are sample data for a fictional household.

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
- **Goals** — savings goals with progress, contributions and a new-goal form.
- **Reports** — six-month trend, category breakdown with shares, and computed spending insights.

Changes are saved in the browser (localStorage), so the household's own figures persist between visits.

---

<sub>Entered on [make.fun](https://make.fun/?ref={referral_code}&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
