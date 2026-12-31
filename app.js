const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// ── 4-Wheeler All data ───────────────────────────────────────────────────
const pvBrands = [
  { name: "Maruti Suzuki", color: "#145da0", short: "MS" },
  { name: "Hyundai", color: "#2b6f8a", short: "HY" },
  { name: "Tata Motors", color: "#5c6bc0", short: "TA" },
  { name: "Mahindra", color: "#a12635", short: "MA" },
  { name: "Toyota", color: "#b8403f", short: "TY" },
  { name: "Kia", color: "#111827", short: "KI" },
  { name: "Skoda-Volkswagen", color: "#23745a", short: "SV" },
  { name: "MG Motor", color: "#8a3ffc", short: "MG" },
  { name: "Honda", color: "#d79b25", short: "HO" },
  { name: "Renault", color: "#c89116", short: "RN" },
  { name: "Nissan", color: "#57606a", short: "NI" },
  { name: "BMW", color: "#0a6fb4", short: "BM" },
  { name: "BYD India", color: "#16a085", short: "BY" }
];

const pvSales = {
  2024: {
    "Maruti Suzuki": [170214, 163397, 156330, 140448, 146694, 139918, 140354, 145570, 148061, 163130, 144238, 132523],
    "Hyundai": [57115, 51200, 53001, 50201, 49151, 44107, 49612, 51200, 51101, 55568, 48246, 42208],
    "Tata Motors": [54033, 51161, 50297, 47983, 44142, 42754, 44954, 44486, 41859, 48131, 47117, 44424],
    "Mahindra": [43068, 42401, 40631, 41008, 43218, 40022, 41623, 43277, 51062, 54504, 46222, 41424],
    "Toyota": [23800, 24500, 27180, 20494, 24600, 27474, 23600, 24200, 23300, 28850, 26323, 29529],
    "Kia": [21400, 19000, 19900, 19500, 21300, 22500, 22400, 22944, 23523, 22753, 20600, 18995],
    "Skoda-Volkswagen": [7000, 5700, 6300, 6600, 6000, 6200, 6400, 6300, 5700, 11000, 7900, 9200], // estimated from 2025 trend (minor brand)
    "MG Motor": [3700, 3000, 3400, 3500, 3200, 3300, 3400, 3500, 3100, 6100, 4400, 5100], // estimated; MG ramped up after Windsor launch in H2 2024
    "Honda": [4700, 3700, 4100, 4300, 4000, 4100, 4200, 4300, 3900, 7600, 5400, 6300], // estimated from 2025 trend (minor brand)
    "Renault": [3500, 2800, 3200, 3200, 3000, 3100, 3200, 3200, 2900, 5700, 4100, 4700], // estimated from 2025 trend (minor brand)
    "Nissan": [2200, 1700, 1900, 2000, 1800, 1900, 2000, 2000, 1800, 3500, 2500, 2900], // estimated from 2025 trend (minor brand)
    "BMW": [1150, 880, 970, 1060, 970, 970, 1060, 1060, 970, 1850, 1320, 1500], // estimated from 2025 trend (minor brand)
    "BYD India": [210, 180, 240, 210, 190, 200, 210, 220, 190, 450, 310, 390] // estimated; BYD ~3,000 units in CY2024 (grew ~84% to ~5,500 in 2025)
  },
  2025: {
    "Maruti Suzuki": [211074, 118149, 132423, 138021, 116899, 116544, 129164, 127905, 123242, 239567, 155321, 150123], // Dec corrected to FADA retail basis (150,123, 39.54% share) — prior 178,622 used a wholesale/total-sales basis inconsistent with rest of row
    "Hyundai": [59858, 38156, 42511, 43642, 38189, 38306, 43009, 42226, 35812, 65442, 49567, 48413],
    "Tata Motors": [53884, 38696, 48462, 44065, 36669, 34930, 40486, 38286, 41151, 75352, 52044, 52139],
    "Mahindra": [51914, 39889, 46297, 48405, 43560, 40919, 42207, 43632, 37659, 67918, 53997, 47882],
    "Toyota": [28907, 21561, 23328, 23344, 22031, 22543, 25370, 24954, 20303, 34868, 27320, 26012], // corrected: prior round-number placeholders for Feb-Sep/Nov/Dec were off by up to ~16%
    "Kia": [22169, 18794, 21997, 21618, 16810, 18005, 19494, 18212, 16727, 32961, 23805, 20568], // corrected: prior round-number placeholders for Feb-Sep/Nov/Dec were off by up to ~16%
    "Skoda-Volkswagen": [9140, 6462, 9064, 9458, 8359, 7661, 8018, 8111, 6510, 12202, 9316, 9193], // corrected to sourced monthly retail figures; CY2025 total reconciled to ~108,277
    "MG Motor": [6363, 4551, 5167, 4871, 4982, 4954, 6033, 5717, 4729, 5819, 4400, 4178], // corrected; prior placeholders understated several months by 30-60% (e.g. Jul actual 6,033 vs prior 4,400)
    "Honda": [7687, 4100, 4928, 4833, 4076, 3859, 4431, 4041, 3340, 7232, 5264, 5537], // corrected to sourced monthly retail figures; CY2025 total reconciled to ~62,576
    "Renault": [3924, 2523, 2633, 2830, 2434, 2552, 2292, 2593, 2517, 5056, 3397, 3304], // corrected to sourced monthly retail figures; CY2025 total reconciled to ~36,420
    "Nissan": [2532, 1706, 1756, 1821, 1529, 1345, 1514, 1440, 1319, 2562, 1938, 1744], // corrected to sourced monthly retail figures; CY2025 total reconciled to ~21,875
    "BMW": [1709, 1138, 1263, 1234, 1045, 1202, 1301, 1273, 1209, 1483, 1366, 1582], // corrected to sourced monthly retail figures; CY2025 total reconciled to ~16,735
    "BYD India": [313, 254, 396, 346, 494, 476, 459, 450, 547, 1005, 425, 237] // corrected: prior placeholders understated most months by 20-60%; CY2025 total reconciled to confirmed 5,402 (Oct derived as exact remainder)
  },
  2026: {
    "Maruti Suzuki": [216043, 213995, 172919, 187704, 242688, 200390, 196203, 176971, 181838, 212384, 189123, null], // Jun: total sales (dom 150,150 + OEM 7,472 + exports 42,768) per Maruti press release. Jul: wholesale dispatch 196,203 (+42.4% YoY, all-time-high domestic base); Aug: 176,971 (+34.8% YoY), 9.8% lower MoM than Jul; Sep: wholesale dispatch 181,838 (+36.9% YoY, +2.8% MoM) — AutoPunditz OEM-wise dispatch table; Oct: wholesale dispatch 212,384 (CarToq, corroborated by a close VAHAN registration figure of 212,453; two outlier figures — 206,434 and an unreconciled 276,120 "all-time high" — disregarded as they don't reconcile); Nov: wholesale dispatch 189,123 (-15.5% MoM, AutoPunditz OEM-wise dispatch table)
    "Hyundai": [65914, 66134, 48623, 51902, 47837, 51335, 54210, 54396, 57166, 62799, 51850, null], // Jun: total 51,335 (dom 39,635 + exp 11,700); supplier-fire production loss ~13,900. Jul: 54,210 (+23.3% YoY); Aug: 54,396 (+23.6% YoY), highest-ever Hyundai August; Sep: wholesale dispatch 57,166 (+10.9% YoY, +5.1% MoM) — AutoPunditz OEM-wise dispatch table; Oct: wholesale dispatch 62,799 (CarToq/Autocar); Nov: wholesale dispatch 51,850 (+3% YoY, -17.4% MoM) — AutoPunditz OEM-wise dispatch table
    "Tata Motors": [63558, 63331, 66971, 59000, 59090, 63083, 62611, 65253, 68810, 73894, 60358, null], // March corrected: 67268 unsupported by any source; 66971 confirmed (domestic 66192 + exports 779). Jun: total PV 63,083 (+69% YoY). Jul: 62,611 (+58.4% YoY); Aug: 65,253 (+59.1% YoY), widened lead over Mahindra; Sep: wholesale dispatch 68,810 (+15.3% YoY, +5.5% MoM) — AutoPunditz OEM-wise dispatch table; Oct: domestic dispatch 73,894 (+20.9% YoY, Autocar/CarToq agree); Nov: wholesale dispatch 60,358 (+5.1% YoY) — AutoPunditz OEM-wise dispatch table
    "Mahindra": [63366, 60018, 61032, 56331, 58021, 61504, 60048, 59257, 64092, 73338, 56424, null], // Jun: UV incl exports 61,504 (domestic 60,393). Jul: 60,048 (+20.4% YoY); Aug: 59,257 (+50.4% YoY); Sep: wholesale dispatch 64,092 (+14.0% YoY, +8.2% MoM) — AutoPunditz OEM-wise dispatch table; Oct: wholesale dispatch 73,338 (CarToq; VAHAN registration alt 65,055 not used, dispatch basis kept for row consistency); Nov: wholesale dispatch 56,424 (~flat YoY) — AutoPunditz OEM-wise dispatch table
    "Toyota": [35053, 34034, 27479, 30159, 33128, 31016, 30516, 28410, 25027, 29521, 25283, null], // Jun: total 31,016 (dom 28,441 + exp 2,575). Jul: 30,516 (+4.7% YoY); Aug: 28,410 (-3.0% YoY); Sep: wholesale dispatch 25,027 (-7.6% YoY, -11.9% MoM) — AutoPunditz OEM-wise dispatch table; Oct: domestic 29,521 (-26.7% YoY; total incl exports 30,360); Nov: wholesale dispatch 25,283 (-14.4% MoM, -16% YoY) — AutoPunditz OEM-wise dispatch table
    "Kia": [29954, 27610, 27987, 27286, 27586, 24552, 28200, 29042, 32017, 33462, 27402, null], // Jun: 24,552 wholesale (highest-ever June). Jul: 28,200 (+27.4% YoY); Aug: 29,042 (+48.1% YoY); Sep: wholesale dispatch 32,017 (+41.0% YoY, +10.2% MoM) — AutoPunditz OEM-wise dispatch table; Oct: wholesale dispatch 33,462 (record month, +13.22% YoY); Nov: wholesale dispatch 27,402 (+7.5% YoY) — AutoPunditz OEM-wise dispatch table (a separate retail figure of 31,600 exists but dispatch kept for row consistency)
    "Skoda-Volkswagen": [9794, 9000, 8676, 9714, 8379, null, 8425, 7933, 8320, 10718, 7661, null], // Feb restored: RushLane wholesale (Skoda 6,361 + VW 2,639 = 9,000). Jun left pending: no standalone June monthly figure published (only H1 cumulative). Jul: Skoda 5,710 + VW 2,715 = 8,425; Aug: Skoda 5,650 + VW 2,283 = 7,933; Sep: Skoda 6,102 + VW 2,218 = 8,320 (AutoPunditz OEM-wise dispatch table); Oct: Skoda 7,805 + VW 2,913 = 10,718 (not published as a combined total anywhere, arithmetic combination of two separately-sourced dispatch figures); Nov: Skoda 5,525 + VW 2,136 = 7,661 (AutoPunditz OEM-wise dispatch table, both listed separately)
    "MG Motor": [5926, 4957, 6233, 6018, 6048, 7568, 8158, 7508, 8018, 8013, 8708, null], // Feb restored: RushLane wholesale report states MG Motor 4,957 directly. Jun: 7,568 wholesale (+30% YoY). Jul: 8,158 (+22.2% YoY); Aug: 7,508 (+14.1% YoY); Sep: wholesale dispatch 8,018 (+19.2% YoY, +6.8% MoM) — AutoPunditz OEM-wise dispatch table; Oct: wholesale dispatch 8,013 (+25% YoY, company's updated figure supersedes an earlier +19% release); Nov: wholesale dispatch 8,708 (+51.3% YoY) — AutoPunditz OEM-wise dispatch table
    "Honda": [5848, 7212, 5507, 4069, 5111, 5243, 6014, 5385, 4465, 7609, 6047, null], // Jun: domestic 5,243 (total incl exports 8,788). Jul: 6,014 (+48.5% YoY); Aug: 5,385 (+39.9% YoY); Sep: wholesale dispatch 4,465 (-15.8% YoY, -17.1% MoM) — AutoPunditz OEM-wise dispatch table; Oct: domestic 7,609 (total incl exports 8,082; a separate retail-registration figure of 5,429 not used, inconsistent with this row's dispatch basis); Nov: wholesale dispatch 6,047 — AutoPunditz OEM-wise dispatch table
    "Renault": [4839, 3495, 3588, 5413, 4113, 4063, 3293, 2842, 3399, 4577, 4073, null], // Jun: 4,063 (+54.78% YoY). Jul: 3,293 (+27.9% YoY); Aug: 2,842 (-5.7% YoY); Sep: wholesale dispatch 3,399 (-20.3% YoY, +19.6% MoM) — AutoPunditz OEM-wise dispatch table; Oct: domestic 4,577 (+34.7% MoM); Nov: wholesale dispatch 4,073 (+11.2% YoY, -11% MoM) — AutoPunditz OEM-wise dispatch table
    "Nissan": [null, 2230, 2538, 3203, 2948, 3006, 4518, 3426, 3300, 3600, 2726, null], // Feb restored: RushLane wholesale report states Nissan India 2,230 directly. Jun: 3,006 (+42.67% YoY). Jul: 4,518 (+218.2% YoY, Magnite export ramp-up); Aug: 3,426 (+147.5% YoY); Sep: wholesale dispatch 3,300 (+99.8% YoY, -3.7% MoM) — AutoPunditz OEM-wise dispatch table; Oct: domestic 3,600 per company (model-dispatch breakdown sums to 3,594, essentially the same figure); Nov: wholesale dispatch 2,726 (+42.9% YoY) — AutoPunditz OEM-wise dispatch table
    "BMW": [null, null, 1559, null, null, null, 1702, null, 1970, 1770, null, null], // Jan/Feb left pending: 3 conflicting VAHAN-data citations found (1,962 / 1,873 / 2,040 for Jan) with no way to confirm which is canonical. Jul: 1,702 retail registrations (segment-leading premium brand); Aug left pending: only H1/cumulative BMW Group figures found, no standalone August brand figure; Sep: 1,970 FADA retail (BMW not in the OEM wholesale-dispatch table this month); Oct: 1,770 FADA retail (+6.5% YoY); Nov left pending: no standalone November BMW total found — only its luxury-EV-segment share (912 units) and a CY2026 "~20,000 units" company outlook were published, neither giving BMW's full monthly figure
    "BYD India": [231, 306, 414, 469, 686, 860, 749, 543, 836, 737, 645, null] // corrected: prior figures (850-1020) had no supporting source; VAHAN retail data confirms these much lower values (BYD is 100% EV, so PV-all = EV-all). Jun: 860 (VAHAN, new monthly high). Jul: 749 (+22.2% YoY, -19.1% MoM off Jun high); Aug: 543 (-6.5% YoY, -27.5% MoM); Sep: 836 (company-reported EV sales, 41.0% EV-segment share); Oct: 737 (= its EV figure); Nov: 645 (= its EV figure); BMW not in table either month
  }
};

