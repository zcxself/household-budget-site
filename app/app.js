/* Bennett Family Budget — shared logic and charts.
   All figures are computed from the transaction list in data.js,
   so every page always agrees with every other page. */

var state = loadState();
var currentMonthIdx = MONTHS.length - 1; /* November 2026 by default */

function money(n) {
  return '$' + Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function money0(n) {
  return '$' + Math.round(Number(n || 0)).toLocaleString('en-US');
}
function pct(n) { return (Math.round(n * 10) / 10) + '%'; }
function categoryColor(name) {
  var found = null;
  CATEGORIES.forEach(function (c) { if (c.name === name) found = c.color; });
  return found || '#64748b';
}
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function fmtDate(iso) {
  var parts = iso.split('-');
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
}
function save() { saveState(state); }

/* ---- Month figures ---------------------------------------------------- */
/* Jun–Oct come from MONTHS aggregates; November is computed live from the
   transaction list so edits, adds and deletes flow through everywhere. */
function monthFigures(idx) {
  var m = MONTHS[idx];
  if (m.income !== null) return { label: m.label, income: m.income, spending: m.spending, live: false };
  var income = 0, spending = 0;
  state.transactions.forEach(function (t) {
    if (t.type === 'income') income += t.amount; else spending += t.amount;
  });
  return { label: m.label, income: income, spending: spending, live: true };
}
function spendingByCategory() {
  var totals = {};
  CATEGORIES.forEach(function (c) { totals[c.name] = 0; });
  state.transactions.forEach(function (t) {
    if (t.type === 'expense') totals[t.category] = (totals[t.category] || 0) + t.amount;
  });
  return CATEGORIES.map(function (c) {
    return { name: c.name, color: c.color, spent: totals[c.name] || 0 };
  }).filter(function (row) { return row.spent > 0; })
    .sort(function (a, b) { return b.spent - a.spent; });
}
function budgetStatus(spent, limit) {
  if (limit <= 0) return 'green';
  var r = spent / limit;
  if (r >= 1) return 'red';
  if (r >= 0.8) return 'amber';
  return 'green';
}

/* ---- Charts (hand-drawn SVG / divs, no libraries) ---------------------- */
function renderDonut(el, rows) {
  var total = rows.reduce(function (s, r) { return s + r.spent; }, 0);
  var R = 70, C = 2 * Math.PI * R, offset = 0, circles = '';
  rows.forEach(function (row) {
    var len = total > 0 ? (row.spent / total) * C : 0;
    circles += '<circle cx="100" cy="100" r="' + R + '" fill="none" stroke="' + row.color +
      '" stroke-width="34" stroke-dasharray="' + Math.max(len - 1.5, 0) + ' ' + C +
      '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 100 100)"></circle>';
    offset += len;
  });
  var legend = rows.map(function (row) {
    return '<li><span class="dot" style="background:' + row.color + '"></span>' + esc(row.name) +
      '<span class="amt">' + money(row.spent) + ' · ' + pct(total ? (row.spent / total) * 100 : 0) + '</span></li>';
  }).join('');
  el.innerHTML =
    '<div class="donut-wrap">' +
    '<svg width="200" height="200" viewBox="0 0 200 200" role="img" aria-label="Spending by category donut chart">' +
    '<circle cx="100" cy="100" r="' + R + '" fill="none" stroke="#e7e2d9" stroke-width="34"></circle>' +
    circles +
    '<text x="100" y="96" text-anchor="middle" font-size="15" fill="#6b7280">Total spent</text>' +
    '<text x="100" y="120" text-anchor="middle" font-size="19" font-weight="800" fill="#1f2937">' + money0(total) + '</text>' +
    '</svg>' +
    '<ul class="legend">' + legend + '</ul></div>';
}

function renderCashflowBars(el, highlightIdx) {
  var max = 0;
  MONTHS.forEach(function (m, i) {
    var f = monthFigures(i);
    max = Math.max(max, f.income, f.spending);
  });
  var html = '<div class="bar-chart">';
  MONTHS.forEach(function (m, i) {
    var f = monthFigures(i);
    var short = m.label.split(' ')[0];
    html += '<div class="bar-group">' +
      '<div class="bar-pair">' +
      '<div class="bar income" style="height:' + Math.round((f.income / max) * 165) + 'px" title="Income ' + money0(f.income) + '"></div>' +
      '<div class="bar spending" style="height:' + Math.round((f.spending / max) * 165) + 'px" title="Spending ' + money0(f.spending) + '"></div>' +
      '</div>' +
      '<div class="bar-label"' + (i === highlightIdx ? ' style="font-weight:800;color:#1e6b4a"' : '') + '>' + short + '<br>' + money0(f.income) + ' / ' + money0(f.spending) + '</div>' +
      '</div>';
  });
  html += '</div><div class="chart-legend">' +
    '<span><span class="swatch" style="background:#1e6b4a"></span>Income</span>' +
    '<span><span class="swatch" style="background:#d97706"></span>Spending</span></div>';
  el.innerHTML = html;
}

/* ---- Shared header nav ------------------------------------------------- */
function markActiveNav(page) {
  var links = document.querySelectorAll('nav.main-nav a');
  links.forEach(function (a) {
    if (a.getAttribute('data-page') === page) a.classList.add('active');
  });
}

/* ---- Dashboard --------------------------------------------------------- */
function renderDashboard() {
  var f = monthFigures(currentMonthIdx);
  document.getElementById('month-label').textContent = f.label;
  var left = f.income - f.spending;
  var rate = f.income > 0 ? ((f.income - f.spending) / f.income) * 100 : 0;
  document.getElementById('kpi-income').textContent = money(f.income);
  document.getElementById('kpi-spent').textContent = money(f.spending);
  document.getElementById('kpi-left').textContent = money(left);
  document.getElementById('kpi-rate').textContent = pct(rate);
  document.getElementById('kpi-note').textContent = f.live
    ? 'Computed live from ' + state.transactions.length + ' transactions'
    : 'Monthly totals for ' + f.label;

  var donutEl = document.getElementById('donut');
  if (f.live) {
    renderDonut(donutEl, spendingByCategory());
  } else {
    donutEl.innerHTML = '<p class="muted">Category detail is tracked day by day for November 2026. ' +
      'Switch back to November to see the full breakdown — ' + f.label +
      ' totals are ' + money(f.income) + ' in and ' + money(f.spending) + ' out.</p>';
  }
  renderCashflowBars(document.getElementById('cashflow'), currentMonthIdx);

  /* Budget alerts: categories over 80% of their November budget. */
  var rows = spendingByCategory();
  var alerts = rows.filter(function (r) { return r.spent / state.budgets[r.name] >= 0.8; });
  var box = document.getElementById('alerts');
  if (!alerts.length) {
    box.innerHTML = '<div class="alert green">All categories are under 80% of budget. Nice work, Bennetts.</div>';
  } else {
    box.innerHTML = alerts.map(function (r) {
      var ratio = r.spent / state.budgets[r.name];
      var over = r.spent - state.budgets[r.name];
      var cls = over > 0 ? 'red' : 'amber';
      var verb = over > 0 ? 'is over budget by ' + money(over) : 'is at ' + pct(ratio * 100) + ' of budget';
      return '<div class="alert ' + cls + '"><strong>' + esc(r.name) + '</strong> ' + verb +
        ' (' + money(r.spent) + ' of ' + money(state.budgets[r.name]) + ').</div>';
    }).join('');
  }

  /* Recent transactions: latest 8 by date. */
  var recent = state.transactions.slice().sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; }).slice(0, 8);
  document.getElementById('recent-body').innerHTML = recent.map(txRowHtml).join('');

  document.getElementById('prev-month').onclick = function () {
    currentMonthIdx = (currentMonthIdx + MONTHS.length - 1) % MONTHS.length;
    renderDashboard();
  };
  document.getElementById('next-month').onclick = function () {
    currentMonthIdx = (currentMonthIdx + 1) % MONTHS.length;
    renderDashboard();
  };
  document.getElementById('quick-add').onsubmit = function (e) {
    e.preventDefault();
    var desc = document.getElementById('qa-desc').value.trim();
    var amt = parseFloat(document.getElementById('qa-amount').value);
    var cat = document.getElementById('qa-category').value;
    if (!desc || !(amt > 0)) return;
    state.transactions.push({ id: state.nextTxId++, date: '2026-11-26', description: desc, category: cat, amount: Math.round(amt * 100) / 100, type: 'expense' });
    save();
    document.getElementById('qa-desc').value = '';
    document.getElementById('qa-amount').value = '';
    currentMonthIdx = MONTHS.length - 1;
    renderDashboard();
  };
}

