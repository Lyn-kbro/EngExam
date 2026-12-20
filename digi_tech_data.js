// 統測知識王 — 數位科技概論資料庫 (digi_tech_data.js)
// 依據 111–115 年統測商管群專業科目(一) 數位科技概論歷屆試題整理
// 同時支援 GitHub Pages 與電腦直接雙擊開啟 index.html

window.DIGI_TECH_DATA = {
  digiTechPastData: [
    {
      title: "115 統測數科概（數位簽章與加解密）",
      q: "在網路上傳送資料時，關於數位簽章與加解密技術的敘述，下列何者正確？",
      options: [
        "(A) 數位簽章在接收端使用發送端的公鑰解密",
        "(B) 數位簽章在接收端使用發送端的私鑰解密",
        "(C) 公開金鑰加密法為對稱式加密法",
        "(D) 私密金鑰加密法為非對稱式加密法"
      ],
      ans: 0,
      exp: "口訣：數位簽章＝發送端用「自己的私鑰」簽名加密 → 接收端用「發送端的公鑰」解密驗證身分（不可否認性）。"
    },
    {
      title: "115 統測數科概（電子商務模式）",
      q: "關於電子商務經營模式，下列何者正確？①小吳到線上拍賣網買日用品是 C2C ②老李在博客來網路書店買辭典是 B2C ③公司向個人採購是 B2B ④同學在二手網賣舊配備是 C2B",
      options: ["(A) ①、②", "(B) ②、③", "(C) ③、④", "(D) ①、④"],
      ans: 0,
      exp: "個人對個人拍賣是 C2C（①對）；企業賣給消費者是 B2C（②對）；公司向個人採購是 C2B 或 B2C（③錯）；個人賣二手給個人是 C2C（④錯）。"
    },
    {
      title: "115 統測數科概（編碼系統）",
      q: "關於電腦編碼系統的敘述，下列何者錯誤？",
      options: [
        "(A) Big-5 是常用的英文編碼系統",
        "(B) Unicode 編碼系統又稱萬國碼",
        "(C) ASCII 一個字元可由 8 個位元所組成",
        "(D) 編碼系統可用來將文字轉換成二進制碼"
      ],
      ans: 0,
      exp: "Big-5（大五碼）是「繁體中文」常用的編碼系統，不是英文！英文常用的是 ASCII。"
    },
    {
      title: "114 統測數科概（雲端服務模式）",
      q: "公司希望能靈活管理虛擬伺服器與儲存資源，不想管硬體，但希望自己安裝自訂軟體與設定環境。應選擇哪種雲端服務模式？",
      options: [
        "(A) SaaS（軟體即服務）",
        "(B) VPS（虛擬私人伺服器）",
        "(C) IaaS（基礎設施即服務）",
        "(D) PaaS（平台即服務）"
      ],
      ans: 2,
      exp: "SaaS＝直接用軟體（如 Google Docs）；PaaS＝給開發平台；IaaS＝給虛擬主機與儲存空間，使用者自己裝作業系統與環境。"
    },
    {
      title: "114 統測數科概（網路釣魚 vs. 勒索軟體）",
      q: "甲生收到簡訊說可領優惠券，點連結並輸入個資後才驚覺受騙。請問這是哪種駭客犯罪手法？",
      options: [
        "(A) 網路釣魚 (Phishing)",
        "(B) 殭屍網路 (Botnet)",
        "(C) 特洛伊木馬 (Trojan Horse)",
        "(D) 勒索軟體 (Ransomware)"
      ],
      ans: 0,
      exp: "偽造簡訊或網站誘騙使用者「主動輸入帳號密碼或個資」，屬於典型的「網路釣魚 (Phishing)」。"
    },
    {
      title: "114 統測數科概（HTTPS 安全技術）",
      q: "網址「https://www.tcte.edu.tw」中的英文字母「s」，是透過下列哪種技術達成安全傳輸？",
      options: ["(A) SSD", "(B) SSL (Secure Sockets Layer)", "(C) SKC", "(D) SET"],
      ans: 1,
      exp: "HTTPS 就是 HTTP 加上 SSL/TLS 加密協定，保護網頁傳輸過程的資料安全。"
    },
    {
      title: "114 統測數科概（DNS 伺服器故障判斷）",
      q: "工程師發現用目標網站的「IP 位址」可以連網，但改用「網域名稱」就無法連網。最可能的原因為何？",
      options: [
        "(A) DNS 伺服器位址未設定或設定錯誤",
        "(B) 網卡未啟用 IPv6",
        "(C) 防火牆被關閉",
        "(D) 預設閘道設定錯誤"
      ],
      ans: 0,
      exp: "DNS 的功能就是把「網域名稱（如 google.com）」翻譯成「IP 位址」。能用 IP 連上代表網路正常，只是負責翻譯的 DNS 壞掉了！"
    },
    {
      title: "113 統測數科概（物聯網基本架構）",
      q: "物聯網（IoT）最基本的三層架構由下而上分別為何？",
      options: [
        "(A) 感知層、網路層、應用層",
        "(B) 實體層、網路層、展示層",
        "(C) 實體層、資料連結層、應用層",
        "(D) 感知層、會議層、展示層"
      ],
      ans: 0,
      exp: "物聯網三層口訣：「感網應」＝ 感知層（感測器收資料）→ 網路層（傳送資料）→ 應用層（智慧應用）。"
    }
  ],

  digiTechTrapsData: [
    {
      title: "公開金鑰加密 vs. 數位簽章",
      rule: "<strong>資料加密（保密）：</strong>用「接收者的<strong>公鑰</strong>」加密 → 只有接收者能用「自己的<strong>私鑰</strong>」解密。<br><strong>數位簽章（驗身分）：</strong>用「發送者的<strong>私鑰</strong>」簽名 → 大家都能用「發送者的<strong>公鑰</strong>」驗證。"
    },
    {
      title: "雲端三大模式（IaaS / PaaS / SaaS）",
      rule: "<strong>IaaS（基礎設施）：</strong>給你空主機，自己裝環境。<br><strong>PaaS（平台）：</strong>給你開發環境，專心寫程式。<br><strong>SaaS（軟體）：</strong>直接打開就能用的現成服務（如 Gmail、Google Docs）。"
    },
    {
      title: "軟體授權四大類",
      rule: "<strong>免費軟體 (Freeware)：</strong>免費但有著作權，不開放原始碼。<br><strong>自由軟體 (Free Software)：</strong>開放原始碼、可修改分享，甚至可以商業販售（如 Linux）。<br><strong>公用軟體 (Public Domain)：</strong>無著作權，任何人皆可自由使用。"
    },
    {
      title: "DNS vs. DHCP 常考功能",
      rule: "<strong>DNS：</strong>把「網址」翻譯成「IP 位址」（網路電話簿）。<br><strong>DHCP：</strong>自動動態分配「IP 位址」給連網設備。"
    }
  ]
};
