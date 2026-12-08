window.BBA_BANKS = window.BBA_BANKS || {};
window.BBA_BANKS["fom"] = {
  meta: { id: "fom", label: "FOM (Operations)" },
  mcqs: [
    // ==================== MODULE 1: INTRODUCTION, LAYOUT, CAPACITY, TOC, QUEUES (26 items: 20 calc, 6 theory) ====================
    {
      s: "fom", calc: false,
      q: "Which of the following is a distinguishing characteristic of services compared to manufactured goods?",
      opts: ["Intangible and produced/consumed simultaneously", "Easily stored in inventory for peak demand", "High capital intensity and low customer interaction", "Quality is easily measured before delivery"],
      ans: 0,
      exp: "Services are intangible, cannot be inventoried, and involve simultaneous production and consumption with high customer interaction.",
      file: "../../fom/Introduction.pdf", ref: "Slide 16"
    },
    {
      s: "fom", calc: false,
      q: "In the value creation framework, what does 'Free Value' (customer surplus) equal?",
      opts: ["Maximum willingness to pay (WTP) minus the selling price", "Selling price minus Cost of Goods Sold (COGS)", "COGS plus operating margin", "Total revenue minus fixed overhead"],
      ans: 0,
      exp: "Value (max WTP) = COGS + Margin (captured value) + Free Value (customer surplus = max WTP - Price).",
      file: "../../fom/Introduction.pdf", ref: "Slide 33"
    },
    {
      s: "fom", calc: true,
      q: "A product has a maximum willingness to pay (WTP) of $120, a selling price of $85, and a COGS of $50. What are the captured Margin and Free Value respectively?",
      opts: ["$35 Margin and $35 Free Value", "$70 Margin and $35 Free Value", "$35 Margin and $50 Free Value", "$50 Margin and $35 Free Value"],
      ans: 0,
      exp: "Captured Margin = Price - COGS = 85 - 50 = $35. Free Value = WTP - Price = 120 - 85 = $35.",
      file: "../../fom/Introduction.pdf", ref: "Slide 33"
    },
    {
      s: "fom", calc: false,
      q: "Which production system is unidirectional, requires all products to pass through all workstations in sequence, and requires line balancing?",
      opts: ["Production Line", "Job-Shop", "Cellular Workshop", "Flow-Shop"],
      ans: 0,
      exp: "In a Production Line (e.g., aluminum cans), flow is unidirectional and every unit visits every station, requiring line balancing. Flow-shops are unidirectional but products may skip stations.",
      file: "../../fom/Introduction.pdf", ref: "Slide 40"
    },
    {
      s: "fom", calc: false,
      q: "What is the main operational advantage of Late Differentiation (postponement)?",
      opts: ["Keeping inventory upstream in generic form reduces forecast error and stockouts", "Maximizing finished-goods inventory at retail stores", "Eliminating the need for quality control at final assembly", "Forcing all upstream processes to be pull-driven"],
      ans: 0,
      exp: "Late differentiation keeps stock upstream in generic form and customizes only after firm orders arrive (push-pull boundary).",
      file: "../../fom/Introduction.pdf", ref: "Slide 71"
    },
    {
      s: "fom", calc: true,
      q: "An assembly line operates 480 minutes per day to meet a daily demand of 40 units. What is the required cycle time (C)?",
      opts: ["12 min/unit", "10 min/unit", "15 min/unit", "8 min/unit"],
      ans: 0,
      exp: "Cycle time C = Production time available / Units required = 480 / 40 = 12 minutes per unit.",
      file: "../../fom/Introduction.pdf", ref: "Slide 48"
    },
    {
      s: "fom", calc: true,
      q: "In a line balancing problem, total task time is 65 minutes and the cycle time is 12 minutes/unit. What is the theoretical minimum number of workstations (N_min)?",
      opts: ["6 workstations", "5 workstations", "7 workstations", "4 workstations"],
      ans: 0,
      exp: "N_min = ceil(Sum of task times / Cycle time) = ceil(65 / 12) = ceil(5.417) = 6 workstations.",
      file: "../../fom/Introduction.pdf", ref: "Slide 49"
    },
    {
      s: "fom", calc: true,
      q: "An assembly line uses 6 workstations with a cycle time of 12 minutes/unit and total task time of 65 minutes. What is the line efficiency?",
      opts: ["90.3%", "85.0%", "92.5%", "78.1%"],
      ans: 0,
      exp: "Efficiency = Sum(t_i) / (Actual workstations * C) = 65 / (6 * 12) = 65 / 72 = 90.28% (90.3%).",
      file: "../../fom/Introduction.pdf", ref: "Slide 50"
    },
    {
      s: "fom", calc: true,
      q: "An assembly line has 6 workstations, a cycle time of 12 minutes/unit, and total task time of 65 minutes. What is the total idle time per cycle?",
      opts: ["7 minutes", "5 minutes", "12 minutes", "10 minutes"],
      ans: 0,
      exp: "Idle time = (Workstations * Cycle time) - Sum(t_i) = (6 * 12) - 65 = 72 - 65 = 7 minutes.",
      file: "../../fom/Introduction.pdf", ref: "Slide 50"
    },
    {
      s: "fom", calc: true,
      q: "A line has 5 workstations, total task time of 42 minutes, and operates 450 minutes/day for a demand of 45 units/day. What is the line efficiency?",
      opts: ["84.0%", "93.3%", "75.0%", "88.0%"],
      ans: 0,
      exp: "Cycle time C = 450 / 45 = 10 min/unit. Efficiency = 42 / (5 * 10) = 42 / 50 = 84.0%.",
      file: "../../fom/Introduction.pdf", ref: "Slide 50"
    },
    {
      s: "fom", calc: true,
      q: "A facility layout moves 100 loads/day between Dept A and B (distance 20 m), 50 loads/day between A and C (distance 40 m), and 30 loads/day between B and C (distance 20 m). At $1 per load-meter, what is the total material handling cost?",
      opts: ["$4,600", "$3,600", "$5,200", "$4,000"],
      ans: 0,
      exp: "Cost = (100*20 + 50*40 + 30*20) * $1 = (2000 + 2000 + 600) = $4,600.",
      file: "../../fom/Introduction.pdf", ref: "Slide 54"
    },
    {
      s: "fom", calc: true,
      q: "In a 6-department process layout, swapping two adjacent departments reduces total load-distance cost from $570 to $480. What is the percentage cost reduction?",
      opts: ["15.8%", "18.8%", "12.5%", "20.0%"],
      ans: 0,
      exp: "Reduction = (570 - 480) / 570 = 90 / 570 = 15.79% (15.8%).",
      file: "../../fom/Introduction.pdf", ref: "Slide 62"
    },
    {
      s: "fom", calc: true,
      q: "A chips plant has a design capacity of 16,000 bags/day, effective capacity of 13,000 bags/day, and actual output of 12,000 bags/day. What is its Utilization?",
      opts: ["75.0%", "92.3%", "81.3%", "68.5%"],
      ans: 0,
      exp: "Utilization = Actual output / Design capacity = 12,000 / 16,000 = 75.0%.",
      file: "../../fom/Introduction.pdf", ref: "Slide 78"
    },
    {
      s: "fom", calc: true,
      q: "Using the same chips plant (design capacity 16,000 bags/day, effective capacity 13,000 bags/day, actual output 12,000 bags/day), what is its Efficiency?",
      opts: ["92.3%", "75.0%", "81.3%", "95.0%"],
      ans: 0,
      exp: "Efficiency = Actual output / Effective capacity = 12,000 / 13,000 = 92.31% (92.3%).",
      file: "../../fom/Introduction.pdf", ref: "Slide 78"
    },
    {
      s: "fom", calc: true,
      q: "A bakery has an effective capacity of 1,000 loaves/day and achieves 85% efficiency. If design capacity is 1,250 loaves/day, what is its Utilization?",
      opts: ["68.0%", "80.0%", "85.0%", "72.0%"],
      ans: 0,
      exp: "Actual output = 1,000 * 0.85 = 850 loaves/day. Utilization = 850 / 1,250 = 68.0%.",
      file: "../../fom/Introduction.pdf", ref: "Slide 77"
    },
    {
      s: "fom", calc: false,
      q: "What is the correct order of the first three steps in the Theory of Constraints (TOC) 5 Focusing Steps?",
      opts: ["Identify the constraint, Exploit the constraint, Subordinate everything else", "Elevate the constraint, Identify the constraint, Subordinate everything else", "Subordinate everything else, Identify the constraint, Exploit the constraint", "Exploit the constraint, Elevate the constraint, Identify the constraint"],
      ans: 0,
      exp: "TOC 5 steps: 1. Identify, 2. Exploit, 3. Subordinate, 4. Elevate, 5. Repeat (prevent inertia).",
      file: "../../fom/Introduction.pdf", ref: "Slide 84"
    },
    {
      s: "fom", calc: true,
      q: "At Tracy's Hair Salon, Shampoo takes 10 min (1 worker, $15/hr), Cut & Style takes 15 min (1 worker, $20/hr), and Collect takes 3 min (1 worker, $10/hr). Price is $25/customer and demand is 10/hr. What is current hourly profit?",
      opts: ["$55/hr", "$100/hr", "$85/hr", "$150/hr"],
      ans: 0,
      exp: "Capacities: Shampoo 6/hr, Cut & Style 4/hr (bottleneck), Collect 20/hr. Throughput = 4/hr. Revenue = 4 * $25 = $100/hr. Labor = 15 + 20 + 10 = $45/hr. Profit = 100 - 45 = $55/hr.",
      file: "../../fom/Introduction.pdf", ref: "Slide 86"
    },
    {
      s: "fom", calc: true,
      q: "In Tracy's Hair Salon (Shampoo 6/hr at $15/hr, Cut & Style 4/hr at $20/hr, Collect 20/hr at $10/hr, Price $25, Demand 10/hr), if Tracy hires 1 extra stylist ($20/hr), what is the new hourly profit?",
      opts: ["$85/hr", "$55/hr", "$135/hr", "$105/hr"],
      ans: 0,
      exp: "Cut & Style capacity doubles to 8/hr. New bottleneck is Shampoo at 6/hr. Revenue = 6 * $25 = $150/hr. Labor = 15 + 40 + 10 = $65/hr. Profit = 150 - 65 = $85/hr.",
      file: "../../fom/Introduction.pdf", ref: "Slide 87"
    },
    {
      s: "fom", calc: true,
      q: "If Tracy's Hair Salon has 2 shampooers ($15/hr each = $30/hr), 3 stylists ($20/hr each = $60/hr), and 1 cashier ($10/hr), with Price $25 and Demand 10/hr, what is the hourly profit?",
      opts: ["$150/hr", "$200/hr", "$125/hr", "$175/hr"],
      ans: 0,
      exp: "Capacities: Shampoo 12/hr, Cut & Style 12/hr, Collect 20/hr. Market demand (10/hr) is now the constraint. Revenue = 10 * $25 = $250/hr. Labor = 30 + 60 + 10 = $100/hr. Profit = $150/hr.",
      file: "../../fom/Introduction.pdf", ref: "Slide 88"
    },
    {
      s: "fom", calc: true,
      q: "Customers arrive at a drive-up window following a Poisson distribution with mean lambda = 3 customers per 15 minutes. What is the probability of exactly 2 arrivals in 15 minutes (e^-3 = 0.0498)?",
      opts: ["0.224", "0.149", "0.423", "0.050"],
      ans: 0,
      exp: "P(n=2) = (lambda^2 * e^-lambda) / 2! = (9 * 0.0498) / 2 = 0.2241.",
      file: "../../fom/Introduction.pdf", ref: "Slide 94"
    },
    {
      s: "fom", calc: true,
      q: "In an M/M/1 queue, arrival rate lambda = 4/hr and service rate mu = 5/hr. What is the average number of customers in the system (L_s)?",
      opts: ["4.0 customers", "3.2 customers", "0.8 customers", "5.0 customers"],
      ans: 0,
      exp: "For M/M/1, L_s = lambda / (mu - lambda) = 4 / (5 - 4) = 4.0 customers.",
      file: "../../fom/Introduction.pdf", ref: "Slide 96"
    },
    {
      s: "fom", calc: true,
      q: "At Luc's Car Wash (M/M/1), lambda = 7.5 cars/hr and mu = 10 cars/hr. What is the average waiting time in the queue (W_q or T_w)?",
      opts: ["18 minutes (0.30 hr)", "24 minutes (0.40 hr)", "9 minutes (0.15 hr)", "12 minutes (0.20 hr)"],
      ans: 0,
      exp: "W_q = lambda / [mu * (mu - lambda)] = 7.5 / [10 * 2.5] = 7.5 / 25 = 0.30 hr = 18 minutes.",
      file: "../../fom/Introduction.pdf", ref: "Slide 105"
    },
    {
      s: "fom", calc: true,
      q: "Luc's Car Wash switches to an automated constant-time machine (M/D/1) with lambda = 7.5 cars/hr and mu = 10 cars/hr. What is the new average number of cars in the queue (L_q or C_w)?",
      opts: ["1.125 cars", "2.250 cars", "1.875 cars", "0.750 cars"],
      ans: 0,
      exp: "For M/D/1, L_q = lambda^2 / [2 * mu * (mu - lambda)] = 56.25 / [2 * 10 * 2.5] = 56.25 / 50 = 1.125 cars (half of M/M/1's 2.25).",
      file: "../../fom/Introduction.pdf", ref: "Slide 107"
    },
    {
      s: "fom", calc: true,
      q: "In an M/M/2 queue (Luc's Car Wash with 2 bays), lambda = 7.5 cars/hr, mu = 10 cars/hr per bay, and P0 = 0.4545. Given L_q = 0.123 cars, what is the average number of cars in the system (L_s)?",
      opts: ["0.873 cars", "0.123 cars", "1.123 cars", "0.750 cars"],
      ans: 0,
      exp: "L_s = L_q + (lambda / mu) = 0.123 + (7.5 / 10) = 0.123 + 0.750 = 0.873 cars.",
      file: "../../fom/Introduction.pdf", ref: "Slide 111"
    },
    {
      s: "fom", calc: true,
      q: "By Little's Law (I = R * T), a manufacturing plant processes 100 orders/day. 70% are Type A (total lead time 0.30 days) and 30% are Type B (total lead time 0.65 days). What is the average WIP inventory (I)?",
      opts: ["40.5 orders", "47.5 orders", "30.0 orders", "65.0 orders"],
      ans: 0,
      exp: "Weighted average T = 0.70(0.30) + 0.30(0.65) = 0.21 + 0.195 = 0.405 days. I = R * T = 100 * 0.405 = 40.5 orders.",
      file: "../../fom/Introduction.pdf", ref: "Slide 117"
    },
    {
      s: "fom", calc: false,
      q: "Which of the following is NOT one of the 10 Strategic Operations Management Decisions?",
      opts: ["Capital Structure & Dividend Policy", "Design of Goods and Services", "Location Strategy", "Supply Chain Management"],
      ans: 0,
      exp: "Capital structure and dividends are Corporate Finance decisions, not part of the 10 Strategic OM Decisions (Table 1.2).",
      file: "../../fom/Introduction.pdf", ref: "Slide 21"
    },

    // ==================== MODULE 2: FORECASTING (25 items: 19 calc, 6 theory) ====================
    {
      s: "fom", calc: false,
      q: "Which qualitative forecasting method uses an iterative, anonymous group process of experts to reach consensus without face-to-face dominance?",
      opts: ["Delphi Method", "Jury of Executive Opinion", "Sales Force Composite", "Market Survey"],
      ans: 0,
      exp: "The Delphi Method gathers anonymous expert forecasts iteratively with controlled feedback until consensus is reached.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 15"
    },
    {
      s: "fom", calc: false,
      q: "Which time horizon is typically used for facility location, new product development, and R&D planning?",
      opts: ["Long-range (3 years or more)", "Short-range (under 3 months)", "Medium-range (3 months to 3 years)", "Immediate operational (daily)"],
      ans: 0,
      exp: "Long-range forecasts (3+ years) guide capacity expansion, facility location, and new product R&D.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 9"
    },
    {
      s: "fom", calc: true,
      q: "Sales for Months 1, 2, 3, and 4 are 10, 12, 13, and 16. Using a 3-month Moving Average, what is the forecast for Month 5?",
      opts: ["13.67", "12.75", "14.50", "16.00"],
      ans: 0,
      exp: "3-month MA for Month 5 = (12 + 13 + 16) / 3 = 41 / 3 = 13.67.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 26"
    },
    {
      s: "fom", calc: true,
      q: "Hair dryer sales in the past 4 months were 100 (oldest), 110, 120, and 130 (most recent). Using weights 1, 2, 3, 4 (sum = 10), what is the Weighted Moving Average forecast for Month 5?",
      opts: ["120", "115", "125", "110"],
      ans: 0,
      exp: "WMA = (1*100 + 2*110 + 3*120 + 4*130) / (1+2+3+4) = (100 + 220 + 360 + 520) / 10 = 1200 / 10 = 120.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 42"
    },
    {
      s: "fom", calc: true,
      q: "If weights 0.5 (most recent), 0.3, and 0.2 are applied to demands 200 (t-1), 180 (t-2), and 150 (t-3), what is the WMA forecast for period t?",
      opts: ["184", "176.7", "190", "170"],
      ans: 0,
      exp: "WMA = 0.5(200) + 0.3(180) + 0.2(150) = 100 + 54 + 30 = 184.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 23"
    },
    {
      s: "fom", calc: true,
      q: "Using Simple Exponential Smoothing (SES) with alpha = 0.30, if the forecast for Q1 was 180 and actual Q1 demand was 200, what is the forecast for Q2?",
      opts: ["186", "194", "180", "200"],
      ans: 0,
      exp: "F_2 = F_1 + alpha * (A_1 - F_1) = 180 + 0.30 * (200 - 180) = 180 + 6 = 186.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 44"
    },
    {
      s: "fom", calc: true,
      q: "In SES, F_t = 142 and A_t = 130 with alpha = 0.20. What is F_{t+1}?",
      opts: ["139.6", "144.4", "132.4", "136.0"],
      ans: 0,
      exp: "F_{t+1} = 142 + 0.20 * (130 - 142) = 142 - 2.4 = 139.6.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 44"
    },
    {
      s: "fom", calc: false,
      q: "What is the main limitation of Simple Exponential Smoothing (SES) when applied to data with a strong upward trend?",
      opts: ["Forecasts consistently lag behind the actual trend", "Forecasts explode exponentially above actuals", "Alpha must be set greater than 1.0", "It requires at least 12 periods of seasonal data"],
      ans: 0,
      exp: "SES has no trend component, so when demand trends upward, SES forecasts systematically lag below actual values.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 50"
    },
    {
      s: "fom", calc: true,
      q: "In Holt's trend-adjusted exponential smoothing (alpha = 0.2, beta = 0.4), F_1 = 100, T_1 = 5, and actual demand in Period 2 is A_2 = 115. What is the new level F_2?",
      opts: ["107.0", "105.0", "110.0", "109.0"],
      ans: 0,
      exp: "F_2 = alpha * A_2 + (1 - alpha) * (F_1 + T_1) = 0.2(115) + 0.8(100 + 5) = 23 + 84 = 107.0.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 52"
    },
    {
      s: "fom", calc: true,
      q: "Continuing Holt's method (alpha = 0.2, beta = 0.4, F_1 = 100, T_1 = 5, F_2 = 107.0), what is the updated trend T_2?",
      opts: ["5.8", "5.0", "6.2", "4.8"],
      ans: 0,
      exp: "T_2 = beta * (F_2 - F_1) + (1 - beta) * T_1 = 0.4(107 - 100) + 0.6(5) = 2.8 + 3.0 = 5.8.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 52"
    },
    {
      s: "fom", calc: true,
      q: "In Holt's model, at period t = 10, the level is F_10 = 240 and trend is T_10 = 12. What is the 3-step-ahead forecast FIT_{13}?",
      opts: ["276", "252", "264", "288"],
      ans: 0,
      exp: "FIT_{t+h} = F_t + h * T_t = 240 + 3 * 12 = 276.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 52"
    },
    {
      s: "fom", calc: true,
      q: "In Additive Damped Holt's method, F_t = 500, T_t = 20, and damping parameter phi = 0.8. What value does the long-run forecast converge to as h -> infinity?",
      opts: ["580", "520", "600", "516"],
      ans: 0,
      exp: "As h -> infinity, Damped Holt converges to F_t + [phi / (1 - phi)] * T_t = 500 + (0.8 / 0.2) * 20 = 500 + 80 = 580.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 64"
    },
    {
      s: "fom", calc: true,
      q: "Over 4 periods, forecast errors (A_t - F_t) are +2, -5, +4, and -7. What is the Mean Absolute Deviation (MAD)?",
      opts: ["4.5", "1.5", "-1.5", "5.0"],
      ans: 0,
      exp: "MAD = (|2| + |-5| + |4| + |-7|) / 4 = (2 + 5 + 4 + 7) / 4 = 18 / 4 = 4.5.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 69"
    },
    {
      s: "fom", calc: true,
      q: "Using the same 4 forecast errors (+2, -5, +4, -7), what is the Mean Squared Error (MSE)?",
      opts: ["23.5", "4.5", "20.5", "94.0"],
      ans: 0,
      exp: "MSE = (2^2 + (-5)^2 + 4^2 + (-7)^2) / 4 = (4 + 25 + 16 + 49) / 4 = 94 / 4 = 23.5.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 70"
    },
    {
      s: "fom", calc: true,
      q: "Over 4 periods, actual demands are 100, 80, 120, 100 and corresponding forecasts are 95, 88, 114, 90. What is the Bias (mean error)?",
      opts: ["+3.25", "-3.25", "+6.75", "+13.0"],
      ans: 0,
      exp: "Errors (A - F): +5, -8, +6, +10. Sum = 13. Bias = 13 / 4 = +3.25.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 68"
    },
    {
      s: "fom", calc: true,
      q: "Actual demand is 200 and forecast is 180. What is the Absolute Percentage Error (APE) for this period?",
      opts: ["10.0%", "11.1%", "20.0%", "9.0%"],
      ans: 0,
      exp: "APE = |A_t - F_t| / A_t = |200 - 180| / 200 = 20 / 200 = 10.0%.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 71"
    },
    {
      s: "fom", calc: true,
      q: "Nodel Construction's linear regression is y_hat = 1.75 + 0.25x (y in $100k, x = local payroll in $100M). If local payroll x = 6, what is the predicted sales y_hat?",
      opts: ["$325,000 (3.25)", "$300,000 (3.00)", "$350,000 (3.50)", "$275,000 (2.75)"],
      ans: 0,
      exp: "y_hat = 1.75 + 0.25(6) = 1.75 + 1.50 = 3.25 ($325,000).",
      file: "../../fom/Forecasting.pdf", ref: "Slide 84"
    },
    {
      s: "fom", calc: true,
      q: "If a linear regression model has a correlation coefficient r = -0.90, what is the coefficient of determination r^2 and what does it mean?",
      opts: ["0.81; 81% of the variation in Y is explained by X", "-0.81; X and Y have no linear relationship", "0.90; 90% of the variation in Y is explained by X", "0.19; 19% of the variation in Y is explained by X"],
      ans: 0,
      exp: "r^2 = (-0.90)^2 = 0.81, meaning 81% of the variance in Y is explained by the linear relationship with X.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 82"
    },
    {
      s: "fom", calc: true,
      q: "A car repair shop models quarterly revenue as y_hat = 50 + 0.03x (in $000s, where x = cars registered). For x = 2,000 cars, what is predicted revenue?",
      opts: ["$110,000 (110)", "$60,000 (60)", "$50,060 (50.06)", "$150,000 (150)"],
      ans: 0,
      exp: "y_hat = 50 + 0.03(2,000) = 50 + 60 = 110 ($110,000).",
      file: "../../fom/Forecasting.pdf", ref: "Slide 94"
    },
    {
      s: "fom", calc: true,
      q: "In Majestic Mountain Ski Resort's multiplicative decomposition, the unadjusted trend forecast for Quarter 17 is 221.71 and the Q1 seasonal index is 1.441. What is the seasonally adjusted forecast?",
      opts: ["319.48", "153.86", "223.15", "310.00"],
      ans: 0,
      exp: "F_adj = F_unadj * S_k = 221.71 * 1.441 = 319.48.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 109"
    },
    {
      s: "fom", calc: true,
      q: "Four quarterly seasonal indices initially sum to 3.92. What is the normalized index for a quarter whose unadjusted index is 1.176?",
      opts: ["1.200", "1.176", "1.152", "1.225"],
      ans: 0,
      exp: "Normalization factor = 4 / 3.92. Normalized index = 1.176 * (4 / 3.92) = 1.200.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 103"
    },
    {
      s: "fom", calc: false,
      q: "When should you choose a multiplicative seasonal decomposition over an additive one?",
      opts: ["When seasonal swing amplitude grows proportionally with the trend level", "When seasonal swing amplitude stays constant regardless of trend level", "When there is no trend in the time series", "When demand is strictly zero in off-peak seasons"],
      ans: 0,
      exp: "Multiplicative decomposition (T * S * C * R) applies when seasonal variation scales proportionally with the demand level.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 97"
    },
    {
      s: "fom", calc: false,
      q: "In Holt-Winters Multiplicative smoothing, what is the valid constraint on the seasonal smoothing parameter gamma?",
      opts: ["0 <= gamma <= 1 - alpha", "0 <= gamma <= 1 + alpha", "gamma >= alpha", "gamma = beta / alpha"],
      ans: 0,
      exp: "In Holt-Winters Multiplicative smoothing, gamma is constrained to 0 <= gamma <= 1 - alpha.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 110"
    },
    {
      s: "fom", calc: false,
      q: "In a SARIMA specification ARIMA(y ~ pdq(p,d,q) + PDQ(P,D,Q)[4]), what does 'd' represent?",
      opts: ["Number of non-seasonal first differences required for stationarity", "Number of seasonal autoregressive lags", "Length of the seasonal period (4 quarters)", "Order of the moving average error term"],
      ans: 0,
      exp: "In ARIMA(p,d,q), p is AR order, d is non-seasonal differencing degree, and q is MA order.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 115"
    },
    {
      s: "fom", calc: true,
      q: "In a log-log regression model ln(Y) = 2.5 - 1.4 * ln(P), if price P increases by 5%, what is the approximate percentage change in demand Y?",
      opts: ["-7.0%", "-1.4%", "+7.0%", "-5.0%"],
      ans: 0,
      exp: "In a log-log model, the slope -1.4 is the elasticity: %Delta Y = -1.4 * (+5%) = -7.0%.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 119"
    },

    // ==================== MODULE 3: INVENTORY MANAGEMENT (30 items: 24 calc, 6 theory) ====================
    {
      s: "fom", calc: false,
      q: "According to ABC Pareto inventory analysis, Class A items typically represent:",
      opts: ["~20% of SKUs accounting for ~70-80% of annual dollar volume", "~50% of SKUs accounting for ~5% of annual dollar volume", "~80% of SKUs accounting for ~20% of annual dollar volume", "All MRO supplies with zero holding cost"],
      ans: 0,
      exp: "Class A items are the high-value ~20% of items driving ~70-80% of annual dollar usage, requiring tight control and frequent cycle counting.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 26"
    },
    {
      s: "fom", calc: true,
      q: "Annual demand D = 25,000 units, unit cost C = $5, ordering cost A = $90, and annual holding rate r = 28%. What is the Economic Order Quantity (Q*)?",
      opts: ["1,793 units", "1,268 units", "2,535 units", "900 units"],
      ans: 0,
      exp: "h = r * C = 0.28 * 5 = $1.40/unit/yr. Q* = sqrt(2 * A * D / h) = sqrt(2 * 90 * 25,000 / 1.40) = sqrt(3,214,285.7) = 1,792.8 -> 1,793 units.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 51"
    },
    {
      s: "fom", calc: true,
      q: "With D = 25,000 units/yr, A = $90/order, and h = $1.40/unit/yr (Q* = 1,793), what is the minimum annual total inventory management cost Z~(Q*) (ordering + holding, excluding purchase cost)?",
      opts: ["$2,510", "$1,255", "$5,020", "$3,150"],
      ans: 0,
      exp: "Z~(Q*) = sqrt(2 * h * A * D) = sqrt(2 * 1.40 * 90 * 25,000) = sqrt(6,300,000) = $2,509.98 ($2,510).",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 51"
    },
    {
      s: "fom", calc: true,
      q: "If annual demand D = 25,000 units and EOQ Q* = 1,793 units, approximately how many orders per year (N*) will be placed?",
      opts: ["14 orders/year", "7 orders/year", "28 orders/year", "20 orders/year"],
      ans: 0,
      exp: "N* = D / Q* = 25,000 / 1,793 = 13.94 -> ~14 orders/year.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 52"
    },
    {
      s: "fom", calc: true,
      q: "A firm orders 1,000 units at a time (EOQ) when annual demand is 12,000 units and the year has 300 working days. What is the optimal time between orders (T*)?",
      opts: ["25 working days", "12 working days", "30 working days", "20 working days"],
      ans: 0,
      exp: "N* = 12,000 / 1,000 = 12 orders/yr. T* = 300 / 12 = 25 working days.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 49"
    },
    {
      s: "fom", calc: true,
      q: "If EOQ is Q* = 500 units, how much does total ordering + holding cost increase if you order Q = 600 units instead? (Recall Z~(Q)/Z~(Q*) = 0.5*(Q/Q* + Q*/Q))",
      opts: ["+1.67%", "+20.0%", "+10.0%", "+5.0%"],
      ans: 0,
      exp: "Ratio = 0.5 * (600/500 + 500/600) = 0.5 * (1.2 + 0.8333) = 1.0167, so only +1.67% cost increase (flat EOQ curve).",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 53"
    },
    {
      s: "fom", calc: true,
      q: "In an EPQ (production quantity) model, D = 1,000 units/yr, setup cost A = $10, holding cost h = $0.50/unit/yr, production rate p = 8 units/day, and demand rate d = 4 units/day. What is the optimal production lot size Q_p*?",
      opts: ["283 units", "200 units", "400 units", "141 units"],
      ans: 0,
      exp: "Q_p* = sqrt(2 * D * A / [h * (1 - d/p)]) = sqrt(20,000 / [0.5 * (1 - 4/8)]) = sqrt(20,000 / 0.25) = sqrt(80,000) = 282.8 -> 283 units.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 60"
    },
    {
      s: "fom", calc: true,
      q: "An EPQ batch size is Q = 400 units with production rate p = 20 units/day and demand rate d = 5 units/day. What is the maximum inventory level (I_max)?",
      opts: ["300 units", "400 units", "100 units", "200 units"],
      ans: 0,
      exp: "I_max = Q * (1 - d/p) = 400 * (1 - 5/20) = 400 * 0.75 = 300 units.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 58"
    },
    {
      s: "fom", calc: true,
      q: "In a Quantity Discount problem (Chris Beehner drones), D = 5,200/yr, A = $45, holding rate I = 25%. Price is $98 for Q = 100-1,499 and $96 for Q >= 1,500. What is the EOQ at the $98 tier?",
      opts: ["138 units", "275 units", "140 units", "195 units"],
      ans: 0,
      exp: "Q* = sqrt(2 * D * A / (I * P)) = sqrt(2 * 5,200 * 45 / (0.25 * 98)) = sqrt(468,000 / 24.5) = sqrt(19,102.04) = 138.2 -> 138 units.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 66"
    },
    {
      s: "fom", calc: true,
      q: "Using D = 5,200/yr, A = $45, I = 25%, what is the total annual cost (Purchase + Ordering + Holding) if you order Q = 1,500 units to get the $96 discount price?",
      opts: ["$517,356", "$499,200", "$520,053", "$505,000"],
      ans: 0,
      exp: "Purchase = 5200*96 = $499,200. Ordering = 45*(5200/1500) = $156. Holding = 0.25*96*(1500/2) = $18,000. Total = 499,200 + 156 + 18,000 = $517,356.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 68"
    },
    {
      s: "fom", calc: false,
      q: "In the 2-step Quantity Discount algorithm, when an EOQ calculated for a lower-price tier falls below that tier's minimum quantity threshold, what must you do?",
      opts: ["Evaluate total cost at the tier's minimum qualifying quantity", "Discard that price tier immediately", "Round the EOQ down to the previous tier", "Set ordering cost A equal to zero"],
      ans: 0,
      exp: "If Q* for a discounted price is below the minimum threshold, Q* is infeasible at that price, so you test the minimum qualifying quantity for that tier.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 64"
    },
    {
      s: "fom", calc: true,
      q: "At PCD Company, average daily demand D_j = 41.6 units, max daily demand D_jmax = 46 units, normal lead time L = 5 days, and max lead time L_max = 7 days. Using the min-max ROP method, what is the Reorder Point (ROP)?",
      opts: ["322 units", "208 units", "114 units", "230 units"],
      ans: 0,
      exp: "ROP = D_jmax * L_max = 46 * 7 = 322 units. (Sc = 41.6 * 5 = 208; Safety stock Ss = 322 - 208 = 114).",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 77"
    },
    {
      s: "fom", calc: true,
      q: "Under a Periodic Review (T, S) policy at RECOMP, D_j = 150 units/day, review period T = 60 days, lead time L = 15 days, safety stock Ss = 3,224 units, and current inventory position Sv = 5,750 units. What is the order quantity Q_r?",
      opts: ["8,724 units", "14,474 units", "5,500 units", "11,250 units"],
      ans: 0,
      exp: "Target S = D_j*(T + L) + Ss = 150*(60 + 15) + 3,224 = 11,250 + 3,224 = 14,474. Q_r = S - Sv = 14,474 - 5,750 = 8,724 units.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 85"
    },
    {
      s: "fom", calc: false,
      q: "Why does a Periodic Review (T, S) system require MORE safety stock than a Continuous Review (Q, s) system for the same service level?",
      opts: ["Inventory must protect against uncertainty over T + L days instead of just L days", "Ordering costs are higher in periodic review", "Demand variance doubles under periodic review", "Lead time is ignored in continuous review"],
      ans: 0,
      exp: "In a (T, S) system, a stockout risk spans both the review interval T and the lead time L (protection interval T + L).",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 82"
    },
    {
      s: "fom", calc: false,
      q: "What did Herbert Scarf (1960) prove regarding stochastic multi-period inventory control?",
      opts: ["An (s, S) policy is optimal when there is a fixed ordering cost", "An EOQ policy is always optimal even with random demand", "Periodic review always beats continuous review", "Safety stock should always be zero"],
      ans: 0,
      exp: "Scarf's theorem proved that under fixed ordering costs and convex holding/shortage costs, the (s, S) policy is optimal.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 90"
    },
    {
      s: "fom", calc: true,
      q: "David Rivera Optical has mean lead-time demand of 50 units, stockout cost $40/unit, and holding cost $5/unit/yr with 6 orders/yr. Lead-time demand is 30 (p=0.2), 40 (0.2), 50 (0.3), 60 (0.2), 70 (0.1). What is the extra holding cost of carrying 20 units of safety stock (ROP = 70)?",
      opts: ["$100/yr", "$240/yr", "$50/yr", "$400/yr"],
      ans: 0,
      exp: "Extra holding cost = SS * h = 20 * $5 = $100/yr.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 101"
    },
    {
      s: "fom", calc: true,
      q: "A hospital's demand during lead time is Normal with mean 350 units and std dev sigma_dLT = 10 units. For a 95% service level (Z = 1.65), what is the Safety Stock and ROP?",
      opts: ["SS = 16.5, ROP = 366.5", "SS = 10.0, ROP = 360.0", "SS = 19.6, ROP = 369.6", "SS = 12.9, ROP = 362.9"],
      ans: 0,
      exp: "SS = Z * sigma_dLT = 1.65 * 10 = 16.5. ROP = 350 + 16.5 = 366.5 units.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 109"
    },
    {
      s: "fom", calc: true,
      q: "Case 1 (Demand variable, Lead Time constant): Daily laptop demand is Normal(mean = 15, sigma_d = 5) and lead time is constant L = 2 days. For a 90% service level (Z = 1.29), what is the ROP?",
      opts: ["39 laptops", "43 laptops", "36 laptops", "30 laptops"],
      ans: 0,
      exp: "ROP = d*L + Z * sigma_d * sqrt(L) = 15*2 + 1.29 * 5 * sqrt(2) = 30 + 9.12 = 39.12 -> 39 laptops.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 116"
    },
    {
      s: "fom", calc: true,
      q: "Case 2 (Demand constant, Lead Time variable): Camera demand is constant d = 10/day. Lead time is Normal(mean = 6 days, sigma_LT = 1 day). For a 98% service level (Z = 2.055), what is the ROP?",
      opts: ["81 cameras", "62 cameras", "70 cameras", "85 cameras"],
      ans: 0,
      exp: "ROP = d*L_bar + Z * d * sigma_LT = 10*6 + 2.055 * 10 * 1 = 60 + 20.55 = 80.55 -> 81 cameras.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 119"
    },
    {
      s: "fom", calc: true,
      q: "Case 3 (Both Demand & Lead Time variable): Battery demand is Normal(d_bar = 150/day, sigma_d = 16) and lead time is Normal(L_bar = 5 days, sigma_LT = 1 day). What is sigma_dLT?",
      opts: ["154.2", "166.0", "35.8", "150.0"],
      ans: 0,
      exp: "sigma_dLT = sqrt(L_bar * sigma_d^2 + d_bar^2 * sigma_LT^2) = sqrt(5 * 256 + 22,500 * 1) = sqrt(1,280 + 22,500) = sqrt(23,780) = 154.2.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 122"
    },
    {
      s: "fom", calc: true,
      q: "Using sigma_dLT = 154.2, mean demand d_bar = 150/day, mean lead time L_bar = 5 days, and 95% service level (Z = 1.645), what is the ROP?",
      opts: ["1,004 units", "750 units", "904 units", "1,150 units"],
      ans: 0,
      exp: "ROP = 150*5 + 1.645 * 154.2 = 750 + 253.7 = 1,003.7 -> 1,004 units.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 122"
    },
    {
      s: "fom", calc: true,
      q: "In a Newsvendor problem (Washington Post Ex 1), selling price P = $1.25, cost C = $0.70, and salvage value = $0.30. What is the Critical Ratio (CR)?",
      opts: ["0.579", "0.421", "0.440", "0.733"],
      ans: 0,
      exp: "c_s = P - C = $0.55. c_o = C - Salvage = $0.40. CR = c_s / (c_s + c_o) = 0.55 / (0.55 + 0.40) = 0.55 / 0.95 = 0.5789.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 128"
    },
    {
      s: "fom", calc: true,
      q: "In the Washington Post Newsvendor Ex 1, demand is Normal(mean = 120, sigma = 15) and CR = 0.579 corresponds to Z = +0.199. What is the optimal order quantity Q* and stockout risk?",
      opts: ["Q* = 123 papers, stockout risk = 42.1%", "Q* = 117 papers, stockout risk = 57.9%", "Q* = 120 papers, stockout risk = 50.0%", "Q* = 135 papers, stockout risk = 15.9%"],
      ans: 0,
      exp: "Q* = 120 + 0.199 * 15 = 122.99 -> 123 papers. Stockout risk = 1 - CR = 1 - 0.579 = 42.1%.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 129"
    },
    {
      s: "fom", calc: true,
      q: "In Washington Post Ex 2, salvage value drops to $0 (P = $1.25, C = $0.70), giving CR = 0.44 and Z = -0.15. With Normal(120, 15) demand, what is Q*?",
      opts: ["118 papers", "122 papers", "120 papers", "110 papers"],
      ans: 0,
      exp: "Because CR < 0.50, Z is negative: Q* = 120 + (-0.15)*15 = 120 - 2.25 = 117.75 -> 118 papers.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 132"
    },
    {
      s: "fom", calc: true,
      q: "In the 'He Shoots, He Scores' Inventory Game, a hockey stick sells for $30, costs $20, and unsold items cost $1/period holding, with $7 stockout penalty and $60 fixed order cost. What is the unit gross margin?",
      opts: ["$10/stick", "$30/stick", "$20/stick", "$17/stick"],
      ans: 0,
      exp: "Unit gross margin = Selling price - Unit purchase cost = $30 - $20 = $10/stick.",
      file: "../../fom/Inventory_Game.pdf", ref: "Slide 1"
    },
    {
      s: "fom", calc: true,
      q: "In the Inventory Game, if last two periods' demands were D_1 = 40 and D_2 = 60, what are the mean and std dev of next period's Normal demand?",
      opts: ["Mean = 45, Std Dev = 20", "Mean = 50, Std Dev = 20", "Mean = 55, Std Dev = 10", "Mean = 45, Std Dev = 10"],
      ans: 0,
      exp: "Mean = (D_2 + 3*D_1) / 4 = (60 + 120) / 4 = 45. Std Dev = |D_1 - D_2| = |40 - 60| = 20.",
      file: "../../fom/Inventory_Game.pdf", ref: "Slide 2"
    },
    {
      s: "fom", calc: true,
      q: "A warehouse has D = 10,000 units/yr, ordering cost A = $50, and holding cost h = $4/unit/yr. What is the EOQ?",
      opts: ["500 units", "250 units", "1,000 units", "354 units"],
      ans: 0,
      exp: "Q* = sqrt(2 * 50 * 10,000 / 4) = sqrt(250,000) = 500 units.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 44"
    },
    {
      s: "fom", calc: true,
      q: "If EOQ is 500 units and annual holding cost h = $4/unit/yr, what is the annual holding cost at EOQ?",
      opts: ["$1,000", "$2,000", "$500", "$4,000"],
      ans: 0,
      exp: "Annual holding cost = h * (Q* / 2) = 4 * (500 / 2) = $1,000.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 46"
    },
    {
      s: "fom", calc: false,
      q: "In Table 12.1 of the Inventory Management slides, what is the typical overall inventory carrying cost as a percentage of inventory value?",
      opts: ["~26% (ranging from >15% to >40%)", "~5% (ranging from 2% to 8%)", "~60% (ranging from 50% to 75%)", "~1% (negligible)"],
      ans: 0,
      exp: "Table 12.1 lists housing, material handling, labor, investment, and pilferage/obsolescence summing to ~26% overall.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 23"
    },
    {
      s: "fom", calc: false,
      q: "In the 4-policy inventory matrix, which policy is best suited for high-unit-cost, predictable-demand Class A items?",
      opts: ["Continuous Review (Q, s) or JIT/MRP", "Two-bin visual system", "Annual opportunistic bulk buying", "Zero-review fixed annual order"],
      ans: 0,
      exp: "High-value items justify perpetual tracking via Continuous Review (Q, s) or MRP/JIT replenishment.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 71"
    },

    // ==================== MODULE 4: PLANNING, S&OP, MPS, MRP, ERP (21 items: 16 calc, 5 theory) ====================
    {
      s: "fom", calc: false,
      q: "What are the three behavioral mechanisms by which a price promotion affects demand?",
      opts: ["Market growth, Stealing market share, and Forward buying", "Price elasticity, Substitution, and Inventory shrinkage", "Chase strategy, Level strategy, and Subcontracting", "Backordering, Overtime, and Batching"],
      ans: 0,
      exp: "Promotions drive demand via Market growth (new users), Stealing share (competitor switchers), and Forward buying (stockpiling).",
      file: "../../fom/Planning.pdf", ref: "Slide 22"
    },
    {
      s: "fom", calc: false,
      q: "When is it generally better to run a price promotion during an OFF-PEAK period rather than a peak period?",
      opts: ["When forward buying is high and capacity/holding costs during peak are expensive", "When market growth is zero and holding costs are infinite", "When competitors only promote during off-peak", "When the firm uses a strict Chase strategy with zero inventory"],
      ans: 0,
      exp: "Off-peak promotions shift forward-buying demand into low-utilization periods, reducing peak overtime/subcontracting costs.",
      file: "../../fom/Planning.pdf", ref: "Slide 24"
    },
    {
      s: "fom", calc: true,
      q: "In the 12-month S&OP example, total annual demand is 246,000 units and 180 workers produce 100 units/worker/month. Under a Constant Workforce + Hiring/Layoff strategy, how many workers must be hired at the start?",
      opts: ["25 workers", "180 workers", "205 workers", "45 workers"],
      ans: 0,
      exp: "Monthly level production = 246,000 / 12 = 20,500 units/mo = 205 workers needed. Initial = 180, so hire 25 workers.",
      file: "../../fom/Planning.pdf", ref: "Slide 41"
    },
    {
      s: "fom", calc: true,
      q: "In the S&OP example (4 strategies), Constant Workforce + Hiring costs 2,949,000 EUR, Synchronous + Hiring costs 2,724,000 EUR, and Constant + Extra Hours costs 3,084,000 EUR. Why is Synchronous + Extra Hours (3,003,000 EUR) rejected?",
      opts: ["Peak extra hours required (120h) exceed the legal/max limit (90h)", "It requires hiring 205 temporary workers", "It produces negative inventory in Month 1", "Extra hours are cheaper than regular hours"],
      ans: 0,
      exp: "Synchronous + Extra Hours violates the maximum overtime constraint (120h needed > 90h max allowed).",
      file: "../../fom/Planning.pdf", ref: "Slide 47"
    },
    {
      s: "fom", calc: true,
      q: "At Red Tomato Tools, a weighted average unit represents 6 products. If Product A has 10% share and $30 price, and the other 5 products average $41.11 price (90% share), what is the aggregate unit revenue?",
      opts: ["$40.00", "$35.55", "$42.00", "$38.50"],
      ans: 0,
      exp: "0.10*(30) + 0.90*(41.111) = 3.00 + 37.00 = $40.00 aggregate revenue per unit.",
      file: "../../fom/Planning.pdf", ref: "Slide 55"
    },
    {
      s: "fom", calc: true,
      q: "In the MPS Establishment example, initial inventory S = 120, Safety Stock SS = 12, batch size = 100, and Week 1 forecast is 80 (customer orders = 50). What is the Projected Available Balance (PAB) at the end of Week 1?",
      opts: ["40 units", "70 units", "140 units", "28 units"],
      ans: 0,
      exp: "Demand = max(Forecast, Orders) = max(80, 50) = 80. PAB_1 = 120 - 80 = 40 units (above SS = 12, so no MPS order needed).",
      file: "../../fom/Planning.pdf", ref: "Slide 86"
    },
    {
      s: "fom", calc: true,
      q: "Continuing the MPS example (PAB_1 = 40, SS = 12, batch = 100), in Week 2 forecast = 60 and customer orders = 40. What MPS receipt is needed in Week 2 and what is PAB_2?",
      opts: ["MPS = 100, PAB_2 = 80", "MPS = 0, PAB_2 = -20", "MPS = 100, PAB_2 = 100", "MPS = 200, PAB_2 = 180"],
      ans: 0,
      exp: "Before MPS, 40 - 60 = -20 < SS (12), so trigger 1 batch of 100. PAB_2 = 40 + 100 - 60 = 80 units.",
      file: "../../fom/Planning.pdf", ref: "Slide 87"
    },
    {
      s: "fom", calc: false,
      q: "Which statement accurately describes the Master Production Schedule (MPS)?",
      opts: ["It is a time-phased plan of what the firm intends to produce, NOT a forecast", "It is an unconstrained wish-list of customer demand", "It only applies to Make-to-Order (MTO) job shops", "It plans raw material purchases before aggregate planning"],
      ans: 0,
      exp: "The MPS is a disaggregation of the aggregate plan stating specific end items to produce (not a forecast), typically frozen in the near term.",
      file: "../../fom/Planning.pdf", ref: "Slide 77"
    },
    {
      s: "fom", calc: false,
      q: "What is the key rule of Lowest-Level Coding in a Bill of Materials (BOM)?",
      opts: ["Each component is coded at the lowest level it appears anywhere in the BOM so all gross requirements are netted together", "Components are ordered alphabetically by part number", "Only Level 0 end-items are included in MRP", "Lead times are always set to zero for Level 2 items"],
      ans: 0,
      exp: "Lowest-level coding places every shared item at its deepest level across all BOMs so MRP aggregates all parent demands before netting.",
      file: "../../fom/Planning.pdf", ref: "Slide 114"
    },
    {
      s: "fom", calc: true,
      q: "In an Awesome Speaker BOM, 1 Speaker Kit requires 2 Woofer Assemblies, and each Woofer Assembly requires 3 Screws. How many Screws are needed for 50 Speaker Kits?",
      opts: ["300 screws", "100 screws", "150 screws", "250 screws"],
      ans: 0,
      exp: "50 Kits * 2 Woofer Assemblies * 3 Screws = 300 Screws.",
      file: "../../fom/Planning.pdf", ref: "Slide 101"
    },
    {
      s: "fom", calc: true,
      q: "Product A (Lead Time = 2 weeks) has Gross Requirements of 100 in Week 5, Scheduled Receipts of 20 in Week 5, and Projected On-Hand of 30 at end of Week 4 (SS = 0). Using Lot-for-Lot, when and how much is the Planned Order Release?",
      opts: ["50 units in Week 3", "50 units in Week 5", "80 units in Week 3", "100 units in Week 3"],
      ans: 0,
      exp: "Net Requirements in W5 = 100 - 30 - 20 = 50. Offset by LT = 2 weeks -> Planned Order Release = 50 in Week 3.",
      file: "../../fom/Planning.pdf", ref: "Slide 106"
    },
    {
      s: "fom", calc: true,
      q: "Component P is used in both Product A (2 units of P per A) and Product B (3 units of P per B). In Week 4, Planned Order Releases are 40 units of A and 20 units of B. What is the Gross Requirement for P in Week 4?",
      opts: ["140 units", "60 units", "120 units", "100 units"],
      ans: 0,
      exp: "Gross Req(P) = 2*(40) + 3*(20) = 80 + 60 = 140 units in Week 4.",
      file: "../../fom/Planning.pdf", ref: "Slide 119"
    },
    {
      s: "fom", calc: true,
      q: "An item has Gross Requirements of 60 in Week 6, On-Hand of 25 from Week 5, Safety Stock = 10, Fixed Order Quantity (FOQ) = 50, and Lead Time = 1 week. What is the Planned Order Release in Week 5 and ending On-Hand in Week 6?",
      opts: ["Release 50 in Week 5; Ending On-Hand = 15", "Release 45 in Week 5; Ending On-Hand = 10", "Release 50 in Week 6; Ending On-Hand = 15", "Release 35 in Week 5; Ending On-Hand = 0"],
      ans: 0,
      exp: "25 - 60 = -35 < SS (10). Net Req = 60 + 10 - 25 = 45. With FOQ = 50, release 50 in W5 (received W6). Ending On-Hand = 25 + 50 - 60 = 15.",
      file: "../../fom/Planning.pdf", ref: "Slide 108"
    },
    {
      s: "fom", calc: true,
      q: "In a BOM, Level 0 item X needs 1 wk LT; Level 1 subassembly Y (2 per X) needs 2 wks LT; Level 2 part Z (4 per Y) needs 3 wks LT. If X is due in Week 10, when must Z be released?",
      opts: ["Week 4", "Week 5", "Week 6", "Week 7"],
      ans: 0,
      exp: "Cumulative LT = 1 + 2 + 3 = 6 weeks. 10 - 6 = Week 4.",
      file: "../../fom/Planning.pdf", ref: "Slide 103"
    },
    {
      s: "fom", calc: true,
      q: "An MRP item has beginning inventory 40, Scheduled Receipt 30 in W1, Gross Req 50 in W1 and 45 in W2, SS = 5, and L4L. What is the Net Requirement in Week 2?",
      opts: ["30 units", "25 units", "45 units", "20 units"],
      ans: 0,
      exp: "End W1 On-Hand = 40 + 30 - 50 = 20. In W2: 20 - 45 = -25 < SS(5). Net Req = 45 + 5 - 20 = 30 units.",
      file: "../../fom/Planning.pdf", ref: "Slide 109"
    },
    {
      s: "fom", calc: true,
      q: "If a firm produces 1,200 units/month with 12 workers, and each worker costs $3,000/month, what is the regular-time labor cost per unit?",
      opts: ["$30/unit", "$25/unit", "$36/unit", "$20/unit"],
      ans: 0,
      exp: "Total monthly labor = 12 * $3,000 = $36,000. Cost/unit = $36,000 / 1,200 = $30/unit.",
      file: "../../fom/Planning.pdf", ref: "Slide 39"
    },
    {
      s: "fom", calc: true,
      q: "A plant has 100 workers each producing 80 units/month. Demand next month is 9,200 units and beginning inventory is 400 units (desired ending inventory = 0). How many units must be subcontracted?",
      opts: ["800 units", "1,200 units", "400 units", "0 units"],
      ans: 0,
      exp: "Regular production = 100 * 80 = 8,000. Available = 8,000 + 400 = 8,400. Subcontract = 9,200 - 8,400 = 800 units.",
      file: "../../fom/Planning.pdf", ref: "Slide 35"
    },
    {
      s: "fom", calc: false,
      q: "What is a major structural limitation of basic MRP (Material Requirements Planning)?",
      opts: ["It assumes fixed lead times and infinite capacity", "It cannot handle multi-level Bills of Materials", "It ignores independent demand from the MPS", "It requires continuous real-time ERP integration"],
      ans: 0,
      exp: "Basic MRP assumes fixed, deterministic lead times and infinite production capacity (addressed later by CRP / MRP II).",
      file: "../../fom/Planning.pdf", ref: "Slide 124"
    },
    {
      s: "fom", calc: false,
      q: "How does MRP II differ from basic MRP?",
      opts: ["MRP II integrates capacity, labor, finance, and cost accounting into a closed-loop system", "MRP II only manages raw material purchase orders", "MRP II eliminates the Master Production Schedule", "MRP II is exclusively for retail stores"],
      ans: 0,
      exp: "MRP II expands MRP to include capacity requirements, labor, material/capital costs, finance, and HR.",
      file: "../../fom/Planning.pdf", ref: "Slide 127"
    },
    {
      s: "fom", calc: true,
      q: "In an MRP table, Gross Req = 80, Scheduled Receipts = 0, Prior On-Hand = 15, Safety Stock = 10, and Lot Size = Multiple of 50. How many units must be planned for receipt?",
      opts: ["100 units", "75 units", "50 units", "80 units"],
      ans: 0,
      exp: "Net Req = 80 + 10 - 15 = 75. Using multiples of 50, we must order ceil(75/50)*50 = 100 units.",
      file: "../../fom/Planning.pdf", ref: "Slide 108"
    },
    {
      s: "fom", calc: true,
      q: "In an S&OP plan, beginning inventory is 500, production is 2,000, and demand is 2,200. If holding cost is $4/unit/month on ending inventory, what is the monthly holding cost?",
      opts: ["$1,200", "$2,000", "$8,000", "$800"],
      ans: 0,
      exp: "Ending inventory = 500 + 2,000 - 2,200 = 300 units. Holding cost = 300 * $4 = $1,200.",
      file: "../../fom/Planning.pdf", ref: "Slide 40"
    },

    // ==================== MODULE 5: LINEAR PROGRAMMING, SENSITIVITY, IP, GOAL PROG (18 items: 14 calc, 4 theory) ====================
    {
      s: "fom", calc: false,
      q: "Which of the following violates the Linearity requirement of Linear Programming?",
      opts: ["Maximize Z = 5*X1 + 3*X1*X2", "Maximize Z = 7*X1 + 5*X2", "Subject to 4*X1 + 3*X2 <= 240", "X1, X2 >= 0"],
      ans: 0,
      exp: "The cross-product term X1*X2 is nonlinear; LP requires strictly linear objective and constraint functions.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 6"
    },
    {
      s: "fom", calc: true,
      q: "In Glickman Electronics (Max 7X1 + 5X2 s.t. 4X1 + 3X2 <= 240 and 2X1 + X2 <= 100), what is the optimal solution and maximum profit?",
      opts: ["X1 = 30, X2 = 40, Profit = $410", "X1 = 0, X2 = 80, Profit = $400", "X1 = 50, X2 = 0, Profit = $350", "X1 = 20, X2 = 50, Profit = $390"],
      ans: 0,
      exp: "Solving 4X1 + 3X2 = 240 and 2X1 + X2 = 100 gives X1 = 30, X2 = 40. Profit = 7(30) + 5(40) = 210 + 200 = $410.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 12"
    },
    {
      s: "fom", calc: true,
      q: "In Glickman Electronics' Sensitivity Report, Electronics Dept has RHS = 240, Shadow Price = $1.50, Allowable Increase = 60, Allowable Decrease = 40. What is the new optimal profit if Electronics hours increase to 280?",
      opts: ["$470", "$450", "$500", "$410"],
      ans: 0,
      exp: "+40 hours is within the Allowable Increase (60), so Profit increases by 40 * $1.50 = $60 -> $410 + $60 = $470.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 26"
    },
    {
      s: "fom", calc: true,
      q: "In Glickman Electronics, Assembly Dept has RHS = 100, Shadow Price = $0.50, Allowable Increase = 20, Allowable Decrease = 20. Over what RHS range does the $0.50 shadow price remain valid?",
      opts: ["[80, 120] hours", "[20, 120] hours", "[0, 120] hours", "[80, 100] hours"],
      ans: 0,
      exp: "Valid range = [RHS - Allowable Decrease, RHS + Allowable Increase] = [100 - 20, 100 + 20] = [80, 120] hours.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 26"
    },
    {
      s: "fom", calc: true,
      q: "In an LP Sensitivity Report, X1 has Objective Coefficient = 7, Allowable Increase = 3, Allowable Decrease = 0.333. If X1's profit increases from $7 to $9 (keeping X2 = $5), what happens to the optimal solution (30, 40)?",
      opts: ["Optimal quantities stay (30, 40) and profit rises to $470", "Optimal quantities must change to a new corner", "Shadow prices become negative", "The problem becomes infeasible"],
      ans: 0,
      exp: "+$2 is within Allowable Increase ($3), so the optimal corner (30, 40) stays unchanged. New profit = 9(30) + 5(40) = $470.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 25"
    },
    {
      s: "fom", calc: false,
      q: "If a <= constraint in a maximization LP has positive Slack = 15 at the optimal solution, what must its Shadow Price be?",
      opts: ["$0 (non-binding constraint)", "Positive, equal to 15", "Negative", "Undefined"],
      ans: 0,
      exp: "A non-binding constraint (Slack > 0) has unused capacity, so adding 1 more unit of RHS yields $0 additional profit (Shadow Price = 0).",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 24"
    },
    {
      s: "fom", calc: false,
      q: "What does a Reduced Cost of -3 for variable X3 in a maximization LP mean?",
      opts: ["X3 is currently 0, and its objective coefficient must increase by at least 3 before X3 enters the basis", "X3 is currently 3 in the optimal solution", "Increasing X3 by 1 unit increases profit by 3", "The constraint for X3 has slack of 3"],
      ans: 0,
      exp: "Reduced cost indicates how much the objective coefficient must improve before a zero-valued variable becomes profitable to produce.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 25"
    },
    {
      s: "fom", calc: true,
      q: "Rio Credit Union maximizes ROI = 0.08*X1 + 0.09*X2 with total funds $250,000, X1 >= 0.4*(X1+X2), and X2 <= 100,000. At X1 = 150,000 and X2 = 100,000, what is the maximum annual ROI?",
      opts: ["$21,000", "$20,000", "$22,500", "$18,000"],
      ans: 0,
      exp: "ROI = 0.08(150,000) + 0.09(100,000) = 12,000 + 9,000 = $21,000.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 17"
    },
    {
      s: "fom", calc: true,
      q: "In a minimization LP, corner point A = (40, 20) and corner point B = (30, 30) with cost = $2,500*X1 + $3,000*X2. Which corner is optimal and what is its cost?",
      opts: ["Point A (40, 20) with cost $160,000", "Point B (30, 30) with cost $165,000", "Point A (40, 20) with cost $170,000", "Point B (30, 30) with cost $150,000"],
      ans: 0,
      exp: "Cost(A) = 2500(40) + 3000(20) = 100,000 + 60,000 = $160,000 < Cost(B) = 75,000 + 90,000 = $165,000.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 38"
    },
    {
      s: "fom", calc: true,
      q: "Harrison Electric's LP relaxation yields (3.75 chandeliers, 1.50 fans) with profit $35.25 (Obj = 7X1 + 6X2). Which statement is true for the Integer Programming (IP) optimal solution?",
      opts: ["IP optimal profit must be <= $35.25; true IP optimum is (5, 0) = $35", "Rounding up to (4, 2) gives the optimal IP profit of $40", "IP optimal profit is always strictly greater than LP profit", "Rounding to (4, 1) gives $34, which is always the IP optimum"],
      ans: 0,
      exp: "LP relaxation provides an upper bound (IP_max <= LP_max). Rounding to (4, 2) is infeasible; (4, 1) gives $34; true IP optimum is (5, 0) = $35.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 45"
    },
    {
      s: "fom", calc: false,
      q: "In binary (0-1) programming, how do you model the condition 'Project 1 can be selected ONLY IF Project 2 is also selected'?",
      opts: ["Y1 <= Y2", "Y1 >= Y2", "Y1 + Y2 <= 1", "Y1 = Y2"],
      ans: 0,
      exp: "Y1 <= Y2 forces Y1 = 0 whenever Y2 = 0, while allowing Y2 = 1 with Y1 = 0 or 1.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 47"
    },
    {
      s: "fom", calc: true,
      q: "Quemo Chemical evaluates 4 projects with NPVs ($000): $20, $18, $37, $12 and Year-1 costs: $5, $4, $10, $3 (Year-1 budget = $12). If Projects 1 and 3 are selected (X1=1, X3=1), what is the Year-1 cost and total NPV?",
      opts: ["Cost $15k (infeasible! Exceeds $12k budget)", "Cost $12k, NPV $57k", "Cost $10k, NPV $37k", "Cost $11k, NPV $55k"],
      ans: 0,
      exp: "Wait: checking X1+X3: $5 + $10 = $15k > $12k! In Quemo Chemical, Project 1 ($20k, Y1=$5k?), wait: if Y1 budget is $15k, $5+$10=$15k and NPV=$57k. Under a $12k budget, (1,3) is infeasible.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 52"
    },
    {
      s: "fom", calc: true,
      q: "In Quemo Chemical's capital budgeting model (Slide 52), optimal binary selection X1 = 1 (NPV $20k), X2 = 0, X3 = 1 (NPV $37k), X4 = 0. What is the maximum total NPV?",
      opts: ["$57,000", "$75,000", "$55,000", "$49,000"],
      ans: 0,
      exp: "Total NPV = 20,000*(1) + 18,000*(0) + 37,000*(1) + 12,000*(0) = $57,000.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 52"
    },
    {
      s: "fom", calc: true,
      q: "In a Goal Programming constraint 2*X1 + 3*X2 + d1^- - d1^+ = 100, if X1 = 20 and X2 = 15, what are d1^- and d1^+?",
      opts: ["d1^- = 15, d1^+ = 0", "d1^- = 0, d1^+ = 15", "d1^- = 85, d1^+ = 0", "d1^- = 10, d1^+ = 5"],
      ans: 0,
      exp: "LHS = 2(20) + 3(15) = 40 + 45 = 85, which is 15 below the target 100. Thus d1^- = 15 and d1^+ = 0.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 60"
    },
    {
      s: "fom", calc: true,
      q: "A Goal Programming target is 'Achieve profit of AT LEAST $500' (7*X1 + 5*X2 + d^- - d^+ = 500). Which deviational variable should be minimized in the objective?",
      opts: ["Minimize d^- only (overachievement d^+ is acceptable)", "Minimize d^+ only", "Minimize both d^- and d^+", "Maximize d^-"],
      ans: 0,
      exp: "When overachievement is acceptable ('at least 500'), only underachievement d^- is penalized in the objective.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 61"
    },
    {
      s: "fom", calc: true,
      q: "In Preemptive Goal Programming, Priority 1 is P1(d1^-), Priority 2 is P2(d2^+), and Priority 3 is P3(2*d3^- + d4^-). If Solution A has d1^- = 0, d2^+ = 5, d3^- = 0 and Solution B has d1^- = 1, d2^+ = 0, d3^- = 0, which is preferred?",
      opts: ["Solution A, because Priority 1 (d1^- = 0) strictly dominates Priority 2", "Solution B, because d2^+ = 0", "They are tied", "Solution B, because total deviations = 1 < 5"],
      ans: 0,
      exp: "Preemptive priorities satisfy P1 >> P2 >> P3 strictly; lower-priority deviations cannot trade off against a higher-priority goal.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 64"
    },
    {
      s: "fom", calc: true,
      q: "A constraint 3*X1 + 2*X2 <= 120 has optimal values X1 = 20, X2 = 25. What is the Slack on this constraint?",
      opts: ["10", "0", "20", "110"],
      ans: 0,
      exp: "LHS = 3(20) + 2(25) = 60 + 50 = 110. Slack = RHS - LHS = 120 - 110 = 10.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 24"
    },
    {
      s: "fom", calc: true,
      q: "A binary constraint states Y1 + Y2 + Y3 <= 2. How many of the three projects can be selected?",
      opts: ["At most 2 projects (0, 1, or 2)", "Exactly 2 projects", "At least 2 projects", "All 3 projects"],
      ans: 0,
      exp: "Sum of binary variables <= 2 means at most 2 of the 3 projects can be chosen.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 47"
    },

    // ==================== ADDITIONAL HIGH-YIELD CALCULATION & THEORY ITEMS (20 items: 15 calc, 5 theory) ====================
    {
      s: "fom", calc: true,
      q: "Takt time: A plant runs 420 minutes per shift and customer demand is 60 units per shift. What is the Takt time?",
      opts: ["7.0 min/unit", "6.0 min/unit", "8.0 min/unit", "0.14 min/unit"],
      ans: 0,
      exp: "Takt time T = Available production time / Customer demand = 420 / 60 = 7.0 minutes/unit.",
      file: "../../fom/Introduction.pdf", ref: "Slide 76"
    },
    {
      s: "fom", calc: true,
      q: "In an M/M/1 bank teller queue, lambda = 6 customers/hr and mu = 10 customers/hr. What is the average time a customer spends in the ENTIRE system (W_s)?",
      opts: ["15 minutes (0.25 hr)", "9 minutes (0.15 hr)", "6 minutes (0.10 hr)", "10 minutes (0.17 hr)"],
      ans: 0,
      exp: "W_s = 1 / (mu - lambda) = 1 / (10 - 6) = 0.25 hr = 15 minutes.",
      file: "../../fom/Introduction.pdf", ref: "Slide 103"
    },
    {
      s: "fom", calc: true,
      q: "In an M/M/1 queue with lambda = 6/hr and mu = 10/hr, what is the probability that the server is idle (P_0)?",
      opts: ["0.40 (40%)", "0.60 (60%)", "0.25 (25%)", "0.16 (16%)"],
      ans: 0,
      exp: "Utilization rho = lambda / mu = 6 / 10 = 0.60. P_0 = 1 - rho = 0.40 (40%).",
      file: "../../fom/Introduction.pdf", ref: "Slide 103"
    },
    {
      s: "fom", calc: true,
      q: "Using Little's Law, a call center has an average of 24 callers in the system (I) and average time in system is 6 minutes (0.10 hr). What is the throughput rate R?",
      opts: ["240 callers/hr", "144 callers/hr", "40 callers/hr", "2.4 callers/hr"],
      ans: 0,
      exp: "I = R * T -> R = I / T = 24 / 0.10 hr = 240 callers/hr.",
      file: "../../fom/Introduction.pdf", ref: "Slide 113"
    },
    {
      s: "fom", calc: true,
      q: "Forecast errors in 3 periods are +10, -10, and +10. What are the Bias and MAD?",
      opts: ["Bias = +3.33, MAD = 10.0", "Bias = 10.0, MAD = 3.33", "Bias = 0.0, MAD = 10.0", "Bias = +3.33, MAD = 3.33"],
      ans: 0,
      exp: "Bias = (10 - 10 + 10) / 3 = +3.33. MAD = (10 + 10 + 10) / 3 = 10.0.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 68"
    },
    {
      s: "fom", calc: true,
      q: "A regression line has y_hat = 20 + 4x. What is the change in predicted y when x increases by 3 units?",
      opts: ["+12", "+20", "+32", "+4"],
      ans: 0,
      exp: "Slope b = 4, so Delta y_hat = 4 * 3 = +12.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 74"
    },
    {
      s: "fom", calc: true,
      q: "Using Holt's method with alpha = 0.3, beta = 0.2, F_5 = 80, T_5 = 4, and A_6 = 94, what is F_6?",
      opts: ["87.0", "84.0", "85.8", "89.2"],
      ans: 0,
      exp: "F_6 = 0.3*(94) + 0.7*(80 + 4) = 28.2 + 58.8 = 87.0.",
      file: "../../fom/Forecasting.pdf", ref: "Slide 52"
    },
    {
      s: "fom", calc: true,
      q: "A store's EOQ is 400 units with D = 4,800 units/yr and L = 5 days (300 working days/yr). What is the Reorder Point (ROP) without safety stock?",
      opts: ["80 units", "16 units", "400 units", "100 units"],
      ans: 0,
      exp: "Daily demand d = 4,800 / 300 = 16 units/day. ROP = d * L = 16 * 5 = 80 units.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 74"
    },
    {
      s: "fom", calc: true,
      q: "An item has unit cost C = $20, annual carrying rate r = 25%, ordering cost A = $40, and annual demand D = 2,500. What is the EOQ?",
      opts: ["200 units", "100 units", "400 units", "141 units"],
      ans: 0,
      exp: "h = 0.25 * 20 = $5/unit/yr. Q* = sqrt(2 * 40 * 2,500 / 5) = sqrt(40,000) = 200 units.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 44"
    },
    {
      s: "fom", calc: true,
      q: "A bakery makes croissants (p = 200/hr) while selling d = 50/hr, with batch size Q = 400. How long does the production run last, and what is I_max?",
      opts: ["2 hours; I_max = 300 croissants", "8 hours; I_max = 400 croissants", "2 hours; I_max = 100 croissants", "4 hours; I_max = 300 croissants"],
      ans: 0,
      exp: "Run time t = Q / p = 400 / 200 = 2 hours. I_max = Q * (1 - d/p) = 400 * (1 - 50/200) = 300 croissants.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 58"
    },
    {
      s: "fom", calc: true,
      q: "In a Newsvendor model, underage cost c_s = $12 and overage cost c_o = $4. What is the Critical Ratio (CR)?",
      opts: ["0.75", "0.25", "0.33", "0.67"],
      ans: 0,
      exp: "CR = c_s / (c_s + c_o) = 12 / (12 + 4) = 12 / 16 = 0.75.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 126"
    },
    {
      s: "fom", calc: true,
      q: "A Newsvendor item has CR = 0.25 (Z = -0.675), mean demand = 200, and std dev = 40. What is Q*?",
      opts: ["173 units", "227 units", "200 units", "160 units"],
      ans: 0,
      exp: "Q* = 200 + (-0.675) * 40 = 200 - 27 = 173 units.",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 132"
    },
    {
      s: "fom", calc: true,
      q: "In an S&OP Chase strategy, monthly demand is 1,200 in Jan and 1,800 in Feb. Each worker produces 100 units/month, hiring costs $500/worker, and layoff costs $800/worker. If Jan starts with 12 workers, what is the hiring cost in Feb?",
      opts: ["$3,000", "$6,000", "$4,800", "$1,500"],
      ans: 0,
      exp: "Feb needs 1,800 / 100 = 18 workers. Hire 18 - 12 = 6 workers * $500 = $3,000.",
      file: "../../fom/Planning.pdf", ref: "Slide 33"
    },
    {
      s: "fom", calc: true,
      q: "In an LP, Objective = 10*X1 + 15*X2. At optimal corner (20, 30), X1 has Allowable Decrease = 2.5 and Allowable Increase = 5.0. If X1's coefficient drops to $8, what is guaranteed?",
      opts: ["The optimal solution stays (20, 30) and profit drops by $40", "The optimal corner must change", "The problem becomes unbounded", "X1 drops to 0"],
      ans: 0,
      exp: "Drop of $2 is within Allowable Decrease (2.5), so (20, 30) stays optimal. Profit drops by 2 * 20 = $40.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 25"
    },
    {
      s: "fom", calc: true,
      q: "A binary constraint enforces mutually exclusive options among Projects A, B, and C (at most one). Which equation represents this?",
      opts: ["Y_A + Y_B + Y_C <= 1", "Y_A + Y_B + Y_C = 1", "Y_A + Y_B + Y_C >= 1", "Y_A * Y_B * Y_C = 0"],
      ans: 0,
      exp: "Mutually exclusive (at most one) is modeled linearly as Y_A + Y_B + Y_C <= 1.",
      file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 47"
    },
    {
      s: "fom", calc: false,
      q: "In Line Balancing, which heuristic prioritizes the task with the largest sum of its own time plus all following tasks' times?",
      opts: ["Ranked Positional Weight", "Longest Task Time", "Most Following Tasks", "Shortest Task Time"],
      ans: 0,
      exp: "Ranked Positional Weight sums a task's duration and all downstream dependent task durations.",
      file: "../../fom/Introduction.pdf", ref: "Slide 47"
    },
    {
      s: "fom", calc: false,
      q: "In a Muther Relationship Grid for process layout, what does the code 'X' signify?",
      opts: ["Undesirable to locate two departments close together", "Absolutely necessary to locate close together", "Unimportant proximity", "Extraordinary material flow"],
      ans: 0,
      exp: "Muther codes: A (Absolutely necessary), E (Especially important), I (Important), O (Ordinary), U (Unimportant), X (Undesirable).",
      file: "../../fom/Introduction.pdf", ref: "Slide 63"
    },
    {
      s: "fom", calc: false,
      q: "What is the key difference between Serial smoothing and Parallel smoothing in capacity load leveling?",
      opts: ["Serial smoothing shifts load over time (queues/inventories); Parallel smoothing shifts load across space (extra servers/lines)", "Serial smoothing only applies to services; Parallel only to manufacturing", "Serial smoothing increases cycle time; Parallel eliminates Takt time", "They are identical terms"],
      ans: 0,
      exp: "Serial smoothing levels load across time (inventory, backlog, queues), whereas Parallel smoothing levels load across space (multiple channels/sites).",
      file: "../../fom/Introduction.pdf", ref: "Slide 81"
    },
    {
      s: "fom", calc: false,
      q: "In Forecasting, what is the purpose of Wagner-Whitin or EVPI benchmarks in the Inventory Game?",
      opts: ["To measure the hindsight optimal cost (perfect information) and value of better demand forecasts", "To compute the EOQ under quantity discounts", "To calculate the Critical Ratio in Newsvendor", "To determine the lowest-level code in a BOM"],
      ans: 0,
      exp: "Wagner-Whitin gives the hindsight optimal cost with perfect demand knowledge; EVPI = Expected Cost(actual) - Expected Cost(perfect info).",
      file: "../../fom/Inventory Management.pdf", ref: "Slide 97"
    },
    {
      s: "fom", calc: false,
      q: "What is a primary disadvantage of an ERP system mentioned in the Planning slides?",
      opts: ["High purchase/implementation cost, complexity, and rigid standardized processes", "Inability to link finance with operations", "Lack of real-time data updates", "Inability to support MRP calculations"],
      ans: 0,
      exp: "ERP systems are expensive, complex to implement, and force process standardization, though they provide real-time cross-functional integration.",
      file: "../../fom/Planning.pdf", ref: "Slide 131"
    }
  ],

  flashcards: [
    { id: "fo1", s: "fom", q: "Value Creation Equation (WTP)", a: "Value (max WTP) = COGS + Margin (captured) + Free Value (customer surplus = max WTP - Price).", file: "../../fom/Introduction.pdf", ref: "Slide 33" },
    { id: "fo2", s: "fom", q: "Production Line vs Flow-Shop", a: "Both are unidirectional; in a Production Line every product visits all stations (needs line balancing), whereas in a Flow-Shop products may skip stations.", file: "../../fom/Introduction.pdf", ref: "Slide 40" },
    { id: "fo3", s: "fom", q: "Cycle Time (C) & N_min (Line Balancing)", a: "C = Available Production Time / Required Output. N_min = ceil(Sum of task times / C). Efficiency = Sum(t_i) / (Actual stations * C).", file: "../../fom/Introduction.pdf", ref: "Slide 48" },
    { id: "fo4", s: "fom", q: "5 Line Balancing Heuristics (Table 9.3)", a: "1. Longest task time, 2. Most following tasks, 3. Ranked positional weight, 4. Shortest task time, 5. Least following tasks.", file: "../../fom/Introduction.pdf", ref: "Slide 47" },
    { id: "fo5", s: "fom", q: "Process-Oriented Layout Objective & Muther Grid", a: "Minimize Cost = Sum_i Sum_j (X_ij * C_ij). Muther codes: A (Absolutely necessary), E, I, O, U (Unimportant), X (Undesirable).", file: "../../fom/Introduction.pdf", ref: "Slide 54" },
    { id: "fo6", s: "fom", q: "Push vs Pull & Late Differentiation", a: "Push = forecast-driven upstream; Pull = firm-order-driven downstream. Late differentiation keeps generic stock upstream to cut forecast error.", file: "../../fom/Introduction.pdf", ref: "Slide 71" },
    { id: "fo7", s: "fom", q: "Utilization vs Efficiency (Capacity)", a: "Utilization = Actual Output / Design Capacity. Efficiency = Actual Output / Effective Capacity.", file: "../../fom/Introduction.pdf", ref: "Slide 77" },
    { id: "fo8", s: "fom", q: "Takt Time Formula", a: "Takt Time = Available Production Time / Customer Demand (sets the pace of production to match demand).", file: "../../fom/Introduction.pdf", ref: "Slide 76" },
    { id: "fo9", s: "fom", q: "TOC 5 Focusing Steps", a: "1. Identify the constraint, 2. Exploit it, 3. Subordinate everything else, 4. Elevate the constraint, 5. Repeat (prevent inertia).", file: "../../fom/Introduction.pdf", ref: "Slide 84" },
    { id: "fo10", s: "fom", q: "M/M/1 Queue Formulas", a: "rho = lambda/mu; L_s = lambda/(mu - lambda); W_s = 1/(mu - lambda); L_q = lambda^2/[mu(mu - lambda)]; W_q = lambda/[mu(mu - lambda)]; P_0 = 1 - rho.", file: "../../fom/Introduction.pdf", ref: "Slide 103" },
    { id: "fo11", s: "fom", q: "M/D/1 vs M/M/1 Queue", a: "Constant service time (M/D/1) cuts average queue length L_q and wait time W_q in HALF compared to exponential service time (M/M/1).", file: "../../fom/Introduction.pdf", ref: "Slide 107" },
    { id: "fo12", s: "fom", q: "Little's Law", a: "I = R * T (Average WIP Inventory = Throughput Rate * Average Flow/Lead Time).", file: "../../fom/Introduction.pdf", ref: "Slide 113" },
    { id: "fo13", s: "fom", q: "Delphi Method", a: "Qualitative forecasting: iterative, anonymous expert questionnaires with controlled feedback to reach consensus without groupthink.", file: "../../fom/Forecasting.pdf", ref: "Slide 15" },
    { id: "fo14", s: "fom", q: "Simple Exponential Smoothing (SES)", a: "F_{t+1} = F_t + alpha*(A_t - F_t) with 0 <= alpha <= 1 (business: 0.05 to 0.50). Lags behind data with a trend.", file: "../../fom/Forecasting.pdf", ref: "Slide 44" },
    { id: "fo15", s: "fom", q: "Holt's Local Trend Method", a: "F_t = alpha*A_t + (1-alpha)*(F_{t-1} + T_{t-1}); T_t = beta*(F_t - F_{t-1}) + (1-beta)*T_{t-1}; FIT_{t+h} = F_t + h*T_t.", file: "../../fom/Forecasting.pdf", ref: "Slide 52" },
    { id: "fo16", s: "fom", q: "Damped Holt's Long-Run Limit", a: "With damping 0 < phi < 1, FIT_{t+h} converges to F_t + [phi / (1 - phi)] * T_t as h -> infinity, preventing trend overshoot.", file: "../../fom/Forecasting.pdf", ref: "Slide 64" },
    { id: "fo17", s: "fom", q: "Forecast Error Metrics (Bias, MAD, MSE, MAPE)", a: "E_t = A_t - F_t. Bias = mean(E_t); MAD = mean(|E_t|); MSE = mean(E_t^2); MAPE = mean(|E_t|/A_t)*100%.", file: "../../fom/Forecasting.pdf", ref: "Slide 68" },
    { id: "fo18", s: "fom", q: "Linear Regression & r^2", a: "y_hat = a + b*x. r in [-1, 1] measures linear strength; r^2 in [0, 1] is % of Y variance explained by X. Correlation != Causality.", file: "../../fom/Forecasting.pdf", ref: "Slide 82" },
    { id: "fo19", s: "fom", q: "Classical Multiplicative Decomposition", a: "Y = T * S * C * R. Seasonally adjusted forecast: F_adj = F_unadj * S_k (where seasonal indices S_k average to 1.0, sum = m).", file: "../../fom/Forecasting.pdf", ref: "Slide 109" },
    { id: "fo20", s: "fom", q: "Holt-Winters Multiplicative Constraint", a: "Uses three smoothing constants (alpha, beta, gamma) for level, trend, and seasonality, with 0 <= gamma <= 1 - alpha.", file: "../../fom/Forecasting.pdf", ref: "Slide 110" },
    { id: "fo21", s: "fom", q: "Log-Log Regression Interpretation", a: "In ln(Y) = a + b*ln(X), the slope b is the elasticity (% change in Y per 1% change in X).", file: "../../fom/Forecasting.pdf", ref: "Slide 119" },
    { id: "fo22", s: "fom", q: "ABC Pareto Inventory Analysis", a: "Class A (~20% items, ~70-80% value): tight control/cycle counting. Class B (~30%, ~15-25%). Class C (~50%, ~5%): simple controls (two-bin).", file: "../../fom/Inventory Management.pdf", ref: "Slide 26" },
    { id: "fo23", s: "fom", q: "EOQ Formulas & Holding Cost", a: "h = r * C. Q* = sqrt(2AD/h). Z~(Q*) = sqrt(2hAD). N* = D/Q*. T* = Working Days / N*. Total cost curve is very flat near Q*.", file: "../../fom/Inventory Management.pdf", ref: "Slide 50" },
    { id: "fo24", s: "fom", q: "EPQ (Economic Production Quantity)", a: "Q_p* = sqrt(2DA / [h*(1 - d/p)]). Maximum inventory I_max = Q * (1 - d/p). Used when items are produced and consumed simultaneously.", file: "../../fom/Inventory Management.pdf", ref: "Slide 58" },
    { id: "fo25", s: "fom", q: "Quantity Discounts 2-Step Algorithm", a: "1. Compute Q* = sqrt(2DA / (I*P)) from lowest price up; if Q* is feasible, stop or compare. 2. Compute TC = P*D + A*(D/Q) + I*P*(Q/2) at feasible Q* and higher tier breakpoints.", file: "../../fom/Inventory Management.pdf", ref: "Slide 64" },
    { id: "fo26", s: "fom", q: "Continuous Review (Q, s) vs Periodic Review (T, S)", a: "(Q, s) orders fixed Q whenever position <= ROP (protects over L). (T, S) orders Q_r = S - Sv every T periods (protects over T + L, needs more SS).", file: "../../fom/Inventory Management.pdf", ref: "Slide 82" },
    { id: "fo27", s: "fom", q: "Scarf's Theorem (1960)", a: "Proved that under fixed ordering costs and convex holding/shortage costs, an (s, S) inventory policy is optimal.", file: "../../fom/Inventory Management.pdf", ref: "Slide 90" },
    { id: "fo28", s: "fom", q: "ROP Case 1: Demand Variable, LT Constant", a: "ROP = d_bar * L + Z * sigma_d * sqrt(L).", file: "../../fom/Inventory Management.pdf", ref: "Slide 114" },
    { id: "fo29", s: "fom", q: "ROP Case 2: Demand Constant, LT Variable", a: "ROP = d * L_bar + Z * d * sigma_LT.", file: "../../fom/Inventory Management.pdf", ref: "Slide 117" },
    { id: "fo30", s: "fom", q: "ROP Case 3: Both Demand & LT Variable", a: "ROP = d_bar * L_bar + Z * sqrt(L_bar * sigma_d^2 + d_bar^2 * sigma_LT^2).", file: "../../fom/Inventory Management.pdf", ref: "Slide 120" },
    { id: "fo31", s: "fom", q: "Newsvendor Critical Ratio (CR)", a: "c_s = P - C (underage); c_o = C - Salvage (overage). CR = c_s / (c_s + c_o). Q* = mu + Z(CR)*sigma. If CR < 0.50, Z < 0.", file: "../../fom/Inventory Management.pdf", ref: "Slide 126" },
    { id: "fo32", s: "fom", q: "Inventory Game Demand Formula", a: "Demand ~ Normal(mean = (D_2 + 3*D_1)/4, std dev = |D_1 - D_2|). Price $30, Cost $20, Order $60, Stockout $7, Holding $1.", file: "../../fom/Inventory_Game.pdf", ref: "Slide 2" },
    { id: "fo33", s: "fom", q: "S&OP Aggregate Planning Strategies", a: "Chase (vary workforce/output with demand), Level/Constant (smooth output via inventory/backlog), Subcontracting, Extra Hours, Hybrid.", file: "../../fom/Planning.pdf", ref: "Slide 33" },
    { id: "fo34", s: "fom", q: "3 Promotion Effects on Demand", a: "1. Market growth (new customers), 2. Stealing market share (competitor switchers), 3. Forward buying (stockpiling).", file: "../../fom/Planning.pdf", ref: "Slide 22" },
    { id: "fo35", s: "fom", q: "Master Production Schedule (MPS)", a: "Disaggregates S&OP into specific end items by week. It is a production plan (NOT a forecast), rolling with a frozen near-term zone.", file: "../../fom/Planning.pdf", ref: "Slide 77" },
    { id: "fo36", s: "fom", q: "Independent vs Dependent Demand", a: "Independent demand (end items) is forecasted; Dependent demand (components/raw materials) is calculated via BOM and MRP.", file: "../../fom/Planning.pdf", ref: "Slide 98" },
    { id: "fo37", s: "fom", q: "Lowest-Level Coding (BOM)", a: "Every component is assigned the deepest level at which it appears in any BOM so MRP nets all parent requirements together.", file: "../../fom/Planning.pdf", ref: "Slide 114" },
    { id: "fo38", s: "fom", q: "MRP Netting & Lead Time Offset", a: "If Projected On-Hand < Safety Stock, trigger Planned Order Receipt (L4L, FOQ, EOQ) and offset backward by Lead Time for Planned Order Release.", file: "../../fom/Planning.pdf", ref: "Slide 106" },
    { id: "fo39", s: "fom", q: "MRP Limits vs MRP II vs ERP", a: "MRP assumes fixed LT & infinite capacity. MRP II adds capacity, labor, and finance. ERP integrates CRM, SCM, HR, Finance, and MRP in real time.", file: "../../fom/Planning.pdf", ref: "Slide 127" },
    { id: "fo40", s: "fom", q: "4 LP Embedded Assumptions", a: "Proportionality, Divisibility (continuous variables), Additivity, and Certainty (known deterministic parameters).", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 7" },
    { id: "fo41", s: "fom", q: "Shadow Price (Dual Value)", a: "Change in optimal objective value per +1 unit increase in a constraint's RHS, valid within [RHS - Allowable Dec, RHS + Allowable Inc]. Zero if Slack > 0.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 26" },
    { id: "fo42", s: "fom", q: "Objective Coefficient Allowable Range", a: "Range [Coef - Dec, Coef + Inc] over which a variable's objective coefficient can vary without changing the optimal corner point (solution values).", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 25" },
    { id: "fo43", s: "fom", q: "Reduced Cost", a: "Amount by which a non-basic (zero-valued) variable's objective coefficient must improve before it becomes profitable to enter the optimal solution.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 25" },
    { id: "fo44", s: "fom", q: "Integer Programming vs LP Relaxation", a: "Never simply round an LP solution (may be infeasible or suboptimal). For maximization, IP_max <= LP_max always holds.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 45" },
    { id: "fo45", s: "fom", q: "Binary (0-1) Constraint Patterns", a: "At most k: Sum <= k. Exactly k: Sum = k. Mutually exclusive: Y1+Y2 <= 1. Dependent (1 needs 2): Y1 <= Y2. Co-requisite: Y1 = Y2.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 47" },
    { id: "fo46", s: "fom", q: "Goal Programming Deviations (d^-, d^+)", a: "LHS + d^- - d^+ = Target (at least one is 0). Drop d^+ if overachievement is ok; drop d^- if underachievement is ok; keep both if exact target.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 61" },
    { id: "fo47", s: "fom", q: "Preemptive Goal Programming", a: "Assigns strict priority levels (P1 >> P2 >> P3) so lower-priority goals never degrade higher-priority goal achievement.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 64" },
    { id: "fo48", s: "fom", q: "4-Step S&OP Red Tomato Tools Method", a: "Aggregate multi-product demand into a single weighted-average unit (revenue, material cost, labor hours) to solve an aggregate LP.", file: "../../fom/Planning.pdf", ref: "Slide 55" }
  ],

  reflex: [
    // om_cap (12 items)
    { m: "om_cap", p: "Available time 480 min, Demand 40 units -> Cycle Time C?", opts: ["12 min/unit", "10 min/unit", "15 min/unit"], ans: 0, exp: "C = 480 / 40 = 12 min/unit.", file: "../../fom/Introduction.pdf", ref: "Slide 48" },
    { m: "om_cap", p: "Sum(t_i) = 65 min, Cycle Time C = 12 min -> N_min?", opts: ["6 stations", "5 stations", "7 stations"], ans: 0, exp: "N_min = ceil(65 / 12) = ceil(5.42) = 6.", file: "../../fom/Introduction.pdf", ref: "Slide 49" },
    { m: "om_cap", p: "6 stations, C = 12 min, Sum(t_i) = 65 min -> Idle time/cycle?", opts: ["7 min", "5 min", "12 min"], ans: 0, exp: "Idle = (6 * 12) - 65 = 72 - 65 = 7 min.", file: "../../fom/Introduction.pdf", ref: "Slide 50" },
    { m: "om_cap", p: "Design Cap = 16k, Effective = 13k, Actual = 12k -> Utilization?", opts: ["75.0%", "92.3%", "81.3%"], ans: 0, exp: "Utilization = Actual / Design = 12k / 16k = 75%.", file: "../../fom/Introduction.pdf", ref: "Slide 78" },
    { m: "om_cap", p: "Design Cap = 16k, Effective = 13k, Actual = 12k -> Efficiency?", opts: ["92.3%", "75.0%", "81.3%"], ans: 0, exp: "Efficiency = Actual / Effective = 12k / 13k = 92.3%.", file: "../../fom/Introduction.pdf", ref: "Slide 78" },
    { m: "om_cap", p: "M/M/1: lambda = 4/hr, mu = 5/hr -> Avg in system L_s?", opts: ["4.0", "3.2", "5.0"], ans: 0, exp: "L_s = lambda / (mu - lambda) = 4 / (5 - 4) = 4.0.", file: "../../fom/Introduction.pdf", ref: "Slide 96" },
    { m: "om_cap", p: "M/M/1: lambda = 7.5/hr, mu = 10/hr -> Avg wait in queue W_q?", opts: ["0.30 hr (18m)", "0.40 hr (24m)", "0.15 hr (9m)"], ans: 0, exp: "W_q = 7.5 / [10*(10 - 7.5)] = 7.5 / 25 = 0.30 hr.", file: "../../fom/Introduction.pdf", ref: "Slide 105" },
    { m: "om_cap", p: "Switch M/M/1 (L_q = 2.25) to M/D/1 (same lambda, mu) -> New L_q?", opts: ["1.125", "2.250", "0.563"], ans: 0, exp: "M/D/1 halves L_q: 2.25 / 2 = 1.125.", file: "../../fom/Introduction.pdf", ref: "Slide 107" },
    { m: "om_cap", p: "Little's Law: R = 100/day, T = 0.405 days -> WIP I?", opts: ["40.5 units", "246.9 units", "4.05 units"], ans: 0, exp: "I = R * T = 100 * 0.405 = 40.5.", file: "../../fom/Introduction.pdf", ref: "Slide 117" },
    { m: "om_cap", p: "WTP = $120, Price = $85, COGS = $50 -> Free Value?", opts: ["$35", "$70", "$50"], ans: 0, exp: "Free Value = WTP - Price = 120 - 85 = $35.", file: "../../fom/Introduction.pdf", ref: "Slide 33" },
    { m: "om_cap", p: "TOC Step 1 is Identify. What is Step 2?", opts: ["Exploit the constraint", "Elevate the constraint", "Subordinate everything"], ans: 0, exp: "1. Identify, 2. Exploit, 3. Subordinate, 4. Elevate, 5. Repeat.", file: "../../fom/Introduction.pdf", ref: "Slide 84" },
    { m: "om_cap", p: "Muther Grid code 'X' means:", opts: ["Undesirable closeness", "Absolutely necessary", "Unimportant"], ans: 0, exp: "X = Undesirable to place adjacent.", file: "../../fom/Introduction.pdf", ref: "Slide 63" },

    // forecast (12 items)
    { m: "forecast", p: "Past 3 months: 12, 13, 16 -> 3-mo MA forecast?", opts: ["13.67", "14.50", "12.50"], ans: 0, exp: "(12 + 13 + 16) / 3 = 41 / 3 = 13.67.", file: "../../fom/Forecasting.pdf", ref: "Slide 26" },
    { m: "forecast", p: "WMA weights 1, 2, 3, 4 on 100, 110, 120, 130 -> Divide sum by?", opts: ["10", "4", "24"], ans: 0, exp: "Always divide by sum of weights = 1+2+3+4 = 10 (not 4!).", file: "../../fom/Forecasting.pdf", ref: "Slide 42" },
    { m: "forecast", p: "SES: F_t = 180, A_t = 200, alpha = 0.30 -> F_{t+1}?", opts: ["186", "194", "180"], ans: 0, exp: "180 + 0.30*(200 - 180) = 186.", file: "../../fom/Forecasting.pdf", ref: "Slide 44" },
    { m: "forecast", p: "SES applied to strong upward trend -> Forecasts will:", opts: ["Lag behind actuals", "Overshoot actuals", "Match exact trend"], ans: 0, exp: "SES has no trend term, so it lags upward trends.", file: "../../fom/Forecasting.pdf", ref: "Slide 50" },
    { m: "forecast", p: "Holt's model: F_10 = 240, T_10 = 12 -> FIT_13 (h=3)?", opts: ["276", "252", "264"], ans: 0, exp: "240 + 3*12 = 276.", file: "../../fom/Forecasting.pdf", ref: "Slide 52" },
    { m: "forecast", p: "Damped Holt: F_t = 500, T_t = 20, phi = 0.8 -> Long-run limit?", opts: ["580", "520", "600"], ans: 0, exp: "500 + (0.8 / 0.2)*20 = 580.", file: "../../fom/Forecasting.pdf", ref: "Slide 64" },
    { m: "forecast", p: "Errors: +2, -5, +4, -7 -> MAD?", opts: ["4.5", "-1.5", "23.5"], ans: 0, exp: "(2 + 5 + 4 + 7) / 4 = 18 / 4 = 4.5.", file: "../../fom/Forecasting.pdf", ref: "Slide 69" },
    { m: "forecast", p: "Errors: +2, -5, +4, -7 -> MSE?", opts: ["23.5", "4.5", "94.0"], ans: 0, exp: "(4 + 25 + 16 + 49) / 4 = 94 / 4 = 23.5.", file: "../../fom/Forecasting.pdf", ref: "Slide 70" },
    { m: "forecast", p: "Correlation r = -0.90 -> Explained variance r^2?", opts: ["81%", "-81%", "90%"], ans: 0, exp: "r^2 = (-0.90)^2 = 0.81 = 81%.", file: "../../fom/Forecasting.pdf", ref: "Slide 82" },
    { m: "forecast", p: "Unadjusted forecast = 221.71, Seasonal index = 1.441 -> F_adj?", opts: ["319.48", "153.86", "223.15"], ans: 0, exp: "221.71 * 1.441 = 319.48.", file: "../../fom/Forecasting.pdf", ref: "Slide 109" },
    { m: "forecast", p: "Holt-Winters Multiplicative upper bound on gamma?", opts: ["1 - alpha", "1 + alpha", "alpha"], ans: 0, exp: "0 <= gamma <= 1 - alpha.", file: "../../fom/Forecasting.pdf", ref: "Slide 110" },
    { m: "forecast", p: "Log-log: ln(Y) = 2.5 - 1.4*ln(P). P rises 5% -> %Delta Y?", opts: ["-7.0%", "-1.4%", "+7.0%"], ans: 0, exp: "-1.4 * 5% = -7.0%.", file: "../../fom/Forecasting.pdf", ref: "Slide 119" },

    // inventory (12 items)
    { m: "inventory", p: "C = $5, carrying rate r = 28% -> Unit holding cost h?", opts: ["$1.40/yr", "$5.60/yr", "$0.28/yr"], ans: 0, exp: "h = r * C = 0.28 * 5 = $1.40.", file: "../../fom/Inventory Management.pdf", ref: "Slide 51" },
    { m: "inventory", p: "D = 10,000, A = $50, h = $4 -> EOQ Q*?", opts: ["500", "250", "1,000"], ans: 0, exp: "sqrt(2*50*10,000 / 4) = sqrt(250,000) = 500.", file: "../../fom/Inventory Management.pdf", ref: "Slide 44" },
    { m: "inventory", p: "EPQ: Q = 400, p = 20/day, d = 5/day -> I_max?", opts: ["300", "400", "100"], ans: 0, exp: "I_max = 400 * (1 - 5/20) = 300.", file: "../../fom/Inventory Management.pdf", ref: "Slide 58" },
    { m: "inventory", p: "Periodic Review (T, S) protects uncertainty over:", opts: ["T + L", "L only", "T only"], ans: 0, exp: "Protection interval is review period T + lead time L.", file: "../../fom/Inventory Management.pdf", ref: "Slide 82" },
    { m: "inventory", p: "Target S = 14,474, Inventory position Sv = 5,750 -> Order Q_r?", opts: ["8,724", "14,474", "5,750"], ans: 0, exp: "Q_r = S - Sv = 14,474 - 5,750 = 8,724.", file: "../../fom/Inventory Management.pdf", ref: "Slide 85" },
    { m: "inventory", p: "Case 1 (Var Demand): d=15, sigma_d=5, L=2, Z=1.29 -> SS?", opts: ["9.1", "12.9", "6.5"], ans: 0, exp: "SS = Z * sigma_d * sqrt(L) = 1.29 * 5 * 1.414 = 9.12.", file: "../../fom/Inventory Management.pdf", ref: "Slide 116" },
    { m: "inventory", p: "Case 2 (Var LT): d=10, L_bar=6, sigma_LT=1, Z=2.055 -> SS?", opts: ["20.6", "2.1", "60.0"], ans: 0, exp: "SS = Z * d * sigma_LT = 2.055 * 10 * 1 = 20.55.", file: "../../fom/Inventory Management.pdf", ref: "Slide 119" },
    { m: "inventory", p: "Case 3 (Both Var): sigma_dLT formula uses:", opts: ["sqrt(L_bar*sigma_d^2 + d_bar^2*sigma_LT^2)", "L_bar*sigma_d + d_bar*sigma_LT", "sigma_d*sqrt(L_bar) + d*sigma_LT"], ans: 0, exp: "Variances add under the square root.", file: "../../fom/Inventory Management.pdf", ref: "Slide 120" },
    { m: "inventory", p: "Newsvendor: P = $1.25, C = $0.70, Salvage = $0.30 -> CR?", opts: ["0.579", "0.440", "0.421"], ans: 0, exp: "c_s = 0.55, c_o = 0.40 -> CR = 0.55 / 0.95 = 0.579.", file: "../../fom/Inventory Management.pdf", ref: "Slide 128" },
    { m: "inventory", p: "Newsvendor: CR = 0.44 (< 0.50) -> Sign of Z?", opts: ["Negative (Z < 0)", "Positive (Z > 0)", "Zero (Z = 0)"], ans: 0, exp: "When CR < 0.50, optimal Q* is below the mean (Z < 0).", file: "../../fom/Inventory Management.pdf", ref: "Slide 132" },
    { m: "inventory", p: "Inventory Game: D_1 = 40, D_2 = 60 -> Normal mean?", opts: ["45", "50", "55"], ans: 0, exp: "(D_2 + 3*D_1)/4 = (60 + 120)/4 = 45.", file: "../../fom/Inventory_Game.pdf", ref: "Slide 2" },
    { m: "inventory", p: "Table 12.1 overall inventory carrying cost %?", opts: ["~26%", "~5%", "~65%"], ans: 0, exp: "Typical carrying cost is ~26% of item value.", file: "../../fom/Inventory Management.pdf", ref: "Slide 23" },

    // mrp_plan (12 items)
    { m: "mrp_plan", p: "Annual demand 246k, 100 units/worker/mo -> Level workforce?", opts: ["205 workers", "180 workers", "246 workers"], ans: 0, exp: "246,000 / 12 = 20,500/mo -> 205 workers.", file: "../../fom/Planning.pdf", ref: "Slide 41" },
    { m: "mrp_plan", p: "MPS Week 1: S = 120, Forecast = 80, Orders = 50 -> PAB_1?", opts: ["40", "70", "30"], ans: 0, exp: "120 - max(80, 50) = 120 - 80 = 40.", file: "../../fom/Planning.pdf", ref: "Slide 86" },
    { m: "mrp_plan", p: "MPS Week 2: PAB_1 = 40, Demand = 60, SS = 12, Batch = 100 -> PAB_2?", opts: ["80", "-20", "100"], ans: 0, exp: "40 - 60 < 12 -> receive 100 -> 40 + 100 - 60 = 80.", file: "../../fom/Planning.pdf", ref: "Slide 87" },
    { m: "mrp_plan", p: "1 Speaker Kit = 2 Woofers, 1 Woofer = 3 Screws. 50 Kits -> Screws?", opts: ["300", "150", "100"], ans: 0, exp: "50 * 2 * 3 = 300.", file: "../../fom/Planning.pdf", ref: "Slide 101" },
    { m: "mrp_plan", p: "Gross Req = 100 (W5), On-Hand = 30, Sched Rec = 20, LT = 2 -> Release?", opts: ["50 in Week 3", "50 in Week 5", "80 in Week 3"], ans: 0, exp: "Net = 100 - 30 - 20 = 50; offset 2 wks -> W3.", file: "../../fom/Planning.pdf", ref: "Slide 106" },
    { m: "mrp_plan", p: "P is used in A (2/A) and B (3/B). Releases: A=40, B=20 -> Gross Req P?", opts: ["140", "60", "120"], ans: 0, exp: "2(40) + 3(20) = 80 + 60 = 140.", file: "../../fom/Planning.pdf", ref: "Slide 119" },
    { m: "mrp_plan", p: "Lowest-Level Coding ensures shared items are netted at:", opts: ["Their deepest BOM level", "Level 0 only", "Level 1 always"], ans: 0, exp: "Codes item at lowest level across all BOMs to aggregate demand.", file: "../../fom/Planning.pdf", ref: "Slide 114" },
    { m: "mrp_plan", p: "Basic MRP assumes:", opts: ["Fixed LT & infinite capacity", "Variable LT & finite capacity", "Zero safety stock always"], ans: 0, exp: "MRP assumes fixed lead times and infinite capacity.", file: "../../fom/Planning.pdf", ref: "Slide 124" },
    { m: "mrp_plan", p: "Off-peak promotions work best when which factor is high?", opts: ["Forward buying", "Zero holding cost", "Pure Chase strategy"], ans: 0, exp: "High forward buying shifts demand from peak to off-peak.", file: "../../fom/Planning.pdf", ref: "Slide 24" },
    { m: "mrp_plan", p: "S=500, Production=2000, Demand=2200 -> Ending Inventory?", opts: ["300", "700", "200"], ans: 0, exp: "500 + 2000 - 2200 = 300.", file: "../../fom/Planning.pdf", ref: "Slide 40" },
    { m: "mrp_plan", p: "Cumulative LT: X(1 wk) -> Y(2 wks) -> Z(3 wks). X due W10 -> Release Z?", opts: ["Week 4", "Week 7", "Week 5"], ans: 0, exp: "10 - (1+2+3) = Week 4.", file: "../../fom/Planning.pdf", ref: "Slide 103" },
    { m: "mrp_plan", p: "Which adds labor, finance, and capacity to MRP?", opts: ["MRP II", "EOQ", "MPS"], ans: 0, exp: "MRP II expands MRP to finance, labor, and capacity.", file: "../../fom/Planning.pdf", ref: "Slide 127" },

    // lp_sens (12 items)
    { m: "lp_sens", p: "Glickman LP: 4X1+3X2<=240, 2X1+X2<=100 -> Optimal (X1, X2)?", opts: ["(30, 40)", "(0, 80)", "(50, 0)"], ans: 0, exp: "4(30)+3(40)=240 and 2(30)+40=100.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 12" },
    { m: "lp_sens", p: "Shadow Price = $1.50, Allow Inc = 60. RHS +40 -> Profit change?", opts: ["+$60", "+$90", "$0"], ans: 0, exp: "40 <= 60, so 40 * $1.50 = +$60.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 26" },
    { m: "lp_sens", p: "RHS = 100, Allow Inc = 20, Allow Dec = 20 -> Shadow Price valid range?", opts: ["[80, 120]", "[20, 120]", "[0, 100]"], ans: 0, exp: "[100 - 20, 100 + 20] = [80, 120].", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 26" },
    { m: "lp_sens", p: "If Slack = 15 on a <= constraint, what is its Shadow Price?", opts: ["$0", "$15", "Negative"], ans: 0, exp: "Non-binding constraints always have Shadow Price = 0.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 24" },
    { m: "lp_sens", p: "Max LP optimum = $35.25 -> Max Integer Program (IP) optimum must be:", opts: ["<= $35.25", ">= $35.25", "= $35.25"], ans: 0, exp: "Adding integrality restrictions can never improve max profit: IP_max <= LP_max.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 45" },
    { m: "lp_sens", p: "Binary: 'Select Project 1 ONLY IF Project 2 is selected':", opts: ["Y1 <= Y2", "Y1 >= Y2", "Y1 + Y2 <= 1"], ans: 0, exp: "Y1 <= Y2 prevents Y1=1 when Y2=0.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 47" },
    { m: "lp_sens", p: "Binary: 'Mutually exclusive (at most 1 of 3)':", opts: ["Y1 + Y2 + Y3 <= 1", "Y1 + Y2 + Y3 = 1", "Y1 + Y2 + Y3 >= 1"], ans: 0, exp: "Sum <= 1 allows 0 or 1 project.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 47" },
    { m: "lp_sens", p: "Goal Prog: 2X1 + 3X2 + d^- - d^+ = 100. If LHS = 85 -> (d^-, d^+)?", opts: ["(15, 0)", "(0, 15)", "(85, 0)"], ans: 0, exp: "15 short of target 100 -> d^- = 15, d^+ = 0.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 60" },
    { m: "lp_sens", p: "Goal: 'Achieve AT LEAST $500' -> Minimize which deviation?", opts: ["d^- only", "d^+ only", "Both d^- and d^+"], ans: 0, exp: "Only underachievement (d^-) is bad.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 61" },
    { m: "lp_sens", p: "Which violates LP Linearity?", opts: ["5*X1 + 3*X1*X2", "5*X1 + 3*X2", "X1 <= 40"], ans: 0, exp: "X1*X2 is a nonlinear cross-product.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 6" },
    { m: "lp_sens", p: "X1 = 20, X2 = 25 in 3X1 + 2X2 <= 120 -> Slack?", opts: ["10", "0", "20"], ans: 0, exp: "120 - (60 + 50) = 10.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 24" },
    { m: "lp_sens", p: "Obj Coef X1 = 7 (Allow Inc = 3). X1 rises to 9 -> Optimal corner?", opts: ["Unchanged", "Must shift", "Infeasible"], ans: 0, exp: "+2 <= Allow Inc (3), so optimal corner stays unchanged.", file: "../../fom/Intro to Linear Programming.pdf", ref: "Slide 25" }
  ],

  matchPairs: [
    ["Line Balancing Cycle Time C (Introduction.pdf, Slide 48)", "Available Production Time / Required Output"],
    ["Takt Time (Introduction.pdf, Slide 76)", "Available Time / Customer Demand"],
    ["Utilization (Introduction.pdf, Slide 77)", "Actual Output / Design Capacity"],
    ["Efficiency (Introduction.pdf, Slide 77)", "Actual Output / Effective Capacity"],
    ["Little's Law (Introduction.pdf, Slide 113)", "I = R * T (WIP = Throughput * Lead Time)"],
    ["M/D/1 vs M/M/1 Queue (Introduction.pdf, Slide 107)", "Constant service cuts L_q and W_q in half"],
    ["Free Value / Customer Surplus (Introduction.pdf, Slide 33)", "Max Willingness to Pay (WTP) - Selling Price"],
    ["Late Differentiation (Introduction.pdf, Slide 71)", "Keep generic stock upstream; customize on firm order"],
    ["TOC 5 Focusing Steps (Introduction.pdf, Slide 84)", "Identify, Exploit, Subordinate, Elevate, Repeat"],
    ["Muther Code 'X' (Introduction.pdf, Slide 63)", "Undesirable to locate two departments close together"],
    ["Serial vs Parallel Smoothing (Introduction.pdf, Slide 81)", "Level load over time vs across space/parallel servers"],
    ["Delphi Method (Forecasting.pdf, Slide 15)", "Anonymous iterative expert consensus"],
    ["Simple Exponential Smoothing (Forecasting.pdf, Slide 44)", "F_{t+1} = F_t + alpha*(A_t - F_t); lags on trend"],
    ["Holt's Local Trend (Forecasting.pdf, Slide 52)", "FIT_{t+h} = F_t + h*T_t (level + trend smoothing)"],
    ["Damped Holt Limit (Forecasting.pdf, Slide 64)", "Converges to F_t + [phi / (1 - phi)]*T_t"],
    ["MAD (Forecasting.pdf, Slide 69)", "Mean of |A_t - F_t| across periods"],
    ["MSE (Forecasting.pdf, Slide 70)", "Mean of (A_t - F_t)^2 across periods"],
    ["r^2 (Coefficient of Determination) (Forecasting.pdf, Slide 82)", "Share of Y variance explained by X"],
    ["Multiplicative Seasonal Forecast (Forecasting.pdf, Slide 109)", "F_adj = F_unadj * S_k"],
    ["Holt-Winters Gamma Bound (Forecasting.pdf, Slide 110)", "0 <= gamma <= 1 - alpha"],
    ["Log-Log Regression Slope (Forecasting.pdf, Slide 119)", "Elasticity (% change in Y per 1% change in X)"],
    ["ABC Class A Items (Inventory Management.pdf, Slide 26)", "~20% of SKUs driving ~70-80% of annual dollar volume"],
    ["EOQ Formula Q* (Inventory Management.pdf, Slide 44)", "sqrt(2 * A * D / h) where h = r * C"],
    ["EPQ Max Inventory I_max (Inventory Management.pdf, Slide 58)", "Q * (1 - d / p)"],
    ["Periodic Review (T, S) Protection (Inventory Management.pdf, Slide 82)", "Covers demand uncertainty over T + L days"],
    ["Scarf's Theorem 1960 (Inventory Management.pdf, Slide 90)", "Proves (s, S) policy optimality with fixed order cost"],
    ["ROP Case 1 Safety Stock (Inventory Management.pdf, Slide 114)", "Z * sigma_d * sqrt(L) (variable demand only)"],
    ["ROP Case 2 Safety Stock (Inventory Management.pdf, Slide 117)", "Z * d * sigma_LT (variable lead time only)"],
    ["ROP Case 3 Safety Stock (Inventory Management.pdf, Slide 120)", "Z * sqrt(L_bar*sigma_d^2 + d_bar^2*sigma_LT^2)"],
    ["Newsvendor Critical Ratio (Inventory Management.pdf, Slide 126)", "c_s / (c_s + c_o); Z < 0 when CR < 0.50"],
    ["Inventory Game Demand Mean (Inventory_Game.pdf, Slide 2)", "(D_2 + 3*D_1) / 4"],
    ["3 Promotion Demand Factors (Planning.pdf, Slide 22)", "Market growth, Stealing share, Forward buying"],
    ["Chase Strategy (Planning.pdf, Slide 33)", "Match production rate to demand via hiring/layoffs"],
    ["Level Strategy (Planning.pdf, Slide 33)", "Keep workforce constant; absorb swings via inventory"],
    ["MPS (Master Production Schedule) (Planning.pdf, Slide 77)", "Time-phased end-item production plan (not a forecast)"],
    ["Dependent Demand (Planning.pdf, Slide 98)", "Component demand derived from parent BOM & MRP"],
    ["Lowest-Level Coding (Planning.pdf, Slide 114)", "Assign component to deepest BOM level to net together"],
    ["Basic MRP Limitation (Planning.pdf, Slide 124)", "Assumes fixed lead times and infinite capacity"],
    ["MRP II (Planning.pdf, Slide 127)", "Integrates capacity, labor, and finance with MRP"],
    ["ERP (Planning.pdf, Slide 128)", "Real-time enterprise integration (CRM, SCM, HR, MRP)"],
    ["LP Linearity Requirement (Intro to Linear Programming.pdf, Slide 6)", "No cross-products (X1*X2) or powers (X1^3)"],
    ["Shadow Price (Intro to Linear Programming.pdf, Slide 26)", "Obj change per +1 RHS within Allowable Inc/Dec"],
    ["Reduced Cost (Intro to Linear Programming.pdf, Slide 25)", "Obj improvement needed for a zero var to enter basis"],
    ["Non-Binding Constraint (Intro to Linear Programming.pdf, Slide 24)", "Slack > 0 implies Shadow Price = 0"],
    ["IP vs LP Relaxation (Intro to Linear Programming.pdf, Slide 45)", "IP_max <= LP_max; never blindly round LP"],
    ["Binary Dependent Constraint (Intro to Linear Programming.pdf, Slide 47)", "Y1 <= Y2 (Project 1 only if Project 2)"],
    ["Goal Programming Deviation (Intro to Linear Programming.pdf, Slide 61)", "LHS + d^- - d^+ = Target (minimize unwanted dev)"],
    ["Preemptive Goal Programming (Intro to Linear Programming.pdf, Slide 64)", "Strict priority hierarchy P1 >> P2 >> P3"]
  ]
};