const pvSourceNotes = {
  2024: {
    January: "Manufacturer monthly domestic sales (OEM/SIAM) - Jan 2024",
    February: "Manufacturer monthly domestic sales (OEM/SIAM) - Feb 2024",
    March: "Manufacturer monthly domestic sales (OEM/SIAM) - Mar 2024",
    April: "Manufacturer monthly domestic sales (OEM/SIAM) - Apr 2024",
    May: "Manufacturer monthly domestic sales (OEM/SIAM) - May 2024",
    June: "Manufacturer monthly domestic sales (OEM/SIAM) - Jun 2024",
    July: "Manufacturer monthly domestic sales (OEM/SIAM) - Jul 2024",
    August: "Manufacturer monthly domestic sales (OEM/SIAM) - Aug 2024",
    September: "Manufacturer monthly domestic sales (OEM/SIAM) - Sep 2024",
    October: "Manufacturer monthly domestic sales (OEM/SIAM) - Oct 2024",
    November: "Manufacturer monthly domestic sales (OEM/SIAM) - Nov 2024",
    December: "Manufacturer monthly domestic sales (OEM/SIAM) - Dec 2024"
  },
  2025: {
    January: "FADA retail report (RushLane) - Jan 2025",
    February: "FADA retail report (RushLane) - Feb 2025",
    March: "FADA retail report (RushLane) - Mar 2025",
    April: "FADA retail report (RushLane) - Apr 2025",
    May: "FADA retail report (RushLane) - May 2025",
    June: "FADA retail report (RushLane) - Jun 2025",
    July: "FADA retail report (RushLane) - Jul 2025",
    August: "FADA retail report (RushLane) - Aug 2025",
    September: "FADA retail report (RushLane) - Sep 2025",
    October: "FADA retail report (RushLane) - Oct 2025",
    November: "FADA retail report (RushLane) - Nov 2025",
    December: "FADA retail report (RushLane); CY2025 roundup reconciliation - Dec 2025"
  },
  2026: {
    January: "TOI Jan 2026 top manufacturer report",
    February: "TOI Feb 2026 OEM sales report",
    March: "NBT March 2026 brand ranking",
    April: "NBT April 2026 brand ranking",
    May: "TOI and AutoPunditz May 2026 reports",
    June: "Official OEM June 2026 sales press releases (Maruti/Hyundai/Toyota/Kia/Tata/Mahindra); RushLane top-6 & Autocar June 2026",
    July: "AutoPunditz Jul 2026 OEM brand table (Maruti/Tata/Mahindra/Hyundai/Toyota/Kia/MG/Honda/Skoda/Nissan/Renault/VW); BMW retail via AutoPunditz BMW-Mercedes report; BYD via AutoPunditz EV report",
    August: "AutoPunditz Aug 2026 OEM brand table (India Car Sales Snapshot); BYD via AutoPunditz EV registrations report",
    September: "AutoPunditz Sep 2026 OEM-wise dispatch table; BMW via FADA retail (not in dispatch table); BYD/EV splits via Autocar India Sep 2026 EV sales report",
    October: "CarToq/Autocar/AutoPunditz Oct 2026 OEM dispatch reports (Maruti/Hyundai/Tata/Mahindra/Toyota/Kia/MG/Honda/Renault/Nissan); Skoda+VW combined from separately-sourced dispatch figures; BMW via FADA retail; BYD/EV splits via Autocar India Oct 2026 EV sales report",
    November: "AutoPunditz Nov 2026 OEM-wise dispatch table (direct full-table fetch, Skoda/VW listed separately); BMW left pending — no standalone November total published; BYD/EV splits via Autocar India Nov 2026 EV sales report"
  }
};

// ── 4-Wheeler IC Engine Data ───────────────────────────────────────
const pvICEBrands = [
  { name: "Maruti Suzuki ICE", color: "#145da0", short: "MS" },
  { name: "Hyundai ICE", color: "#2b6f8a", short: "HY" },
  { name: "Tata Motors ICE", color: "#5c6bc0", short: "TA" },
  { name: "Mahindra ICE", color: "#a12635", short: "MA" },
  { name: "Toyota ICE", color: "#b8403f", short: "TY" },
  { name: "Kia ICE", color: "#111827", short: "KI" }
];

const pvICESales = {
  2024: {
    "Maruti Suzuki ICE": [170214, 163397, 156330, 140448, 146694, 139918, 140354, 145570, 148061, 163130, 144238, 132523],
    "Hyundai ICE":      [56825, 50950, 52681, 49911, 48891, 43827, 49322, 50910, 50851, 54958, 47836, 41688],
    "Tata Motors ICE":  [48233, 46061, 44797, 43083, 39442, 38154, 40054, 39386, 37059, 41231, 42921, 39489],
    "Mahindra ICE":     [42468, 41851, 39981, 40428, 42698, 39482, 41063, 42677, 50442, 53824, 45537, 40709],
    "Toyota ICE":       [23800, 24500, 27180, 20494, 24600, 27474, 23600, 24200, 23300, 28850, 26323, 29529],
    "Kia ICE":          [21400, 19000, 19900, 19500, 21300, 22500, 22400, 22944, 23523, 22753, 20600, 18995]
  },
  2025: {
    "Maruti Suzuki ICE": [211074, 118149, 132423, 138021, 116899, 116544, 129164, 127905, 123242, 239567, 155321, 150123], // = Total (Maruti EV is all-zero in 2025; e-Vitara launched 2026)
    "Hyundai ICE": [59537, 37418, 41662, 42965, 37583, 37794, 42429, 41576, 35262, 64998, 49030, 48151], // = Total minus corrected Hyundai EV
    "Tata Motors ICE": [48837, 34871, 43752, 39629, 32318, 30222, 34175, 30898, 35006, 68113, 45948, 45698], // = Total minus corrected Tata EVs
    "Mahindra ICE": [51226, 39411, 44353, 45426, 41060, 37890, 39407, 39953, 34416, 64007, 51077, 44816], // = Total minus corrected Mahindra EV
    "Toyota ICE": [28907, 21561, 23328, 23344, 22031, 22543, 25370, 24954, 20303, 34868, 27320, 26012], // = Total (Toyota has no separate EV line)
    "Kia ICE": [22169, 18794, 21997, 21618, 16810, 18005, 19494, 18212, 16727, 32961, 23805, 20568] // = Total (Kia has no separate EV line)
  },
  2026: {
    "Maruti Suzuki ICE": [215828, 213781, 171970, 186474, 241097, 198494, 194613, 175566, 180735, 211185, 187104, null], // Jul/Aug: All minus e-Vitara EV (1,590 / 1,405). Sep: All minus e-Vitara EV (1,103) = 180,735; Oct: 212,384 − 1,199 = 211,185; Nov: 189,123 − 2,019 = 187,104
    "Hyundai ICE":      [65581,  65830,  48147,  51386,  47377,  50988,  53644, 53876, 56374, 62040, 51363, null], // Jul: All minus EV (566). Aug: EV not separately published — estimated ~520 units from Jul level and industry-wide ~7% MoM EV softness; ICE = All minus that estimate (flagged, not a sourced figure). Sep: All minus EV (792, Creta Electric + Ioniq, per Autocar India EV report) = 56,374; Oct: 62,799 − 759 = 62,040; Nov: 51,850 − 487 = 51,363
    "Tata Motors ICE":  [55551,  57773,  58718,  50457,  48751,  51060,  48933, 52094, 54041, 59240, 44893, null], // Jul: All minus EV (13,678). Aug: All minus EV (13,159, = 42.87% of Aug's 30,696 total EV-car registrations per VAHAN). Sep: All minus EV (14,769) = 54,041; Oct: 73,894 − 14,654 = 59,240; Nov: 60,358 − 15,465 = 44,893
    "Mahindra ICE":     [59698,  57105,  55788,  50918,  51811,  53859,  52306, 52793, 56313, 64797, 48710, null], // Jul: All minus EV (7,742). Aug: All minus EV (6,464). Sep: All minus EV (7,779) = 56,313; Oct: 73,338 − 8,541 = 64,797; Nov: 56,424 − 7,714 = 48,710 (Mahindra EV's November figure is VAHAN-registration basis, not dispatch — this subtraction mixes bases since no dispatch-basis EV split was published)
    "Toyota ICE":       [35053,  34034,  27479,  30159,  33128,  31016,  30516, 28410, 25027, 29521, 25283, null], // Jul/Aug/Sep: = All (Toyota has no separate EV line); Oct/Nov: = All
    "Kia ICE":          [29954,  27610,  27987,  27286,  27586,  24552,  28200, 29042, 32017, 33462, 27402, null] // Jul/Aug/Sep: = All (Kia had no separate EV line until Syros EV launched in Aug; Kia EV not yet tracked as its own row); Oct/Nov: = All
  }
};

const pvICESourceNotes = {
  2024: {
    January: "Estimated ICE dispatch (Total minus VAHAN EV) - Jan 2024",
    February: "Estimated ICE dispatch (Total minus VAHAN EV) - Feb 2024",
    March: "Estimated ICE dispatch (Total minus VAHAN EV) - Mar 2024",
    April: "Estimated ICE dispatch (Total minus VAHAN EV) - Apr 2024",
    May: "Estimated ICE dispatch (Total minus VAHAN EV) - May 2024",
    June: "Estimated ICE dispatch (Total minus VAHAN EV) - Jun 2024",
    July: "Estimated ICE dispatch (Total minus VAHAN EV) - Jul 2024",
    August: "Estimated ICE dispatch (Total minus VAHAN EV) - Aug 2024",
    September: "Estimated ICE dispatch (Total minus VAHAN EV) - Sep 2024",
    October: "Estimated ICE dispatch (Total minus VAHAN EV) - Oct 2024",
    November: "Estimated ICE dispatch (Total minus VAHAN EV) - Nov 2024",
    December: "Estimated ICE dispatch (Total minus VAHAN EV) - Dec 2024"
  },
  2025: {
    January: "Derived: corrected PV-All retail minus corrected PV-EV retail - Jan 2025",
    February: "Derived: corrected PV-All retail minus corrected PV-EV retail - Feb 2025",
    March: "Derived: corrected PV-All retail minus corrected PV-EV retail - Mar 2025",
    April: "Derived: corrected PV-All retail minus corrected PV-EV retail - Apr 2025",
    May: "Derived: corrected PV-All retail minus corrected PV-EV retail - May 2025",
    June: "Derived: corrected PV-All retail minus corrected PV-EV retail - Jun 2025",
    July: "Derived: corrected PV-All retail minus corrected PV-EV retail - Jul 2025",
    August: "Derived: corrected PV-All retail minus corrected PV-EV retail - Aug 2025",
    September: "Derived: corrected PV-All retail minus corrected PV-EV retail - Sep 2025",
    October: "Derived: corrected PV-All retail minus corrected PV-EV retail - Oct 2025",
    November: "Derived: corrected PV-All retail minus corrected PV-EV retail - Nov 2025",
    December: "Derived: corrected PV-All retail minus corrected PV-EV retail - Dec 2025"
  },
  2026: {
    January: "Estimated ICE dispatch (Total minus VAHAN EV)",
    February: "Estimated ICE dispatch (Total minus VAHAN EV)",
    March: "Estimated ICE dispatch (Total minus VAHAN EV)",
    April: "Estimated ICE dispatch (Total minus VAHAN EV)",
    May: "Estimated ICE dispatch (Total minus VAHAN EV)",
    June: "Derived: OEM total sales minus VAHAN EV registrations - Jun 2026",
    July: "Derived: OEM total sales minus VAHAN EV registrations - Jul 2026",
    August: "Derived: OEM total sales minus VAHAN EV registrations - Aug 2026 (Hyundai EV component estimated, see pvEVSales note)",
    September: "Derived: OEM dispatch total minus Autocar India EV sales report - Sep 2026",
    October: "Derived: OEM dispatch total minus Autocar India EV sales report - Oct 2026",
    November: "Derived: OEM dispatch total minus Autocar India EV sales report - Nov 2026 (Mahindra EV figure is registration-basis, a basis mix — see pvICESales note)"
  }
};

// ── 4-Wheeler EV Data ──────────────────────────────────────────────
const pvEVBrands = [
  { name: "Tata EVs", color: "#23745a", short: "TA" },
  { name: "MG Motor EV", color: "#8a3ffc", short: "MG" },
  { name: "Mahindra EV", color: "#a12635", short: "MA" },
  { name: "BYD India", color: "#16a085", short: "BY" },
  { name: "Maruti Suzuki EV", color: "#145da0", short: "MS" },
  { name: "Hyundai EV", color: "#2b6f8a", short: "HY" }
];