function txRowHtml(t) {
  var cls = t.type === 'income' ? 'income' : 'expense';
  var sign = t.type === 'income' ? '+' : '−';
  return '<tr><td>' + fmtDate(t.date) + '</td><td>' + esc(t.description) + '</td>' +
    '<td><span class="badge" style="background:' + categoryColor(t.category) + '">' + esc(t.category) + '</span></td>' +
    '<td class="amount ' + cls + '">' + sign + money(t.amount) + '</td></tr>';
}

/* ---- Transactions ------------------------------------------------------ */
function renderTransactions() {
  var catSel = document.getElementById('filter-category');
  var typeSel = document.getElementById('filter-type');
  var search = document.getElementById('filter-search');
  var body = document.getElementById('tx-body');

  function draw() {
    var cat = catSel.value, type = typeSel.value, q = search.value.trim().toLowerCase();
    var rows = state.transactions.filter(function (t) {
      if (cat !== 'All' && t.category !== cat) return false;
      if (type !== 'All' && t.type !== type) return false;
      if (q && t.description.toLowerCase().indexOf(q) === -1 && t.category.toLowerCase().indexOf(q) === -1) return false;
      return true;
    }).sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; });

    var income = 0, spending = 0;
    rows.forEach(function (t) { if (t.type === 'income') income += t.amount; else spending += t.amount; });
    body.innerHTML = rows.length ? rows.map(function (t) {
      var cls = t.type === 'income' ? 'income' : 'expense';
      var sign = t.type === 'income' ? '+' : '−';
      return '<tr><td>' + fmtDate(t.date) + '</td><td>' + esc(t.description) + '</td>' +
        '<td><span class="badge" style="background:' + categoryColor(t.category) + '">' + esc(t.category) + '</span></td>' +
        '<td class="amount ' + cls + '">' + sign + money(t.amount) + '</td>' +
        '<td><button class="small danger" data-del="' + t.id + '">Delete</button></td></tr>';
    }).join('') : '<tr><td colspan="5" class="muted">No transactions match these filters.</td></tr>';
    document.getElementById('tx-income').textContent = money(income);
    document.getElementById('tx-spending').textContent = money(spending);
    document.getElementById('tx-net').textContent = money(income - spending);
    document.getElementById('tx-count').textContent = rows.length + ' shown';
    body.querySelectorAll('[data-del]').forEach(function (btn) {
      btn.onclick = function () {
        state.transactions = state.transactions.filter(function (t) { return t.id !== Number(btn.getAttribute('data-del')); });
        save();
        draw();
      };
    });
  }
  catSel.onchange = draw; typeSel.onchange = draw; search.oninput = draw;
  draw();

  document.getElementById('add-tx').onsubmit = function (e) {
    e.preventDefault();
    var date = document.getElementById('tx-date').value;
    var desc = document.getElementById('tx-desc').value.trim();
    var cat = document.getElementById('tx-category').value;
    var amt = parseFloat(document.getElementById('tx-amount').value);
    var type = document.getElementById('tx-type').value;
    if (!date || !desc || !(amt > 0)) return;
    state.transactions.push({ id: state.nextTxId++, date: date, description: desc, category: cat, amount: Math.round(amt * 100) / 100, type: type });
    save();
    document.getElementById('add-tx').reset();
    document.getElementById('tx-date').value = '2026-11-26';
    draw();
  };
}

