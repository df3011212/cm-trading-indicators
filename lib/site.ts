export const locales = ["zh-TW", "en"] as const;
export type Locale = (typeof locales)[number];
export type Copy = readonly [string, string];
export const t = (lang: Locale, text: Copy) => text[lang === "en" ? 1 : 0];
export const pages = ["indicators", "architecture", "documentation", "changelog"] as const;
export type Page = (typeof pages)[number];
export const labels: Record<Page, Copy> = {
  indicators: ["指標介紹與下載", "Indicators & Downloads"],
  architecture: ["系統架構", "Architecture"],
  documentation: ["使用教學", "Documentation"],
  changelog: ["版本更新", "Changelog"],
};
export const route = (lang: Locale, page = "") => `/${lang === "en" ? "en/" : ""}${page ? page + "/" : ""}`;
export const site = {
  name: "CM Trading Indicators",
  subtitle: "MACD Pattern Recognition & Trading Analysis System",
  tradingView: "https://www.tradingview.com/chart/",
  threads: null as string | null,
  patreon: "https://www.patreon.com/16307160/join",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN ?? null,
};
type Indicator = {
  id: string; name: string; version: string; color: string; role: Copy; overview: Copy;
  features: Copy[]; usage: Copy; sections: { title: Copy; body: Copy[] }[]; note: Copy; tradingView: string;
  title?: Copy; highlights?: Copy[]; date: string | null; fixes: Copy[] | null; testing: Copy;
};
const previousIndicators: Indicator[] = [
  {
    "id": "macd-pattern",
    "name": "CM_MACD_PATTERN",
    "version": "V3.14",
    "color": "blue",
    "role": [
      "MACD 型態辨識系統",
      "MACD pattern recognition"
    ],
    "overview": [
      "本指標以 MACD 為核心，透過交叉點、極值比較及零軸確認機制，自動辨識多空結構，協助交易者觀察市場動能與潛在反轉訊號。",
      "Crossovers, extrema and zero-line confirmation identify bullish and bearish structures, momentum and potential reversals."
    ],
    "features": [
      [
        "自動辨識多空第1點與第2點。暫定第1點預設等下一個同向交叉收盤再判定，可切回逐根收盤判定。",
        "Automatically identifies bullish and bearish Points 1 and 2. Provisional Point 1 waits for the next same-direction crossover by default, with an option to evaluate each bar close."
      ],
      [
        "辨識暫定與正式雙頂／雙底。相似度預設 8%，不同組的合格補充配對可分別顯示。",
        "Identifies provisional and confirmed double tops and bottoms. The similarity tolerance defaults to 8%, and distinct qualifying supplemental pairs can appear separately."
      ],
      [
        "MACD 零軸假突破過濾與確認進度，預設連續 6 根收盤確認。",
        "Filters false zero-line breakouts and shows confirmation progress. Confirmation defaults to six consecutive bar closes."
      ],
      [
        "多空出妖及型態失效提示。",
        "Bullish and bearish invalidation notices."
      ],
      [
        "15M 專用｜出妖後首個同向暫定第1點標註「上漲反轉」或「下跌反轉」。每次出妖僅標記一次，可獨立開關，預設開啟。",
        "15M only: labels the first same-direction provisional Point 1 after an invalidation as a bullish or bearish reversal. Labels appear once per invalidation and can be toggled independently. Enabled by default."
      ],
      [
        "主圖支撐／阻力區可在收盤確認突破後互換角色，預設每側顯示 1 區。",
        "Support and resistance zones on the main chart can switch roles after a confirmed close beyond the zone. One zone per side is shown by default."
      ],
      [
        "MACD 水平監控線。",
        "Horizontal MACD monitoring levels."
      ],
      [
        "歷史型態及出妖背景紀錄。",
        "Background history of patterns and invalidations."
      ],
      [
        "前一次有效標籤與最新 MACD 標籤診斷表格。",
        "Diagnostic table of the previous valid and latest MACD labels."
      ],
      [
        "交叉診斷可查看 MACD 數值、差異百分比及零軸區間狀態，預設關閉。",
        "Crossover diagnostics show MACD values, percentage differences and zero-line zone status and are off by default."
      ],
      [
        "「顯示該點失效標籤」可獨立開關，預設關閉。",
        "Invalidated-point labels have their own visibility toggle and are hidden by default."
      ]
    ],
    "sections": [
      {
        "title": [
          "計算規格",
          "Calculation settings"
        ],
        "body": [
          [
            "MACD 採 EMA 12／26，Signal 採 SMA 9。雙頂雙底相似度預設 8%。零軸正式確認預設連續 6 根 K 棒收盤。",
            "MACD uses EMA 12/26 with a 9-period SMA signal. Double-top and double-bottom similarity defaults to 8%. Zero-line confirmation defaults to six consecutive bar closes."
          ]
        ]
      }
    ],
    "usage": [
      "本指標為 CM 系列的核心辨識母版，提供 AUTO FIBO 與 MACD ALERTS 的統一型態辨識基準。 多週期監控請使用 CM_MACD_ALERTS。",
      "This indicator provides the common recognition rules for AUTO FIBO and MACD ALERTS. Use CM_MACD_ALERTS for multi-timeframe monitoring."
    ],
    "note": [
      "所有訊號僅供技術分析與交易研究參考，不構成投資建議。",
      "Signals are for technical analysis and trading research. They do not constitute investment advice."
    ],
    "tradingView": "https://tw.tradingview.com/script/0dNCKVeG/",
    "date": "2026-11-25",
    "fixes": null,
    "testing": [
      "尚無公開驗證紀錄",
      "Public test results pending"
    ],
    "title": [
      "程式精簡與顯示優化",
      "Code simplification and display improvements"
    ],
    "highlights": [
      [
        "完整移除右上角 MTF 五週期表格、相關設定及跨週期辨識程式碼。",
        "Removed the integrated MTF table, settings and cross-timeframe calculation engine."
      ],
      [
        "移除右下角週期說明表格。",
        "Removed the bottom-right timeframe information table."
      ],
      [
        "新增「顯示該點失效標籤」開關，預設關閉。",
        "Added an invalidated-point label visibility toggle, disabled by default."
      ],
      [
        "多週期監控統一交由 CM_MACD_ALERTS 負責，減少重複運算。",
        "Centralized multi-timeframe monitoring in CM_MACD_ALERTS to reduce duplicate calculations."
      ]
    ]
  },
  {
    "id": "auto-fibo",
    "name": "CM_AUTO_FIBO",
    "version": "V1.5",
    "color": "gold",
    "role": [
      "自動斐波那契分析系統",
      "Automatic Fibonacci analysis"
    ],
    "overview": [
      "本指標結合 CM_MACD_PATTERN 型態辨識引擎，自動尋找 HH／LL 價格錨點，繪製對應方向的斐波那契回調及延伸目標，減少人工拉線與主觀判斷。",
      "The pattern engine finds HH/LL price anchors and plots directional Fibonacci retracements and extension targets."
    ],
    "features": [
      [
        "自動辨識 HH／LL 價格錨點。",
        "Automatic HH/LL price anchors."
      ],
      [
        "自動繪製多空 FIBO。",
        "Bullish and bearish FIBO plotting."
      ],
      [
        "顯示暫定與正式 FIBO，多空正式 FIBO 各自保留歷史。",
        "Shows provisional and confirmed Fibonacci levels, with separate histories for confirmed bullish and bearish FIBO."
      ],
      [
        "反向 FIBO 的 0.382～0.786 支撐／阻力區可按週期開關，並可和 TOP／bottom 結構線分開顯示。",
        "The 0.382–0.786 reverse FIBO zones can be toggled by timeframe, separately from TOP/bottom structure lines."
      ],
      [
        "高亮不同週期之間價格接近的反向 FIBO 比例線，可調整誤差並查看週期、比例與價格。",
        "Highlights reverse FIBO levels near the same price across timeframes, with an adjustable tolerance and optional timeframe, ratio and price labels."
      ],
      [
        "共用多空 MACD 辨識引擎與 FIBO 繪圖函式，整合 28 組比例及顯示設定。",
        "Shares MACD recognition and Fibonacci drawing logic across bullish and bearish setups and consolidates 28 Fibonacci ratios and their display settings."
      ],
      [
        "多階段 TP 目標與延伸比例。",
        "Staged take-profit targets and extension ratios."
      ],
      [
        "歷史 FIBO 組別管理。",
        "Historical FIBO set management."
      ],
      [
        "多空出妖撤銷機制。",
        "Removal of invalidated bullish and bearish sets."
      ]
    ],
    "sections": [
      {
        "title": [
          "FIBO 更新原則",
          "FIBO update rules"
        ],
        "body": [
          [
            "當 MACD 僅形成暫定第1點或正式第1點時，維持上一組有效 FIBO。直到新的第2點、雙頂或雙底成立，才更新 FIBO 方向及價格錨點。",
            "A provisional or confirmed Point 1 retains the previous valid set. A new Point 2, double top or double bottom updates its direction and anchors."
          ],
          [
            "多方有效型態向上繪製，空方有效型態向下繪製。對應型態出妖時撤銷該組 FIBO。",
            "Valid bullish patterns project upward and bearish patterns downward. Invalidation removes the corresponding set."
          ]
        ]
      }
    ],
    "usage": [
      "本指標可獨立運行，並建議搭配相容版本的 CM_MACD_PATTERN 使用。",
      "Runs independently and pairs with compatible CM_MACD_PATTERN versions."
    ],
    "note": [
      "所有價格目標皆為技術分析參考，不代表價格必然到達。",
      "Price targets are technical references and may never be reached."
    ],
    "tradingView": "https://tw.tradingview.com/script/xV5c3COe/",
    "date": null,
    "fixes": null,
    "testing": [
      "尚無公開驗證紀錄",
      "Public test results pending"
    ]
  },
  {
    "id": "macd-alerts",
    "name": "CM_MACD_ALERTS",
    "version": "V1.9",
    "color": "green",
    "role": [
      "多週期型態監控與警報系統",
      "Multi-timeframe pattern monitoring and alerts"
    ],
    "overview": [
      "本指標整合 CM_MACD_PATTERN 核心辨識規則，透過多時間週期監控表格及警報機制，協助交易者快速掌握不同週期的多空結構與共振狀態。",
      "Shared CM_MACD_PATTERN rules power a multi-timeframe table and alerts for bullish and bearish structures and alignment."
    ],
    "features": [
      [
        "1M／3M／5M／15M／1H／4H／1D 七週期監控。",
        "Monitors seven timeframes: 1M, 3M, 5M, 15M, 1H, 4H and 1D."
      ],
      [
        "前一次有效 MACD 標籤。",
        "Previous valid MACD label."
      ],
      [
        "最新 MACD 型態標籤。",
        "Latest MACD pattern label."
      ],
      [
        "多空同向共振 ✓。",
        "Directional agreement ✓."
      ],
      [
        "暫定型態警報。",
        "Provisional pattern alerts."
      ],
      [
        "15M 上漲／下跌反轉警報可各自建立，於 15M K 棒收盤確認後觸發，每次出妖僅通知一次。",
        "15M bullish and bearish reversal alerts can be configured separately and trigger at a confirmed 15M close, once per invalidation."
      ],
      [
        "多空出妖警報。",
        "Bullish and bearish invalidation alerts."
      ],
      [
        "水平監控線觸碰警報。",
        "Horizontal monitoring line touch alerts."
      ],
      [
        "MACD 零軸 A／B 雙階段警報。",
        "Two-stage zero-line A/B alerts."
      ],
      [
        "單次響鈴機制。",
        "Single notification per event."
      ],
      [
        "提供來源 K 棒收盤時間及標籤時間診斷。",
        "Shows source-bar close and label timestamps for diagnostics."
      ],
      [
        "圖表與跨週期辨識同步 V3.31 的暫定第1點等待規則。雙頂／雙底相似度可調，預設 8%。",
        "Chart and multi-timeframe recognition use the V3.31 provisional Point 1 waiting rule. Double-top and double-bottom similarity is adjustable and defaults to 8%."
      ],
      [
        "圖表與跨週期辨識共用零軸確認及交叉點資料處理，精簡多空正式、暫定型態和出妖判斷流程。",
        "Chart and multi-timeframe recognition share zero-line confirmation and crossover record handling. Bullish and bearish pattern and invalidation logic is consolidated."
      ]
    ],
    "sections": [
      {
        "title": [
          "表格欄位",
          "Table columns"
        ],
        "body": [
          [
            "週期表示目前監控的時間週期。前一次標籤記錄上一組有效型態，最新 MACD 標籤顯示目前辨識狀態，同向表示不同週期的有效多空型態共振。",
            "Timeframe identifies the monitored interval. Previous label records the last valid pattern. Latest MACD label shows the current state. Alignment shows directional agreement across timeframes."
          ]
        ]
      },
      {
        "title": [
          "零軸警報",
          "Zero-line alerts"
        ],
        "body": [
          [
            "A｜盤中首次觸碰或穿越零軸，提供提前觀察通知。",
            "A · The first intrabar touch or crossing of zero gives an early notice."
          ],
          [
            "B｜連續 K 棒收盤確認零軸突破，提供正式確認通知。",
            "B · Consecutive bar closes confirm the breakout and trigger confirmation."
          ]
        ]
      }
    ],
    "usage": [
      "本指標以已收盤的來源週期資料作為 MTF 監控基礎，降低盤中訊號變動造成的干擾。",
      "MTF monitoring uses closed source-timeframe bars to reduce intrabar variation."
    ],
    "note": [
      "所有警報僅供交易輔助與技術分析參考，不構成買賣建議。",
      "Alerts assist trading research and technical analysis. They do not constitute buy or sell advice."
    ],
    "tradingView": "https://tw.tradingview.com/script/bwEI9bYB/",
    "date": "2026-11-25",
    "fixes": [
      [
        "修正 15M 及 4H 在切換圖表週期時，標籤顯示不同步的問題。",
        "Fixed observed 15M and 4H label inconsistencies when switching chart timeframes."
      ]
    ],
    "testing": [
      "依作者本次測試，已通過 5M、15M、1H、4H、1D 五週期切換及標籤一致性驗證。",
      "The author reports that V1.9 passed timeframe switching and label consistency tests across 5M, 15M, 1H, 4H and 1D."
    ],
    "title": [
      "跨週期辨識同步優化",
      "Cross-timeframe recognition synchronization"
    ],
    "highlights": [
      [
        "統一同週期與跨週期 MACD 型態辨識引擎。",
        "Unified chart-timeframe and cross-timeframe recognition engines."
      ],
      [
        "優化「前一次標籤」與「最新 MACD 標籤」辨識及歷史狀態管理。",
        "Improved previous and latest label tracking and historical state management."
      ],
      [
        "改善跨週期已收盤資料取樣機制。",
        "Optimized closed-bar data sampling."
      ],
      [
        "新增來源 K 棒收盤時間及標籤時間診斷資訊。",
        "Added source-bar close and label timestamp diagnostics."
      ]
    ]
  }
];
export const otherIndicators = [
  {
    "name": "MACD MTF Double Top and Bottom Detector 90d",
    "url": "https://tw.tradingview.com/script/Z5KHekEs/"
  },
  {
    "name": "Multi EMA | 4H & 1D Trend Change Dashboard",
    "url": "https://tw.tradingview.com/script/0tEJFfZi/"
  },
  {
    "name": "SR＋SMC＋VWAP 多空雙向教練 7.0.2",
    "url": "https://tw.tradingview.com/script/v9sZVYZ9/"
  }
];
type Release = Pick<Indicator, "id" | "name" | "version" | "color" | "date" | "testing" | "fixes"> & {
  tradingView?: Indicator["tradingView"];
  title?: Copy | null;
  highlights: Copy[];
  compatibility: { name: string; version: string }[];
};
const patternUpdates: Release[] = [
  {
    id: "macd-pattern",
    name: "CM_MACD_PATTERN",
    version: "V3.43",
    color: "blue",
    date: "2026-11-29",
    title: ["正式更新｜支撐／阻力角色互換與零軸待確認修正", "Official update: support/resistance role reversal and zero-line status fixes"],
    highlights: [
      ["自 V3.35 更新至本版，主圖加入支撐／阻力區。收盤確認跌破支撐區下緣或突破阻力區上緣後，區域可互換角色。預設開啟，確認根數可調。", "Since V3.35, the main chart gains support and resistance zones. Confirmed closes below support or above resistance can flip the zone's role. Enabled by default, with an adjustable close count."],
      ["每側預設顯示 1 區，區域右緣更新至最新 K 棒。顯示上限與 MACD 反轉過濾各自管理，主圖區域互換不改變訊號分類。", "Shows one zone per side by default, with the right edge following the latest bar. The display limit and MACD reversal filter are managed separately. A chart zone flip does not reclassify MACD signals."],
      ["保留 V3.35 的出妖後首次同向反轉標籤。另提供 15M 暫定雙頂／雙底後跨零軸的首次反向訊號，預設關閉。", "Keeps the first same-direction reversal labels from V3.35. An optional 15-minute signal marks the first opposite crossover after a provisional double top or bottom crosses the zero line. Off by default."],
    ],
    fixes: [
      ["零軸待確認文字使用本指標已收盤的計數顯示進度。MACD 回原側時，標籤恢復為暫定。", "Zero-line waiting labels show the indicator's confirmed-close count. Labels return to provisional when MACD returns to its original side."],
    ],
    testing: ["已核對提供的原始碼。尚無公開執行驗證紀錄。", "The supplied source was reviewed. Public runtime test results are pending."],
    compatibility: [],
  },
  {
    id: "macd-pattern",
    name: "CM_MACD_PATTERN",
    version: "V3.35",
    color: "blue",
    date: "2026-11-26",
    title: ["正式更新｜出妖後首次同向反轉標籤", "Official update: first same-direction reversal labels after invalidation"],
    highlights: [
      ["多方出妖後，首個同向暫定第1點標註「上漲反轉」。", "After a bullish invalidation, the first same-direction provisional Point 1 is labeled as a bullish reversal."],
      ["空方出妖後，首個同向暫定第1點標註「下跌反轉」。", "After a bearish invalidation, the first same-direction provisional Point 1 is labeled as a bearish reversal."],
      ["每次出妖僅標記一次，僅於 15M 週期顯示。", "Labels appear once per invalidation and are shown only on the 15-minute timeframe."],
      ["反轉標籤可獨立開關，預設開啟。", "Reversal labels have an independent visibility toggle and are enabled by default."],
    ],
    fixes: null,
    testing: ["尚無公開驗證紀錄。", "Public test results pending."],
    compatibility: [{ name: "CM_MACD_ALERTS", version: "V2.8" }],
  },
  {
    id: "macd-pattern",
    name: "CM_MACD_PATTERN",
    version: "V3.31",
    color: "blue",
    date: "2026-11-25",
    title: ["正式更新｜雙頂／雙底顯示修正", "Official update: double-top and double-bottom display fixes"],
    highlights: [
      [
        "保留 V3.30 的暫定第1點等待規則。合格的補充配對先顯示暫定雙頂／雙底，完成零軸確認後轉為正式標籤。",
        "Keeps the V3.30 Point 1 waiting rule. Qualifying supplemental pairs appear as provisional double tops or bottoms and receive confirmed labels after zero-line confirmation.",
      ],
      [
        "將滑鼠移到補充標籤上，可查看兩點的 MACD 值、差異百分比及確認狀態。",
        "Hover over a supplemental label to see both MACD values, the percentage difference and the confirmation status.",
      ],
    ],
    fixes: [
      [
        "以兩個交叉點的時間核對配對。原生標籤只會取代同一組補充標籤，同側其他合格配對仍可顯示。",
        "Matches pairs by both crossover timestamps. A native label replaces only the supplemental label for the same pair, leaving other qualifying pairs on that side eligible for display.",
      ],
    ],
    testing: [
      "已完成靜態比對及 14 項雙向條件檢查。TradingView 編譯與圖表回放待確認。",
      "Source comparison and 14 bullish and bearish condition checks passed. TradingView compilation and chart replay are pending.",
    ],
    compatibility: [],
  },
  {
    id: "macd-pattern",
    name: "CM_MACD_PATTERN",
    version: "V3.30",
    color: "blue",
    date: "2026-11-25",
    title: ["暫定第1點等待同向交叉", "Provisional Point 1 waits for the next same-direction crossover"],
    highlights: [
      [
        "新增「暫定第1點等待下一個同向交叉」開關，預設開啟。關閉可切回逐根收盤判定的規則。",
        "The option to keep provisional Point 1 until the next same-direction crossover is on by default. Turn it off to restore the bar-by-bar invalidation rule.",
      ],
    ],
    fixes: [
      [
        "在暫定第2點尚未形成時，保留第1點至下一個同向交叉收盤。相似度預設 8%，若新交叉更極端且超過容許差異，才換成新的第1點。",
        "Before provisional Point 2 forms, Point 1 remains until the next same-direction crossover closes. The tolerance defaults to 8%. A more extreme crossover replaces Point 1 if the difference exceeds that tolerance.",
      ],
    ],
    testing: [
      "已完成靜態比對及 16 項雙向條件檢查。",
      "Source comparison and 16 bullish and bearish condition checks passed.",
    ],
    compatibility: [],
  },
];