const pvEVSales = {
  2024: {
    "Tata EVs":        [5800, 5100, 5500, 4900, 4700, 4600, 4900, 5100, 4800, 6900, 4196, 4935], // CY2024 total ~61,435 (VAHAN); Nov sourced
    "MG Motor EV":     [900, 950, 1100, 1150, 1200, 1300, 1500, 1700, 2400, 3200, 3000, 3064], // CY2024 total ~21,464; ramped after Windsor launch
    "Mahindra EV":     [600, 550, 650, 580, 520, 540, 560, 600, 620, 680, 685, 715], // CY2024 total ~7,300 (XUV400)
    "BYD India":       [210, 180, 240, 210, 190, 200, 210, 220, 190, 450, 310, 390], // CY2024 ~3,000 units
    "Maruti Suzuki EV": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // Maruti had no EV in 2024 (e-Vitara launched 2025)
    "Hyundai EV":      [290, 250, 320, 290, 260, 280, 290, 290, 250, 610, 410, 520] // estimated (Ioniq 5 / Kona); Creta EV launched 2025
  },
  2025: {
    "Tata EVs": [5047, 3825, 4710, 4436, 4351, 4708, 6311, 7388, 6145, 7239, 6096, 6441], // corrected to sourced monthly retail figures (autocarpro/RushLane); CY2025 total ~66,697 vs confirmed 70,004 (~4.7% gap, within FADA monthly-revision tolerance)
    "MG Motor EV": [4237, 3270, 3889, 3462, 3765, 3972, 5089, 4781, 3912, 4549, 3658, 3555], // corrected; Apr/May derived from Apr-Oct 7-month total; CY2025 total ~48,139 vs confirmed 51,387
    "Mahindra EV": [688, 478, 1944, 2979, 2500, 3029, 2800, 3679, 3243, 3911, 2920, 3066], // corrected; May/Jul/Aug derived from Apr-Oct 7-month total; CY2025 total ~31,237 vs confirmed 33,513
    "BYD India": [313, 254, 396, 346, 494, 476, 459, 450, 547, 1005, 425, 237], // = PV-All BYD row exactly (BYD is 100% EV in India)
    "Maruti Suzuki EV": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // confirmed: Maruti's first EV (e-Vitara) launched Feb 2026, none sold in 2025
    "Hyundai EV": [321, 738, 849, 677, 606, 512, 580, 650, 550, 444, 537, 262] // corrected; Jul/Aug/Sep/Nov derived as remainder against confirmed CY2025 total of 6,726
  },
  2026: {
    "Tata EVs":        [8007, 5558, 8253, 8543, 10339, 12023, 13678, 13159, 14769, 14654, 15465, null], // corrected to VAHAN retail data (e-vehicleinfo/carbike360/RushLane EV roundups) — prior figures were unsupported estimates. Jun: 12,023 VAHAN (Tata wholesale 14,800), new high. Jul: 13,678 (+103.2% YoY, #1 EV brand at 42.5% share); Aug: 13,159 (= 42.87% of 30,696 total EV-car registrations); Sep: 14,769 (+100.9% YoY, 41.03% EV-segment share) — Autocar India Sep 2026 EV sales report; Oct: 14,654 (40.7% EV share); Nov: 15,465 (42.4% share) — Autocar India EV sales report
    "MG Motor EV":     [4703, 3310, 5141, 5006, 4985, 5785, 5689, 4622, 5242, 5938, 5643, null], // corrected to VAHAN retail data — prior figures were unsupported estimates. Jun: 5,785 VAHAN (+23% YoY). Jul: 5,689 (-3.6% YoY); Aug: 4,622 (-17.8% YoY); Sep: 5,242 (+9.2% YoY) — Autocar India Sep 2026 EV sales report; Oct: 5,938 (+11% YoY); Nov: 5,643 — Autocar India EV sales report
    "Mahindra EV":     [3668, 2913, 5244, 5413, 6210, 7645, 7742, 6464, 7779, 8541, 7714, null], // corrected to VAHAN retail data — prior figures were unsupported estimates. Jun: 7,645 VAHAN, first time above 7,000. Jul: 7,742 (+126.6% YoY); Aug: 6,464 (+56.2% YoY); Sep: 7,779 (+95.8% YoY) — Autocar India Sep 2026 EV sales report; Oct: 8,541 (23.7% share, highest-ever electric-SUV month); Nov: 7,714 (23.1% share, VAHAN registration basis — no dispatch-basis figure published) — Autocar India EV sales report
    "BYD India":       [231, 306, 414, 469, 686, 860, 749, 543, 836, 737, 645, null], // corrected to VAHAN retail data — prior figures were unsupported estimates. Jun: 860 VAHAN. Jul: 749 (+22.2% YoY); Aug: 543 (-6.5% YoY); Sep: 836 (+14.2% YoY) — Autocar India Sep 2026 EV sales report; Oct: 737; Nov: 645 — Autocar India EV sales report
    "Maruti Suzuki EV": [215, 214, 949, 1230, 1591, 1896, 1590, 1405, 1103, 1199, 2019, null], // corrected to VAHAN retail data — prior figures were unsupported estimates. Jun: 1,896 e-Vitara (highest since Jan launch). Jul: 1,590 e-Vitara (5th straight 4-digit month); Aug: 1,405 (-16% MoM); Sep: 1,103 e-Vitara (slipped to 6th place, behind Kia's 1,263) — Autocar India Sep 2026 EV sales report; Oct: 1,199; Nov: 2,019 — Autocar India EV sales report
    "Hyundai EV":      [333, 304, 476, 516, 460, 347, 566, 520, 792, 759, 487, null] // corrected to VAHAN retail data — prior figures were unsupported estimates. Jun: 347 VAHAN (-42% YoY). Jul: 566 (-21.3% YoY, +51.3% MoM). Aug: no standalone Creta EV/Ioniq figure published separately from combined Creta total — estimated ~520 from Jul level and industry EV softness in Aug (flagged, not directly sourced); Hyundai ICE Aug derived from this estimate. Sep: 792 (Creta Electric + Ioniq 5, per Autocar India EV report) — supersedes the Aug estimate, no longer carried forward; Oct: 759; Nov: 487 — Autocar India EV sales report
  }
};

const pvEVSourceNotes = {
  2024: {
    January: "VAHAN Passenger EV retail channels - Jan 2024",
    February: "VAHAN Passenger EV retail channels - Feb 2024",
    March: "VAHAN Passenger EV retail channels - Mar 2024",
    April: "VAHAN Passenger EV retail channels - Apr 2024",
    May: "VAHAN Passenger EV retail channels - May 2024",
    June: "VAHAN Passenger EV retail channels - Jun 2024",
    July: "VAHAN Passenger EV retail channels - Jul 2024",
    August: "VAHAN Passenger EV retail channels - Aug 2024",
    September: "VAHAN Passenger EV retail channels - Sep 2024",
    October: "VAHAN Passenger EV retail channels - Oct 2024",
    November: "VAHAN Passenger EV retail channels - Nov 2024",
    December: "VAHAN Passenger EV retail channels - Dec 2024"
  },
  2025: {
    January: "VAHAN/FADA EV retail (RushLane/autocarpro) - Jan 2025",
    February: "VAHAN/FADA EV retail (RushLane/autocarpro) - Feb 2025",
    March: "VAHAN/FADA EV retail (RushLane/autocarpro) - Mar 2025",
    April: "VAHAN/FADA EV retail (RushLane/autocarpro) - Apr 2025",
    May: "VAHAN/FADA EV retail (RushLane/autocarpro); some figures derived from multi-month totals - May 2025",
    June: "VAHAN/FADA EV retail (RushLane/autocarpro) - Jun 2025",
    July: "VAHAN/FADA EV retail (RushLane/autocarpro); some figures derived from multi-month totals - Jul 2025",
    August: "VAHAN/FADA EV retail (RushLane/autocarpro); some figures derived from multi-month totals - Aug 2025",
    September: "VAHAN/FADA EV retail (RushLane/autocarpro); some figures derived from multi-month totals - Sep 2025",
    October: "VAHAN/FADA EV retail (RushLane/autocarpro) - Oct 2025",
    November: "VAHAN/FADA EV retail (RushLane/autocarpro) - Nov 2025",
    December: "VAHAN/FADA EV retail (RushLane/cartoq) - Dec 2025"
  },
  2026: {
    January: "VAHAN Passenger EV retail channels (e-vehicleinfo / RushLane)",
    February: "VAHAN Passenger EV retail channels (carbike360 / autocarpro)",
    March: "VAHAN Passenger EV retail channels (e-vehicleinfo)",
    April: "VAHAN Passenger EV retail channels (carbike360 / RushLane)",
    May: "VAHAN Passenger EV retail channels (RushLane / searchev)",
    June: "VAHAN Passenger EV registrations (Autocar Pro / AutoPunditz Jun 2026)",
    July: "VAHAN Passenger EV registrations (AutoPunditz Jul 2026 EV report; Autocar India EV report)",
    August: "VAHAN Passenger EV registrations (AutoPunditz Aug 2026 EV registrations report); Hyundai EV estimated, not directly sourced",
    September: "Autocar India Sep 2026 EV sales report (company-reported EV sales, all 6 brands)",
    October: "Autocar India Oct 2026 EV sales report (company-reported EV sales, all 6 brands)",
    November: "Autocar India Nov 2026 EV sales report; Mahindra EV figure is VAHAN registration basis (no dispatch-basis figure published)"
  }
};

// ── Commercial vehicle data ────────────────────────────────────────────────
const cvBrands = [
  { name: "Tata Motors CV", color: "#1a5fa8", short: "TM" },
  { name: "Mahindra CV", color: "#a12635", short: "MC" },
  { name: "Ashok Leyland", color: "#d04a1a", short: "AL" },
  { name: "Eicher Motors (VECV)", color: "#e07b00", short: "EM" },
  { name: "Maruti Suzuki CV", color: "#145da0", short: "MS" },
  { name: "Daimler India", color: "#57606a", short: "DI" },
  { name: "Force Motors", color: "#8a3ffc", short: "FM" }
];

const cvSales = {
  2024: {
    "Tata Motors CV": [31300, 30800, 32200, 29400, 29000, 29400, 29900, 27207, 28500, 33100, 30400, 31700], // Aug sourced; rest estimated from 2025 trend
    "Mahindra CV": [26000, 24600, 25100, 22300, 21900, 22800, 23300, 22300, 21400, 27000, 24200, 25600], // estimated from 2025 trend
    "Ashok Leyland": [17100, 16600, 18100, 14300, 13800, 14300, 14700, 14300, 13300, 17600, 15200, 16200], // estimated from 2025 trend
    "Eicher Motors (VECV)": [9300, 8700, 11900, 6500, 6900, 7200, 7500, 7100, 6700, 10000, 8100, 8700], // estimated from 2025 trend
    "Maruti Suzuki CV": [4700, 3900, 4000, 3500, 3400, 3600, 3700, 3600, 3400, 4900, 4000, 4400], // estimated from 2025 trend
    "Daimler India": [2050, 1770, 1860, 1670, 1630, 1720, 1770, 1720, 1630, 2140, 1860, 1950], // estimated from 2025 trend
    "Force Motors": [1770, 1630, 1860, 1810, 1670, 1720, 1770, 1720, 1630, 2050, 1770, 1910] // estimated from 2025 trend
  },
  2025: {
    "Tata Motors CV": [31393, 26925, 30354, 30663, 26100, 24436, 25244, 26132, 23827, 34838, 33294, 29560], // corrected to RushLane FADA CV retail reports; Aug derived as remainder vs confirmed CY2025 total 342,766 (exact match)
    "Mahindra CV": [27523, 21149, 24170, 21124, 19816, 19683, 20442, 21718, 21126, 37188, 28225, 22766], // corrected; Aug derived as remainder vs confirmed CY2025 total 284,930 (exact match)
    "Ashok Leyland": [15748, 14393, 16365, 15891, 13763, 13049, 14174, 15239, 13273, 16557, 15375, 15238], // corrected to sourced monthly retail figures; CY2025 sum 179,065 vs confirmed 176,574 (~1.4% over, within FADA revision tolerance)
    "Eicher Motors (VECV)": [7274, 6268, 6777, 7050, 6950, 6901, 7125, 7200, 6972, 7598, 7115, 6737], // corrected; Apr/May/Aug/Sep derived as remainder vs confirmed CY2025 total 83,967 (exact match)
    "Maruti Suzuki CV": [5224, 3669, 3700, 3600, 3550, 3296, 3589, 3450, 3166, 6058, 4531, 4004], // corrected; Mar/Apr/May/Aug/Sep derived as remainder vs confirmed CY2025 total 47,837 (exact match)
    "Daimler India": [2151, 1699, 1850, 1800, 1750, 1641, 1436, 1700, 1567, 1871, 1666, 1780], // corrected; Mar/Apr/May/Aug/Sep derived as remainder vs confirmed CY2025 total 20,911 (exact match)
    "Force Motors": [2000, 1762, 2692, 3646, 2350, 2036, 1950, 2329, 1492, 1823, 2208, 1613] // corrected; Jan/May/Aug derived as remainder vs confirmed CY2025 total 25,901 (exact match); prior Jan figure of 21,621 was a source-extraction error
  },
  2026: {
    "Tata Motors CV":      [36571, 35900, 36380, 36891, 30784, 36599, 34733, 36619, 43487, 39784, 35666, null], // Jun: domestic CV dispatch 36,599 (+31% YoY; total incl exports 40,805). Jul: FADA retail 34,733 (+32.8% YoY, 34.85% market share); Aug: domestic dispatch 36,619 (+33% YoY; total incl exports 44,411, +49% YoY) — methodology switches retail→dispatch between Jul/Aug per source availability; Sep: domestic dispatch 43,487 (HCV 14,171 + ILMCV 7,990 + Passenger Carrier 4,816 + SCV Cargo&Pickup 16,510; total incl exports 51,062, +42.4% YoY); Oct: domestic dispatch 39,784 (+13% YoY; HCV truck 12,030 + SCV cargo/pickup 16,715 + ILMCV 7,213 + passenger carrier 3,826, reconciles exactly; total incl exports 47,652); Nov: domestic 35,666 (+9% YoY; total incl exports 42,028, +18%)
    "Mahindra CV":         [31884, 27014, 26898, 24308, 24079, 26076, 26055, 29910, 30420, 33037, 27275, null], // Jun: domestic CV 26,076 (+35% YoY). Jul: FADA retail 26,055 (+22.4% YoY); Aug: domestic dispatch 29,910 (sub-3.5T CV 27,415 +22% YoY, plus Trucks & Buses/SML 2,495 +47% YoY); Sep: domestic CV-only dispatch 30,420 (LCV<2T 4,044 + LCV 2T-3.5T 26,376; excludes 16,343 three-wheelers from the 46,763 combined CV+3W total Mahindra reported); Oct: domestic CV-only 33,037 (LCV<2T 4,383 + LCV 2T-3.5T 28,654, excludes three-wheelers, same convention); Nov: domestic CV-only 27,275 (LCV<2T 3,325 + LCV 2T-3.5T 23,950)
    "Ashok Leyland":       [19205, 18619, 19384, 14646, 14923, 19194, 17691, 19438, 22157, 18680, 17023, null], // Jun: total 19,194 (+25% YoY). Jul: FADA retail 17,691 (+16.2% YoY); Aug: domestic dispatch 19,438 (+43% YoY; total incl exports 21,038, +38% YoY); Sep: domestic sales 22,157 (M&HCV Bus 2,022 + M&HCV 14,746 + LCV 7,411, +29% YoY; total incl exports 24,049) — a conflicting 20,135-unit domestic figure also circulated (Tractor Junction/CMV360); used the filing-breakdown figure since its components reconcile exactly; Oct: domestic 18,680 (M&HCV 11,102 + LCV 7,578, reconciles exactly; a conflicting 20,224-unit PSU Connect figure and a 21,888 total-incl-exports figure don't reconcile against this breakdown, so weren't used); Nov: domestic 17,023 (+3% YoY; total incl exports 18,726, +2%)
    "Eicher Motors (VECV)":[10601,  9986, 13311,  7318,  7978,  9519, 8724, 7584, 10479, 10587, 6642, null], // Jun: total 9,519 (+29.3% YoY). Jul: FADA retail 8,724 (+15.2% YoY); Aug: domestic dispatch 7,584 (+19.8% YoY; total incl exports 8,434, +17.7% YoY); Sep: domestic trucks+buses 10,479 (SCV/LMD 6,156 + HD truck 3,086 + LMD bus 1,107 + HD bus 130, +57.5% YoY) — NSE filing basis; a separate 11,396-unit "total VECV sales" figure also circulated but isn't used here (different scope, likely includes Volvo-badged trucks); Oct: Eicher-branded domestic trucks+buses 10,587 (+36.2% YoY), same convention; Nov: Eicher-branded domestic 6,642 (-1.2% YoY) — a separate 7,550-unit VECV-wide figure (incl. Volvo) and a 7,302-unit Eicher-brand-incl-exports figure weren't used, different scope
    "Maruti Suzuki CV":    [ 5456,  4489,  4561,   null,   null,  null, 4460, 3107, 3414, 4405, 2898, null], // Apr/May Super Carry-only figures don't match this row's Jan-Mar basis — left pending; Jun likewise pending. Jul: FADA retail 4,460 (+22.7% YoY); Aug: Super Carry dispatch 3,107 (+12.1% YoY); Sep: Super Carry dispatch 3,414 (+18.1% YoY); Oct: Super Carry dispatch 4,405 (single-sourced, lower confidence than other months); Nov: Super Carry dispatch 2,898 (-20% YoY)
    "Daimler India":       [ 2444,   null,  2130,  2283,   null,  null, 1667, null, null, null, null, null], // Jun: no standalone June figure published. Jul: FADA retail 1,667 (+14.2% YoY); Aug/Sep/Oct/Nov: no standalone figure published — this brand has had no monthly release since July
    "Force Motors":        [  null,   null,  2142,  2113,   null,  null, 2610, 3721, 4027, 4011, 3418, null] // Jun: no standalone June sales figure published. Jul: FADA retail 2,610 (+18.6% YoY; total incl non-CV 3,770); Aug: domestic dispatch 3,721 (+62.1% YoY; total incl exports 3,802, +58.2% YoY); Sep: domestic dispatch 4,027 (+62.0% YoY; total incl exports 4,101); Oct: domestic dispatch 4,011 (+48% YoY); Nov: domestic 3,418 (total incl exports 3,501, +21.44% YoY company-reported)
  }
};