/* ---- Budgets ----------------------------------------------------------- */
function renderBudgets() {
  var rows = spendingByCategory();
  var spentByCat = {};
  rows.forEach(function (r) { spentByCat[r.name] = r.spent; });
  var totalBudget = 0, totalSpent = 0;
  CATEGORIES.forEach(function (c) { totalBudget += state.budgets[c.name] || 0; totalSpent += spentByCat[c.name] || 0; });
  document.getElementById('budget-total').textContent = money(totalBudget);
  document.getElementById('spent-total').textContent = money(totalSpent);
  document.getElementById('remaining-total').textContent = money(totalBudget - totalSpent);

  var grid = document.getElementById('budget-grid');
  grid.innerHTML = CATEGORIES.map(function (c) {
    var limit = state.budgets[c.name] || 0;
    var spent = spentByCat[c.name] || 0;
    var remaining = limit - spent;
    var status = budgetStatus(spent, limit);
    var w = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
    return '<div class="card budget-card">' +
      '<div class="row"><h3>' + esc(c.name) + '</h3>' +
      '<button class="small" data-edit="' + esc(c.name) + '">Edit</button></div>' +
      '<div class="row"><span class="muted">Spent</span><span class="big">' + money(spent) + '</span></div>' +
      '<div class="progress ' + status + '"><div style="width:' + w + '%"></div></div>' +
      '<div class="row"><span class="muted">Budgeted: <strong class="budget-limit" data-cat="' + esc(c.name) + '">' + money(limit) + '</strong></span>' +
      '<span class="muted">' + pct(limit ? (spent / limit) * 100 : 0) + ' used</span></div>' +
      '<div class="row"><span class="muted">Remaining</span><strong style="color:' + (remaining < 0 ? '#b91c1c' : '#1e6b4a') + '">' + money(remaining) + '</strong></div>' +
      '</div>';
  }).join('');

  grid.querySelectorAll('[data-edit]').forEach(function (btn) {
    btn.onclick = function () {
      var cat = btn.getAttribute('data-edit');
      var label = grid.querySelector('.budget-limit[data-cat="' + cat + '"]');
      var current = state.budgets[cat];
      var input = document.createElement('input');
      input.type = 'number'; input.min = '0'; input.step = '1'; input.value = current;
      input.style.width = '110px'; input.style.display = 'inline-block';
      label.replaceWith(input);
      input.focus(); input.select();
      function commit() {
        var v = parseFloat(input.value);
        if (!isNaN(v) && v >= 0) { state.budgets[cat] = Math.round(v); save(); }
        renderBudgets();
      }
      input.onblur = commit;
      input.onkeydown = function (e) { if (e.key === 'Enter') commit(); if (e.key === 'Escape') renderBudgets(); };
    };
  });
}