const companionUpdates: Release[] = [
  {
    id: "macd-alerts",
    name: "CM_MACD_ALERTS",
    version: "V2.16",
    color: "green",
    date: "2026-11-29",
    title: ["正式更新｜重整多空辨識與七週期共振流程", "Official update: consolidated MACD recognition and seven-timeframe confluence"],
    highlights: [
      ["相較 V2.8，合併多空正式型態、暫定型態和正式出妖的重複流程，各方向仍保留獨立的追蹤狀態。", "Compared with V2.8, consolidates duplicated bullish and bearish logic for confirmed patterns, provisional patterns and confirmed invalidations, with separate state for each direction."],
      ["圖表與跨週期辨識共用零軸確認、交叉點資料處理及標籤排序規則。", "Chart and multi-timeframe recognition share zero-line confirmation, crossover record handling and label ranking."],
      ["整合七個來源週期的同向共振統計，沿用 1M／3M／5M／15M／1H／4H／1D 的監控順序。", "Consolidates directional confluence aggregation across the existing seven timeframes, in order from 1M, 3M, 5M and 15M to 1H, 4H and 1D."],
      ["保留 V2.8 的 15M 上漲與下跌反轉獨立警報條件。", "Retains the separate 15M bullish and bearish reversal alert conditions from V2.8."],
    ],
    fixes: null,
    testing: ["已與 V2.8 回測輸出版比對原始碼。TradingView 執行與警報實測待確認。", "Source compared with the V2.8 backtest export. TradingView runtime and live alert checks are pending."],
    compatibility: [],
  },
  {
    id: "auto-fibo",
    name: "CM_AUTO_FIBO",
    version: "V2.29h",
    color: "gold",
    date: "2026-11-29",
    title: ["正式更新｜反向 FIBO 支撐／阻力區與跨週期價格共振", "Official update: reverse FIBO zones and cross-timeframe price confluence"],
    highlights: [
      ["沿用 V2.6 的 0.382～0.786 區間。反向 FIBO 支撐／阻力區可按週期獨立控制，包含本週期來源，並與 TOP／bottom 結構線分開設定。", "Retains the 0.382–0.786 range from V2.6. Reverse FIBO zones have per-timeframe switches, including the local source, and separate settings from TOP/bottom structure lines."],
      ["每個來源預設保留 1 區，右緣延伸到最新 K 棒。區域以來源週期收盤確認角色互換，並獨立於一般 FIBO 的出妖撤銷。", "Keeps one zone per source by default and extends its right edge to the latest bar. Role changes use confirmed closes from the source timeframe. These zones have a separate lifecycle from standard FIBO invalidation."],
      ["區內提供 0.5、0.618、0.702 虛線。跨週期共振比對可見區域的 5 個比例，價格差門檻預設 0.1%，可標示週期、比例與價格。", "Interior guides mark 0.5, 0.618 and 0.702. Cross-timeframe confluence compares five ratios across visible zones. Its price tolerance defaults to 0.1%, with optional timeframe, ratio and price labels."],
      ["沿用 1M、3M、5M 設定。低於圖表的來源週期只用於 TOP／bottom 結構線，跨週期反向區域使用高於圖表的來源。", "Retains the 1-, 3- and 5-minute settings. Lower-than-chart sources are used for TOP/bottom structure lines only. Higher-than-chart sources supply multi-timeframe reverse zones."],
    ],
    fixes: [
      ["整合正式 FIBO 繪圖、觸價追蹤與標籤排版流程，多空歷史仍分開保留。", "Consolidates confirmed FIBO drawing, touch tracking and label layout while retaining separate bullish and bearish histories."],
    ],
    testing: ["已核對提供的原始碼。尚無公開執行驗證紀錄。", "The supplied source was reviewed. Public runtime test results are pending."],
    compatibility: [],
  },
  {
    id: "auto-fibo",
    name: "CM_AUTO_FIBO",
    version: "V2.6",
    color: "gold",
    date: "2026-11-26",
    title: ["正式更新｜擴充 MTF 反向 FIBO 與精簡程式", "Official update: expanded multi-timeframe reverse FIBO and streamlined code"],
    highlights: [
      ["MTF 反向 FIBO 新增 1M、3M、5M 週期，反向區間由 0.382～0.702 擴大至 0.382～0.786。", "Adds 1-, 3- and 5-minute intervals to multi-timeframe reverse FIBO and expands the zone from 0.382–0.702 to 0.382–0.786."],
      ["同步 CM_MACD_PATTERN V3.33 型態辨識規則。", "Synchronizes pattern recognition with CM_MACD_PATTERN V3.33."],
      ["多空共用 MACD 型態辨識引擎與 FIBO 繪製函式，整合 28 組 FIBO 比例及顯示設定。", "Shares the MACD recognition engine and FIBO drawing functions across bullish and bearish setups, and consolidates 28 Fibonacci ratios and their display settings."],
      ["精簡 MTF 重複運算與程式碼，降低編譯 Token 負擔。依版本說明，原始碼容量減少約 5.74%。", "Reduces duplicate MTF calculations and code to lower compiler token usage. The release notes report an approximately 5.74% reduction in source size."],
    ],
    fixes: [
      ["修正第1點、第2點及雙頂／雙底的辨識與選取邏輯。", "Corrects recognition and selection logic for Points 1 and 2 and double tops and bottoms."],
    ],
    testing: ["尚無公開驗證紀錄。", "Public test results pending."],
    compatibility: [{ name: "CM_MACD_PATTERN", version: "V3.33" }],
  },
  {
    id: "macd-alerts",
    name: "CM_MACD_ALERTS",
    version: "V2.8",
    color: "green",
    date: "2026-11-26",
    title: ["正式更新｜新增 15M 反轉警報", "Official update: 15M reversal alerts"],
    highlights: [
      ["新增「15M｜上漲反轉」與「15M｜下跌反轉」，與 CM_MACD_PATTERN V3.35 的反轉標籤同步。", "Adds 15M bullish and bearish reversal alerts aligned with CM_MACD_PATTERN V3.35 reversal labels."],
      ["兩個方向各用獨立的 alertcondition，可個別建立鬧鐘。", "Each direction uses a separate alertcondition so its alert can be configured independently."],
      ["於 15M K 棒收盤確認後觸發。每次出妖後的首次同向反轉僅通知一次。", "Triggers after a confirmed 15-minute bar close, once for the first same-direction reversal after each invalidation."],
      ["共用既有辨識引擎，降低程式碼及跨週期運算負擔。", "Reuses the existing recognition engine to reduce code duplication and multi-timeframe computation."],
    ],
    fixes: null,
    testing: ["尚無公開驗證紀錄。", "Public test results pending."],
    compatibility: [{ name: "CM_MACD_PATTERN", version: "V3.35" }],
  },
  {
    id: "auto-fibo",
    name: "CM_AUTO_FIBO",
    version: "V2.1",
    color: "gold",
    date: "2026-11-25",
    title: ["正式更新｜同步 MACD 型態規則", "Official update: MACD pattern rule alignment"],
    highlights: [
      [
        "依 CM_MACD_PATTERN V3.31，同步圖表週期及跨週期的暫定第1點等待規則。預設等到下一個同向交叉收盤再判定，相似度仍預設 8%。",
        "Aligns provisional Point 1 handling on the chart and across timeframes with CM_MACD_PATTERN V3.31. By default, the decision waits until the next same-direction crossover closes, with an 8% similarity tolerance.",
      ],
    ],
    fixes: [
      [
        "暫定第2點出妖後，從後續符合條件的交叉點重新搜尋。斐波那契錨點、比例和繪圖沿用既有規則。",
        "After a provisional Point 2 breakout, the search resumes at a later qualifying crossover. Fibonacci anchors, ratios and drawing rules are unchanged.",
      ],
    ],
    testing: [
      "靜態比對及條件檢查已通過。TradingView 編譯與圖表回放待確認。",
      "Source comparison and condition checks passed. TradingView compilation and chart replay are pending.",
    ],
    compatibility: [],
  },
  {
    id: "macd-alerts",
    name: "CM_MACD_ALERTS",
    version: "V2.6",
    color: "green",
    date: "2026-11-25",
    title: ["正式更新｜同步跨週期型態規則", "Official update: multi-timeframe pattern rule alignment"],
    highlights: [
      [
        "依 CM_MACD_PATTERN V3.31，同步圖表週期及跨週期的暫定第1點等待規則，並開放調整雙頂／雙底相似度，預設為 8%。",
        "Aligns provisional Point 1 handling on the chart and across timeframes with CM_MACD_PATTERN V3.31 and makes the double-top and double-bottom similarity tolerance configurable, with an 8% default.",
      ],
    ],
    fixes: [
      [
        "暫定第2點出妖後，從後續符合條件的交叉點重新搜尋。既有警報類型與訊息格式照舊。",
        "After a provisional Point 2 breakout, the search resumes at a later qualifying crossover. Existing alert types and message formats are unchanged.",
      ],
    ],
    testing: [
      "靜態比對及條件檢查已通過。TradingView 編譯、圖表回放及警報實測待確認。",
      "Source comparison and condition checks passed. TradingView compilation, chart replay and live alert testing are pending.",
    ],
    compatibility: [],
  },
];