const cvSourceNotes = {
  2024: {
    January: "CV monthly sales (OEM filings / estimate) - Jan 2024",
    February: "CV monthly sales (OEM filings / estimate) - Feb 2024",
    March: "CV monthly sales (OEM filings / estimate) - Mar 2024",
    April: "CV monthly sales (OEM filings / estimate) - Apr 2024",
    May: "CV monthly sales (OEM filings / estimate) - May 2024",
    June: "CV monthly sales (OEM filings / estimate) - Jun 2024",
    July: "CV monthly sales (OEM filings / estimate) - Jul 2024",
    August: "CV monthly sales (OEM filings / estimate) - Aug 2024",
    September: "CV monthly sales (OEM filings / estimate) - Sep 2024",
    October: "CV monthly sales (OEM filings / estimate) - Oct 2024",
    November: "CV monthly sales (OEM filings / estimate) - Nov 2024",
    December: "CV monthly sales (OEM filings / estimate) - Dec 2024"
  },
  2025: {
    January: "FADA CV retail report (RushLane) - Jan 2025",
    February: "FADA CV retail report (RushLane) - Feb 2025",
    March: "FADA CV retail report (RushLane) - Mar 2025",
    April: "FADA CV retail report (RushLane) - Apr 2025",
    May: "FADA CV retail report (RushLane) - May 2025",
    June: "FADA CV retail report (RushLane) - Jun 2025",
    July: "FADA CV retail report (RushLane) - Jul 2025",
    August: "Derived from confirmed CY2025 total (RushLane CV retail series did not publish a standalone Aug 2025 article) - Aug 2025",
    September: "FADA CV retail report (RushLane) - Sep 2025",
    October: "FADA CV retail report (RushLane) - Oct 2025",
    November: "FADA CV retail report (RushLane) - Nov 2025",
    December: "FADA CV retail report (RushLane); CY2025 roundup reconciliation - Dec 2025"
  },
  2026: {
    January:  "FADA Jan 2026 CV retail report (RushLane)",
    February: "FADA Feb 2026 CV retail report (RushLane)",
    March:    "FADA Mar 2026 CV retail report (RushLane / trucks.cardekho)",
    April:    "FADA Apr 2026 CV retail report + OEM filings",
    May:      "OEM exchange filings / AutoPunditz May 2026 CV data",
    June:     "Official OEM June 2026 sales releases (Tata/Mahindra/Ashok Leyland/VECV); smaller players pending",
    July:     "FADA CV retail report (TractorJunction / Business Standard Jul 2026)",
    August:   "OEM exchange filings / monthly business updates (Tata/Mahindra/Ashok Leyland/VECV/Maruti/Force); Daimler pending — methodology switches from Jul's FADA retail basis to Aug's OEM dispatch basis, see cvSales notes",
    September: "OEM exchange filings / monthly business updates (Tractor Junction, PSU Connect, Ackodrive) for Tata/Mahindra/Ashok Leyland/VECV/Maruti/Force; Daimler pending — no standalone figure published",
    October:  "OEM exchange filings / monthly business updates (Autocar Pro, Tractor Junction, CarToq) for Tata/Mahindra/Ashok Leyland/VECV/Maruti/Force; Daimler pending — no standalone figure published",
    November: "OEM exchange filings / monthly business updates (Autocar Pro, Finology, Tractor Junction, EquityBulls) for Tata/Mahindra/Ashok Leyland/VECV/Maruti/Force; Daimler pending — no standalone figure since July"
  }
};

// ── 2-Wheeler All Data ───────────────────────────────────────────────────
const tw2wAllBrands = [
  { name: "Hero MotoCorp",   color: "#145da0", short: "HE" },
  { name: "Honda 2W",        color: "#c0392b", short: "HO" },
  { name: "TVS Motor",       color: "#f39c12", short: "TV" },
  { name: "Bajaj Auto",      color: "#27ae60", short: "BA" },
  { name: "Suzuki Moto",     color: "#2980b9", short: "SU" },
  { name: "Royal Enfield",   color: "#6c3483", short: "RE" },
  { name: "Yamaha India",    color: "#16a085", short: "YA" },
  { name: "Ather Energy",    color: "#8e44ad", short: "AT" },
  { name: "Ola Electric",    color: "#e74c3c", short: "OL" },
  { name: "Greaves / Ampere", color: "#34495e", short: "GA" }
];

const tw2wAllSales = {
  2024: {
    "Hero MotoCorp": [480000, 440000, 470000, 513296, 460000, 491415, 347335, 455000, 470000, 657403, 490000, 470000], // Apr/Jun/Jul/Oct sourced (domestic)
    "Honda 2W": [430000, 410000, 440000, 481046, 470000, 482597, 439118, 450000, 440000, 580000, 470000, 460000], // Apr/Jun/Jul sourced (domestic)
    "TVS Motor": [290000, 270000, 290000, 301449, 295000, 255734, 254250, 300000, 310000, 400000, 330000, 340000], // Apr/Jun/Jul sourced (domestic)
    "Bajaj Auto": [195000, 175000, 190000, 216950, 185000, 177207, 168847, 190000, 200000, 255909, 210000, 210000], // Apr/Jun/Jul/Oct sourced (domestic)
    "Suzuki Moto": [75000, 70000, 73000, 72000, 71000, 69000, 70000, 74000, 72000, 95000, 82000, 84000], // estimated from 2025 trend
    "Royal Enfield": [76000, 71000, 74000, 73000, 72000, 69000, 71000, 74000, 72000, 101886, 82000, 85000], // Oct sourced; rest estimated
    "Yamaha India": [57000, 52000, 55000, 53000, 54000, 50000, 51000, 54000, 51000, 72000, 61000, 63000], // estimated from 2025 trend
    "Ather Energy": [13000, 11500, 17429, 13500, 13000, 12500, 13500, 15000, 14000, 22000, 16500, 18500], // Mar sourced (best month); VAHAN retail
    "Ola Electric": [30000, 30000, 52000, 37000, 42000, 36000, 39000, 27000, 24000, 42000, 29000, 19500], // CY2024 total ~407,547 (VAHAN retail)
    "Greaves / Ampere": [3800, 3400, 4800, 4000, 3700, 3500, 3700, 3900, 3600, 5200, 4200, 4600] // estimated from 2025 trend
  },
  2025: {
    "Hero MotoCorp": [412378, 357296, 510086, 511687, 499036, 525136, 412397, 519139, 647582, 604829, 570520, 419243],
    "Honda 2W": [402977, 383918, 401411, 406102, 393383, 388812, 466331, 481021, 414920, 598952, 533645, 392306],
    "TVS Motor": [293860, 276072, 297622, 309274, 309285, 281012, 308720, 368862, 347076, 421631, 365608, 337331],
    "Bajaj Auto": [171299, 136688, 183659, 183069, 184831, 149317, 139279, 184109, 210680, 266470, 202510, 132228],
    "Suzuki Moto": [87834, 76673, 105736, 95214, 87519, 73934, 96029, 91629, 98680, 103454, 96360, 97823],
    "Royal Enfield": [81052, 80799, 88050, 76002, 76608, 76957, 76254, 102876, 103082, 116844, 90405, 93177],
    "Yamaha India": [53000, 48000, 50473, 49500, 50388, 49000, 50365, 51500, 49000, 70000, 60000, 55000],
    "Ather Energy": [13500, 12000, 16000, 14000, 12856, 14500, 16500, 17871, 17000, 24500, 20000, 22058],
    "Ola Electric": [35000, 8600, 31488, 19709, 18501, 16000, 14500, 18972, 12000, 10500, 7567, 6479],
    "Greaves / Ampere": [4800, 4200, 5200, 4500, 4178, 4300, 4600, 4498, 4700, 6500, 5200, 3810]
  },
  2026: {
    "Hero MotoCorp": [520208, 516968, 552148, 532433, 536784, 502890, 501403, 413996, 434280, 598433, 1194438, null], // Jun: domestic 502,890 (incl Vida). Jul: domestic dispatch 501,403 (+21.6% YoY, incl Vida); Aug: VAHAN retail 413,996 (+18.6% YoY) — Jul figure is dispatch, Aug is retail (no standalone Aug dispatch-only figure found), so the Jul→Aug change mixes methodologies; Sep: FADA/VAHAN retail 434,280 (+31.4% YoY, 24.26% share) — AutoPunditz Sep 2026 two-wheeler retail table; Oct: FADA retail 598,433 (domestic dispatch was much higher at 705,084 — retail kept for row consistency); Nov: FADA retail 1,194,438 (+32.8% YoY) — Diwali fell in November this year instead of October, so Oct→Nov shows a calendar-driven retail surge, not a sudden demand shift
    "Honda 2W":      [519579, 513190, 512000, 484000, 459611, 468956, 476436, 447342, 468789, 637630, 857634, null], // Jun: domestic 468,956. Jul: domestic dispatch 476,436 (+2.2% YoY); Aug: VAHAN retail 447,342 (+20.0% YoY, market leader) — Aug domestic dispatch was 517,329 but retail used here to match the rest of this month's row; Sep: FADA/VAHAN retail 468,789 (+38.1% YoY, 26.19% share, market leader) — AutoPunditz Sep 2026 two-wheeler retail table; Oct: FADA retail 637,630; Nov: FADA retail 857,634 (+34.1% YoY) — Diwali-in-November calendar effect, see Hero note
    "TVS Motor":     [383262, 365471, 372383, 348545, 384565, 411014, 437394, 353746, 364640, 458303, 619922, null], // Jun: domestic 411,014 (incl iQube; +47% total, global 565,417). Jul: domestic dispatch 437,394 (+41.7% YoY, incl iQube+Orbiter); Aug: VAHAN retail 353,746 (+25.3% YoY) — Aug domestic dispatch was 433,796 but retail used here for row consistency; Sep: FADA/VAHAN retail 364,640 (+42.4% YoY, 20.37% share) — AutoPunditz Sep 2026 two-wheeler retail table; Oct: FADA retail 458,303 (domestic dispatch was higher at 514,764); Nov: FADA retail 619,922 (+34.0% YoY) — Diwali-in-November calendar effect, see Hero note
    "Bajaj Auto":    [214727, 186164, 221684, 210063, 209528, 166956, 165747, 157149, 166112, 209634, 291951, null], // Jun: domestic 166,956 (+12% YoY). Jul: domestic dispatch 165,747 (+19.0% YoY, incl Chetak); Aug: VAHAN retail 157,149 (+15.3% YoY) — Aug domestic dispatch was 201,898 but retail used here for row consistency; Sep: FADA/VAHAN retail 166,112 (+15.2% YoY, 9.28% share) — AutoPunditz Sep 2026 two-wheeler retail table; Oct: FADA retail 209,634 (domestic dispatch was higher at 292,885); Nov: FADA retail 291,951 (+7.8% YoY) — Diwali-in-November calendar effect, see Hero note
    "Suzuki Moto":   [100296, 101071, 108017,  98054, 110028,  91264, 123216, 104217, 101926, 120931, 116159, null], // Jun: domestic 91,264 (+23% YoY). Jul: domestic dispatch 123,216 (+28.3% YoY); Aug: VAHAN retail 104,217 (+8.4% YoY); Sep: FADA/VAHAN retail 101,926 (+23.6% YoY, 5.69% share) — AutoPunditz Sep 2026 two-wheeler retail table; Oct: FADA retail 120,931 (lower-confidence, single mention); Nov: FADA retail 116,159 (+4.5% YoY)
    "Royal Enfield": [ 93781,  91248,  97940, 104129,  94115, 102930, 105317, 94448, 102226, 123982, 119304, null], // Jun: 102,930 (+33.75% YoY). Jul: 105,317 (+38.1% YoY); Aug: VAHAN retail 94,448 (+23.5% YoY); Sep: FADA/VAHAN retail 102,226 (+22.4% YoY, 5.71% share) — AutoPunditz Sep 2026 two-wheeler retail table; Oct: FADA retail 123,982; Nov: FADA retail 119,304 (-2.9% YoY)
    "Yamaha India":  [ 79000,  67072,  65705,  null,    null, 67621, 72579, 62375, 64292, 79001, 90459, null], // Jun: 67,621 (VAHAN retail). Jul: 72,579 (+44.1% YoY); Aug: 62,375 (+13.1% YoY); Sep: FADA/VAHAN retail 64,292 (+29.6% YoY, 3.59% share) — AutoPunditz Sep 2026 two-wheeler retail table; Oct: FADA retail 79,001; Nov: FADA retail 90,459 (+23.4% YoY)
    "Ather Energy":  [20786, 19738, 35688, 27024, 28211, 31188, 31044, 28757, 30533, 31796, 32758, null], // Jun: 31,188 VAHAN (+95% YoY). Jul: 31,044 domestic dispatch; Aug: 28,757 VAHAN retail (+49.7% YoY) — pure-EV brand, so this equals its EV-row figure each month; Sep: 30,533 VAHAN/FADA retail (+55.6% YoY, 1.71% share); Oct: 31,796; Nov: 32,758
    "Ola Electric":  [ 7221,  3968, 10118, 12171, 15141, 16144, 14105, 13852, 13451, 12096, 8771, null], // Jun: 16,144 VAHAN. Jul: 14,105 VAHAN (-24% YoY); Aug: 13,852 VAHAN (-28.8% YoY) — pure-EV brand, equals its EV-row figure each month; Sep: 13,451 VAHAN/FADA retail (-3.0% YoY); Oct: 12,096; Nov: 8,771
    "Greaves / Ampere": [ 4500,  4478,  7965,  6884,  7703, 10928, 10125, 8613, 9316, 10838, 12696, null] // Jun: 10,928 VAHAN (+152% YoY). Jul: 10,125 VAHAN (+137% YoY); Aug: 8,613 VAHAN (+88.6% YoY) — pure-EV brand, equals its EV-row figure each month; Sep: 9,316 VAHAN/FADA retail (+114.1% YoY); Oct: 10,838; Nov: 12,696
  }
};