/* ---- Bills ------------------------------------------------------------- */
/* Bills are paid in November (each matches a transaction); the page shows
   the monthly fixed total and the next three bills coming due in December. */
function renderBills() {
  var total = BILLS.reduce(function (s, b) { return s + b.amount; }, 0);
  document.getElementById('bills-total').textContent = money(total);
  document.getElementById('bills-count').textContent = BILLS.length + ' recurring bills';
  var paid = (state.billsPaid || {});
  var paidCount = BILLS.filter(function (b) { return paid[b.name]; }).length;
  document.getElementById('bills-paid').textContent = paidCount + ' of ' + BILLS.length + ' marked paid for December';

  var sorted = BILLS.slice().sort(function (a, b) { return a.dueDay - b.dueDay; });
  /* "Today" in the sample data is 26 November 2026, so the next bills due
     are the earliest due days, rolling into December. */
  var next = sorted.slice(0, 3);
  document.getElementById('next-bills').innerHTML = next.map(function (b) {
    return '<li><strong>Dec ' + b.dueDay + ' — ' + esc(b.name) + '</strong> · ' + money(b.amount) + '</li>';
  }).join('');

  var body = document.getElementById('bills-body');
  function draw() {
    body.innerHTML = sorted.map(function (b) {
      var isPaid = !!(state.billsPaid || {})[b.name];
      return '<tr><td>Dec ' + b.dueDay + '</td><td>' + esc(b.name) + '</td>' +
        '<td><span class="badge" style="background:' + categoryColor(b.category) + '">' + esc(b.category) + '</span></td>' +
        '<td class="amount">' + money(b.amount) + '</td>' +
        '<td>' + (isPaid ? '<span class="badge" style="background:#1e6b4a">Paid</span>' : '<span class="badge" style="background:#d97706">Due</span>') + '</td>' +
        '<td><button class="small" data-bill="' + esc(b.name) + '">' + (isPaid ? 'Undo' : 'Mark paid') + '</button></td></tr>';
    }).join('');
    var count = BILLS.filter(function (x) { return (state.billsPaid || {})[x.name]; }).length;
    document.getElementById('bills-paid').textContent = count + ' of ' + BILLS.length + ' marked paid for December';
    body.querySelectorAll('[data-bill]').forEach(function (btn) {
      btn.onclick = function () {
        var name = btn.getAttribute('data-bill');
        if (!state.billsPaid) state.billsPaid = {};
        state.billsPaid[name] = !state.billsPaid[name];
        save();
        draw();
      };
    });
  }
  draw();
}