const historicalReleases: Release[] = [
  {
    "id": "macd-pattern",
    "name": "CM_MACD_PATTERN",
    "version": "V3.11",
    "color": "blue",
    "date": null,
    "testing": [
      "尚無公開驗證紀錄",
      "Public test results pending"
    ],
    "fixes": null,
    "tradingView": "https://tw.tradingview.com/script/0dNCKVeG/",
    "title": null,
    "highlights": [
      [
        "自動辨識多空第1點、第2點。",
        "Automatic bullish and bearish Points 1 and 2."
      ],
      [
        "自動辨識暫定及正式雙頂、雙底。",
        "Provisional and confirmed double tops and bottoms."
      ],
      [
        "MACD 零軸假突破過濾與確認進度。",
        "Zero-line false breakout filtering and confirmation progress."
      ],
      [
        "多空出妖及型態失效提示。",
        "Bullish and bearish invalidation notices."
      ],
      [
        "MACD 水平監控線。",
        "Horizontal MACD monitoring levels."
      ],
      [
        "歷史型態及出妖背景紀錄。",
        "Background history of patterns and invalidations."
      ],
      [
        "前一次有效標籤與最新 MACD 標籤診斷表格。",
        "Diagnostic table of the previous valid and latest MACD labels."
      ],
      [
        "新增「顯示該點失效標籤」開關，預設關閉。",
        "Added an invalidated-point label visibility toggle, disabled by default."
      ]
    ],
    "compatibility": [
      {
        "name": "CM_AUTO_FIBO",
        "version": "V1.5"
      },
      {
        "name": "CM_MACD_ALERTS",
        "version": "V1.8"
      }
    ]
  },
  {
    "id": "auto-fibo",
    "name": "CM_AUTO_FIBO",
    "version": "V1.5",
    "color": "gold",
    "date": null,
    "testing": [
      "尚無公開驗證紀錄",
      "Public test results pending"
    ],
    "fixes": null,
    "tradingView": "https://tw.tradingview.com/script/xV5c3COe/",
    "title": null,
    "highlights": [
      [
        "自動辨識 HH／LL 價格錨點。",
        "Automatic HH/LL price anchors."
      ],
      [
        "自動繪製多空 FIBO。",
        "Bullish and bearish FIBO plotting."
      ],
      [
        "暫定與正式 FIBO 顯示。",
        "Provisional and confirmed levels."
      ],
      [
        "反向 FIBO 0.382～0.702 回調區。",
        "Reverse 0.382–0.702 retracement zone."
      ],
      [
        "多階段 TP 目標與延伸比例。",
        "Staged take-profit targets and extension ratios."
      ],
      [
        "歷史 FIBO 組別管理。",
        "Historical FIBO set management."
      ],
      [
        "多空出妖撤銷機制。",
        "Removal of invalidated bullish and bearish sets."
      ]
    ],
    "compatibility": [
      {
        "name": "CM_MACD_PATTERN",
        "version": "V3.11"
      },
      {
        "name": "CM_MACD_ALERTS",
        "version": "V1.8"
      }
    ]
  },
  {
    "id": "macd-alerts",
    "name": "CM_MACD_ALERTS",
    "version": "V1.8",
    "color": "green",
    "date": null,
    "testing": [
      "尚無公開驗證紀錄",
      "Public test results pending"
    ],
    "fixes": null,
    "tradingView": "https://tw.tradingview.com/script/bwEI9bYB/",
    "title": null,
    "highlights": [
      [
        "5M／15M／1H／4H／1D 五週期監控。",
        "Monitor 5M, 15M, 1H, 4H and 1D."
      ],
      [
        "前一次有效 MACD 標籤。",
        "Previous valid MACD label."
      ],
      [
        "最新 MACD 型態標籤。",
        "Latest MACD pattern label."
      ],
      [
        "多空同向共振 ✓。",
        "Directional agreement ✓."
      ],
      [
        "暫定型態警報。",
        "Provisional pattern alerts."
      ],
      [
        "多空出妖警報。",
        "Bullish and bearish invalidation alerts."
      ],
      [
        "水平監控線觸碰警報。",
        "Horizontal monitoring line touch alerts."
      ],
      [
        "MACD 零軸 A／B 雙階段警報。",
        "Two-stage zero-line A/B alerts."
      ],
      [
        "單次響鈴機制。",
        "Single notification per event."
      ],
      [
        "新增來源 K 棒收盤時間及標籤時間診斷資訊。",
        "Added source-bar close and label timestamp diagnostics."
      ]
    ],
    "compatibility": [
      {
        "name": "CM_MACD_PATTERN",
        "version": "V3.11"
      },
      {
        "name": "CM_AUTO_FIBO",
        "version": "V1.5"
      }
    ]
  }
];
const recentUpdates = [...patternUpdates, ...companionUpdates];