const tw2wAllSourceNotes = {
  2024: {
    January: "OEM domestic dispatch report - Jan 2024",
    February: "OEM domestic dispatch report - Feb 2024",
    March: "OEM domestic dispatch report - Mar 2024",
    April: "OEM domestic dispatch report - Apr 2024",
    May: "OEM domestic dispatch report - May 2024",
    June: "OEM domestic dispatch report - Jun 2024",
    July: "OEM domestic dispatch report - Jul 2024",
    August: "OEM domestic dispatch report - Aug 2024",
    September: "OEM domestic dispatch report - Sep 2024",
    October: "OEM domestic dispatch report - Oct 2024",
    November: "OEM domestic dispatch report - Nov 2024",
    December: "OEM domestic dispatch report - Dec 2024"
  },
  2025: {
    January: "RushLane domestic dispatch report; EV (Ather/Ola/Greaves) VAHAN retail estimate - Jan 2025",
    February: "RushLane domestic dispatch report; Bajaj/Suzuki ex-company release; EV VAHAN retail - Feb 2025",
    March: "RushLane domestic dispatch report; EV VAHAN retail estimate - Mar 2025",
    April: "RushLane domestic dispatch report; iQube/Vida sourced (Autocar Pro); Ola/Ather/Greaves VAHAN - Apr 2025",
    May: "RushLane domestic dispatch + EV retail report (Ather/Ola/Greaves sourced) - May 2025",
    June: "RushLane domestic dispatch report; EV VAHAN retail estimate - Jun 2025",
    July: "RushLane domestic dispatch report; EV sourced (RushLane/Gaadiwaadi EV retail) - Jul 2025",
    August: "RushLane domestic dispatch report; Bajaj derived from confirmed monthly total; EV sourced (EVINDIA Aug e2W) - Aug 2025",
    September: "RushLane retail report; Honda/TVS/Bajaj/RE/Suzuki derived via YoY growth on 2024 base - Sep 2025",
    October: "RushLane domestic dispatch report; EV VAHAN retail estimate - Oct 2025",
    November: "RushLane domestic dispatch report; Ola sourced (Gaadiwaadi e2W Nov) - Nov 2025",
    December: "RushLane domestic dispatch report; CY2025 e2W roundup reconciliation (RushLane/Autocar Pro) - Dec 2025"
  },
  2026: {
    January:  "RushLane Jan 2026 2W sales report",
    February: "RushLane Feb 2026 2W sales report",
    March:    "RushLane / OEM filings March 2026",
    April:    "RushLane Apr 2026 2W sales report",
    May:      "RushLane May 2026 2W sales report",
    June:     "Official OEM June 2026 domestic dispatch releases; RushLane / Autocar June 2026 2W (Yamaha VAHAN)",
    July:     "BikeAdvice Jul 2026 domestic dispatch report (Hero/Honda/TVS/Bajaj/Suzuki/RE/Yamaha/Ather); Ola/Greaves via VAHAN retail (Entrackr/AllVoltAuto Jul 2026)",
    August:   "AutoPunditz Aug 2026 VAHAN retail report (all 10 brands); domestic dispatch figures for Hero/Honda/TVS/Bajaj were available from separate Autocar India/Autocar Pro Aug 2026 reports but VAHAN retail used instead for row consistency, see tw2wAllSales notes",
    September: "AutoPunditz Sep 2026 FADA/VAHAN retail report (all 10 brands, 17-OEM full table)",
    October:  "Autocar India / Ackodrive FADA Oct 2026 retail reports; dispatch figures were also available for several brands but retail used throughout for row consistency, see tw2wAllSales notes — Diwali fell in November this year, so October's retail figures are a festive-calendar trough",
    November: "Autocar India / Ackodrive FADA Nov 2026 retail reports (record month, Diwali fell in November this year)"
  }
};

// ── 2-Wheeler IC Engine Data ─────────────────────────────────────────────
const tw2wICEBrands = [
  { name: "Hero MotoCorp ICE",   color: "#145da0", short: "HE" },
  { name: "Honda 2W ICE",        color: "#c0392b", short: "HO" },
  { name: "TVS Motor ICE",       color: "#f39c12", short: "TV" },
  { name: "Bajaj Auto ICE",      color: "#27ae60", short: "BA" },
  { name: "Suzuki Moto ICE",     color: "#2980b9", short: "SU" },
  { name: "Royal Enfield ICE",   color: "#6c3483", short: "RE" },
  { name: "Yamaha India ICE",    color: "#16a085", short: "YA" }
];

const tw2wICESales = {
  2024: {
    "Hero MotoCorp ICE": [477500, 437700, 466800, 510496, 457300, 488815, 344535, 451900, 467000, 652903, 486500, 466200],
    "Honda 2W ICE": [430000, 410000, 440000, 481046, 470000, 482597, 439118, 450000, 440000, 580000, 470000, 460000],
    "TVS Motor ICE": [275000, 256000, 271000, 284449, 278000, 239234, 236250, 281000, 291500, 375000, 309500, 318528],
    "Bajaj Auto ICE": [186000, 165500, 177000, 202950, 170000, 161207, 151847, 172000, 181067, 233909, 188000, 190994],
    "Suzuki Moto ICE": [75000, 70000, 73000, 72000, 71000, 69000, 70000, 74000, 72000, 95000, 82000, 84000],
    "Royal Enfield ICE": [76000, 71000, 74000, 73000, 72000, 69000, 71000, 74000, 72000, 101886, 82000, 85000],
    "Yamaha India ICE": [57000, 52000, 55000, 53000, 54000, 50000, 51000, 54000, 51000, 72000, 61000, 63000]
  },
  2025: {
    "Hero MotoCorp ICE": [408878, 354096, 505586, 505564, 492536, 516636, 401902, 507639, 635582, 589329, 557020, 405394],
    "Honda 2W ICE": [402977, 383918, 401411, 406102, 393383, 388812, 466331, 481021, 414920, 598952, 533645, 392306],
    "TVS Motor ICE": [273860, 257572, 276122, 289538, 287785, 260012, 286478, 342862, 321576, 387631, 332608, 301442],
    "Bajaj Auto ICE": [153299, 120188, 164159, 165069, 165577, 130317, 119610, 160609, 187680, 235470, 172510, 99815],
    "Suzuki Moto ICE": [87834, 76673, 105736, 95214, 87519, 73934, 96029, 91629, 98680, 103454, 96360, 97823],
    "Royal Enfield ICE": [81052, 80799, 88050, 76002, 76608, 76957, 76254, 102876, 103082, 116844, 90405, 93177],
    "Yamaha India ICE": [53000, 48000, 50473, 49500, 50388, 49000, 50365, 51500, 49000, 70000, 60000, 55000]
  },
  2026: {
    "Hero MotoCorp ICE": [507600, 505008, 530714, 517195, 517717, 481098, 478516, 394989, 409974, 568532, 1166396, null], // Jun: 502,890 − Vida 21,792. Jul: 501,403 − Vida 22,887; Aug: 413,996 − Vida 19,007; Sep: 434,280 − Vida 24,306 = 409,974; Oct: 598,433 − 29,901 = 568,532; Nov: 1,194,438 − 28,042 = 1,166,396
    "Honda 2W ICE":      [519202, 512813, 511623, 483623, 459234, 468956, 476436, 447342, 468789, 637630, 857634, null], // Jun: = domestic (Honda EV negligible/untracked). Jul/Aug/Sep/Oct/Nov: = All (same)
    "TVS Motor ICE":     [348822, 333870, 323079, 310862, 342150, 364015, 381895, 304808, 310650, 397874, 561181, null], // Jun: 411,014 − iQube 46,999. Jul: 437,394 − (iQube+Orbiter) 55,499; Aug: 353,746 − 48,938; Sep: 364,640 − 53,990 = 310,650; Oct: 458,303 − 60,429 = 397,874; Nov: 619,922 − 58,741 = 561,181
    "Bajaj Auto ICE":    [189207, 161925, 175438, 177165, 170386, 123722, 120134, 116130, 117729, 160567, 239547, null], // Jun: 166,956 − Chetak 43,234. Jul: 165,747 − Chetak 45,613; Aug: 157,149 − Chetak 41,019; Sep: 166,112 − Chetak 48,383 = 117,729; Oct: 209,634 − 49,067 = 160,567; Nov: 291,951 − 52,404 = 239,547
    "Suzuki Moto ICE":   [100023, 100798, 107744,  97781, 109755,  91264, 123216, 104217, 101926, 120931, 116159, null], // Jun: = domestic (no separate EV line). Jul/Aug/Sep/Oct/Nov: = All (same)
    "Royal Enfield ICE": [ 93781,  91248,  97940, 104129,  94115, 102930, 105317, 94448, 102226, 123982, 119304, null], // Jun: = domestic (no EV line). Jul/Aug/Sep/Oct/Nov: = All (same)
    "Yamaha India ICE":  [ 78897,  66969,  65602,   null,    null,  67621, 72579, 62375, 64292, 79001, 90459, null] // Jun: = domestic (no EV line). Jul/Aug/Sep/Oct/Nov: = All (same)
  }
};

const tw2wICESourceNotes = {
  2024: {
    January: "OEM dispatch minus VAHAN EV retail — Jan 2024",
    February: "OEM dispatch minus VAHAN EV retail — Feb 2024",
    March: "OEM dispatch minus VAHAN EV retail — Mar 2024",
    April: "OEM dispatch minus VAHAN EV retail — Apr 2024",
    May: "OEM dispatch minus VAHAN EV retail — May 2024",
    June: "OEM dispatch minus VAHAN EV retail — Jun 2024",
    July: "OEM dispatch minus VAHAN EV retail — Jul 2024",
    August: "OEM dispatch minus VAHAN EV retail — Aug 2024",
    September: "OEM dispatch minus VAHAN EV retail — Sep 2024",
    October: "OEM dispatch minus VAHAN EV retail — Oct 2024",
    November: "OEM dispatch minus VAHAN EV retail — Nov 2024",
    December: "OEM dispatch minus VAHAN EV retail — Dec 2024"
  },
  2025: {
    January: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — Jan 2025",
    February: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — Feb 2025",
    March: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — Mar 2025",
    April: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — Apr 2025",
    May: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — May 2025",
    June: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — Jun 2025",
    July: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — Jul 2025",
    August: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — Aug 2025",
    September: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — Sep 2025",
    October: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — Oct 2025",
    November: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — Nov 2025",
    December: "Derived: corrected 2W-All minus corrected 2W-EV (Hero/TVS/Bajaj); ICE=All for others — Dec 2025"
  },
  2026: {
    January:  "OEM dispatch minus VAHAN EV retail — Jan 2026",
    February: "OEM dispatch minus VAHAN EV retail — Feb 2026",
    March:    "OEM dispatch minus VAHAN EV retail — Mar 2026",
    April:    "OEM dispatch minus VAHAN EV retail — Apr 2026",
    May:      "OEM dispatch minus VAHAN EV retail — May 2026",
    June:     "OEM domestic dispatch minus VAHAN EV retail — Jun 2026",
    July:     "OEM domestic dispatch minus VAHAN EV retail — Jul 2026",
    August:   "VAHAN retail minus VAHAN EV retail — Aug 2026 (both All and EV drawn from the same Aug retail table for consistency)",
    September: "FADA/VAHAN retail minus e2W registrations — Sep 2026 (both All and EV drawn from AutoPunditz's Sep retail tables for consistency)",
    October:  "FADA retail minus e2W registrations — Oct 2026 (both All and EV from the same retail-basis reports for consistency)",
    November: "FADA retail minus e2W registrations — Nov 2026 (both All and EV from the same retail-basis reports for consistency)"
  }
};