/* ---- 50/30/20 rule ---------------------------------------------------- */
/* Groups November spending by the rule's three buckets and compares the
   real split with the 50/30/20 targets, all computed live. */
function renderRules() {
  var f = monthFigures(MONTHS.length - 1);
  var byCat = {};
  spendingByCategory().forEach(function (r) { byCat[r.name] = r.spent; });
  var income = f.income;
  document.getElementById('rules-income').textContent = money(income);
  var rows = RULE_GROUPS.map(function (g) {
    var spent = g.categories.reduce(function (s, c) { return s + (byCat[c] || 0); }, 0);
    var actualPct = income > 0 ? (spent / income) * 100 : 0;
    var targetAmt = income * g.target / 100;
    var diff = spent - targetAmt;
    var status = g.name === 'Savings'
      ? (spent >= targetAmt ? 'green' : 'amber')
      : (spent <= targetAmt ? 'green' : (spent <= targetAmt * 1.2 ? 'amber' : 'red'));
    return { group: g, spent: spent, actualPct: actualPct, targetAmt: targetAmt, diff: diff, status: status };
  });
  document.getElementById('rules-grid').innerHTML = rows.map(function (r) {
    var w = Math.min(r.actualPct, 100);
    var verdict = r.group.name === 'Savings'
      ? (r.diff >= 0 ? 'On target — saving more than the 20% rule asks.' : 'Below the 20% target by ' + money(-r.diff) + ' — the emergency fund comes first.')
      : (r.diff <= 0 ? 'Under the ' + r.group.target + '% target by ' + money(-r.diff) + '.' : 'Over the ' + r.group.target + '% target by ' + money(r.diff) + '.');
    return '<div class="card">' +
      '<h3>' + r.group.name + ' — target ' + r.group.target + '%</h3>' +
      '<p class="muted">' + esc(r.group.note) + '</p>' +
      '<div class="row"><span class="big">' + money(r.spent) + '</span><span class="muted">' + pct(r.actualPct) + ' of income</span></div>' +
      '<div class="progress ' + r.status + '"><div style="width:' + w + '%"></div></div>' +
      '<div class="row"><span class="muted">Target: <strong>' + money(r.targetAmt) + '</strong></span></div>' +
      '<p>' + verdict + '</p>' +
      '<ul class="legend">' + r.group.categories.map(function (c) {
        return '<li><span class="dot" style="background:' + categoryColor(c) + '"></span>' + esc(c) + '<span class="amt">' + money(byCat[c] || 0) + '</span></li>';
      }).join('') + '</ul></div>';
  }).join('');
  var needs = rows[0], wants = rows[1], savings = rows[2];
  document.getElementById('rules-summary').innerHTML =
    '<li><strong>Needs at ' + pct(needs.actualPct) + ':</strong> ' + (needs.diff <= 0 ? 'inside the 50% line — rent is the big one at ' + money(byCat['Housing'] || 0) + '.' : 'a touch over 50% — rent alone is ' + money(byCat['Housing'] || 0) + ' of ' + money(income) + ' income.') + '</li>' +
    '<li><strong>Wants at ' + pct(wants.actualPct) + ':</strong> well under the 30% line, leaving room for savings.</li>' +
    '<li><strong>Savings at ' + pct(savings.actualPct) + ':</strong> ' + money(savings.spent) + ' a month, against a 20% target of ' + money(savings.targetAmt) + '.</li>';
}