export const indicators: Indicator[] = previousIndicators.map((indicator) => {
  const latest = recentUpdates.find(({ id }) => id === indicator.id);
  if (!latest) return indicator;

  return {
    ...indicator,
    version: latest.version,
    date: latest.date,
    testing: latest.testing,
    title: latest.title ?? undefined,
    highlights: latest.highlights,
    fixes: latest.fixes,
  };
});

export const releaseHistory: Release[] = [
  ...recentUpdates,
  ...previousIndicators.filter((item) => item.highlights).map((item) => ({
    ...item,
    highlights: item.highlights ?? [],
    compatibility: previousIndicators.filter(({ id }) => id !== item.id),
  })),
  ...historicalReleases,
];
export const description: Copy = [
  "CM Trading Indicators 是一套以 MACD 型態辨識為核心的模組化交易分析系統，整合自動斐波那契、多週期監控與警報通知，協助交易者建立一致的市場分析流程。",
  "CM Trading Indicators is a modular trading analysis system built around MACD pattern recognition, automatic Fibonacci levels, multi-timeframe monitoring, and alerts.",
];
export const syncStatus: Copy = ["三個指標可獨立運行，核心辨識規則需保持同步。多週期監控由 CM_MACD_ALERTS 負責。依作者測試，V1.9 已通過本次五週期切換及標籤一致性驗證。", "Each indicator runs independently and shares the same core recognition rules. CM_MACD_ALERTS handles multi-timeframe monitoring. The author reports that V1.9 passed the current five-timeframe switching and label consistency test."];
export const demo: Copy = ["模擬資料", "SIMULATED DATA"];
export const officialDocs = {
  editor: "https://www.tradingview.com/pine-script-docs/primer/first-steps/",
  alerts: "https://www.tradingview.com/support/solutions/43000763315-getting-started-with-technical-alerts/",
};