// ── 2-Wheeler EV Data ────────────────────────────────────────────────────
const tw2wEVBrands = [
  { name: "TVS (iQube+Orbiter)", color: "#f39c12", short: "TV" },
  { name: "Bajaj Chetak",        color: "#27ae60", short: "BA" },
  { name: "Ather Energy",        color: "#8e44ad", short: "AT" },
  { name: "Hero Vida",           color: "#145da0", short: "HV" },
  { name: "Ola Electric",        color: "#e74c3c", short: "OL" },
  { name: "Greaves / Ampere",    color: "#34495e", short: "GA" }
];

const tw2wEVSales = {
  2024: {
    "TVS (iQube+Orbiter)": [15000, 14000, 19000, 17000, 17000, 16500, 18000, 19000, 18500, 25000, 20500, 21472], // CY2024 iQube total ~220,472 (VAHAN retail)
    "Bajaj Chetak": [9000, 9500, 13000, 14000, 15000, 16000, 17000, 18000, 18933, 22000, 22000, 19006], // CY2024 total ~193,439; Sep/Dec sourced
    "Ather Energy": [13000, 11500, 17429, 13500, 13000, 12500, 13500, 15000, 14000, 22000, 16500, 18500], // Mar sourced (best month ~17,429)
    "Hero Vida": [2500, 2300, 3200, 2800, 2700, 2600, 2800, 3100, 3000, 4500, 3500, 3800], // estimated; Vida ramped up in 2025
    "Ola Electric": [30000, 30000, 52000, 37000, 42000, 36000, 39000, 27000, 24000, 42000, 29000, 19500], // CY2024 total ~407,547 (No.1 in 2024)
    "Greaves / Ampere": [3800, 3400, 4800, 4000, 3700, 3500, 3700, 3900, 3600, 5200, 4200, 4600] // estimated from 2025 trend
  },
  2025: {
    "TVS (iQube+Orbiter)": [20000, 18500, 21500, 19736, 21500, 21000, 22242, 26000, 25500, 34000, 33000, 35889],
    "Bajaj Chetak": [18000, 16500, 19500, 18000, 19254, 19000, 19669, 23500, 23000, 31000, 30000, 32413],
    "Ather Energy": [13500, 12000, 16000, 14000, 12856, 14500, 16500, 17871, 17000, 24500, 20000, 22058],
    "Hero Vida": [3500, 3200, 4500, 6123, 6500, 8500, 10495, 11500, 12000, 15500, 13500, 13849],
    "Ola Electric": [35000, 8600, 31488, 19709, 18501, 16000, 14500, 18972, 12000, 10500, 7567, 6479],
    "Greaves / Ampere": [4800, 4200, 5200, 4500, 4178, 4300, 4600, 4498, 4700, 6500, 5200, 3810]
  },
  2026: {
    "TVS (iQube+Orbiter)": [34440, 31601, 49304, 37683, 42415, 46999, 55499, 48938, 53990, 60429, 58741, null], // Jun: 46,999 VAHAN (e2w segment leader). Jul: 55,499 (+135.2% YoY, 27.2% e2w share, new high); Aug: 48,938 (+90.8% YoY), retained #1; Sep: 53,990 (e2w registrations, retained #1 among e2w brands); Oct: 60,429 (retail — a model-dispatch sum of iQube+Orbiter came to 60,429 as well, reconciling); Nov: 58,741 (retained #1 among e2w brands)
    "Bajaj Chetak":        [25520, 24239, 46246, 32898, 39142, 43234, 45613, 41019, 48383, 49067, 52404, null], // Jun: 43,234 VAHAN (+80% YoY). Jul: 45,613 (+121.9% YoY); Aug: 41,019 (+235% YoY); Sep: 48,383 (e2w registrations, #2); Oct: 49,067; Nov: 52,404
    "Ather Energy":        [20786, 19738, 35688, 27024, 28211, 31188, 31044, 28757, 30533, 31796, 32758, null], // Jun: 31,188 VAHAN (+95% YoY). Jul: 31,044 (+105.6%/+70.2% YoY depending on dispatch/retail source); Aug: 28,757 (+49.7% YoY); Sep: 30,533 (+55.6% YoY) — matches the FADA/VAHAN retail table's Ather row exactly (pure-EV brand); Oct: 31,796; Nov: 32,758
    "Hero Vida":           [12608, 11960, 21434, 15230, 19067, 21792, 22887, 19007, 24306, 29901, 28042, null], // Jun: 21,792 VAHAN (+175% YoY). Jul: 22,887 (+111% YoY, best-ever month); Aug: 19,007 (+38.0% YoY); Sep: 24,306 (e2w registrations); Oct: 29,901 (retail; company dispatch 30,143 and AutoPunditz "sales" 30,065 are close alternatives — retail kept for row consistency); Nov: 28,042
    "Ola Electric":        [ 7221,  3968, 10118, 12171, 15141, 16144, 14105, 13852, 13451, 12096, 8771, null], // Jun: 16,144 VAHAN. Jul: 14,105 (-24% YoY, only top-10 e2w brand to decline); Aug: 13,852 (-28.8% YoY); Sep: 13,451 (-3.0% YoY) — matches the FADA/VAHAN retail table's Ola row exactly (pure-EV brand); Oct: 12,096; Nov: 8,771 (absent from a separate wholesale-dispatch table checked for November — retail still used, see tw2wAllSourceNotes)
    "Greaves / Ampere":    [ 4500,  4478,  7965,  6884,  7703, 10928, 10125, 8613, 9316, 10838, 12696, null] // Jun: 10,928 VAHAN (+152% YoY). Jul: 10,125 (+137% YoY); Aug: 8,613 (+88.6% YoY); Sep: 9,316 (+114.1% YoY) — matches the FADA/VAHAN retail table's Greaves row exactly (pure-EV brand); Oct: 10,838; Nov: 12,696
  }
};

const tw2wEVSourceNotes = {
  2024: {
    January: "VAHAN retail — Jan 2024",
    February: "VAHAN retail — Feb 2024",
    March: "VAHAN retail — Mar 2024",
    April: "VAHAN retail — Apr 2024",
    May: "VAHAN retail — May 2024",
    June: "VAHAN retail — Jun 2024",
    July: "VAHAN retail — Jul 2024",
    August: "VAHAN retail — Aug 2024",
    September: "VAHAN retail — Sep 2024",
    October: "VAHAN retail — Oct 2024",
    November: "VAHAN retail — Nov 2024",
    December: "VAHAN retail — Dec 2024"
  },
  2025: {
    January: "VAHAN retail; reconciled to confirmed CY2025 OEM total — Jan 2025",
    February: "VAHAN retail; reconciled to confirmed CY2025 OEM total — Feb 2025",
    March: "VAHAN retail; reconciled to confirmed CY2025 OEM total — Mar 2025",
    April: "VAHAN retail (Autocar Pro/Autocar India iQube/Chetak/Vida figures) — Apr 2025",
    May: "VAHAN retail (RushLane 2W Retail Sales May 2025: Ather/Ola/Greaves sourced) — May 2025",
    June: "VAHAN retail; reconciled to confirmed CY2025 OEM total — Jun 2025",
    July: "VAHAN retail (RushLane/Gaadiwaadi Electric 2W Sales Jul 2025) — Jul 2025",
    August: "VAHAN retail (EVINDIA Aug 2025 EV sales report) — Aug 2025",
    September: "VAHAN retail; reconciled to confirmed CY2025 OEM total — Sep 2025",
    October: "VAHAN retail; reconciled to confirmed CY2025 OEM total — Oct 2025",
    November: "VAHAN retail (Gaadiwaadi Electric 2W Sales Nov 2025: Ola sourced) — Nov 2025",
    December: "VAHAN retail; CY2025 e2W roundup reconciliation (RushLane/Autocar Pro) — Dec 2025"
  },
  2026: {
    January:  "VAHAN retail — Autocar India / BusinessToday Jan 2026",
    February: "VAHAN retail — RushLane / Autocar India Feb 2026",
    March:    "VAHAN retail — Autocar India / RushLane Mar 2026",
    April:    "VAHAN retail — Autocar India / RushLane Apr 2026",
    May:      "VAHAN retail — Autocar India / RushLane May 2026",
    June:     "VAHAN retail — BikeAdvice / AutoPunditz Jun 2026 e2W",
    July:     "VAHAN retail — BikeAdvice / AutoPunditz Jul 2026 e2W report (TVS/Bajaj/Ather/Vida/Ola); Greaves via Entrackr Jul 2026",
    August:   "VAHAN retail — AutoPunditz / BikeAdvice Aug 2026 e2W report (all 6 brands)",
    September: "e2W registrations — Autocar Pro Sep 2026 report (TVS/Chetak/Hero Vida); AutoPunditz Sep 2026 retail table (Ather/Ola/Greaves, pure-EV brands)",
    October:  "Autocar Pro Oct 2026 e2W retail report (TVS/Chetak/Hero Vida); retail tables (Ather/Ola/Greaves, pure-EV brands)",
    November: "evindia.online / FADA Nov 2026 e2W retail report (TVS/Chetak/Hero Vida); retail tables (Ather/Ola/Greaves, pure-EV brands)"
  }
};

// ── Segment registry ───────────────────────────────────────────────────────
const segments = {
  passenger:    { brands: pvBrands,       sales: pvSales,       notes: pvSourceNotes },
  pv_ice:       { brands: pvICEBrands,    sales: pvICESales,    notes: pvICESourceNotes },
  pv_ev:        { brands: pvEVBrands,     sales: pvEVSales,     notes: pvEVSourceNotes },
  commercial:   { brands: cvBrands,       sales: cvSales,       notes: cvSourceNotes },
  tw2w_all:     { brands: tw2wAllBrands,  sales: tw2wAllSales,  notes: tw2wAllSourceNotes },
  tw2w_ice:     { brands: tw2wICEBrands,  sales: tw2wICESales,  notes: tw2wICESourceNotes },
  tw2w_ev:      { brands: tw2wEVBrands,   sales: tw2wEVSales,   notes: tw2wEVSourceNotes }
};

let activeBrands      = pvBrands;
let activeSales       = pvSales[2026];

// ── DOM refs ───────────────────────────────────────────────────────────────
const segmentSelect  = document.querySelector("#segmentSelect");
const viewSelect     = document.querySelector("#viewSelect");
const yearSelect     = document.querySelector("#yearSelect");
const tableHead      = document.querySelector("#tableHead");
const tableBody      = document.querySelector("#tableBody");
const tableTitle     = document.querySelector("#tableTitle");
const searchBox      = document.querySelector("#searchBox");
const downloadCsvBtn = document.querySelector("#downloadCsvBtn");
const printTableBtn  = document.querySelector("#printTableBtn");
const themeToggle     = document.querySelector("#themeToggle");
const whatsNewBanner  = document.querySelector("#whatsNewBanner");
const whatsNewDismiss = document.querySelector("#whatsNewDismiss");

// ── Theme toggle ─────────────────────────────────────────────────────────
// No stored preference means "follow the OS setting" (handled purely in
// CSS via prefers-color-scheme); a click always sets an explicit choice
// that overrides the OS setting from then on, in either direction.
const THEME_KEY = "carsaletrack-theme";