/* ---- Goals ------------------------------------------------------------- */
function renderGoals() {
  var grid = document.getElementById('goals-grid');
  var totalSaved = state.goals.reduce(function (s, g) { return s + g.saved; }, 0);
  var totalTarget = state.goals.reduce(function (s, g) { return s + g.target; }, 0);
  document.getElementById('goals-summary').textContent =
    money(totalSaved) + ' saved toward ' + money(totalTarget) + ' across ' + state.goals.length + ' goals (' + pct(totalTarget ? (totalSaved / totalTarget) * 100 : 0) + ' funded).';

  grid.innerHTML = state.goals.map(function (g) {
    var ratio = g.target > 0 ? g.saved / g.target : 0;
    var status = ratio >= 1 ? 'green' : (ratio >= 0.75 ? 'amber' : 'green');
    var remaining = Math.max(g.target - g.saved, 0);
    var months = remaining > 0 ? Math.ceil(remaining / MONTHLY_SAVING) : 0;
    var forecast = remaining > 0
      ? 'At ' + money(MONTHLY_SAVING) + '/month: about ' + months + ' month' + (months === 1 ? '' : 's') + ' to finish'
      : 'Fully funded — nothing left to save';
    return '<div class="card goal-card">' +
      '<h3>' + esc(g.name) + '</h3>' +
      '<p class="muted">' + esc(g.note || '') + '</p>' +
      '<div class="row"><span class="big">' + money(g.saved) + '</span><span class="muted">of ' + money(g.target) + '</span></div>' +
      '<div class="progress ' + status + '"><div style="width:' + Math.min(ratio * 100, 100) + '%"></div></div>' +
      '<div class="row"><span class="muted">' + pct(ratio * 100) + ' funded</span>' +
      '<span class="muted">' + (g.target - g.saved > 0 ? money(g.target - g.saved) + ' to go' : 'Goal reached!') + '</span></div>' +
      '<p class="muted"><strong>' + forecast + '</strong></p>' +
      '<div class="form-row" style="margin-top:12px">' +
      '<div><label>Add amount ($)</label><input type="number" min="1" step="1" value="100" data-amt="' + g.id + '"></div>' +
      '<button class="primary" data-add="' + g.id + '">Add</button>' +
      '<button data-add100="' + g.id + '">Add $100</button>' +
      '</div></div>';
  }).join('');

  /* Savings forecast: the $900 a month goes to one goal at a time, in the
     order the goals are listed — emergency fund first, then the rest. */
  var forecastEl = document.getElementById('forecast-list');
  if (forecastEl) {
    var month = 0, items = '';
    state.goals.forEach(function (g) {
      var remaining = Math.max(g.target - g.saved, 0);
      var months = remaining > 0 ? Math.ceil(remaining / MONTHLY_SAVING) : 0;
      var from = month + 1, to = month + months;
      items += '<li><strong>' + esc(g.name) + ':</strong> ' + (months > 0
        ? 'finished after ' + months + ' more month' + (months === 1 ? '' : 's') + ' of saving — around month ' + to + ' from now (' + money(remaining) + ' to go)'
        : 'already funded') + '</li>';
      month = to;
    });
    forecastEl.innerHTML = items +
      '<li><strong>All four goals:</strong> about ' + month + ' months of ' + money(MONTHLY_SAVING) + '/month saving, one goal at a time.</li>';
  }

  grid.querySelectorAll('[data-add]').forEach(function (btn) {
    btn.onclick = function () {
      var id = Number(btn.getAttribute('data-add'));
      var input = grid.querySelector('[data-amt="' + id + '"]');
      var v = parseFloat(input.value);
      if (isNaN(v) || v <= 0) return;
      addToGoal(id, v);
    };
  });
  grid.querySelectorAll('[data-add100]').forEach(function (btn) {
    btn.onclick = function () { addToGoal(Number(btn.getAttribute('data-add100')), 100); };
  });
  function addToGoal(id, amount) {
    state.goals.forEach(function (g) { if (g.id === id) g.saved = Math.round((g.saved + amount) * 100) / 100; });
    save();
    renderGoals();
  }

  document.getElementById('new-goal').onsubmit = function (e) {
    e.preventDefault();
    var name = document.getElementById('goal-name').value.trim();
    var target = parseFloat(document.getElementById('goal-target').value);
    if (!name || !(target > 0)) return;
    state.goals.push({ id: state.nextGoalId++, name: name, target: Math.round(target), saved: 0, note: 'Added November 2026.' });
    save();
    document.getElementById('new-goal').reset();
    renderGoals();
  };
}

