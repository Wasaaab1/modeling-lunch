// Modeling Lunch site data.
// CONFIG.dataUrl: the Apps Script web app URL (ends with /exec). When set, the site reads every
//   season tab of the ML Admin sheet from it, and uses SEASONS below only if it can't be reached.
// CONFIG.editUrl: link members use to edit the schedule (leave "" to hide the button).
window.CONFIG={dataUrl:"https://script.google.com/macros/s/AKfycbxQF7_aCIbA3cezcFjpPZhqa-HixxfMLWcWK1n4UAYq3r2LVJX1R4WyPwvLhhGAAuONng/exec
",editUrl:""};
// SEASONS: backup copy of the schedule, one entry per season (name like "26-2").
// info: term / when / time / venue / members for that season (K1:L5 of the season tab in the sheet).
// Each session: d = date (YYYY-MM-DD), s/e = start/end time, p = leader,
// t = topic (leave "" for a paper session), r = main reading,
// o = other readings (one per line, separated by \n), u = members-only Drive folder.
// UPDATED: date shown as "Last update" when the backup below is used.
window.UPDATED="2026-12-14 00:52";
window.SEASONS=[
 {name:"26-2",info:{term:"Sep 1, 2026 – Dec 21, 2026",when:"Mondays (dates may vary)",time:"11:30–13:30",venue:"HM 302",members:"Jaehwan Kim, Daehyun Shin, Youngjoon Yoon, Yoonsoo Cho"},sessions:[
  {d:"2026-09-01",s:"11:30",e:"13:30",p:"Jaehwan Kim",t:"Open Discussion: Communication with patients as healthcare customers",r:"Song GJ, Min J-S, Kim RB, Park KB, Eom BW, Yun JH, Hur H, et al. (2026) A multicenter pilot randomized controlled trial of a digital symptom management platform (WECARE) for gastric cancer survivors. Cancers 18(9):1329.",o:"",u:"https://drive.google.com/drive/folders/1j2VNV7qaA4cfdqwAwpJaVBhm1xuaQuuY"},
  {d:"2026-09-08",s:"11:30",e:"13:30",p:"Jaehwan Kim",t:"",r:"Davies JE (1994) Giffen goods, the survival imperative, and the Irish potato culture. J. Political Econom. 102(3):547–565.",o:"",u:"https://drive.google.com/drive/folders/1WQCaKUpffALrCKTSkosmHa5pG37krHHS"},
  {d:"2026-09-14",s:"11:30",e:"13:30",p:"Youngjoon Yoon",t:"",r:"Jedidi K, Jagpal S, Manchanda P (2003) Measuring heterogeneous reservation prices for product bundles. Marketing Sci. 22(1):107–130.",o:"",u:"https://drive.google.com/drive/folders/1AO6QzHBngT1sAqaur6BR4MkAG97q1MF-"},
  {d:"2026-09-22",s:"11:30",e:"13:30",p:"Yoonsoo Cho",t:"",r:"Jain L, Li Z, Loghmani E, Mason B, Yoganarasimhan H (2024) Effective adaptive exploration of prices and promotions in choice-based demand models. Marketing Sci. 43(5):1002–1030.",o:"",u:"https://drive.google.com/drive/folders/1lrIKbYXGRa3gHV8mnVrmBZE7QYmmST0P"},
  {d:"2026-10-06",s:"11:30",e:"13:30",p:"Daehyun Shin",t:"",r:"Ringel DM, Skiera B (2016) Visualizing asymmetric competition among more than 1,000 products using big search data. Marketing Sci. 35(3):511–534.",o:"",u:"https://drive.google.com/drive/folders/1bpf3eFTmhSlKKkTttlQtwtpI-lpUK9il"},
  {d:"2026-10-12",s:"11:30",e:"13:30",p:"Youngjoon Yoon",t:"",r:"Kim M, Bradlow ET, Iyengar R (2026) A Bayesian dual clustering approach for selecting data and parameter granularities. Marketing Sci. 45(3):556–575.",o:"",u:"https://drive.google.com/drive/folders/1JVtBZKbio4KCaOY6YfmvvlozOGUU6I9A"},
  {d:"2026-10-28",s:"11:30",e:"13:30",p:"Yoonsoo Cho",t:"",r:"Branco F, Sun M, Villas-Boas JM (2016) Too much information? Information provision and search costs. Marketing Sci. 35(4):605–618.",o:"Turlo S, Fina M, Kasinger J, Laghaie A, Otter T (2025) Discrete choice in marketing through the lens of rational inattention. Quant. Marketing Econom. 23(1):45–104.",u:"https://drive.google.com/drive/folders/1p1H7H219w_KWQpruTKXdHd39Yh1neaYt"},
  {d:"2026-11-02",s:"11:30",e:"13:30",p:"Daehyun Shin",t:"",r:"Malhotra P, Ringel DM, Zhao K, Cui Y (2026) Using information networks to discover and execute marketing brand alliances: A data-driven framework for actionable insights. Inform. Systems Res., ePub ahead of print July 28, https://doi.org/10.1287/isre.2025.1792.",o:"Dew R, Ansari A, Toubia O (2022) Letting logos speak: Leveraging multiview representation learning for data-driven branding and logo design. Marketing Sci. 41(2):401–425.",u:"https://drive.google.com/drive/folders/1Kd4MFAKKbc1O3NoO10pWQiKmARsSe5RX"},
  {d:"2026-11-09",s:"11:30",e:"13:30",p:"Youngjoon Yoon",t:"",r:"함민정, 곽규태 (2025) 통신사의 콘텐츠 서비스 최적 결합 전략 탐색: 선택실험 기반 소비자 선호 분석. 정보사회와미디어 26(3):199–230.",o:"Kim J, Allenby GM, Rossi PE (2002) Modeling consumer demand for variety. Marketing Sci. 21(3):229–250.",u:"https://drive.google.com/drive/folders/1S2I6wsZSjheF9rblh88vvCx40PG8Q3BV"},
  {d:"2026-11-16",s:"11:30",e:"13:30",p:"Open Discussion",t:"Easy daily health-status input for patients & caregivers (follow-up to WECARE)",r:"",o:"Rossi PE, Gilula Z, Allenby GM (2001) Overcoming scale usage heterogeneity: A Bayesian hierarchical approach. J. Amer. Statist. Assoc. 96(453):20–31.",u:"https://drive.google.com/drive/folders/1QxF8paefwa0zdJtan0CcgPYlVLkybN-C"},
  {d:"2026-11-30",s:"11:30",e:"13:30",p:"Yoonsoo Cho",t:"",r:"Zhao Y, Yang S, Narayan V, Zhao Y (2013) Modeling consumer learning from online product reviews. Marketing Sci. 32(1):153–169.",o:"",u:"https://drive.google.com/drive/folders/17VCHb-UQCShDiHVawQsgi6uTscEbk_rn"},
  {d:"2026-12-08",s:"11:30",e:"13:30",p:"Daehyun Shin",t:"",r:"Kamakura WA, Russell GJ (1989) A probabilistic choice model for market segmentation and elasticity structure. J. Marketing Res. 26(4):379–390.",o:"",u:"https://drive.google.com/drive/folders/11NSa3zbZ275b3OMTt8NuHz88stBxalCR"}
 ]}
];
