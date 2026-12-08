window.BBA_GENERATORS = (function () {
  function randInt(a, b) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function round2(x) {
    return Math.round(x * 100) / 100;
  }
  function fmtNum(n, dec) {
    if (dec === undefined) dec = 2;
    return Number(n).toFixed(dec).replace(/\.00$/, "");
  }

  function makeMcqOpts(correctNum, wrongNums, unitPrefix, unitSuffix, dec) {
    unitPrefix = unitPrefix || "";
    unitSuffix = unitSuffix || "";
    dec = dec === undefined ? 2 : dec;
    const fmt = v => unitPrefix + Number(v).toFixed(dec) + unitSuffix;
    const cStr = fmt(correctNum);
    const seen = new Set([cStr]);
    const list = [cStr];
    for (const w of wrongNums) {
      if (isFinite(w)) {
        const ws = fmt(w);
        if (!seen.has(ws)) {
          seen.add(ws);
          list.push(ws);
        }
      }
      if (list.length === 4) break;
    }
    let bump = 1;
    while (list.length < 4) {
      const alt = fmt(correctNum + (bump % 2 === 0 ? 1 : -1) * Math.max(1, Math.round(Math.abs(correctNum) * 0.15 + bump)));
      if (!seen.has(alt)) {
        seen.add(alt);
        list.push(alt);
      }
      bump++;
    }
    const shuffled = list.sort(() => Math.random() - 0.5);
    return { opts: shuffled, ans: shuffled.indexOf(cStr) };
  }

  // ==========================================================
  // FOM GENERATORS (18 templates)
  // ==========================================================
  const FOM_GENS = [
    {
      id: "fom_line_nmin",
      s: "fom",
      topic: "Line Balancing",
      calc: true,
      run() {
        const avail = 480;
        const req = pick([40, 60, 80, 120]);
        const C = avail / req;
        const sumT = randInt(25, 58);
        const raw = sumT / C;
        const nMin = Math.ceil(raw);
        return {
          p: `[Line Balancing - N_min] Available time = ${avail} min/day, Target output = ${req} units/day (Cycle Time C = ${C} min). Sum of task times = ${sumT} min.\n\nCompute the theoretical minimum number of workstations N_min:`,
          ans: nMin,
          hint: "C = Available Time / Required Units ; N_min = ceil(Sum(t_i) / C) (always round UP!)",
          sol: `C = ${avail} / ${req} = ${C} min.\nSum(t_i) / C = ${sumT} / ${C} = ${raw.toFixed(2)} -> round UP = ${nMin} stations.`,
          ref: "Module 1 - Assembly-Line Balancing (Introduction.pdf, Slide 48)",
          file: "../../fom/Introduction.pdf#page=48",
          mcqOpts: makeMcqOpts(nMin, [Math.floor(raw), nMin + 1, Math.round(C)], "", " stations", 0)
        };
      }
    },
    {
      id: "fom_line_eff",
      s: "fom",
      topic: "Line Balancing",
      calc: true,
      run() {
        const C = pick([6, 8, 10, 12]);
        const sumT = randInt(28, 56);
        const nAct = Math.ceil(sumT / C) + 1;
        const eff = (sumT / (nAct * C)) * 100;
        return {
          p: `[Line Balancing - Efficiency] Cycle time C = ${C} min, Sum of task times = ${sumT} min, Actual stations used = ${nAct}.\n\nCompute Line Efficiency in % (round to 2 decimals):`,
          ans: eff,
          hint: "Efficiency = [Sum(t_i) / (N_actual * C)] * 100",
          sol: `Efficiency = ${sumT} / (${nAct} * ${C}) = ${eff.toFixed(2)}%. Idle Time = ${nAct * C - sumT} min.`,
          ref: "Module 1 - Determining Line Efficiency (Introduction.pdf, Slide 50)",
          file: "../../fom/Introduction.pdf#page=50",
          mcqOpts: makeMcqOpts(eff, [(sumT / ((nAct - 1) * C)) * 100, 100 - eff, (sumT / (nAct * (C + 2))) * 100], "", "%", 2)
        };
      }
    },
    {
      id: "fom_layout_cost",
      s: "fom",
      topic: "Process Layout",
      calc: true,
      run() {
        const x12 = randInt(3, 8) * 10, c12 = randInt(1, 3);
        const x13 = randInt(2, 6) * 10, c13 = randInt(1, 3);
        const x23 = randInt(2, 5) * 10, c23 = randInt(1, 3);
        const total = x12 * c12 + x13 * c13 + x23 * c23;
        return {
          p: `[Process Layout Cost] Three department pairs have weekly loads and unit distances:\n- Pair (1,2): ${x12} loads at $${c12}/load\n- Pair (1,3): ${x13} loads at $${c13}/load\n- Pair (2,3): ${x23} loads at $${c23}/load\n\nCompute total weekly material-handling cost ($):`,
          ans: total,
          hint: "Minimize Cost = Sum(X_ij * C_ij)",
          sol: `Cost = (${x12}*${c12}) + (${x13}*${c13}) + (${x23}*${c23}) = ${x12 * c12} + ${x13 * c13} + ${x23 * c23} = $${total}.`,
          ref: "Module 1 - Job-Shop / Process-Oriented Layout (Introduction.pdf, Slides 54 & 59)",
          file: "../../fom/Introduction.pdf#page=54",
          mcqOpts: makeMcqOpts(total, [total + 50, total - 40, x12 + x13 + x23], "$", "", 0)
        };
      }
    },
    {
      id: "fom_capacity_util_eff",
      s: "fom",
      topic: "Capacity",
      calc: true,
      run() {
        const design = randInt(10, 20) * 100;
        const planned = randInt(1, 3) * 100;
        const effCap = design - planned;
        const unplanned = randInt(3, 12) * 10;
        const actual = effCap - unplanned;
        const askEff = Math.random() < 0.55;
        const ans = askEff ? (actual / effCap) * 100 : (actual / design) * 100;
        const other = askEff ? (actual / design) * 100 : (actual / effCap) * 100;
        return {
          p: `[Capacity] Design Capacity = ${design} units/day, Planned losses = ${planned} units/day, Unplanned losses = ${unplanned} units/day.\n\nCompute ${askEff ? "Efficiency" : "Utilization"} in % (round to 2 decimals):`,
          ans,
          hint: "Effective = Design - Planned ; Actual = Effective - Unplanned ; Efficiency = Actual / Effective ; Utilization = Actual / Design",
          sol: `Effective = ${effCap}, Actual = ${actual}.\n${askEff ? "Efficiency = " + actual + " / " + effCap : "Utilization = " + actual + " / " + design} = ${ans.toFixed(2)}%.`,
          ref: "Module 1 - Utilization and Efficiency (Introduction.pdf, Slides 77-78)",
          file: "../../fom/Introduction.pdf#page=77",
          mcqOpts: makeMcqOpts(ans, [other, (effCap / design) * 100, 100 - ans], "", "%", 2)
        };
      }
    },
    {
      id: "fom_toc_shift",
      s: "fom",
      topic: "Theory of Constraints",
      calc: true,
      run() {
        const a = randInt(35, 55);
        const b = randInt(18, 28);
        const c = b + randInt(5, 12);
        const d = randInt(40, 60);
        const newB = b * 2;
        const sysCap = Math.min(a, newB, c, d);
        return {
          p: `[Theory of Constraints] A 4-step process has capacities: Step 1 = ${a}/hr, Step 2 = ${b}/hr, Step 3 = ${c}/hr, Step 4 = ${d}/hr.\nIf you double Step 2 capacity to ${newB}/hr, what is the new system capacity (units/hr)?`,
          ans: sysCap,
          hint: "TOC Step 5: Once you elevate a bottleneck, check all steps again because the bottleneck shifts to the new minimum.",
          sol: `New capacities: (${a}, ${newB}, ${c}, ${d}). Minimum = ${sysCap} units/hr (bottleneck shifted!).`,
          ref: "Module 1 - Theory of Constraints (Introduction.pdf, Slides 84-88)",
          file: "../../fom/Introduction.pdf#page=84",
          mcqOpts: makeMcqOpts(sysCap, [newB, b, Math.max(a, newB, c, d)], "", " /hr", 0)
        };
      }
    },
    {
      id: "fom_mm1_md1",
      s: "fom",
      topic: "Queuing",
      calc: true,
      run() {
        const tMin = pick([3, 4, 5, 6]);
        const mu = 60 / tMin;
        const lam = mu - randInt(2, Math.max(2, Math.floor(mu / 3)));
        const isMD1 = Math.random() < 0.45;
        const askWq = Math.random() < 0.5;
        if (askWq) {
          const wqMM1 = (lam / (mu * (mu - lam))) * 60;
          const ans = isMD1 ? wqMM1 / 2 : wqMM1;
          return {
            p: `[${isMD1 ? "M/D/1 Constant Service" : "M/M/1 Queue"}] Arrival rate lambda = ${lam} customers/hr, average service time = ${tMin} minutes.\n\nCompute average waiting time in queue Wq in MINUTES (round to 2 decimals):`,
            ans,
            hint: isMD1 ? "mu = 60/t_min ; M/D/1 Wq = [lambda / (2*mu*(mu - lambda))] * 60 min" : "mu = 60/t_min ; M/M/1 Wq = [lambda / (mu*(mu - lambda))] * 60 min",
            sol: `mu = 60/${tMin} = ${mu}/hr.\nWq(M/M/1) = (${lam} / [${mu}*(${mu}-${lam})]) * 60 = ${wqMM1.toFixed(2)} min` + (isMD1 ? ` -> M/D/1 divides by 2 = ${ans.toFixed(2)} min.` : `.`),
            ref: "Module 1 - Waiting Line Formulas M/M/1 & M/D/1 (Introduction.pdf, Slides 103-107)",
            file: "../../fom/Introduction.pdf#page=103",
            mcqOpts: makeMcqOpts(ans, [isMD1 ? wqMM1 : wqMM1 / 2, ans / 60, (1 / (mu - lam)) * 60], "", " min", 2)
          };
        }
        const lqMM1 = (lam * lam) / (mu * (mu - lam));
        const ans = isMD1 ? lqMM1 / 2 : lqMM1;
        return {
          p: `[${isMD1 ? "M/D/1 Constant Service" : "M/M/1 Queue"}] Arrival rate lambda = ${lam} customers/hr, average service time = ${tMin} minutes.\n\nCompute average number of customers waiting in queue Lq (round to 2 decimals):`,
          ans,
          hint: isMD1 ? "mu = 60/t_min ; M/D/1 Lq = lambda^2 / [2*mu*(mu - lambda)]" : "mu = 60/t_min ; M/M/1 Lq = lambda^2 / [mu*(mu - lambda)]",
          sol: `mu = ${mu}/hr.\nLq(M/M/1) = ${lam}^2 / [${mu}*(${mu}-${lam})] = ${lqMM1.toFixed(2)}` + (isMD1 ? ` -> M/D/1 = ${ans.toFixed(2)} customers.` : ` customers.`),
          ref: "Module 1 - Waiting Line Formulas M/M/1 & M/D/1 (Introduction.pdf, Slides 103-107)",
          file: "../../fom/Introduction.pdf#page=103",
          mcqOpts: makeMcqOpts(ans, [isMD1 ? lqMM1 : lqMM1 / 2, lam / (mu - lam), lam / mu], "", " cust.", 2)
        };
      }
    },
    {
      id: "fom_littles_law",
      s: "fom",
      topic: "Little's Law",
      calc: true,
      run() {
        const R = randInt(8, 25) * 10;
        const T = pick([0.2, 0.25, 0.4, 0.5, 0.75]);
        const I = R * T;
        return {
          p: `[Little's Law] Throughput rate R = ${R} orders/day, average WIP inventory I = ${I} orders.\n\nCompute average flow time T in DAYS (round to 2 decimals):`,
          ans: T,
          hint: "I = R * T => T = I / R (keep units consistent!)",
          sol: `T = ${I} / ${R} = ${T.toFixed(2)} days.`,
          ref: "Module 1 - Little's Law (Introduction.pdf, Slides 113-117)",
          file: "../../fom/Introduction.pdf#page=113",
          mcqOpts: makeMcqOpts(T, [R / I, T * 2, T * 24], "", " days", 2)
        };
      }
    },
    {
      id: "fom_wma",
      s: "fom",
      topic: "Forecasting",
      calc: true,
      run() {
        const a1 = randInt(8, 14) * 10, a2 = a1 + 10, a3 = a2 + 10, a4 = a3 + 10;
        const w = [1, 2, 3, 4];
        const sum = a1 * 1 + a2 * 2 + a3 * 3 + a4 * 4;
        const ans = sum / 10;
        return {
          p: `[Weighted Moving Average] Last 4 periods (oldest to newest): ${a1}, ${a2}, ${a3}, ${a4}. Weights: 1, 2, 3, 4.\n\nCompute the WMA forecast:`,
          ans,
          hint: "WMA = Sum(w_i * A_i) / Sum(w_i). Divide by 1+2+3+4 = 10, NOT by 4!",
          sol: `(${a1}*1 + ${a2}*2 + ${a3}*3 + ${a4}*4) / 10 = ${sum} / 10 = ${ans.toFixed(2)}.`,
          ref: "Module 2 - Weighted Moving Average (Forecasting.pdf, Slide 18)",
          file: "../../fom/Forecasting.pdf#page=18",
          mcqOpts: makeMcqOpts(ans, [sum / 4, (a1 + a2 + a3 + a4) / 4, (a1 * 4 + a2 * 3 + a3 * 2 + a4 * 1) / 10], "", "", 2)
        };
      }
    },
    {
      id: "fom_ses",
      s: "fom",
      topic: "Forecasting",
      calc: true,
      run() {
        const Ft = randInt(80, 200);
        const At = Ft + pick([-25, -15, 15, 20, 30]);
        const alpha = pick([0.2, 0.3, 0.4, 0.5]);
        const ans = Ft + alpha * (At - Ft);
        return {
          p: `[Simple Exponential Smoothing] Current forecast F_t = ${Ft}, Actual demand A_t = ${At}, alpha = ${alpha}.\n\nCompute next period forecast F_{t+1}:`,
          ans,
          hint: "F_{t+1} = F_t + alpha * (A_t - F_t)",
          sol: `F_{t+1} = ${Ft} + ${alpha} * (${At} - ${Ft}) = ${ans.toFixed(2)}.`,
          ref: "Module 2 - Simple Exponential Smoothing (Forecasting.pdf, Slide 24)",
          file: "../../fom/Forecasting.pdf#page=24",
          mcqOpts: makeMcqOpts(ans, [At + alpha * (Ft - At), (Ft + At) / 2, Ft + (1 - alpha) * (At - Ft)], "", "", 2)
        };
      }
    },
    {
      id: "fom_holt",
      s: "fom",
      topic: "Forecasting",
      calc: true,
      run() {
        const Fprev = randInt(12, 24) * 10;
        const Tprev = randInt(5, 15);
        const At = Fprev + Tprev + pick([-20, -10, 10, 20, 30]);
        const alpha = pick([0.2, 0.3, 0.4]);
        const beta = pick([0.2, 0.4, 0.5]);
        const Ft = alpha * At + (1 - alpha) * (Fprev + Tprev);
        const Tt = beta * (Ft - Fprev) + (1 - beta) * Tprev;
        const ans = Ft + Tt;
        return {
          p: `[Holt's Local Trend] F_{t-1} = ${Fprev}, T_{t-1} = ${Tprev}, Actual A_t = ${At}, alpha = ${alpha}, beta = ${beta}.\n\nCompute 1-step-ahead forecast FIT_{t+1} (round to 2 decimals):`,
          ans,
          hint: "F_t = alpha*A_t + (1-alpha)*(F_{t-1}+T_{t-1}) ; T_t = beta*(F_t-F_{t-1}) + (1-beta)*T_{t-1} ; FIT_{t+1} = F_t + T_t",
          sol: `F_t = ${Ft.toFixed(2)}, T_t = ${Tt.toFixed(2)} -> FIT_{t+1} = ${ans.toFixed(2)}.`,
          ref: "Module 2 - Holt's Trend Method (Forecasting.pdf, Slide 30)",
          file: "../../fom/Forecasting.pdf#page=30",
          mcqOpts: makeMcqOpts(ans, [Ft, Fprev + Tprev, Ft + Tprev], "", "", 2)
        };
      }
    },
    {
      id: "fom_errors_season",
      s: "fom",
      topic: "Forecasting",
      calc: true,
      run() {
        if (Math.random() < 0.5) {
          const A = [randInt(9, 13) * 10, randInt(9, 13) * 10, randInt(9, 13) * 10];
          const F = [A[0] + randInt(-15, 15), A[1] + randInt(-15, 15), A[2] + randInt(-15, 15)];
          const mad = (Math.abs(A[0] - F[0]) + Math.abs(A[1] - F[1]) + Math.abs(A[2] - F[2])) / 3;
          const bias = (A[0] - F[0]) + (A[1] - F[1]) + (A[2] - F[2]);
          return {
            p: `[Forecast Error - MAD] Actuals = (${A.join(", ")}), Forecasts = (${F.join(", ")}).\n\nCompute MAD (Mean Absolute Deviation, round to 2 decimals):`,
            ans: mad,
            hint: "MAD = (1/n) * Sum(|A_t - F_t|)",
            sol: `|E| = (${Math.abs(A[0] - F[0])}, ${Math.abs(A[1] - F[1])}, ${Math.abs(A[2] - F[2])}) -> MAD = ${mad.toFixed(2)}.`,
            ref: "Module 2 - Forecast Error Metrics (Forecasting.pdf, Slide 37)",
            file: "../../fom/Forecasting.pdf#page=37",
            mcqOpts: makeMcqOpts(mad, [Math.abs(bias) / 3, bias, mad * 3], "", "", 2)
          };
        }
        const a = randInt(8, 15) * 10;
        const b = randInt(2, 6);
        const t = randInt(10, 25);
        const S = pick([0.75, 0.85, 1.15, 1.25, 1.4]);
        const unadj = a + b * t;
        const ans = unadj * S;
        return {
          p: `[Seasonality] Deseasonalized trend F_t = ${a} + ${b}t. For period t = ${t}, seasonal index S = ${S}.\n\nCompute final seasonalized forecast:`,
          ans,
          hint: "F_adj = (a + b*t) * S (multiply by S, do NOT divide!)",
          sol: `F_unadj = ${a} + ${b}*${t} = ${unadj}.\nF_adj = ${unadj} * ${S} = ${ans.toFixed(2)}.`,
          ref: "Module 2 - Classical Decomposition & Seasonality (Forecasting.pdf, Slide 49)",
          file: "../../fom/Forecasting.pdf#page=49",
          mcqOpts: makeMcqOpts(ans, [unadj / S, unadj, unadj + S * 10], "", "", 2)
        };
      }
    },
    {
      id: "fom_eoq",
      s: "fom",
      topic: "Inventory Management",
      calc: true,
      run() {
        const D = randInt(2, 12) * 1000;
        const A = randInt(2, 10) * 10;
        const C = pick([10, 20, 25, 40, 50]);
        const r = pick([15, 20, 25, 30]);
        const h = (C * r) / 100;
        const qStar = Math.sqrt((2 * A * D) / h);
        const zStar = Math.sqrt(2 * h * A * D);
        const askCost = Math.random() < 0.3;
        if (askCost) {
          return {
            p: `[EOQ Variable Cost] Annual demand D = ${D}, Ordering cost A = €${A}, Unit cost C = €${C}, Holding rate r = ${r}%.\n\nCompute optimal annual variable cost Z(Q*) (round to 2 decimals):`,
            ans: zStar,
            hint: "h = r * C ; Z(Q*) = sqrt(2 * h * A * D)",
            sol: `h = ${r}% * €${C} = €${h.toFixed(2)}/unit/yr.\nZ(Q*) = sqrt(2 * ${h} * ${A} * ${D}) = €${zStar.toFixed(2)}.`,
            ref: "Module 3 - EOQ Model (Inventory Management.pdf, Slide 18)",
            file: "../../fom/Inventory Management.pdf#page=18",
            mcqOpts: makeMcqOpts(zStar, [qStar, zStar / 2, Math.sqrt(2 * (r / 100) * A * D)], "€", "", 2)
          };
        }
        return {
          p: `[EOQ] Annual demand D = ${D} units/yr, Ordering cost A = €${A}, Unit cost C = €${C}, Holding rate r = ${r}%.\n\nCompute Economic Order Quantity Q* (round to 2 decimals):`,
          ans: qStar,
          hint: "h = r * C ; Q* = sqrt(2 * A * D / h)",
          sol: `h = ${r}% * €${C} = €${h.toFixed(2)}/unit/yr.\nQ* = sqrt(2 * ${A} * ${D} / ${h}) = ${qStar.toFixed(2)} units.`,
          ref: "Module 3 - EOQ Model (Inventory Management.pdf, Slide 18)",
          file: "../../fom/Inventory Management.pdf#page=18",
          mcqOpts: makeMcqOpts(qStar, [Math.sqrt((2 * A * D) / (r / 100)), Math.sqrt((A * D) / h), qStar / 2], "", " units", 2)
        };
      }
    },
    {
      id: "fom_epq",
      s: "fom",
      topic: "Inventory Management",
      calc: true,
      run() {
        const D = randInt(4, 10) * 1000;
        const d = randInt(15, 30);
        const p = d * 2 + randInt(5, 20);
        const S = randInt(8, 20) * 10;
        const h = randInt(2, 6);
        const qp = Math.sqrt((2 * D * S) / (h * (1 - d / p)));
        return {
          p: `[EPQ] Annual demand D = ${D}, daily demand d = ${d}/day, daily production p = ${p}/day, Setup S = €${S}, h = €${h}/unit/yr.\n\nCompute optimal production lot Q_p* (round to 2 decimals):`,
          ans: qp,
          hint: "Q_p* = sqrt[ 2 * D * S / (h * (1 - d/p)) ]",
          sol: `1 - d/p = ${(1 - d / p).toFixed(4)}.\nQ_p* = sqrt(2 * ${D} * ${S} / (${h} * ${(1 - d / p).toFixed(4)})) = ${qp.toFixed(2)} units.`,
          ref: "Module 3 - EPQ Production Quantity (Inventory Management.pdf, Slide 27)",
          file: "../../fom/Inventory Management.pdf#page=27",
          mcqOpts: makeMcqOpts(qp, [Math.sqrt((2 * D * S) / h), qp * (1 - d / p), qp / 2], "", " units", 2)
        };
      }
    },
    {
      id: "fom_periodic_ts",
      s: "fom",
      topic: "Inventory Management",
      calc: true,
      run() {
        const Dj = randInt(20, 60);
        const T = pick([14, 21, 30]);
        const L = randInt(3, 10);
        const Ss = randInt(10, 30) * 10;
        const Sv = randInt(15, 60) * 10;
        const S = Dj * (T + L) + Ss;
        const ans = Math.max(0, S - Sv);
        return {
          p: `[Periodic Review (T, S)] Daily demand Dj = ${Dj}/day, Review period T = ${T} days, Lead time L = ${L} days, Safety Stock Ss = ${Ss}, On-hand Sv = ${Sv}.\n\nCompute order quantity Q_r:`,
          ans,
          hint: "S = Dj * (T + L) + Ss ; Q_r = S - Sv",
          sol: `S = ${Dj} * (${T} + ${L}) + ${Ss} = ${S}.\nQ_r = ${S} - ${Sv} = ${ans} units.`,
          ref: "Module 3 - Periodic Review (T, S) (Inventory Management.pdf, Slide 41)",
          file: "../../fom/Inventory Management.pdf#page=41",
          mcqOpts: makeMcqOpts(ans, [S, Math.max(0, Dj * T + Ss - Sv), ans + Sv], "", " units", 0)
        };
      }
    },
    {
      id: "fom_rop",
      s: "fom",
      topic: "Safety Stock & ROP",
      calc: true,
      run() {
        const mode = randInt(1, 3);
        const z = 1.65;
        if (mode === 1) {
          const d = randInt(20, 60), L = pick([4, 9, 16]), sd = randInt(4, 12);
          const sig = sd * Math.sqrt(L);
          const ans = d * L + z * sig;
          return {
            p: `[ROP Case 1: Demand Variable] d_bar = ${d}/day, sigma_d = ${sd}/day, Constant Lead Time L = ${L} days, 95% service (Z = 1.65).\n\nCompute Reorder Point (ROP, round to 2 decimals):`,
            ans,
            hint: "ROP = d_bar * L + Z * sigma_d * sqrt(L)",
            sol: `sigma_dLT = ${sd} * sqrt(${L}) = ${sig}.\nROP = ${d * L} + 1.65 * ${sig} = ${ans.toFixed(2)}.`,
            ref: "Module 3 - Safety Stock & ROP Cases 1-3 (Inventory Management.pdf, Slide 48)",
            file: "../../fom/Inventory Management.pdf#page=48",
            mcqOpts: makeMcqOpts(ans, [d * L + z * sd * L, d * L + z * sd, d * L], "", " units", 2)
          };
        } else if (mode === 2) {
          const d = randInt(20, 50), Lbar = randInt(4, 8), sLT = pick([1, 1.5, 2]);
          const sig = d * sLT;
          const ans = d * Lbar + z * sig;
          return {
            p: `[ROP Case 2: Lead Time Variable] Constant demand d = ${d}/day, Mean Lead Time L_bar = ${Lbar} days, sigma_LT = ${sLT} days, 95% service (Z = 1.65).\n\nCompute Reorder Point (ROP, round to 2 decimals):`,
            ans,
            hint: "ROP = d * L_bar + Z * d * sigma_LT (no square root on d!)",
            sol: `sigma_dLT = ${d} * ${sLT} = ${sig}.\nROP = ${d * Lbar} + 1.65 * ${sig} = ${ans.toFixed(2)}.`,
            ref: "Module 3 - Safety Stock & ROP Cases 1-3 (Inventory Management.pdf, Slide 49)",
            file: "../../fom/Inventory Management.pdf#page=49",
            mcqOpts: makeMcqOpts(ans, [d * Lbar + z * Math.sqrt(d) * sLT, d * Lbar + z * sLT, d * Lbar], "", " units", 2)
          };
        }
        const d = randInt(30, 60), sd = randInt(5, 12), Lbar = pick([4, 9]), sLT = 1;
        const sig = Math.sqrt(Lbar * sd * sd + d * d * sLT * sLT);
        const ans = d * Lbar + z * sig;
        return {
          p: `[ROP Case 3: Both Variable] d_bar = ${d}/day, sigma_d = ${sd}/day, L_bar = ${Lbar} days, sigma_LT = ${sLT} day, 95% service (Z = 1.65).\n\nCompute Reorder Point (ROP, round to 2 decimals):`,
          ans,
          hint: "sigma_dLT = sqrt(L_bar * sigma_d^2 + d_bar^2 * sigma_LT^2) ; ROP = d_bar * L_bar + Z * sigma_dLT",
          sol: `sigma_dLT = sqrt(${Lbar}*${sd}^2 + ${d}^2*${sLT}^2) = ${sig.toFixed(2)}.\nROP = ${d * Lbar} + 1.65 * ${sig.toFixed(2)} = ${ans.toFixed(2)}.`,
          ref: "Module 3 - Safety Stock & ROP Cases 1-3 (Inventory Management.pdf, Slide 50)",
          file: "../../fom/Inventory Management.pdf#page=50",
          mcqOpts: makeMcqOpts(ans, [d * Lbar + z * (sd * Math.sqrt(Lbar) + d * sLT), d * Lbar + z * Math.sqrt(sd * sd + sLT * sLT), d * Lbar], "", " units", 2)
        };
      }
    },
    {
      id: "fom_newsvendor",
      s: "fom",
      topic: "Newsvendor",
      calc: true,
      run() {
        const pairs = [
          { cs: 5, co: 15, cr: 0.25, z: -0.67 },
          { cs: 5, co: 10, cr: 0.333, z: -0.43 },
          { cs: 10, co: 10, cr: 0.50, z: 0 },
          { cs: 15, co: 5, cr: 0.75, z: 0.67 },
          { cs: 16, co: 4, cr: 0.80, z: 0.84 }
        ];
        if (Math.random() < 0.45) {
          const C = randInt(10, 25), P = C + randInt(5, 20), S = randInt(0, C - 3);
          const cs = P - C, co = C - S;
          const cr = cs / (cs + co);
          return {
            p: `[Newsvendor Critical Ratio] Price P = €${P}, Cost C = €${C}, Salvage S = €${S}.\n\nCompute Critical Ratio CR (round to 2 decimals):`,
            ans: cr,
            hint: "c_s = P - C ; c_o = C - S ; CR = c_s / (c_s + c_o)",
            sol: `c_s = €${cs}, c_o = €${co} -> CR = ${cs} / (${cs} + ${co}) = ${cr.toFixed(3)}.`,
            ref: "Module 3 - Newsvendor Model (Inventory Management.pdf, Slide 58)",
            file: "../../fom/Inventory Management.pdf#page=58",
            mcqOpts: makeMcqOpts(cr, [co / (cs + co), cs / P, (P - S) / P], "", "", 2)
          };
        }
        const pk = pick(pairs);
        const C = randInt(10, 20), P = C + pk.cs, S = C - pk.co;
        const mu = randInt(8, 20) * 10, sig = randInt(10, 30);
        const ans = mu + pk.z * sig;
        return {
          p: `[Newsvendor Q*] P = €${P}, C = €${C}, Salvage = €${S}. Demand ~ N(mu=${mu}, sigma=${sig}). Given Z(${pk.cr}) = ${pk.z}.\n\nCompute optimal order Q* (round to 2 decimals):`,
          ans,
          hint: "CR = c_s/(c_s+c_o) ; Q* = mu + Z*sigma (Z is NEGATIVE when CR < 0.50!)",
          sol: `CR = ${pk.cr} -> Z = ${pk.z}.\nQ* = ${mu} + (${pk.z})*${sig} = ${ans.toFixed(2)} units.`,
          ref: "Module 3 - Newsvendor Model (Inventory Management.pdf, Slide 59)",
          file: "../../fom/Inventory Management.pdf#page=59",
          mcqOpts: makeMcqOpts(ans, [mu - pk.z * sig, mu + sig, mu], "", " units", 2)
        };
      }
    },
    {
      id: "fom_mrp",
      s: "fom",
      topic: "MRP & Planning",
      calc: true,
      run() {
        const bom = randInt(2, 3);
        const parentRel = randInt(8, 15) * 10;
        const gross = bom * parentRel;
        const beg = randInt(2, 8) * 10;
        const ss = randInt(1, 3) * 10;
        const lot = pick([50, 100]);
        const proj = beg - gross;
        const ans = proj < ss ? Math.ceil((ss - proj) / lot) * lot : 0;
        return {
          p: `[MRP Netting] Parent Planned Order Release = ${parentRel}, BOM = ${bom} units of component C per parent.\nC has Beginning Stock = ${beg}, Safety Stock = ${ss}, Lot size = ${lot}.\n\nWhat Planned Order Receipt of C is triggered?`,
          ans,
          hint: "Gross = BOM * ParentRelease ; Projected = Beg - Gross ; Trigger multiple of Lot ONLY if Projected < SS",
          sol: `Gross = ${gross}, Projected = ${beg} - ${gross} = ${proj} (< ${ss}). Need ${ss - proj} -> multiple of ${lot} = ${ans} units.`,
          ref: "Module 4 - MRP Netting & Lot Sizing (Planning.pdf, Slide 38)",
          file: "../../fom/Planning.pdf#page=38",
          mcqOpts: makeMcqOpts(ans, [Math.max(0, gross - beg), ans + lot, Math.max(0, ans - lot)], "", " units", 0)
        };
      }
    },
    {
      id: "fom_lp_sens",
      s: "fom",
      topic: "Linear Programming",
      calc: true,
      run() {
        const isBinding = Math.random() < 0.7;
        if (isBinding) {
          const sp = randInt(6, 25), inc = randInt(20, 50), add = randInt(5, inc), cost = randInt(2, sp - 1);
          const ans = add * (sp - cost);
          return {
            p: `[LP Sensitivity] Binding machine constraint has Shadow Price = €${sp}/hr and Allowable Increase = ${inc} hrs.\nRenting ${add} extra hours costs €${cost}/hr. What is the NET profit gain (€)?`,
            ans,
            hint: "Within Allowable Increase: Net Gain = Delta_RHS * (Shadow Price - Extra Cost)",
            sol: `${add} <= ${inc} (valid). Gross = ${add}*€${sp} = €${add * sp}, Cost = €${add * cost} -> Net = €${ans}.`,
            ref: "Module 5 - Sensitivity Report & Shadow Price (Intro to Linear Programming.pdf, Slide 34)",
            file: "../../fom/Intro to Linear Programming.pdf#page=34",
            mcqOpts: makeMcqOpts(ans, [add * sp, add * cost, (sp - cost)], "€", "", 0)
          };
        }
        const slack = randInt(5, 25), add = randInt(5, 15);
        return {
          p: `[LP Sensitivity] A labor constraint is NOT binding (slack = ${slack} hrs).\nIf you acquire ${add} extra labor hours, what is the profit gain (€)?`,
          ans: 0,
          hint: "Non-binding constraint (slack > 0) always has Shadow Price = 0.",
          sol: `Slack = ${slack} > 0 -> Shadow Price = €0 -> Gain = €0.`,
          ref: "Module 5 - Non-binding Constraints & Slack (Intro to Linear Programming.pdf, Slide 34)",
          file: "../../fom/Intro to Linear Programming.pdf#page=34",
          mcqOpts: makeMcqOpts(0, [add * 10, slack * 5, add], "€", "", 0)
        };
      }
    }
  ];

  // ==========================================================
  // FINANCE GENERATORS (10 templates)
  // ==========================================================
  const FIN_GENS = [
    {
      id: "fin_mni",
      s: "finance",
      topic: "Globalization & MNI",
      calc: true,
      run() {
        const a = randInt(3, 8) * 10, b = randInt(2, 7) * 10, c = randInt(3, 9) * 10;
        const mni = (a + b + c) / 3;
        return {
          p: `[MNI Index] An MNC reports: Foreign Sales = ${a}% of total, Foreign Non-Current Assets = ${b}% of total, Foreign Employees = ${c}% of total.\n\nCompute its Index of Multinationality (MNI, in %, round to 2 decimals):`,
          ans: mni,
          hint: "MNI = (Foreign Sales% + Foreign Non-Current Assets% + Foreign Employees%) / 3",
          sol: `MNI = (${a}% + ${b}% + ${c}%) / 3 = ${mni.toFixed(2)}%.`,
          ref: "Chapter 1 - Globalization & MNI (SESSION 1 - Copy (3) (1).pptx, Slide 25)",
          file: "../../finance/SESSION 1 - Copy (3) (1).pptx",
          mcqOpts: makeMcqOpts(mni, [a + b + c, (a + b) / 2, Math.max(a, b, c)], "", "%", 2)
        };
      }
    },
    {
      id: "fin_vat_ttc_ht",
      s: "finance",
      topic: "French VAT",
      calc: true,
      run() {
        const ht = randInt(5, 30) * 1000;
        const ttc = ht * 1.2;
        return {
          p: `[French VAT] A supplier invoice totals €${ttc.toLocaleString("en-US")} VAT-inclusive (20% VAT).\n\nWhat is the amount VAT-excluded (HT) in €?`,
          ans: ht,
          hint: "Divide TTC by 1.20 (NEVER multiply by 0.80!).",
          sol: `€${ttc} / 1.20 = €${ht}. (Trap: ${ttc} * 0.8 = €${ttc * 0.8} is WRONG!)`,
          ref: "Chapter 6 - French VAT TTC to HT (7. Taxation in France - Copy (5) (2).pptx, Slide 6)",
          file: "../../finance/7. Taxation in France - Copy (5) (2).pptx",
          mcqOpts: makeMcqOpts(ht, [ttc * 0.8, ttc * 0.2, ttc * 1.2], "€", "", 0)
        };
      }
    },
    {
      id: "fin_is_sme",
      s: "finance",
      topic: "French Corporate Tax",
      calc: true,
      run() {
        const profit = randInt(50, 120) * 1000;
        const tax = 42500 * 0.15 + (profit - 42500) * 0.25;
        return {
          p: `[French Corporate Tax] A qualifying French SME (Rev < €10M, paid-up capital, >=75% individuals) has €${profit.toLocaleString("en-US")} taxable income.\n\nCompute its Corporate Income Tax (IS) in €:`,
          ans: tax,
          hint: "15% on the first €42,500 + 25% on the excess above €42,500.",
          sol: `42,500 * 15% = €6,375; (${profit} - 42,500) * 25% = €${((profit - 42500) * 0.25).toFixed(0)} -> Total = €${tax.toFixed(0)}.`,
          ref: "Chapter 6 - French Corporate Tax Rates (7. Taxation in France - Copy (5) (2).pptx, Slide 14)",
          file: "../../finance/7. Taxation in France - Copy (5) (2).pptx",
          mcqOpts: makeMcqOpts(tax, [profit * 0.25, profit * 0.15, 42500 * 0.25 + (profit - 42500) * 0.15], "€", "", 0)
        };
      }
    },
    {
      id: "fin_is_fx_prov",
      s: "finance",
      topic: "French Corporate Tax",
      calc: true,
      run() {
        const acc = randInt(100, 300) * 1000;
        const c476 = randInt(4, 15) * 1000;
        const c477 = randInt(3, 12) * 1000;
        const provN = c476;
        const provN1 = randInt(2, 10) * 1000;
        const taxProfit = acc + c477 + provN - c476 - provN1;
        return {
          p: `[Corporate Tax - FX & Provisions] Accounting profit = €${acc}. Year-end balances: 476 (Asset FX loss) = €${c476}, 477 (Liability FX gain) = €${c477}, FX Provision Year N = €${provN}, FX Provision Year N-1 = €${provN1}.\n\nCompute Taxable Profit (€):`,
          ans: taxProfit,
          hint: "Taxable = AccProfit + 477 (+) + Prov_N (+) - 476 (-) - Prov_{N-1} (-)",
          sol: `${acc} + ${c477} (477) + ${provN} (Prov N) - ${c476} (476) - ${provN1} (Prov N-1) = €${taxProfit}.`,
          ref: "Chapter 6 - Taxable Income Adjustments (7. Taxation in France - Copy (5) (2).pptx, Slides 16-18)",
          file: "../../finance/7. Taxation in France - Copy (5) (2).pptx",
          mcqOpts: makeMcqOpts(taxProfit, [acc - c477 + c476, acc + c477 - provN + c476, acc + c477 - provN1], "€", "", 0)
        };
      }
    },
    {
      id: "fin_conso_reserves",
      s: "finance",
      topic: "Consolidation",
      calc: true,
      run() {
        const pRes = randInt(200, 500) * 1000;
        const subCap = randInt(100, 250) * 1000;
        const subRes = randInt(80, 200) * 1000;
        const pct = pick([60, 70, 80]);
        const eqSec = randInt(120, 220) * 1000;
        const consoRes = pRes + (pct / 100) * (subCap + subRes) - eqSec;
        return {
          p: `[Consolidation] Parent Reserves = €${pRes}, Equity Securities of Sub = €${eqSec}. Parent owns ${pct}% of Sub (Sub Capital = €${subCap}, Sub Reserves = €${subRes}).\n\nCompute Consolidated Reserves (€):`,
          ans: consoRes,
          hint: "Consolidated Reserves = Parent Reserves + x% * (Sub Capital + Sub Reserves) - Equity Securities",
          sol: `${pRes} + ${pct}% * (${subCap} + ${subRes}) - ${eqSec} = €${consoRes}.`,
          ref: "Chapter 4 - Consolidated Reserves Formula (4. Introduction to Consolidation - Copy (3).pptx, Slide 8)",
          file: "../../finance/4. Introduction to Consolidation  - Copy (3).pptx",
          mcqOpts: makeMcqOpts(consoRes, [pRes + subRes - eqSec, pRes + (pct / 100) * subRes - eqSec, pRes + (pct / 100) * (subCap + subRes)], "€", "", 0)
        };
      }
    },
    {
      id: "fin_ratios_roa",
      s: "finance",
      topic: "Financial Ratios",
      calc: true,
      run() {
        const ni = randInt(20, 60) * 1000;
        const aN1 = randInt(300, 500) * 1000;
        const aN = aN1 + randInt(20, 100) * 1000;
        const avgA = (aN + aN1) / 2;
        const roa = (ni / avgA) * 100;
        return {
          p: `[ROA Ratio] Net Income = €${ni}, Total Assets Year N-1 = €${aN1}, Total Assets Year N = €${aN}.\n\nCompute Return on Assets ROA in % (round to 2 decimals):`,
          ans: roa,
          hint: "ROA = Net Income / Average Assets, where Average Assets = (Assets N + Assets N-1) / 2",
          sol: `Avg Assets = (${aN} + ${aN1})/2 = €${avgA}. ROA = ${ni} / ${avgA} = ${roa.toFixed(2)}%.`,
          ref: "Chapter 5 - Financial Ratios ROA (Ratios 2005 2006 Apple Dell.pdf, Page 1)",
          file: "../../finance/Ratios 2005 2006 Apple Dell.pdf#page=1",
          mcqOpts: makeMcqOpts(roa, [(ni / aN) * 100, (ni / aN1) * 100, (ni / (aN + aN1)) * 100], "", "%", 2)
        };
      }
    },
    {
      id: "fin_ratios_dso",
      s: "finance",
      topic: "Financial Ratios",
      calc: true,
      run() {
        const sales = randInt(365, 730) * 1000;
        const avgAR = randInt(40, 120) * 1000;
        const dso = avgAR / (sales / 365);
        return {
          p: `[DSO Ratio] Annual Credit Sales = €${sales}, Average Accounts Receivable = €${avgAR}.\n\nCompute Days Sales Outstanding (DSO, in days, round to 2 decimals):`,
          ans: dso,
          hint: "DSO = Average AR / Daily Sales = 365 / (Sales / Average AR)",
          sol: `Daily Sales = ${sales} / 365 = €${(sales / 365).toFixed(2)}. DSO = ${avgAR} / ${(sales / 365).toFixed(2)} = ${dso.toFixed(2)} days.`,
          ref: "Chapter 5 - DSO Formula (Ratios 2005 2006 Apple Dell.pdf, Page 1)",
          file: "../../finance/Ratios 2005 2006 Apple Dell.pdf#page=1",
          mcqOpts: makeMcqOpts(dso, [sales / avgAR, (avgAR / sales) * 360, 365 / dso], "", " days", 2)
        };
      }
    },
    {
      id: "fin_dupont",
      s: "finance",
      topic: "Financial Ratios",
      calc: true,
      run() {
        const npm = pick([6, 8, 10, 12]);
        const at = pick([1.2, 1.5, 1.8, 2.0]);
        const lev = pick([1.5, 2.0, 2.5]);
        const roe = npm * at * lev;
        return {
          p: `[DuPont Analysis] Net Profit Margin = ${npm}%, Asset Turnover = ${at}x, Financial Leverage (Assets/Equity) = ${lev}x.\n\nCompute Return on Equity (ROE, in %, round to 2 decimals):`,
          ans: roe,
          hint: "ROE = Net Profit Margin * Asset Turnover * Financial Leverage",
          sol: `ROE = ${npm}% * ${at} * ${lev} = ${roe.toFixed(2)}%.`,
          ref: "Chapter 5 - DuPont Decomposition (APPLE DELL 2006.pptx, Slide 2)",
          file: "../../finance/APPLE DELL 2006.pptx",
          mcqOpts: makeMcqOpts(roe, [npm * at, npm + at + lev, (npm * at) / lev], "", "%", 2)
        };
      }
    },
    {
      id: "fin_vat_balance",
      s: "finance",
      topic: "French VAT",
      calc: true,
      run() {
        const coll = randInt(12, 30) * 1000;
        const ded = randInt(10, 28) * 1000;
        const bal = coll - ded;
        const isPayable = bal >= 0;
        const absBal = Math.abs(bal);
        return {
          p: `[Monthly VAT Balance] Collected VAT = €${coll}, Deductible VAT (assets + expenses) = €${ded}.\n\nCompute the net VAT balance (€) and determine if it is Liabilities (VAT to be paid) or Assets (Credit of VAT):`,
          ans: absBal,
          hint: "Balance = Collected - Deductible. > 0 => Liabilities (VAT to be paid); < 0 => Assets (Credit of VAT).",
          sol: `${coll} - ${ded} = €${bal} -> €${absBal} in ${isPayable ? "Liabilities (VAT to be paid)" : "Assets (Fiscal receivable / Credit of VAT)"}.`,
          ref: "Chapter 6 - French VAT Balance (7. Taxation in France - Copy (5) (2).pptx, Slide 9)",
          file: "../../finance/7. Taxation in France - Copy (5) (2).pptx",
          mcqOpts: (function () {
            const c = `€${absBal} (${isPayable ? "Liabilities - Payable" : "Assets - Credit"})`;
            const w1 = `€${absBal} (${!isPayable ? "Liabilities - Payable" : "Assets - Credit"})`;
            const w2 = `€${coll + ded} (Liabilities - Payable)`;
            const w3 = `€${Math.round(absBal / 1.2)} (Assets - Credit)`;
            const sh = [c, w1, w2, w3].sort(() => Math.random() - 0.5);
            return { opts: sh, ans: sh.indexOf(c) };
          })()
        };
      }
    }
  ];

  // ==========================================================
  // PERFORMANCE MANAGEMENT GENERATORS (10 templates)
  // ==========================================================
  const PERF_GENS = [
    {
      id: "pm_sales_var",
      s: "perf",
      topic: "Variance Analysis",
      calc: true,
      run() {
        const qb = randInt(5, 15) * 100, qa = qb + pick([-200, -100, 100, 200, 300]);
        const pb = randInt(30, 80), pa = pb + pick([-6, -4, 3, 5, 7]);
        const isPrice = Math.random() < 0.5;
        const diff = isPrice ? (pa - pb) * qa : (qa - qb) * pb;
        const sign = diff >= 0 ? "F" : "U";
        const absDiff = Math.abs(diff);
        return {
          kind: "var",
          p: `[${isPrice ? "Sales Price Variance" : "Sales Volume Variance"}]\nBudget: Q_B = ${qb} units at P_B = €${pb}\nActual: Q_A = ${qa} units at P_A = €${pa}\n\nCompute the variance amount (€) and F/U direction:`,
          val: absDiff,
          ans: absDiff,
          sign,
          hint: isPrice ? "(P_A - P_B) * Q_A" : "(Q_A - Q_B) * P_B",
          sol: isPrice
            ? `(${pa} - ${pb}) * ${qa} = €${diff} -> €${absDiff} ${sign === "F" ? "Favorable (F)" : "Unfavorable (U)"}.`
            : `(${qa} - ${qb}) * ${pb} = €${diff} -> €${absDiff} ${sign === "F" ? "Favorable (F)" : "Unfavorable (U)"}.`,
          ref: "Chapter 6 - Revenue Variances (Chap 6 -EN.pdf, Slide 14)",
          file: "../../performance management/Chap 6 -EN.pdf#page=14",
          mcqOpts: (function () {
            const opp = sign === "F" ? "U" : "F";
            const c = `€${absDiff} ${sign}`;
            const alt1 = `€${absDiff} ${opp}`;
            const other = isPrice ? Math.abs((pa - pb) * qb) : Math.abs((qa - qb) * pa);
            const alt2 = `€${other} ${sign}`;
            const alt3 = `€${other} ${opp}`;
            const arr = Array.from(new Set([c, alt1, alt2, alt3]));
            while (arr.length < 4) arr.push(`€${absDiff + 100 * arr.length} ${sign}`);
            const sh = arr.slice(0, 4).sort(() => Math.random() - 0.5);
            return { opts: sh, ans: sh.indexOf(c) };
          })()
        };
      }
    },
    {
      id: "pm_dm_var",
      s: "perf",
      topic: "Variance Analysis",
      calc: true,
      run() {
        const qa = randInt(4, 10) * 100;
        const ub = randInt(2, 5), ua = ub + pick([-0.5, 0.5]);
        const cb = randInt(8, 20), ca = cb + pick([-2, 2]);
        const isUsage = Math.random() < 0.5;
        const diff = isUsage ? qa * (ub - ua) * cb : qa * ua * (cb - ca);
        const sign = diff >= 0 ? "F" : "U";
        const absDiff = Math.abs(diff);
        return {
          kind: "var",
          p: `[Direct Materials - ${isUsage ? "Usage Variance" : "Price Variance"}]\nActual output Q_A = ${qa} units.\nStandard: ${ub} kg/unit at €${cb}/kg.\nActual: ${ua} kg/unit at €${ca}/kg.\n\nCompute variance amount (€) and F/U direction:`,
          val: absDiff,
          ans: absDiff,
          sign,
          hint: isUsage ? "Q_A * (u_B - u_A) * c_B" : "Q_A * u_A * (c_B - c_A)",
          sol: isUsage
            ? `${qa} * (${ub} - ${ua}) * ${cb} = €${diff} -> €${absDiff} ${sign}.`
            : `${qa} * ${ua} * (${cb} - ${ca}) = €${diff} -> €${absDiff} ${sign}.`,
          ref: "Chapter 6 - Direct Materials Variances (Chap 6 -EN.pdf, Slide 21)",
          file: "../../performance management/Chap 6 -EN.pdf#page=21",
          mcqOpts: (function () {
            const opp = sign === "F" ? "U" : "F";
            const c = `€${absDiff} ${sign}`;
            const alt1 = `€${absDiff} ${opp}`;
            const other = Math.abs(isUsage ? qa * (ub - ua) * ca : qa * ub * (cb - ca));
            const arr = Array.from(new Set([c, alt1, `€${other} ${sign}`, `€${other} ${opp}`]));
            while (arr.length < 4) arr.push(`€${absDiff + 200 * arr.length} ${sign}`);
            const sh = arr.slice(0, 4).sort(() => Math.random() - 0.5);
            return { opts: sh, ans: sh.indexOf(c) };
          })()
        };
      }
    },
    {
      id: "pm_dl_var",
      s: "perf",
      topic: "Variance Analysis",
      calc: true,
      run() {
        const qa = randInt(3, 8) * 100;
        const hb = 2, ha = pick([1.8, 2.2]);
        const rb = randInt(20, 35), ra = rb + pick([-2, 2]);
        const isEff = Math.random() < 0.5;
        const diff = isEff ? qa * (hb - ha) * rb : qa * ha * (rb - ra);
        const sign = diff >= 0 ? "F" : "U";
        const absDiff = Math.round(Math.abs(diff));
        return {
          kind: "var",
          p: `[Direct Labor - ${isEff ? "Efficiency Variance" : "Wage Rate Variance"}]\nActual output Q_A = ${qa} units.\nStandard: ${hb} hrs/unit at €${rb}/hr.\nActual: ${ha} hrs/unit at €${ra}/hr.\n\nCompute variance amount (€) and F/U direction:`,
          val: absDiff,
          ans: absDiff,
          sign,
          hint: isEff ? "Q_A * (h_B - h_A) * r_B" : "Q_A * h_A * (r_B - r_A)",
          sol: isEff
            ? `${qa} * (${hb} - ${ha}) * ${rb} = €${diff.toFixed(0)} -> €${absDiff} ${sign}.`
            : `${qa} * ${ha} * (${rb} - ${ra}) = €${diff.toFixed(0)} -> €${absDiff} ${sign}.`,
          ref: "Chapter 6 - Direct Labor Variances (Chap 6 -EN.pdf, Slide 24)",
          file: "../../performance management/Chap 6 -EN.pdf#page=24",
          mcqOpts: (function () {
            const opp = sign === "F" ? "U" : "F";
            const c = `€${absDiff} ${sign}`;
            const alt1 = `€${absDiff} ${opp}`;
            const other = Math.round(Math.abs(isEff ? qa * (hb - ha) * ra : qa * hb * (rb - ra)));
            const arr = Array.from(new Set([c, alt1, `€${other} ${sign}`, `€${other} ${opp}`]));
            while (arr.length < 4) arr.push(`€${absDiff + 150 * arr.length} ${sign}`);
            const sh = arr.slice(0, 4).sort(() => Math.random() - 0.5);
            return { opts: sh, ans: sh.indexOf(c) };
          })()
        };
      }
    },
    {
      id: "pm_abs_vs_var",
      s: "perf",
      topic: "Costing Methods",
      calc: true,
      run() {
        const prod = randInt(10, 16) * 100;
        const sales = prod + pick([-300, -200, 200, 300]);
        const fmoh = randInt(20, 50) * prod;
        const unitFmoh = fmoh / prod;
        const diff = (prod - sales) * unitFmoh;
        return {
          p: `[Absorption vs Variable Costing] Units produced = ${prod}, Units sold = ${sales}, Fixed Mfg Overhead = €${fmoh} (€${unitFmoh}/unit).\n\nCompute (Absorption EBIT - Variable EBIT) in €:`,
          ans: diff,
          hint: "Absorption EBIT - Variable EBIT = Fixed Mfg OH per unit * (Produced - Sold)",
          sol: `€${unitFmoh}/unit * (${prod} - ${sales}) = €${diff}.`,
          ref: "Chapter 2 - Variable vs Absorption Costing (Chap 2-EN (1).pdf, Slide 29)",
          file: "../../performance management/Chap 2-EN (1).pdf#page=29",
          mcqOpts: makeMcqOpts(diff, [-diff, diff + fmoh / 10, 0], "€", "", 0)
        };
      }
    },
    {
      id: "pm_prod_budget",
      s: "perf",
      topic: "Master Budget",
      calc: true,
      run() {
        const sales = randInt(10, 30) * 100;
        const beg = randInt(2, 6) * 50;
        const end = randInt(3, 8) * 50;
        const req = sales + end - beg;
        return {
          p: `[Production Budget] Budgeted Sales = ${sales} units, Beginning FG = ${beg} units, Desired Ending FG = ${end} units.\n\nCompute Required Production (units):`,
          ans: req,
          hint: "Required Production = Budgeted Sales + Desired Ending FG - Beginning FG",
          sol: `${sales} + ${end} - ${beg} = ${req} units.`,
          ref: "Chapter 4 - Master Budget Production Schedule (Chap 4.pdf, Slide 11)",
          file: "../../performance management/Chap 4.pdf#page=11",
          mcqOpts: makeMcqOpts(req, [sales - end + beg, sales + end + beg, sales - end - beg], "", " units", 0)
        };
      }
    },
    {
      id: "pm_bep",
      s: "perf",
      topic: "CVP & Cost Behavior",
      calc: true,
      run() {
        const p = randInt(40, 90), v = randInt(15, 35);
        const ucm = p - v;
        const fixed = ucm * randInt(20, 60) * 10;
        const bep = fixed / ucm;
        return {
          p: `[Break-Even Point] Selling price = €${p}/unit, Variable cost = €${v}/unit, Total Fixed Costs = €${fixed}.\n\nCompute Break-Even Point in units:`,
          ans: bep,
          hint: "BEP (units) = Total Fixed Costs / (Price - Variable Cost)",
          sol: `UCM = ${p} - ${v} = €${ucm}/unit. BEP = ${fixed} / ${ucm} = ${bep} units.`,
          ref: "Chapter 3 - CVP & Break-Even Point (Chap 3 EN (1).pdf, Slide 26)",
          file: "../../performance management/Chap 3 EN (1).pdf#page=26",
          mcqOpts: makeMcqOpts(bep, [fixed / p, fixed / v, bep + 100], "", " units", 0)
        };
      }
    },
    {
      id: "pm_roi",
      s: "perf",
      topic: "Responsibility Centers",
      calc: true,
      run() {
        const ebit = randInt(40, 120) * 1000;
        const assets = randInt(250, 600) * 1000;
        const roi = (ebit / assets) * 100;
        return {
          p: `[Investment Center ROI] Division Net Operating Income (EBIT) = €${ebit}, Average Operating Assets = €${assets}.\n\nCompute Return on Investment (ROI) in % (round to 2 decimals):`,
          ans: roi,
          hint: "ROI = Net Operating Income (EBIT) / Average Operating Assets",
          sol: `ROI = ${ebit} / ${assets} = ${roi.toFixed(2)}%.`,
          ref: "Chapter 2 - Investment Center & ROI (Chap 2-EN (1).pdf, Slide 22)",
          file: "../../performance management/Chap 2-EN (1).pdf#page=22",
          mcqOpts: makeMcqOpts(roi, [(assets / ebit) * 100, roi * 1.2, roi * 0.8], "", "%", 2)
        };
      }
    }
  ];

  // ==========================================================
  // DATA BUSINESS, DATA & AI, OBM GENERATORS (8 templates)
  // ==========================================================
  const DATA_OBM_GENS = [
    {
      id: "db_zscore",
      s: "data_bus",
      topic: "Data Exploration",
      calc: true,
      run() {
        const mean = randInt(50, 120), sd = pick([5, 10, 15, 20]);
        const k = pick([-2.5, -1.5, 1.5, 2.5, 3.2]);
        const x = mean + k * sd;
        return {
          p: `[Z-Score] A dataset has Mean = ${mean} and Standard Deviation s = ${sd}. An observation has value X = ${x}.\n\nCompute its Z-score:`,
          ans: k,
          hint: "Z = (X - Mean) / s",
          sol: `Z = (${x} - ${mean}) / ${sd} = ${k.toFixed(2)}. (|Z| > 2 unusual, |Z| > 3 likely outlier.)`,
          ref: "Session 4 - Z-score & Outliers (4M3DAB-Session4_v2.pdf, Slide 24)",
          file: "../../data business/4M3DAB-Session4_v2.pdf#page=24",
          mcqOpts: makeMcqOpts(k, [-k, (x - mean), k * 2], "", "", 2)
        };
      }
    },
    {
      id: "db_chebyshev",
      s: "data_bus",
      topic: "Data Exploration",
      calc: true,
      run() {
        const k = pick([2, 3, 4]);
        const pct = (1 - 1 / (k * k)) * 100;
        const mean = 100, sd = 10;
        return {
          p: `[Chebyshev's Theorem] A heavily skewed (non-bell-shaped) variable has Mean = ${mean} and s = ${sd}.\n\nAccording to Chebyshev, what MINIMUM % of observations fall within [${mean - k * sd}, ${mean + k * sd}] (±${k}s)?`,
          ans: pct,
          hint: "Chebyshev (ANY distribution): at least 1 - 1/k^2",
          sol: `1 - 1/${k}^2 = ${pct.toFixed(2)}%.`,
          ref: "Session 4 - Chebyshev's Theorem (4M3DAB-Session4_v2.pdf, Slide 22)",
          file: "../../data business/4M3DAB-Session4_v2.pdf#page=22",
          mcqOpts: makeMcqOpts(pct, [k === 2 ? 95 : 99.7, 100 / (k * k), 68], "", "%", 1)
        };
      }
    },
    {
      id: "db_iqr_fence",
      s: "data_bus",
      topic: "Data Exploration",
      calc: true,
      run() {
        const q1 = randInt(20, 40), iqr = pick([10, 12, 16, 20]);
        const q3 = q1 + iqr;
        const upperFence = q3 + 1.5 * iqr;
        return {
          p: `[Box Plot Outlier Fence] Q1 = ${q1}, Q3 = ${q3} (so IQR = ${iqr}).\n\nCompute the UPPER Tukey outlier fence (above which points are outliers):`,
          ans: upperFence,
          hint: "Upper fence = Q3 + 1.5 * IQR",
          sol: `Upper fence = ${q3} + 1.5 * ${iqr} = ${upperFence}.`,
          ref: "Session 4 - Box Plots & Outliers (4M3DAB-Session4_v2.pdf, Slide 19)",
          file: "../../data business/4M3DAB-Session4_v2.pdf#page=19",
          mcqOpts: makeMcqOpts(upperFence, [q3 + iqr, q1 - 1.5 * iqr, q3 + 3 * iqr], "", "", 1)
        };
      }
    },
    {
      id: "di_geom_mean",
      s: "data_ia",
      topic: "Analytics & Regression",
      calc: true,
      run() {
        const cases = [
          { r1: -50, r2: 100, g: 0 },
          { r1: 20, r2: 20, g: 20 },
          { r1: -20, r2: 25, g: 0 },
          { r1: 10, r2: 21, g: 15.37 }
        ];
        const c = pick(cases);
        const arith = (c.r1 + c.r2) / 2;
        return {
          p: `[Geometric Mean] An asset returns ${c.r1}% in Year 1 and +${c.r2}% in Year 2.\n\nCompute the true compound annual return (Geometric Mean, in %, round to 2 decimals):`,
          ans: c.g,
          hint: "R_G = [(1 + R1) * (1 + R2)]^(1/2) - 1",
          sol: `[(1 + ${c.r1 / 100}) * (1 + ${c.r2 / 100})]^0.5 - 1 = ${c.g.toFixed(2)}% (vs misleading arithmetic mean ${arith}%).`,
          ref: "Session 3 - Geometric Mean (Session 3 - Data Exploration and Analytics - Copy.pdf, Slide 14)",
          file: "../../data ia/Session 3 - Data Exploration and Analytics - Copy.pdf#page=14",
          mcqOpts: makeMcqOpts(c.g, [arith, c.r1 + c.r2, c.g + 10], "", "%", 2)
        };
      }
    },
    {
      id: "di_regression",
      s: "data_ia",
      topic: "Analytics & Regression",
      calc: true,
      run() {
        const a = randInt(10, 40), b = randInt(2, 8), x = randInt(5, 20);
        const y = a + b * x;
        return {
          p: `[Excel Linear Regression] Regression output gives Intercept = ${a}, Slope (X) = ${b}, R^2 = 0.78, p-value = 0.002.\n\nWhat is the predicted Y when X = ${x}?`,
          ans: y,
          hint: "Y_hat = Intercept + Slope * X (and p < 0.05 means statistically significant)",
          sol: `Y_hat = ${a} + ${b} * ${x} = ${y}.`,
          ref: "Session 3 - Linear Regression Excel (Regression Excel Guide.pdf, Page 3)",
          file: "../../data ia/Regression Excel Guide.pdf#page=3",
          mcqOpts: makeMcqOpts(y, [b + a * x, y * 0.78, a + b], "", "", 0)
        };
      }
    },
    {
      id: "obm_vie",
      s: "obm",
      topic: "Motivation",
      calc: true,
      run() {
        const e = pick([0.7, 0.8, 0.9]);
        const i = Math.random() < 0.4 ? 0 : pick([0.5, 0.8]);
        const v = pick([0.6, 0.8, 1.0]);
        const mot = round2(e * i * v);
        return {
          p: `[VIE Expectancy Theory] Expectancy = ${e}, Instrumentality = ${i}, Valence = ${v}.\n\nCompute Motivation score (round to 2 decimals):`,
          ans: mot,
          hint: "Motivation = Expectancy * Instrumentality * Valence (multiplicative: if any term = 0, Motivation = 0!)",
          sol: `${e} * ${i} * ${v} = ${mot.toFixed(2)}.`,
          ref: "Motivation - Expectancy Theory VIE (BBA_2026-27_OBM_MotivationtoWork.pdf, Slide 11)",
          file: "../../obm/BBA_2026-27_OBM_MotivationtoWork.pdf#page=11",
          mcqOpts: makeMcqOpts(mot, [round2(e + i + v), round2((e + i + v) / 3), round2(e * v)], "", "", 2)
        };
      }
    }
  ];

  const ALL = [...FOM_GENS, ...FIN_GENS, ...PERF_GENS, ...DATA_OBM_GENS];

  window.generateDynamicMcq = function (subj) {
    let pool = ALL;
    if (subj && subj !== "all") {
      if (subj === "obm") pool = ALL.filter(g => g.s === "obm" || g.s === "big5");
      else pool = ALL.filter(g => g.s === subj);
    }
    if (!pool.length) pool = ALL;
    const g = pick(pool);
    const res = g.run();
    return {
      id: "dyn_" + g.id + "_" + Math.random().toString(36).slice(2, 7),
      s: g.s,
      topic: g.topic,
      calc: g.calc,
      q: res.p,
      opts: res.mcqOpts.opts,
      ans: res.mcqOpts.ans,
      exp: res.sol,
      ref: res.ref,
      file: res.file,
      dynamic: true
    };
  };

  return {
    all: ALL,
    bySubject: function (s) { return ALL.filter(g => g.s === s); },
    byId: function (id) { return ALL.find(g => g.id === id); }
  };
})();