/* ---- Reports ----------------------------------------------------------- */
function renderReports() {
  renderCashflowBars(document.getElementById('report-bars'), MONTHS.length - 1);

  var rows = spendingByCategory();
  var totalSpent = rows.reduce(function (s, r) { return s + r.spent; }, 0);
  var f = monthFigures(MONTHS.length - 1);
  document.getElementById('report-table-body').innerHTML = rows.map(function (r) {
    var limit = state.budgets[r.name] || 0;
    return '<tr><td><span class="dot" style="display:inline-block;width:12px;height:12px;border-radius:3px;background:' + r.color + ';margin-right:8px"></span>' + esc(r.name) + '</td>' +
      '<td class="amount">' + money(r.spent) + '</td>' +
      '<td class="amount">' + pct(totalSpent ? (r.spent / totalSpent) * 100 : 0) + '</td>' +
      '<td class="amount">' + money(limit) + '</td>' +
      '<td class="amount">' + money(r.spent - limit) + '</td></tr>';
  }).join('');

  /* Insights, all computed from the live data. */
  var biggest = rows[0];
  var largest = state.transactions.filter(function (t) { return t.type === 'expense'; })
    .sort(function (a, b) { return b.amount - a.amount; })[0];
  var oct = monthFigures(4), nov = f;
  var change = oct.spending > 0 ? ((nov.spending - oct.spending) / oct.spending) * 100 : 0;
  var best = MONTHS.map(function (m, i) { return monthFigures(i); })
    .reduce(function (bestSoFar, cur) { return (cur.income - cur.spending) > (bestSoFar.income - bestSoFar.spending) ? cur : bestSoFar; });
  var totalIncome6 = MONTHS.reduce(function (s, m, i) { return s + monthFigures(i).income; }, 0);
  var totalSpent6 = MONTHS.reduce(function (s, m, i) { return s + monthFigures(i).spending; }, 0);
  document.getElementById('insights').innerHTML =
    '<li><strong>Biggest spending category:</strong> ' + esc(biggest.name) + ' at ' + money(biggest.spent) + ' (' + pct((biggest.spent / totalSpent) * 100) + ' of November spending).</li>' +
    '<li><strong>Largest single expense:</strong> ' + esc(largest.description) + ' — ' + money(largest.amount) + ' on ' + fmtDate(largest.date) + '.</li>' +
    '<li><strong>Month over month:</strong> November spending is ' + pct(Math.abs(change)) + ' ' + (change >= 0 ? 'higher' : 'lower') + ' than October (' + money(oct.spending) + ' → ' + money(nov.spending) + ').</li>' +
    '<li><strong>Best saving month:</strong> ' + esc(best.label) + ', keeping ' + money(best.income - best.spending) + ' of ' + money(best.income) + ' income.</li>' +
    '<li><strong>November savings rate:</strong> ' + pct(f.income ? ((f.income - f.spending) / f.income) * 100 : 0) + ' — ' + money(f.income - f.spending) + ' left from ' + money(f.income) + ' of income.</li>';
  document.getElementById('year-income').textContent = money(totalIncome6);
  document.getElementById('year-spending').textContent = money(totalSpent6);
  document.getElementById('year-net').textContent = money(totalIncome6 - totalSpent6);
  document.getElementById('year-rate').textContent = pct(totalIncome6 ? ((totalIncome6 - totalSpent6) / totalIncome6) * 100 : 0);
}

/* ---- Boot ---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
  var page = document.body.getAttribute('data-page') || 'dashboard';
  markActiveNav(page);
  /* Fill category selects wherever they appear. */
  document.querySelectorAll('select[data-categories]').forEach(function (sel) {
    sel.innerHTML = CATEGORIES.map(function (c) { return '<option>' + esc(c.name) + '</option>'; }).join('');
  });
  if (page === 'dashboard') renderDashboard();
  else if (page === 'transactions') renderTransactions();
  else if (page === 'budgets') renderBudgets();
  else if (page === 'bills') renderBills();
  else if (page === 'rules') renderRules();
  else if (page === 'goals') renderGoals();
  else if (page === 'reports') renderReports();
  window.__shotReady = true;
});
