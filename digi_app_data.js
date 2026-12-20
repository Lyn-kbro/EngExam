// 統測知識王 — 數位科技應用資料庫 (digi_app_data.js)
// 依據 111–115 年統測商管群專業科目(一) 數位科技應用歷屆試題整理（第三批擴充版：歷屆真題 15 題 + 陷阱卡 7 張）
// 同時支援 GitHub Pages 與電腦直接雙擊開啟 index.html

window.DIGI_APP_DATA = {
  digiAppPastData: [
    {
      title: "115 統測數科應（Excel 綜合函數）",
      q: "劉老師在 Excel 寫下公式「=ROUND(AVERAGE(LARGE(E4:N4,{1,2,3,4,5,6})),0)」，下列敘述何者正確？（LARGE 用來取得前 6 大值）",
      options: [
        "(A) ROUND 函數是用來取平均值",
        "(B) 公式中的 0 是讓 AVERAGE 取整數",
        "(C) 資料範圍是 E4 到 N4，且最後得到整數",
        "(D) 結果會四捨五入到小數第一位"
      ],
      ans: 2,
      exp: "由內而外看：LARGE 找出 E4:N4 前 6 大的數字 → AVERAGE 算出這 6 個數字的平均 → ROUND(..., 0) 四捨五入取到「整數（小數點 0 位）」。"
    },
    {
      title: "115 統測數科應（SVG 向量圖格式）",
      q: "工程師為公司設計網站 Logo，並儲存為 SVG 格式。關於 SVG 的特色，下列何者正確？",
      options: [
        "(A) 是一種能在 Logo 中嵌入語音的格式",
        "(B) 屬於向量圖格式，放大縮小都不會失真鋸齒",
        "(C) 屬於點陣圖格式，放大會變模糊",
        "(D) 只能用記事本開啟，不能在瀏覽器顯示"
      ],
      ans: 1,
      exp: "SVG（Scalable Vector Graphics）是可縮放「向量圖」格式，不管放大縮小都保持清晰銳利，最適合網站 Logo 與圖示。"
    },
    {
      title: "115 統測數科應（雲端視訊會議）",
      q: "關於雲端服務的應用，下列敘述何者正確？",
      options: [
        "(A) Office 辦公室軟體可直接提供遠端桌面控制功能",
        "(B) 參加 Google Meet 線上視訊會議，可免除往返交通時間",
        "(C) 行事曆可用 Dropbox 來建立與管理",
        "(D) 若要建立兩個 Google 日曆，必須申請新的 Google 帳號"
      ],
      ans: 1,
      exp: "Google Meet 是雲端視訊會議工具，可大幅節省往返交通時間；同一個 Google 帳號就能建立多個不同的日曆。"
    },
    {
      title: "115 統測數科應（RGB 與 CMYK 色彩模式）",
      q: "關於 RGB 與 CMYK 色彩模式的敘述，下列何者錯誤？",
      options: [
        "(A) RGB 色彩模式所能提供的顏色數量有 256³ 種",
        "(B) CMYK 是彩色印刷時常用的套色模式",
        "(C) RGB 是使用加色法，適用於電腦螢幕顯示",
        "(D) CMYK 是使用減色法，以 #FFFFFF 格式呈現於網頁上"
      ],
      ans: 3,
      exp: "網頁色碼 #FFFFFF 是屬於螢幕發光的「RGB」十六進位格式，不是印刷用的 CMYK！"
    },
    {
      title: "115 統測數科應（HTML 行內頁框 iframe）",
      q: "在網頁設計中採用行內頁框載入其他網頁，程式碼為 <① src="網頁檔名.html" width="600" height="400">網頁提示</①>，其中 ① 應填入何者？",
      options: ["(A) href", "(B) frameset", "(C) form", "(D) iframe"],
      ans: 3,
      exp: "在 HTML 網頁內嵌入另一個網頁的行內頁框標籤就是 <iframe></iframe>！"
    },
    {
      title: "114 統測數科應（PowerPoint 匯出格式）",
      q: "利用 PowerPoint 製作的簡報檔案，可直接輸出成下列哪幾種副檔名格式？① pptx ② pttx ③ ppsx ④ mp4 ⑤ wav",
      options: ["(A) ①、②、③", "(B) ①、③、④", "(C) ②、③、⑤", "(D) ②、④、⑤"],
      ans: 1,
      exp: "PowerPoint 可另存為 .pptx（一般簡報）、.ppsx（直接播放檔）、.mp4（影片檔）。沒有 .pttx 也不能直接輸出 .wav 純音訊。"
    },
    {
      title: "114 統測數科應（Excel SUMIF 條件加總）",
      q: "在 Excel 中，若要將 B2:D4 範圍內「符合 C3 條件」的所有數字相加，應使用哪個函數公式？",
      options: [
        "(A) =COUNTIF(B2:D4, C3)",
        "(B) =SUMIF(B2:D4, C3)",
        "(C) =AVERAGE(B2:D4, C3)",
        "(D) =LARGE(B2:D4, C3)"
      ],
      ans: 1,
      exp: "COUNTIF 是算「幾個」、SUMIF 才是把符合條件的數字「加總起來」！"
    },
    {
      title: "114 統測數科應（電子商務金流數位化）",
      q: "下列哪一項屬於電子商務中的「金流數位化」應用？",
      options: [
        "(A) 第三方網站託管平台",
        "(B) 第三方支付平台",
        "(C) 電子商務商品資料庫管理",
        "(D) 自行架設電子商務網頁"
      ],
      ans: 1,
      exp: "只要跟「收錢、付款」有關的數位化工具（如第三方支付、行動支付、網路刷卡）就屬於金流數位化！"
    },
    {
      title: "112 統測數科應（Word 分節符號）",
      q: "使用 Word 編輯專題報告，若希望封面「沒有頁碼」、目錄為「羅馬數字 (I, II)」、本文為「阿拉伯數字 (1, 2)」，必須插入下列何種分隔設定？",
      options: ["(A) 分頁符號", "(B) 分節符號", "(C) 文字換行分隔符號", "(D) 分欄符號"],
      ans: 1,
      exp: "只有「分節符號」能把文件切成獨立的節，讓每一節各自設定不同的頁碼格式、紙張方向或頁首頁尾！"
    },
    {
      title: "112 統測數科應（PowerPoint 頁碼設定）",
      q: "使用 PowerPoint 編輯簡報，希望封面頁不顯示頁碼、第二頁（內頁）從「1」開始編號。除了勾選「標題投影片中不顯示」外，還須在何處將起始編號設為 0？",
      options: [
        "(A) 「常用」頁籤的「版面配置」",
        "(B) 「頁首及頁尾」對話窗",
        "(C) 「投影片大小」對話窗",
        "(D) 投影片母片的版面配置"
      ],
      ans: 2,
      exp: "在 PowerPoint 中，「投影片編號起始值」是藏在「設計 → 投影片大小 → 自訂投影片大小」對話窗中設定！"
    },
    {
      title: "112 統測數科應（Excel VLOOKUP 查詢）",
      q: "Excel 表格 A1:D5 依序為「號碼、名稱、產地、培養方式」。若輸入 =VLOOKUP(3, $A$2:$D$5, 4)，代表要查號碼為 3 的資料並傳回第幾欄的值？",
      options: ["(A) 第 1 欄（號碼）", "(B) 第 2 欄（名稱）", "(C) 第 3 欄（產地）", "(D) 第 4 欄（培養方式）"],
      ans: 3,
      exp: "VLOOKUP(查誰, 表格範圍, 傳回第幾欄) 的最後一個數字「4」代表傳回該範圍的「第 4 欄」，也就是 D 欄的「培養方式」。"
    },
    {
      title: "112 統測數科應（全彩 RGB 點陣圖檔案大小）",
      q: "螢幕解析度為 1920 × 1080，擷取全螢幕並存成全彩 RGB 點陣圖（每像素 24 bits = 3 Bytes），其檔案大小約為多少 MB？",
      options: ["(A) 1.98 MB", "(B) 5.93 MB", "(C) 10.24 MB", "(D) 47.46 MB"],
      ans: 1,
      exp: "計算步驟：總像素 = 1920×1080 = 2,073,600；乘以 3 Bytes = 6,220,800 Bytes；除以 1024 再除以 1024 ≈ 5.93 MB！"
    },
    {
      title: "111 統測數科應（Word 多重選取）",
      q: "在文書處理軟體（Word）中，若要使用滑鼠選取多個「不連續」範圍的文字內容，須搭配按住下列哪一個按鍵？",
      options: ["(A) Alt", "(B) Caps Lock", "(C) Ctrl", "(D) Shift"],
      ans: 2,
      exp: "選取「不連續」範圍按住 Ctrl 鍵；選取「連續」範圍則是按住 Shift 鍵。"
    },
    {
      title: "111 統測數科應（PowerPoint 圖表選擇）",
      q: "簡報中若需要呈現「各季營收占全年度的百分比」，最適合使用下列哪一種圖表？",
      options: ["(A) 雷達圖", "(B) 直條圖", "(C) 圓形圖", "(D) XY 散佈圖"],
      ans: 2,
      exp: "要表達「各部分占整體的比例／百分比」，最直覺適合的是「圓形圖（圓餅圖）」。"
    },
    {
      title: "111 統測數科應（JPG 圖檔壓縮特性）",
      q: "關於 .jpg（JPEG）圖檔格式的敘述，下列何者正確？",
      options: [
        "(A) 採非破壞性壓縮技術，圖像較細緻",
        "(B) 採破壞性壓縮技術，檔案較小",
        "(C) 具有透明背景，適合網頁去背圖",
        "(D) 使用多圖層技術，具動畫能力"
      ],
      ans: 1,
      exp: "JPG 屬於「破壞性壓縮」，檔案小、適合儲存照片；要透明背景用 PNG，要動畫用 GIF。"
    }
  ],

  digiAppTrapsData: [
    {
      title: "Word：分頁符號 vs. 分節符號",
      rule: "<strong>分頁符號：</strong>單純換到下一頁，頁碼格式與直橫向都會跟著原本的。<br><strong>分節符號：</strong>把文件切開，才能做到「封面無頁碼、目錄羅馬字、內文阿拉伯字」或「單頁改橫向」。"
    },
    {
      title: "Ctrl vs. Shift 選取口訣",
      rule: "<strong>Ctrl（Control）：</strong>跳著選「<strong>不連續</strong>」的文字或檔案。<br><strong>Shift：</strong>點頭再點尾，選取「<strong>連續</strong>」的一大段。"
    },
    {
      title: "Excel：ROUND 與 VLOOKUP",
      rule: "<strong>ROUND(數字, 0)：</strong>四捨五入到「整數」。<br><strong>VLOOKUP(目標值, 範圍, 第幾欄)：</strong>範圍的第 1 欄必須包含目標值，最後一個數字代表往右數第幾欄。"
    },
    {
      title: "點陣圖 vs. 向量圖",
      rule: "<strong>點陣圖（JPG / PNG / BMP）：</strong>由像素組成，放大會模糊有鋸齒。<br><strong>向量圖（SVG / AI）：</strong>由數學公式構成，<strong>放大縮小永遠清晰不失真</strong>。"
    },
    {
      title: "RGB（螢幕加色） vs. CMYK（印刷減色）",
      rule: "<strong>RGB（紅綠藍）：</strong>螢幕發光用，<strong>加色法</strong>，共 256³ = 1,677 萬色，網頁色碼 #FFFFFF 就是 RGB。<br><strong>CMYK（青洋紅黃黑）：</strong>彩色印刷用，<strong>減色法</strong>。"
    },
    {
      title: "常見圖檔格式比較（JPG / PNG / GIF / SVG）",
      rule: "<strong>JPG：</strong>破壞性壓縮、檔案小、不支援透明（照片首選）。<br><strong>PNG：</strong>非破壞性壓縮、<strong>支援透明背景</strong>。<br><strong>GIF：</strong>最多 256 色、支援簡易<strong>動畫</strong>。<br><strong>SVG：</strong>向量圖、放大縮小不失真。"
    },
    {
      title: "全彩圖片檔案大小公式",
      rule: "<strong>檔案大小 (Bytes) ＝ 寬(px) × 高(px) × 色彩位元數 ÷ 8</strong><br>（全彩 RGB 是 24 bits ＝ 3 Bytes；換算 MB 要連續除以 <strong>1024</strong> 兩次！）"
    }
  ]
};