function applyTheme(theme) {
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  } else {
    delete document.documentElement.dataset.theme;
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme === "dark" || (theme !== "light" && prefersDark);
  themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

themeToggle.addEventListener("click", () => {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const currentlyDark = document.documentElement.dataset.theme
    ? document.documentElement.dataset.theme === "dark"
    : prefersDark;
  const next = currentlyDark ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

applyTheme(localStorage.getItem(THEME_KEY));

// ── "What changed" callout ──────────────────────────────────────────────
// Identifies the banner's current content so a future edit to the text
// (a new notable change) automatically reappears for everyone, even
// visitors who dismissed an earlier version.
const WHATS_NEW_ID = "2026-11-diwali-calendar-shift";
const WHATS_NEW_KEY = "carsaletrack-whats-new-dismissed";

if (localStorage.getItem(WHATS_NEW_KEY) !== WHATS_NEW_ID) {
  whatsNewBanner.hidden = false;
}

whatsNewDismiss.addEventListener("click", () => {
  localStorage.setItem(WHATS_NEW_KEY, WHATS_NEW_ID);
  whatsNewBanner.hidden = true;
});

function formatUnits(value) {
  return value == null ? "Pending" : value.toLocaleString("en-IN");
}

function previousReleased(values, index) {
  for (let i = index - 1; i >= 0; i -= 1) {
    if (values[i] != null) return { value: values[i], month: months[i] };
  }
  return null;
}

function updateActiveData() {
  const seg         = segments[segmentSelect.value] || segments.passenger;
  activeBrands      = seg.brands;
  const activeYear  = yearSelect.value;
  activeSales       = seg.sales[activeYear] || {};
}

function applyViewConstraints() {
  // YoY needs a prior year to compare against. 2024 is the earliest year in the
  // dataset (no 2023), so it cannot show YoY — disable it and redirect to 2025.
  const year2024Option = yearSelect.querySelector('option[value="2024"]');
  if (viewSelect.value === "yoy") {
    if (yearSelect.value === "2024") {
      yearSelect.value = "2025";
    }
    if (year2024Option) year2024Option.disabled = true;
  } else if (year2024Option) {
    year2024Option.disabled = false;
  }
}

function computeMoMRow(values, priorYearValues) {
  return values.map((value, index) => {
    if (value == null) return null;
    let prior = previousReleased(values, index);
    // For January, fall back to December of the prior year if available.
    if (!prior && index === 0 && priorYearValues && priorYearValues[11] != null) {
      prior = { value: priorYearValues[11], month: months[11] };
    }
    if (!prior) return null;
    return (value - prior.value) / prior.value * 100;
  });
}

function computeYoYRow(currentValues, priorYearValues) {
  return currentValues.map((value, index) => {
    const priorValue = priorYearValues ? priorYearValues[index] : null;
    if (value == null || priorValue == null) return null;
    return (value - priorValue) / priorValue * 100;
  });
}

function formatGrowth(value) {
  return value == null ? "--" : `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
}

function growthClass(value) {
  return value == null ? "pending" : value > 0 ? "up" : value < 0 ? "down" : "flat";
}

function averageGrowth(growthValues) {
  const validValues = growthValues.filter((value) => value != null);
  return validValues.length
    ? validValues.reduce((sum, value) => sum + value, 0) / validValues.length
    : null;
}

function getPriorYearSales() {
  const seg = segments[segmentSelect.value] || segments.passenger;
  return seg.sales[String(Number(yearSelect.value) - 1)] || {};
}

// Sort state: column is "brand", a month index 0-11, or "summary"; null = natural order.
let sortState = { column: null, dir: "desc" };

function buildRows(view, priorYearSales, query) {
  return activeBrands
    .filter((brand) => brand.name.toLowerCase().includes(query))
    .map((brand) => {
      const values = activeSales[brand.name];

      if (view === "figures") {
        const total = values.reduce((sum, item) => sum + (item || 0), 0);
        return {
          name: brand.name,
          cells: values.map((value) => ({
            display: formatUnits(value),
            cls: value == null ? "pending" : "",
            sortVal: value
          })),
          summary: { display: total.toLocaleString("en-IN"), cls: "", sortVal: total }
        };
      }

      const growthValues = view === "mom"
        ? computeMoMRow(values, priorYearSales[brand.name])
        : computeYoYRow(values, priorYearSales[brand.name]);
      const avg = averageGrowth(growthValues);
      return {
        name: brand.name,
        cells: growthValues.map((value) => ({
          display: formatGrowth(value),
          cls: growthClass(value),
          sortVal: value
        })),
        summary: { display: formatGrowth(avg), cls: growthClass(avg), sortVal: avg }
      };
    });
}

function sortRows(rows) {
  if (sortState.column == null) return rows;
  const factor = sortState.dir === "asc" ? 1 : -1;

  return rows.slice().sort((a, b) => {
    if (sortState.column === "brand") {
      return a.name.localeCompare(b.name) * factor;
    }
    const aVal = sortState.column === "summary" ? a.summary.sortVal : a.cells[sortState.column].sortVal;
    const bVal = sortState.column === "summary" ? b.summary.sortVal : b.cells[sortState.column].sortVal;
    // Missing values always sort to the bottom regardless of direction.
    if (aVal == null && bVal == null) return 0;
    if (aVal == null) return 1;
    if (bVal == null) return -1;
    return (aVal - bVal) * factor;
  });
}

function sortIndicator(column) {
  if (sortState.column !== column) return "";
  return sortState.dir === "asc" ? " ▲" : " ▼";
}

// Maps the active sort into an aria-sort attribute so assistive tech announces
// which column is sorted and in which direction; other columns advertise that
// they are sortable via "none".
function ariaSort(column) {
  if (sortState.column !== column) return ' aria-sort="none"';
  return sortState.dir === "asc" ? ' aria-sort="ascending"' : ' aria-sort="descending"';
}

function headerCell(column, label) {
  return `<th class="sortable" scope="col" role="columnheader" tabindex="0" data-col="${column}"${ariaSort(column)}>${label}${sortIndicator(column)}</th>`;
}

function renderTable() {
  const query = searchBox.value.trim().toLowerCase();
  const view  = viewSelect.value;
  const priorYearSales = getPriorYearSales();

  const viewLabel = view === "mom" ? "month-on-month growth" : view === "yoy" ? "year-on-year growth" : "monthly sales";
  tableTitle.textContent = `${yearSelect.value} ${viewLabel} table`;

  const lastHeader = view === "figures" ? "Total" : view === "mom" ? "Avg MoM" : "Avg YoY";
  tableHead.innerHTML = `
    <tr>
      <th class="compare-col" scope="col">Compare</th>
      ${headerCell("brand", "Brand")}
      ${months.map((month, index) => headerCell(index, month.slice(0, 3))).join("")}
      ${headerCell("summary", lastHeader)}
    </tr>
  `;

  const rows = sortRows(buildRows(view, priorYearSales, query));

  tableBody.innerHTML = rows.map((row) => {
    const checked  = compareBrands.has(row.name);
    const disabled = !checked && compareBrands.size >= MAX_COMPARE;
    return `
    <tr>
      <td class="compare-col"><input type="checkbox" class="compare-check" data-brand="${escapeAttr(row.name)}" aria-label="Compare ${escapeAttr(row.name)}"${checked ? " checked" : ""}${disabled ? " disabled" : ""}></td>
      <td>${row.name}</td>
      ${row.cells.map((cell) => `<td class="${cell.cls}">${cell.display}</td>`).join("")}
      <td class="${row.summary.cls}">${row.summary.display}</td>
    </tr>
  `;
  }).join("");
}

function downloadCSV() {
  const query = searchBox.value.trim().toLowerCase();
  const view  = viewSelect.value;
  const priorYearSales = getPriorYearSales();
  const filteredBrands = activeBrands.filter((brand) => brand.name.toLowerCase().includes(query));

  let csvContent = "";

  const lastHeader = view === "figures" ? "Total" : view === "mom" ? "Avg MoM %" : "Avg YoY %";
  const headerRow = ["Brand", ...months, lastHeader];
  csvContent += headerRow.join(",") + "\r\n";

  filteredBrands.forEach((brand) => {
    const values = activeSales[brand.name];
    let dataRow;

    if (view === "figures") {
      const total = values.reduce((sum, item) => sum + (item || 0), 0);
      const cleanValues = values.map((val) => (val === null ? "Pending" : val));
      dataRow = [brand.name, ...cleanValues, total];
    } else {
      const growthValues = view === "mom"
        ? computeMoMRow(values, priorYearSales[brand.name])
        : computeYoYRow(values, priorYearSales[brand.name]);
      const avg = averageGrowth(growthValues);
      const cleanValues = growthValues.map((val) => (val == null ? "--" : `${val.toFixed(1)}%`));
      dataRow = [brand.name, ...cleanValues, avg == null ? "--" : `${avg.toFixed(1)}%`];
    }

    // Quote fields containing commas, quotes, or newlines and double any
    // embedded quotes, per RFC 4180.
    const formattedRow = dataRow.map(item => {
      const str = String(item);
      return /[",\r\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
    });

    csvContent += formattedRow.join(",") + "\r\n";
  });

  const segmentLabel = segmentSelect.options[segmentSelect.selectedIndex].text;
  const viewSlug = view === "figures" ? "Figures" : view === "mom" ? "MoM" : "YoY";
  const segmentSlug = segmentLabel
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

  // Build the download from a Blob rather than a data: URI. A data URI runs the
  // CSV through encodeURI, which leaves literal "%" (present in growth cells and
  // headers) unescaped and produces malformed percent-sequences like "%%0D";
  // a Blob URL sidesteps that and has no length limit. A leading BOM keeps Excel
  // reading the file as UTF-8.
  const blob = new Blob(["﻿" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `India_Vehicle_Sales_${yearSelect.value}_${segmentSlug}_${viewSlug}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ── Cross-segment search ────────────────────────────────────────────────────
// Independent of the segment/view selects above: finds a brand name across
// every segment at once, using the selected year's raw figures (growth-view
// aggregation across segments with different bases isn't attempted here —
// this is a "where does this brand appear" lookup, not another growth view).
const crossSearchBox   = document.querySelector("#crossSearchBox");
const crossSearchWrap  = document.querySelector("#crossSearchWrap");
const crossSearchBody  = document.querySelector("#crossSearchBody");
const crossSearchEmpty = document.querySelector("#crossSearchEmpty");

function segmentLabel(key) {
  const option = segmentSelect.querySelector(`option[value="${key}"]`);
  return option ? option.textContent : key;
}

function renderCrossSearch() {
  const query = crossSearchBox.value.trim().toLowerCase();

  if (!query) {
    crossSearchWrap.hidden = true;
    crossSearchEmpty.hidden = true;
    crossSearchBody.innerHTML = "";
    return;
  }

  const year = yearSelect.value;
  const rows = [];

  Object.keys(segments).forEach((segmentKey) => {
    const seg = segments[segmentKey];
    const yearSales = seg.sales[year] || {};
    seg.brands
      .filter((brand) => brand.name.toLowerCase().includes(query))
      .forEach((brand) => {
        const values = yearSales[brand.name] || new Array(12).fill(null);
        let latestIndex = -1;
        for (let i = 11; i >= 0; i -= 1) {
          if (values[i] != null) { latestIndex = i; break; }
        }
        const total = values.reduce((sum, value) => sum + (value || 0), 0);
        rows.push({
          segment: segmentLabel(segmentKey),
          brand: brand.name,
          latestMonth: latestIndex >= 0 ? `${months[latestIndex]} ${year}` : "—",
          latestValue: latestIndex >= 0 ? formatUnits(values[latestIndex]) : "Pending",
          total: total.toLocaleString("en-IN")
        });
      });
  });

  if (!rows.length) {
    crossSearchWrap.hidden = true;
    crossSearchEmpty.hidden = false;
    return;
  }

  crossSearchEmpty.hidden = true;
  crossSearchWrap.hidden = false;
  crossSearchBody.innerHTML = rows.map((row) => `
    <tr>
      <td>${row.segment}</td>
      <td>${row.brand}</td>
      <td>${row.latestMonth}</td>
      <td>${row.latestValue}</td>
      <td>${row.total}</td>
    </tr>
  `).join("");
}

// ── Trend chart ─────────────────────────────────────────────────────────────
// Categorical trio only (var(--series-1/2/3)): the dataviz reference palette
// validates all-pairs CVD safety for its first three slots in any combination,
// which lets us cap the chart at 3 series without worrying which 3 the user
// (or the "top movers" default) actually picks.
const chartSvg      = document.querySelector("#trendChart");
const chartLegend   = document.querySelector("#chartLegend");
const chartTooltip  = document.querySelector("#chartTooltip");
const chartWrap     = document.querySelector("#chartWrap");
const chartSubtitle = document.querySelector("#chartSubtitle");
const downloadChartBtn = document.querySelector("#downloadChartBtn");

const MAX_COMPARE = 3;

let compareBrands = new Set();
let chartState = null;
let focusedMonth = 11;

function escapeAttr(str) {
  return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

// Segments carry 7-13 brands but only 3 slots are validated CVD-safe for
// every pairing (see the dataviz skill's palette.md), so a fixed per-brand
// color can't be guaranteed collision-free — two brands 3 apart in the
// natural list would silently share a color. Distinctness among whichever
// <=3 brands are actually on screen has to win over cross-render stability,
// so the slot is just the brand's position in the currently displayed list.
// The tradeoff: removing one shown brand can shift another's color, which
// is far better than two shown brands becoming indistinguishable.
function seriesColorForSlot(slotIndex) {
  return `var(--series-${(slotIndex % MAX_COMPARE) + 1})`;
}

// Rounds a raw axis span to a "clean" step (1/2/5 × a power of ten) so ticks
// read as 0 / 500 / 1,000 rather than jagged fractions.
function niceStep(roughValue) {
  const safeValue = roughValue || 1;
  const magnitude = Math.pow(10, Math.floor(Math.log10(safeValue)));
  const normalized = safeValue / magnitude;
  const step = normalized < 1.5 ? 1 : normalized < 3 ? 2 : normalized < 7 ? 5 : 10;
  return step * magnitude;
}

// The default top-3 is always ranked by sales volume, never by the currently
// selected view's own metric: ranking MoM/YoY view by its own average growth
// would let a brand with one or two data points (mostly "Pending" months)
// outrank the real volume leaders on a noisy single-month swing.
function getChartBrandNames(volumeRows) {
  if (compareBrands.size > 0) {
    // Insertion order — the order the user ticked them in.
    return Array.from(compareBrands);
  }
  return volumeRows
    .filter((row) => row.summary.sortVal != null)
    .slice()
    .sort((a, b) => b.summary.sortVal - a.summary.sortVal)
    .slice(0, MAX_COMPARE)
    .map((row) => row.name);
}

function renderChart() {
  const view = viewSelect.value;
  const priorYearSales = getPriorYearSales();
  const chartRows  = buildRows(view, priorYearSales, "");
  const volumeRows = view === "figures" ? chartRows : buildRows("figures", priorYearSales, "");
  const rowsByName = new Map(chartRows.map((row) => [row.name, row]));
  const brandNames = getChartBrandNames(volumeRows);

  const metricLabel = view === "figures" ? "monthly units" : view === "mom" ? "month-on-month growth" : "year-on-year growth";
  chartSubtitle.textContent = brandNames.length
    ? `${compareBrands.size > 0 ? "Comparing" : "Top 3 —"} ${brandNames.join(", ")} (${metricLabel})`
    : "No brands to chart for this filter.";

  if (!brandNames.length) {
    chartSvg.innerHTML = "";
    chartLegend.innerHTML = "";
    chartState = null;
    return;
  }

  const series = brandNames.map((name, index) => ({
    name,
    values: rowsByName.has(name) ? rowsByName.get(name).cells.map((cell) => cell.sortVal) : new Array(12).fill(null),
    color: seriesColorForSlot(index)
  }));

  const width = 760, height = 220;
  // marginLeft has room for Indian-grouped 6-7 digit labels (e.g. "2,50,000"),
  // which run wider than the US grouping the naive gap would assume.
  // marginRight leaves room for a 2-letter end label (e.g. "HE") past
  // December's data point without it running off the viewBox edge.
  const marginLeft = 64, marginRight = 30, marginTop = 14, marginBottom = 26;
  const plotW = width - marginLeft - marginRight;
  const plotH = height - marginTop - marginBottom;

  const allValues = series.flatMap((s) => s.values).filter((value) => value != null);
  let yMin = 0, yMax = 10;
  if (allValues.length) {
    const dataMax = Math.max(...allValues, 0);
    const dataMin = Math.min(...allValues, 0);
    const step = niceStep(Math.max(Math.abs(dataMax), Math.abs(dataMin)) / 4);
    yMax = Math.ceil(dataMax / step) * step;
    yMin = Math.floor(dataMin / step) * step;
    if (yMax === yMin) yMax = yMin + step;
  }

  const xScale = (index) => marginLeft + (index / 11) * plotW;
  const yScale = (value) => marginTop + plotH - ((value - yMin) / (yMax - yMin)) * plotH;

  chartState = { series, xScale, yScale, marginLeft, marginTop, plotW, plotH, width, height };

  let gridSvg = "";
  const tickCount = 4;
  for (let tick = 0; tick <= tickCount; tick += 1) {
    const value = yMin + (tick / tickCount) * (yMax - yMin);
    const y = yScale(value);
    const label = view === "figures" ? Math.round(value).toLocaleString("en-IN") : `${value.toFixed(0)}%`;
    gridSvg += `<line x1="${marginLeft}" y1="${y.toFixed(1)}" x2="${width - marginRight}" y2="${y.toFixed(1)}" class="chart-grid"></line>`;
    gridSvg += `<text x="${marginLeft - 8}" y="${y.toFixed(1)}" class="chart-axis-label" text-anchor="end" dominant-baseline="middle">${label}</text>`;
  }

  let xAxisSvg = "";
  months.forEach((month, index) => {
    xAxisSvg += `<text x="${xScale(index).toFixed(1)}" y="${height - 8}" class="chart-axis-label" text-anchor="middle">${month.slice(0, 3)}</text>`;
  });

  let seriesSvg = "";
  const endPoints = [];
  series.forEach((s) => {
    let path = "";
    let drawing = false;
    let lastIndex = -1;
    s.values.forEach((value, index) => {
      if (value == null) { drawing = false; return; }
      path += `${drawing ? "L" : "M"}${xScale(index).toFixed(1)},${yScale(value).toFixed(1)} `;
      drawing = true;
      lastIndex = index;
    });
    if (path) {
      seriesSvg += `<path d="${path.trim()}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="chart-line"></path>`;
    }
    if (lastIndex >= 0) {
      const endX = xScale(lastIndex);
      const endY = yScale(s.values[lastIndex]);
      seriesSvg += `<circle cx="${endX.toFixed(1)}" cy="${endY.toFixed(1)}" r="4" fill="${s.color}" stroke="#fcfcfb" stroke-width="2"></circle>`;
      const brand = activeBrands.find((b) => b.name === s.name);
      endPoints.push({ x: endX, y: endY, text: brand ? brand.short : s.name.slice(0, 2).toUpperCase() });
    }
  });

  // Selective direct labels at the line ends only, nudged apart vertically so
  // converging lines don't produce stacked, unreadable text.
  endPoints.sort((a, b) => a.y - b.y);
  for (let i = 1; i < endPoints.length; i += 1) {
    if (endPoints[i].y - endPoints[i - 1].y < 12) {
      endPoints[i].y = endPoints[i - 1].y + 12;
    }
  }
  const labelSvg = endPoints
    .map((label) => `<text x="${(label.x + 8).toFixed(1)}" y="${label.y.toFixed(1)}" class="chart-endlabel" dominant-baseline="middle">${label.text}</text>`)
    .join("");

  chartSvg.innerHTML = `${gridSvg}${xAxisSvg}${seriesSvg}${labelSvg}<line class="chart-crosshair" x1="0" y1="${marginTop}" x2="0" y2="${marginTop + plotH}" hidden></line>`;

  chartLegend.innerHTML = series.map((s) => `
    <span class="chart-legend-item"><span class="chart-legend-swatch" style="background:${s.color}"></span>${s.name}</span>
  `).join("");
}

// A standalone SVG (outside the page) can't resolve var(--series-N) against
// this page's stylesheet, so the clone gets its own inline copy of those
// three custom properties before serializing. No external library — the
// browser's own Image + canvas pipeline rasterizes it.
function downloadChartPNG() {
  if (!chartState) return;

  const clone = chartSvg.cloneNode(true);
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", chartState.width);
  clone.setAttribute("height", chartState.height);

  const crosshairClone = clone.querySelector(".chart-crosshair");
  if (crosshairClone) crosshairClone.setAttribute("hidden", "");

  // A standalone SVG document has no link to style.css, so every ".chart-*"
  // class the live chart depends on (gridlines, axis/end labels, crosshair)
  // needs its rule reproduced here with literal hex values — var(--series-N)
  // still needs the custom property itself, since the stroke/fill attributes
  // in the markup are literally the string "var(--series-N)". Without this,
  // only the data lines/dots survive export (they carry inline presentation
  // attributes already); gridlines vanish and text falls back to browser
  // default size/color, which is wide enough to clip the y-axis labels again.
  const styleTag = document.createElementNS("http://www.w3.org/2000/svg", "style");
  styleTag.textContent = `
    svg {
      --series-1: #2a78d6;
      --series-2: #eb6834;
      --series-3: #1baf7a;
      background: #fcfcfb;
      font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    }
    .chart-grid { stroke: #d9e0e6; stroke-width: 1; }
    .chart-axis-label { fill: #64707d; font-size: 11px; }
    .chart-endlabel { fill: #161a1d; font-size: 11px; font-weight: 700; }
    .chart-crosshair { stroke: #64707d; stroke-width: 1; }
  `;
  clone.insertBefore(styleTag, clone.firstChild);

  const svgString = new XMLSerializer().serializeToString(clone);
  const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const svgUrl = URL.createObjectURL(svgBlob);

  const image = new Image();
  image.onload = () => {
    const scale = 2; // export at 2x for a crisper PNG than the on-screen size
    const canvas = document.createElement("canvas");
    canvas.width = chartState.width * scale;
    canvas.height = chartState.height * scale;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.scale(scale, scale);
    ctx.drawImage(image, 0, 0);
    URL.revokeObjectURL(svgUrl);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const pngUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = `India_Vehicle_Sales_Trend_${yearSelect.value}_${segmentSelect.value}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(pngUrl);
    }, "image/png");
  };
  image.src = svgUrl;
}

function svgPoint(svg, clientX, clientY) {
  const point = svg.createSVGPoint();
  point.x = clientX;
  point.y = clientY;
  const ctm = svg.getScreenCTM();
  if (!ctm) return { x: 0, y: 0 };
  const transformed = point.matrixTransform(ctm.inverse());
  return { x: transformed.x, y: transformed.y };
}

function monthIndexFromEvent(event) {
  if (!chartState) return null;
  const point = svgPoint(chartSvg, event.clientX, event.clientY);
  const relative = (point.x - chartState.marginLeft) / chartState.plotW;
  return Math.min(11, Math.max(0, Math.round(relative * 11)));
}

function showTooltipAt(monthIndex) {
  if (!chartState) return;
  const { series, xScale, marginTop } = chartState;
  const crosshair = chartSvg.querySelector(".chart-crosshair");
  const x = xScale(monthIndex);
  if (crosshair) {
    crosshair.setAttribute("x1", x.toFixed(1));
    crosshair.setAttribute("x2", x.toFixed(1));
    crosshair.removeAttribute("hidden");
  }

  const rows = series
    .filter((s) => s.values[monthIndex] != null)
    .map((s) => {
      const display = viewSelect.value === "figures" ? formatUnits(s.values[monthIndex]) : formatGrowth(s.values[monthIndex]);
      const tooltipRow = document.createElement("div");
      tooltipRow.className = "tt-row";
      const key = document.createElement("span");
      key.className = "tt-key";
      key.style.background = s.color;
      const name = document.createElement("span");
      name.className = "tt-name";
      name.textContent = s.name;
      const value = document.createElement("span");
      value.className = "tt-value";
      value.textContent = display;
      tooltipRow.append(key, name, value);
      return tooltipRow;
    });

  chartTooltip.replaceChildren();
  const monthHeading = document.createElement("div");
  monthHeading.className = "tt-month";
  monthHeading.textContent = `${months[monthIndex]} ${yearSelect.value}`;
  chartTooltip.appendChild(monthHeading);
  rows.forEach((row) => chartTooltip.appendChild(row));

  const rect = chartWrap.getBoundingClientRect();
  const scaleX = rect.width / chartState.width;
  const scaleY = rect.height / chartState.height;
  chartTooltip.style.left = `${(x * scaleX).toFixed(1)}px`;
  chartTooltip.style.top = `${(marginTop * scaleY).toFixed(1)}px`;
  chartTooltip.hidden = false;
}

function hideTooltip() {
  chartTooltip.hidden = true;
  const crosshair = chartSvg.querySelector(".chart-crosshair");
  if (crosshair) crosshair.setAttribute("hidden", "");
}

chartSvg.addEventListener("pointermove", (event) => {
  const index = monthIndexFromEvent(event);
  if (index != null) {
    focusedMonth = index;
    showTooltipAt(index);
  }
});
chartSvg.addEventListener("pointerleave", hideTooltip);

// Keyboard equivalent of the hover tooltip: Left/Right steps through months
// with the same readout hover gives a mouse user.
chartWrap.addEventListener("keydown", (event) => {
  if (!chartState) return;
  if (event.key === "ArrowLeft") {
    focusedMonth = Math.max(0, focusedMonth - 1);
    showTooltipAt(focusedMonth);
    event.preventDefault();
  } else if (event.key === "ArrowRight") {
    focusedMonth = Math.min(11, focusedMonth + 1);
    showTooltipAt(focusedMonth);
    event.preventDefault();
  }
});
chartWrap.addEventListener("blur", hideTooltip);

// ── URL state (shareable deep links) ────────────────────────────────────────
function updateUrlState() {
  const params = new URLSearchParams();
  params.set("segment", segmentSelect.value);
  params.set("view", viewSelect.value);
  params.set("year", yearSelect.value);

  const query = searchBox.value.trim();
  if (query) params.set("q", query);

  const crossQuery = crossSearchBox.value.trim();
  if (crossQuery) params.set("xq", crossQuery);

  if (sortState.column != null) {
    params.set("sort", String(sortState.column));
    params.set("dir", sortState.dir);
  }

  if (compareBrands.size > 0) {
    params.set("compare", Array.from(compareBrands).join("|"));
  }

  history.replaceState(null, "", `${location.pathname}?${params.toString()}`);
}

function restoreFromUrl() {
  const params = new URLSearchParams(location.search);

  const segment = params.get("segment");
  if (segment && Object.prototype.hasOwnProperty.call(segments, segment)) {
    segmentSelect.value = segment;
  }

  const view = params.get("view");
  if (view === "figures" || view === "mom" || view === "yoy") {
    viewSelect.value = view;
  }

  const year = params.get("year");
  const validYears = Array.from(yearSelect.options).map((option) => option.value);
  if (year && validYears.includes(year)) {
    yearSelect.value = year;
  }

  const query = params.get("q");
  if (query) searchBox.value = query;

  const crossQuery = params.get("xq");
  if (crossQuery) crossSearchBox.value = crossQuery;

  const sortCol = params.get("sort");
  if (sortCol === "brand" || sortCol === "summary") {
    sortState.column = sortCol;
    sortState.dir = params.get("dir") === "asc" ? "asc" : "desc";
  } else if (sortCol != null) {
    const columnIndex = Number(sortCol);
    if (Number.isInteger(columnIndex) && columnIndex >= 0 && columnIndex <= 11) {
      sortState.column = columnIndex;
      sortState.dir = params.get("dir") === "asc" ? "asc" : "desc";
    }
  }

  const compare = params.get("compare");
  if (compare) {
    compare.split("|").filter(Boolean).forEach((name) => compareBrands.add(name));
  }
}

// ── Segment switch event ───────────────────────────────────────────────────
segmentSelect.addEventListener("change", () => {
  compareBrands.clear();
  updateActiveData();
  renderTable();
  renderChart();
  updateUrlState();
});

yearSelect.addEventListener("change", () => {
  updateActiveData();
  renderTable();
  renderChart();
  renderCrossSearch();
  updateUrlState();
});

function toggleSort(header) {
  const raw = header.dataset.col;
  const column = (raw === "brand" || raw === "summary") ? raw : Number(raw);

  if (sortState.column === column) {
    sortState.dir = sortState.dir === "asc" ? "desc" : "asc";
  } else {
    sortState.column = column;
    // Brands read naturally A→Z; numeric columns are most useful highest-first.
    sortState.dir = column === "brand" ? "asc" : "desc";
  }
  renderTable();
  updateUrlState();
}

tableHead.addEventListener("click", (event) => {
  const header = event.target.closest("th.sortable");
  if (header) toggleSort(header);
});

// Sortable headers are focusable (tabindex="0"); activate them with Enter or
// Space so the table is usable without a mouse.
tableHead.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const header = event.target.closest("th.sortable");
  if (!header) return;
  event.preventDefault();
  toggleSort(header);
});

tableBody.addEventListener("change", (event) => {
  const checkbox = event.target.closest(".compare-check");
  if (!checkbox) return;
  const brand = checkbox.dataset.brand;
  if (checkbox.checked) {
    if (compareBrands.size >= MAX_COMPARE) {
      checkbox.checked = false;
      return;
    }
    compareBrands.add(brand);
  } else {
    compareBrands.delete(brand);
  }
  renderTable();
  renderChart();
  updateUrlState();
});

searchBox.addEventListener("input", () => {
  renderTable();
  updateUrlState();
});

crossSearchBox.addEventListener("input", () => {
  renderCrossSearch();
  updateUrlState();
});

downloadCsvBtn.addEventListener("click", downloadCSV);
downloadChartBtn.addEventListener("click", downloadChartPNG);
printTableBtn.addEventListener("click", () => window.print());

viewSelect.addEventListener("change", () => {
  applyViewConstraints();
  updateActiveData();
  renderTable();
  renderChart();
  updateUrlState();
});

// Initialization
restoreFromUrl();
applyViewConstraints();
updateActiveData();
renderTable();
renderChart();
renderCrossSearch();
updateUrlState();