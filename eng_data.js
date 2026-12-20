// 統測知識王 — 英文科資料庫 (eng_data.js)
// 可直接修改此檔案新增單字、文法、克漏字、閱讀、重組與闖關題目
// 同時支援 GitHub Pages 與電腦直接雙擊開啟 index.html

window.ENG_DATA = {
  vocabData: [
      // 原有核心單字 (8 個)
      { id: "v_abandon", word: "abandon", phonetic: "/əˈbændən/", pos: ["v."], meaning: "放棄；拋棄", forms: ["abandon", "abandoned", "abandoned"], years: [114], en: "My sister decided to abandon her old habits.", zh: "我姊姊決定改掉她的舊習慣。", tip: "a(不) + band(綁) → 不再綁住 → 放棄（同義：give up）" },
      { id: "v_sell", word: "sell", phonetic: "/sɛl/", pos: ["v."], meaning: "賣；出售", forms: ["sell", "sold", "sold"], years: [114], en: "All tickets were sold out in five minutes.", zh: "所有門票五分鐘內售完。", tip: "被動售完固定用 be sold out！" },
      { id: "v_conquer", word: "conquer", phonetic: "/ˈkɑŋkɚ/", pos: ["v."], meaning: "征服；克服", forms: ["conquer", "conquered", "conquered"], years: [113], en: "May has to conquer her fear of flying.", zh: "梅必須克服搭機恐懼。", tip: "諧音「康可」→ 克服恐懼康復可飛（同義：beat）。" },
      { id: "v_pursue", word: "pursue", phonetic: "/pɚˈsu/", pos: ["v."], meaning: "追逐；追求", forms: ["pursue", "pursued", "pursued"], years: [111], en: "The police pursued the bank robber.", zh: "警方追捕這名銀行搶匪。", tip: "字尾有 e 直接加 -d 即可（同義：chase）。" },
      { id: "v_burst", word: "burst", phonetic: "/bɝst/", pos: ["v.", "n."], meaning: "爆裂；突然發作", forms: ["burst", "burst", "burst"], years: [112], en: "The balloon will burst with a loud bang.", zh: "氣球會碰一聲爆裂。", tip: "AAA 三態不變陷阱，別加 -ed！" },
      { id: "v_approach", word: "approach", phonetic: "/əˈprotʃ/", pos: ["v.", "n."], meaning: "接近；方法", forms: ["approach", "approached", "approached"], years: [112], en: "Boats should approach the whales from behind.", zh: "船隻應從後方接近鯨魚。", tip: "及物動詞直接接受詞，不加 to。" },
      { id: "w_apparently", word: "apparently", phonetic: "/əˈpærəntlɪ/", pos: ["adv."], meaning: "明顯地；顯然地", forms: null, years: [114], en: "Apparently, she forgot her name.", zh: "顯然地，她忘記名字了。", tip: "同義字常考 obviously。" },
      { id: "w_extensively", word: "extensively", phonetic: "/ɪkˈstɛnsɪvlɪ/", pos: ["adv."], meaning: "廣泛地；徹底地", forms: null, years: [111], en: "I have looked through the records extensively.", zh: "我已徹底翻閱紀錄。", tip: "同義字常考 thoroughly。" },

      // 新增 111–115 年高頻單字 (22 個)
      { id: "v_avoid", word: "avoid", phonetic: "/əˈvɔɪd/", pos: ["v."], meaning: "避免", forms: ["avoid", "avoided", "avoided"], years: [111], en: "We had better leave early to avoid the heavy traffic.", zh: "我們最好早點出門以避免塞車。", tip: "後方接動詞要加 V-ing（avoid doing sth.）！" },
      { id: "v_indicate", word: "indicate", phonetic: "/ˈɪndəˌket/", pos: ["v."], meaning: "指出；顯示；表明", forms: ["indicate", "indicated", "indicated"], years: [111], en: "My boss kept nodding to indicate his full agreement.", zh: "我老闆一直點頭表示完全同意。", tip: "字尾有 e 直接加 -d，名詞為 indication。" },
      { id: "v_assign", word: "assign", phonetic: "/əˈsaɪn/", pos: ["v."], meaning: "指派；分配", forms: ["assign", "assigned", "assigned"], years: [111], en: "This mission is assigned to people with a positive attitude.", zh: "這項任務指派給有正向態度的人。", tip: "常考被動 be assigned to（被指派給……）。" },
      { id: "w_relaxation", word: "relaxation", phonetic: "/ˌrilækˈseʃən/", pos: ["n."], meaning: "放鬆；消遣", forms: null, years: [111], en: "Mr. Hung decided to listen to bedtime music for relaxation.", zh: "洪先生決定聽睡前音樂來放鬆。", tip: "動詞是 relax，加上 -ation 變名詞。" },
      { id: "v_hold", word: "hold", phonetic: "/hold/", pos: ["v."], meaning: "舉辦；握住；容納", forms: ["hold", "held", "held"], years: [112], en: "The group is going to hold a party to raise money.", zh: "這個團體要舉辦派對募款。", tip: "ABB 不規則變化：hold - held - held。" },
      { id: "v_separate", word: "separate", phonetic: "/ˈsɛpəˌret/", pos: ["v.", "adj."], meaning: "分開；分離", forms: ["separate", "separated", "separated"], years: [112], en: "You should separate white and dark clothes.", zh: "你應該把白色和深色的衣服分開。", tip: "112 非選填充考題！常搭配 separate A from B。" },
      { id: "w_sensitive", word: "sensitive", phonetic: "/ˈsɛnsətɪv/", pos: ["adj."], meaning: "敏感的；易受影響的", forms: null, years: [112], en: "My teeth are very sensitive to sweets.", zh: "我的牙齒對甜食非常敏感。", tip: "固定介系詞：be sensitive to（對……敏感）。" },
      { id: "w_resistance", word: "resistance", phonetic: "/rɪˈzɪstəns/", pos: ["n."], meaning: "抵抗；反對；阻力", forms: null, years: [112], en: "Amy's proposal did not meet any resistance.", zh: "艾美的提案沒有遇到任何反對。", tip: "動詞 resist + -ance 變名詞。" },
      { id: "w_spare", word: "spare", phonetic: "/spɛr/", pos: ["adj.", "v."], meaning: "多餘的；備用的；抽出", forms: ["spare", "spared", "spared"], years: [112], en: "I don't have any spare money to lend you.", zh: "我沒有多餘的錢可以借你。", tip: "同義字常考 extra（額外的）。" },
      { id: "v_focus", word: "focus", phonetic: "/ˈfokəs/", pos: ["v.", "n."], meaning: "專注；集中", forms: ["focus", "focused", "focused"], years: [113], en: "Loud noises make it hard for me to focus.", zh: "吵雜的噪音讓我很難專心。", tip: "固定介系詞：focus on（專注於）。" },
      { id: "w_conflicts", word: "conflict", phonetic: "/ˈkɑnflɪkt/", pos: ["n.", "v."], meaning: "衝突；矛盾", forms: ["conflict", "conflicted", "conflicted"], years: [113], en: "Being friendly helps you stay away from conflicts.", zh: "保持友善能幫你遠離衝突。", tip: "stay away from conflicts（遠離衝突）。" },
      { id: "w_stubborn", word: "stubborn", phonetic: "/ˈstʌbɚn/", pos: ["adj."], meaning: "固執的；頑固的", forms: null, years: [113], en: "Jack is stubborn and never changes his decisions.", zh: "傑克很固執，從不改變決定。", tip: "never change decisions 就是 stubborn 的關鍵線索。" },
      { id: "v_admire", word: "admire", phonetic: "/ədˈmaɪr/", pos: ["v."], meaning: "欽佩；欣賞", forms: ["admire", "admired", "admired"], years: [113], en: "I admire her a lot and want to be like her.", zh: "我非常欽佩她，想變得跟她一樣。", tip: "字尾有 e 直接加 -d，名詞為 admiration。" },
      { id: "w_illegal", word: "illegal", phonetic: "/ɪˈligəl/", pos: ["adj."], meaning: "非法的；違法的", forms: null, years: [113], en: "It is illegal for drivers not to stop at the crosswalk.", zh: "駕駛在斑馬線不停讓是違法的。", tip: "il-(不) + legal(合法的) = against the law。" },
      { id: "v_prefer", word: "prefer", phonetic: "/prɪˈfɝ/", pos: ["v."], meaning: "較喜歡；寧願", forms: ["prefer", "preferred", "preferred"], years: [113], en: "Would you prefer to pay by cash or e-wallet?", zh: "你較喜歡用現金還是電子錢包付款？", tip: "短母音重音字尾，過去式要雙寫 r 加 -ed！" },
      { id: "w_accurate", word: "accurate", phonetic: "/ˈækjərət/", pos: ["adj."], meaning: "準確的；精確的", forms: null, years: [115], en: "Weather forecasts for one or two days ahead are quite accurate.", zh: "一兩天內的天氣預報相當準確。", tip: "線索詞：providing correct information。" },
      { id: "v_attract", word: "attract", phonetic: "/əˈtrækt/", pos: ["v."], meaning: "吸引", forms: ["attract", "attracted", "attracted"], years: [115], en: "To attract more customers, the café offers a 20% discount.", zh: "為了吸引更多顧客，咖啡廳提供八折優惠。", tip: "形容詞 attractive（有吸引力的）。" },
      { id: "v_announce", word: "announce", phonetic: "/əˈnaʊns/", pos: ["v."], meaning: "宣布；公布", forms: ["announce", "announced", "announced"], years: [115], en: "The presenter announced the winner of the Best Director Award.", zh: "頒獎人宣布了最佳導演獎得主。", tip: "名詞為 announcement（公告）。" },
      { id: "w_equally", word: "equally", phonetic: "/ˈikwəlɪ/", pos: ["adv."], meaning: "平等地；公平地", forms: null, years: [115], en: "The teacher treats all her students equally.", zh: "老師平等地對待所有學生。", tip: "線索詞：same opportunity（相同機會）。" },
      { id: "w_suitable", word: "suitable", phonetic: "/ˈsutəbəl/", pos: ["adj."], meaning: "適合的；適當的", forms: null, years: [115], en: "This hotel is a suitable place to relax.", zh: "這間飯店是放鬆的適合地點。", tip: "固定搭配：be suitable for（適合……）。" },
      { id: "w_temperature", word: "temperature", phonetic: "/ˈtɛmprətʃɚ/", pos: ["n."], meaning: "溫度；體溫", forms: null, years: [115], en: "Amy had a high fever after measuring her body temperature.", zh: "艾美量完體溫後確定自己發高燒了。", tip: "body temperature = 體溫；measure = 測量。" },
      { id: "w_deeply", word: "deeply", phonetic: "/ˈdiplɪ/", pos: ["adv."], meaning: "深深地；非常", forms: null, years: [115], en: "Tim was deeply moved by the polyphony.", zh: "提姆被八部合音深深感動了。", tip: "同義字常考 extremely（非常）。" },

      // 第 2 批：111–113 年高頻單字 (10 個)
      { id: "w_energy", word: "energy", phonetic: "/ˈɛnɚdʒɪ/", pos: ["n."], meaning: "精力；能量", forms: null, years: [111], en: "Anny's grandson is always full of energy.", zh: "安妮的孫子總是充滿精力。", tip: "be full of energy = 充滿活力/精力。" },
      { id: "w_tight", word: "tight", phonetic: "/taɪt/", pos: ["adj."], meaning: "緊的；緊身的", forms: null, years: [111], en: "These jeans are too tight for me to wear now.", zh: "這件牛仔褲對我來說太緊了。", tip: "相反詞為 loose（寬鬆的）。" },
      { id: "w_natural", word: "natural", phonetic: "/ˈnætʃərəl/", pos: ["adj."], meaning: "自然的；天生的", forms: null, years: [111], en: "David's natural hair color is brown.", zh: "大衛天生的髮色是棕色。", tip: "名詞是 nature（自然）。" },
      { id: "w_helmet", word: "helmet", phonetic: "/ˈhɛlmɪt/", pos: ["n."], meaning: "安全帽；頭盔", forms: null, years: [111], en: "When you ride a motorcycle, you must wear a helmet.", zh: "騎機車時必須戴安全帽。", tip: "生活情境必考字：wear a helmet。" },
      { id: "w_shock", word: "shock", phonetic: "/ʃɑk/", pos: ["n.", "v."], meaning: "震驚；衝擊", forms: ["shock", "shocked", "shocked"], years: [112], en: "It is a big shock to learn the theater is closing.", zh: "得知戲院要關閉是個大震驚。", tip: "形容人「感到震驚」用 shocked。" },
      { id: "w_rude", word: "rude", phonetic: "/rud/", pos: ["adj."], meaning: "無禮的；粗魯的", forms: null, years: [112], en: "Looking at someone too long is considered rude.", zh: "盯著別人看太久被視為無禮。", tip: "相反詞為 polite（有禮貌的）。" },
      { id: "w_wage", word: "wage", phonetic: "/wedʒ/", pos: ["n."], meaning: "工資；薪水", forms: null, years: [112], en: "The boss agreed to increase workers' wages.", zh: "老闆同意提高工人的工資。", tip: "常以複數 wages 出現。" },
      { id: "w_laundry", word: "laundry", phonetic: "/ˈlɔndrɪ/", pos: ["n."], meaning: "洗衣服；待洗衣物", forms: null, years: [112], en: "When doing the laundry, separate white and dark clothes.", zh: "洗衣服時要把深淺色分開。", tip: "112 非選填充考題！do the laundry。" },
      { id: "w_roughly", word: "roughly", phonetic: "/ˈrʌflɪ/", pos: ["adv."], meaning: "大約；粗略地", forms: null, years: [113], en: "He goes to bed at roughly the same time every day.", zh: "他每天大約在同時間睡覺。", tip: "線索詞：at about（大約）。" },
      { id: "w_wallet", word: "wallet", phonetic: "/ˈwɑlɪt/", pos: ["n."], meaning: "錢包；皮夾", forms: null, years: [113], en: "Would you prefer to pay with an electronic wallet?", zh: "你較喜歡用電子錢包付款嗎？", tip: "113 非選填充考題！electronic wallet。" },

      // 第 3 批：114–115 年高頻單字 (10 個)
      { id: "w_crowded", word: "crowded", phonetic: "/ˈkraʊdɪd/", pos: ["adj."], meaning: "擁擠的", forms: null, years: [114], en: "The room was so crowded that I couldn't find space.", zh: "房間太擠了，我都找不到空間。", tip: "名詞/動詞 crowd，be crowded with（擠滿）。" },
      { id: "w_peak", word: "peak", phonetic: "/pik/", pos: ["n."], meaning: "頂峰；山頂", forms: null, years: [114], en: "Many people have climbed the main peak of Mount Jade.", zh: "許多人爬過玉山主峰。", tip: "線索詞：highest point（最高點）。" },
      { id: "w_poisonous", word: "poisonous", phonetic: "/ˈpɔɪznəs/", pos: ["adj."], meaning: "有毒的", forms: null, years: [114], en: "Some plants in rainforests can be poisonous to humans.", zh: "雨林有些植物對人類有毒。", tip: "名詞 poison（毒藥）+ -ous。" },
      { id: "w_authority", word: "authority", phonetic: "/əˈθɔrətɪ/", pos: ["n."], meaning: "權力；當局", forms: null, years: [114], en: "Governments have the authority to punish drunk drivers.", zh: "政府有權處罰酒駕者。", tip: "have the authority to V（有權力做……）。" },
      { id: "w_automatically", word: "automatically", phonetic: "/ˌɔtəˈmætɪklɪ/", pos: ["adv."], meaning: "自動地", forms: null, years: [114], en: "The sensor lights will turn on automatically.", zh: "感應燈會自動亮起。", tip: "線索詞：by themselves（自行）。" },
      { id: "w_concert", word: "concert", phonetic: "/ˈkɑnsɚt/", pos: ["n."], meaning: "演唱會；音樂會", forms: null, years: [114], en: "All tickets for the three concerts were sold out.", zh: "三場演唱會門票全部售完。", tip: "114 非選填充考題！" },
      { id: "v_join", word: "join", phonetic: "/dʒɔɪn/", pos: ["v."], meaning: "加入；參加", forms: ["join", "joined", "joined"], years: [115], en: "He joined the school's swimming team in third grade.", zh: "他三年級加入了學校游泳隊。", tip: "加入社團/隊伍直接加受詞，不加 in。" },
      { id: "w_choice", word: "choice", phonetic: "/tʃɔɪs/", pos: ["n."], meaning: "選擇", forms: null, years: [115], en: "A used car is a more affordable choice.", zh: "二手車是更負擔得起的選擇。", tip: "115 同義字：option = choice。" },
      { id: "v_reach", word: "reach", phonetic: "/ritʃ/", pos: ["v."], meaning: "到達；達到", forms: ["reach", "reached", "reached"], years: [115], en: "Alex Honnold managed to reach the top of Taipei 101.", zh: "霍諾德成功到達台北 101 頂端。", tip: "115 非選填充考題！直接加地點，不加 to/at。" },
      { id: "w_minute", word: "minute", phonetic: "/ˈmɪnɪt/", pos: ["n."], meaning: "分鐘", forms: null, years: [115], en: "He climbed Taipei 101 in only 91 minutes.", zh: "他只花 91 分鐘就爬完 101。", tip: "115 非選填充考題！注意複數加 s。" },

      // 第 4 批：111–114 年克漏字與閱讀高頻單字 (10 個)
      { id: "w_essential", word: "essential", phonetic: "/ɪˈsɛnʃəl/", pos: ["adj."], meaning: "必要的；不可或缺的", forms: null, years: [111], en: "Computer skills are essential for every child in modern society.", zh: "電腦技能對現代社會的每個孩子都是不可或缺的。", tip: "同義字：necessary / vital（重要的）。" },
      { id: "w_mental", word: "mental", phonetic: "/ˈmɛntəl/", pos: ["adj."], meaning: "心理的；精神的", forms: null, years: [111], en: "Computers could have a negative effect on mental development.", zh: "電腦可能對心理發展有負面影響。", tip: "對應字：physical（身體的）。" },
      { id: "v_interact", word: "interact", phonetic: "/ˌɪntɚˈækt/", pos: ["v."], meaning: "互動；交流", forms: ["interact", "interacted", "interacted"], years: [111], en: "Children playing alone do not learn how to interact with others.", zh: "獨自玩耍的孩子學不會如何與人互動。", tip: "固定搭配：interact with（與……互動）。" },
      { id: "w_imagination", word: "imagination", phonetic: "/ɪˌmædʒəˈneʃən/", pos: ["n."], meaning: "想像力", forms: null, years: [111], en: "Children do not use their imagination enough.", zh: "孩子沒有充分發揮他們的想像力。", tip: "動詞 imagine + -ation 變名詞。" },
      { id: "v_adapt", word: "adapt", phonetic: "/əˈdæpt/", pos: ["v."], meaning: "適應；調整", forms: ["adapt", "adapted", "adapted"], years: [111], en: "They look for the person's ability to adapt to Vietnamese culture.", zh: "他們尋找能適應越南文化的能力。", tip: "固定搭配：adapt to（適應……）。" },
      { id: "w_harmless", word: "harmless", phonetic: "/ˈhɑrmlɪs/", pos: ["adj."], meaning: "無害的", forms: null, years: [114], en: "Cool designs have made the public believe they are harmless.", zh: "酷炫設計讓大眾以為它們是無害的。", tip: "harm(傷害) + -less(無) → 無害的；相反詞 harmful。" },
      { id: "v_contain", word: "contain", phonetic: "/kənˈten/", pos: ["v."], meaning: "包含；含有", forms: ["contain", "contained", "contained"], years: [114], en: "The truth is e-cigarettes contain nicotine.", zh: "事實上電子煙含有尼古丁。", tip: "常用於說明成分（contain + 成分名詞）。" },
      { id: "w_addiction", word: "addiction", phonetic: "/əˈdɪkʃən/", pos: ["n."], meaning: "上癮；沉迷", forms: null, years: [114], en: "Nicotine can lead to addiction and lung damage.", zh: "尼古丁可能導致上癮與肺部受損。", tip: "lead to addiction = 導致上癮。" },
      { id: "v_ban", word: "ban", phonetic: "/bæn/", pos: ["v.", "n."], meaning: "禁止；禁令", forms: ["ban", "banned", "banned"], years: [114], en: "Taiwan’s government banned e-cigarettes starting in 2023.", zh: "台灣政府自 2023 年起禁止電子煙。", tip: "短母音字尾，過去式要雙寫 n 加 -ed（banned）。" },
      { id: "v_isolate", word: "isolate", phonetic: "/ˈaɪsəˌlet/", pos: ["v."], meaning: "分離；孤立；隔離", forms: ["isolate", "isolated", "isolated"], years: [114], en: "A supercomputer helped scientists isolate the spike protein.", zh: "超級電腦幫助科學家分離出棘蛋白。", tip: "字尾有 e 直接加 -d。" },

      // 第 5 批：111–115 年字彙、對話與閱讀補充高頻單字 (12 個)
      { id: "v_chase", word: "chase", phonetic: "/tʃes/", pos: ["v.", "n."], meaning: "追逐；追趕", forms: ["chase", "chased", "chased"], years: [111], en: "The police chased the bank robber through the streets.", zh: "警方在街上追捕這名銀行搶匪。", tip: "111 統測同義字：pursue = chase。" },
      { id: "w_thoroughly", word: "thoroughly", phonetic: "/ˈθɝolɪ/", pos: ["adv."], meaning: "徹底地；完全地", forms: null, years: [111], en: "I looked through the records thoroughly.", zh: "我徹底翻閱了這些紀錄。", tip: "111 統測同義字：extensively = thoroughly。" },
      { id: "w_seriously", word: "seriously", phonetic: "/ˈsɪrɪəslɪ/", pos: ["adv."], meaning: "嚴重地；嚴肅地", forms: null, years: [112], en: "William’s mother was seriously hurt in the car accident.", zh: "威廉的母親在車禍中嚴重受傷。", tip: "112 統測同義字：seriously = badly（嚴重地）。" },
      { id: "w_extra", word: "extra", phonetic: "/ˈɛkstrə/", pos: ["adj."], meaning: "額外的；多餘的", forms: null, years: [112], en: "I don’t have any extra money to lend you.", zh: "我沒有多餘的錢可以借你。", tip: "112 統測同義字：spare = extra。" },
      { id: "w_skillfully", word: "skillfully", phonetic: "/ˈskɪlfəlɪ/", pos: ["adv."], meaning: "熟練地；靈巧地", forms: null, years: [113], en: "Amy could still play the violin as skillfully as before.", zh: "艾美還是能像以前一樣熟練地拉小提琴。", tip: "113 統測同義字：skillfully = smoothly。" },
      { id: "w_beat", word: "beat", phonetic: "/bit/", pos: ["v."], meaning: "擊敗；克服", forms: ["beat", "beat", "beaten"], years: [113], en: "May has to beat her fear of flying.", zh: "梅必須克服搭機恐懼。", tip: "113 統測同義字：conquer = beat（注意三態 beat-beat-beaten）。" },
      { id: "w_obviously", word: "obviously", phonetic: "/ˈɑbvɪəslɪ/", pos: ["adv."], meaning: "明顯地；顯然地", forms: null, years: [114], en: "Obviously, she thought I had forgotten her name.", zh: "顯然地，她以為我忘記她的名字了。", tip: "114 統測同義字：apparently = obviously。" },
      { id: "v_draw", word: "draw", phonetic: "/drɔ/", pos: ["v."], meaning: "畫；吸引", forms: ["draw", "drew", "drawn"], years: [114], en: "This child is using colored chalks to draw pictures.", zh: "這名小孩正用彩色粉筆畫圖。", tip: "ABC 不規則動詞：draw - drew - drawn。" },
      { id: "w_tough", word: "tough", phonetic: "/tʌf/", pos: ["adj."], meaning: "艱難的；棘手的", forms: null, years: [115], en: "Guiding ships into the port in big waves is a tough job.", zh: "在大浪中引導船隻進港是一份艱難的工作。", tip: "115 克漏字高頻字！表示困難、高風險。" },
      { id: "w_rewarding", word: "rewarding", phonetic: "/rɪˈwɔrdɪŋ/", pos: ["adj."], meaning: "有回報的；值得做的", forms: null, years: [115], en: "Many women have proved seafaring can be a rewarding career.", zh: "許多女性證明航海可以是一份值得做的事業。", tip: "reward(回報) + -ing。" },
      { id: "w_commute", word: "commute", phonetic: "/kəˈmjut/", pos: ["v.", "n."], meaning: "通勤", forms: ["commute", "commuted", "commuted"], years: [115], en: "More people now commute between Tamsui and Bali.", zh: "現在越來越多人往返淡水與八里通勤。", tip: "115 淡江大橋克漏字必背字！" },
      { id: "v_appreciate", word: "appreciate", phonetic: "/əˈpriʃɪˌet/", pos: ["v."], meaning: "欣賞；感激", forms: ["appreciate", "appreciated", "appreciated"], years: [115], en: "Visitors can appreciate the riverside views here.", zh: "遊客可以在這裡欣賞河岸風景。", tip: "兩種意思都要背：感激（人）／欣賞（風景、藝術）。" }
    ],

  grammarData: [
      { id: "g1", title: "分詞構句與被動陷阱", sentence: "Encouraged by his father, Tsai tried woodworking.", clue: "Encouraged by", rule: "主詞 Tsai 被爸爸鼓勵，屬於被動關係，句首分詞必須用過去分詞 (p.p.)。", tip: "破案線索：空格後有 by，9 成以上直接選 V-ed / p.p.！" },
      { id: "g2", title: "假設語氣 as if", sentence: "The tower rises into the sky, as if a dancer were lifting both hands.", clue: "were lifting", rule: "與現在事實相反的比喻，be 動詞一律用 were。", tip: "單數名詞配 were 才是統測正確陷阱！" },
      { id: "g3", title: "間接問句與受格關代 whom", sentence: "The answer depends on whom you ask.", clue: "whom you ask", rule: "介系詞 on 後面需要受格，問「你問誰」時，受格疑問代名詞用 whom（現代口語也常用 who，但統測正式選項常考 whom）。", tip: "破案線索：介系詞後接名詞子句，先找主詞 you 與動詞 ask，缺受格就選 whom！" },
      { id: "g4", title: "the number of 單數動詞陷阱", sentence: "The number of high school students who smoke e-cigarettes has doubled worldwide in the past five years.", clue: "has doubled", rule: "the number of + 複數名詞，意思為「……的數量」，主詞是單數的 number，後面動詞一律用單數（搭配 in the past five years 用現在完成式 has doubled）。", tip: "破案線索：a number of 接複數動詞；the number of 接單數動詞！" },
      { id: "g5", title: "固定介系詞 effect on", sentence: "Computers could have a negative effect on the mental development of children.", clue: "effect on", rule: "表達「對……有影響」，固定搭配名詞 effect/impact/influence + 介系詞 on。", tip: "破案線索：看到 effect / impact / influence，後方介系詞優先找 on！" },
      { id: "g6", title: "比較級平行結構 more ... than ...", sentence: "Manufacturers are making more money from AI servers than from iPhones.", clue: "from AI servers than from iPhones", rule: "使用比較級 than 連接兩個比較對象時，前後的介系詞片語結構必須對稱（from A than from B）。", tip: "破案線索：than 前後要長得一樣，避免比較對象不一致！" }
    ],

  readingSets: [
      {
        title: "114 統測精選：技藝奧運台灣之光",
        en: "Taiwan won 43 awards, including two golds, at the 47th WorldSkills Competition hosted by France in September 2024. About 1,400 students competed in over 60 skill categories such as robotics, carpentry, and refrigeration and air conditioning.",
        zh: "台灣在 2024 年 9 月由法國主辦的第 47 屆國際技能競賽中贏得了 43 個獎項，包括兩面金牌。約有 1,400 名學生在超過 60 個技能類別中競爭，例如機器人、木工和冷凍空調。台灣選手蔡昀融與陳思源分別在家具木工及冷凍空調獲得最高獎項。",
        questions: [
          {
            num: 1,
            q: "How many awards did Taiwan win at the 47th WorldSkills Competition?",
            options: ["(A) 2 awards", "(B) 43 awards", "(C) 60 awards", "(D) 1,400 awards"],
            ans: 1,
            exp: "第一句明確寫出 Taiwan won 43 awards, including two golds（台灣贏得 43 個獎項，包含兩面金牌）。"
          },
          {
            num: 2,
            q: "Where was the 47th WorldSkills Competition held?",
            options: ["(A) In Taiwan", "(B) In Japan", "(C) In France", "(D) In the USA"],
            ans: 2,
            exp: "原文為 hosted by France in September 2024（由法國主辦）。"
          },
          {
            num: 3,
            q: "Which of the following is mentioned as one of the skill categories?",
            options: ["(A) Swimming", "(B) Robotics", "(C) Cooking", "(D) Painting"],
            ans: 1,
            exp: "such as robotics, carpentry, and refrigeration and air conditioning（機器人、木工、冷凍空調）。"
          }
        ],
        skills: [
          {
            label: "① 抓主旨與時間地點（人事時地物）",
            highlight: "Taiwan won 43 awards, including two golds, at the 47th WorldSkills Competition hosted by France in September 2024.",
            explain: "讀第一句先圈出『誰（Taiwan）』、『做了什麼（won 43 awards）』、『什麼比賽（47th WorldSkills Competition）』跟『時間地點（France, September 2024）』。統測閱讀第一題常考主旨，答案九成就在第一句！",
            voice: "解題技巧一，抓主旨與時間地點。讀第一句先圈出台灣贏得四十三個獎項，以及比賽名稱與時間地點。統測閱讀測驗第一題通常考文章主旨，答案大多就在這一句喔！"
          },
          {
            label: "② 數據細節題（看到數字先畫線）",
            highlight: "About 1,400 students competed in over 60 skill categories",
            explain: "統測最愛考數字陷阱！這句出現兩個數字：1,400 名學生（students）與超過 60 個技能類別（over 60 skill categories）。作答時要看清楚題目問的是『人數』還是『項目數』，以及有沒有偷換成 less than（少於）。",
            voice: "解題技巧二，數據細節題。看到數字先畫線，這句有一千四百名學生和超過六十個技能類別。作答時要特別留意題目有沒有把 over 偷換成 less than 喔！"
          },
          {
            label: "③ 列舉訊號詞（such as 後面是舉例）",
            highlight: "such as robotics, carpentry, and refrigeration and air conditioning.",
            explain: "看到 such as（例如），代表前面抽象的『skill categories（技能類別）』要開始舉具體例子了。如果看不懂後面的單字（像 refrigeration 冷凍）也別慌，知道它們都屬於『比賽項目』就能順利解題！",
            voice: "解題技巧三，列舉訊號詞。看到 such as 就是準備要舉例了，後面的機器人、木工、冷凍空調都是比賽項目，就算有不認識的單字也不用緊張喔！"
          }
        ]
      },
      {
        title: "115 統測精選：台灣電子產業與 AI 伺服器",
        en: "Taiwan’s electronics industry owes its success to several factors. First, there is a ready pool of professionals to meet industry needs. Secondly, official policies provide the necessary industrial support. Thirdly, a wide network of local suppliers adds to better efficiency and innovation. Last but not least, manufacturers pay special attention to producing high-quality products, rather than competing on price. Currently, the great demand for AI products offers new business opportunities. Manufacturers who ride the wave of change are making more money from AI servers than from iPhones. In fact, Taiwan made over 80 percent of the world’s AI servers in 2025.",
        zh: "台灣電子產業的成功歸功於數個因素：首先，有充足的專業人才庫；其次，政府政策提供必要支持；第三，廣泛的在地供應商網絡提升效率與創新；最後，製造商特別注重高品質而非削價競爭。目前 AI 產品的龐大需求帶來新商機，搭上這波變革浪潮（ride the wave of change）的廠商從 AI 伺服器賺得比 iPhone 還多，台灣在 2025 年更製造了全球超過 80% 的 AI 伺服器。",
        questions: [
          {
            num: 40,
            q: "According to the passage, which is NOT an important reason for the strength of Taiwan’s electronics industry?",
            options: ["(A) Labor pool", "(B) Government support", "(C) Business network", "(D) Product price"],
            ans: 3,
            exp: "原文強調 producing high-quality products, rather than competing on price（注重高品質，而非價格競爭），因此 Product price 不是成功原因。"
          },
          {
            num: 41,
            q: "Which is closest in meaning to “ride the wave of change”?",
            options: ["(A) let go of these new opportunities", "(B) have trouble with making the change", "(C) end up with missing new opportunities", "(D) take advantage of the new change"],
            ans: 3,
            exp: "ride the wave of change 比喻「順應變革浪潮、掌握新機會（take advantage of the new change）」。"
          },
          {
            num: 42,
            q: "According to the passage, which of the following is true?",
            options: ["(A) Taiwan made less than 50% of the world’s AI servers in 2025.", "(B) AI servers are making more money than iPhones for manufacturers.", "(C) Manufacturers only care about lowering prices.", "(D) Official policies provide no support."],
            ans: 1,
            exp: "原文寫出 Manufacturers ... are making more money from AI servers than from iPhones。"
          }
        ],
        skills: [
          {
            label: "① 列點轉折與反向排除法（NOT 題型必考）",
            highlight: "high-quality products, rather than competing on price.",
            explain: "看到 First, Secondly, Thirdly, Last but not least 這類列點詞，代表後面是『成功四大原因』。第 40 題問哪一項『不是（NOT）』重要原因？文章特別寫出『rather than competing on price（而非在價格上競爭）』，所以 Product price 就是答案！",
            voice: "解題技巧一，反向排除法。統測看到 rather than 要特別注意，代表而非。文章強調製造商注重高品質，而非在價格上競爭，所以產品價格就不是成功的關鍵原因喔！"
          },
          {
            label: "② 慣用語猜義（ride the wave of change）",
            highlight: "Manufacturers who ride the wave of change are making more money from AI servers than from iPhones.",
            explain: "『ride the wave』字面是衝浪，比喻『乘著浪潮、抓住新變化（take advantage of the new change）』。後面緊接著說他們從 AI 伺服器賺得比 iPhone 多，就能確定這是正向『順勢掌握商機』的意思！",
            voice: "解題技巧二，慣用語猜義。ride the wave 字面是衝浪，搭配後句說從 AI 伺服器賺得比 iPhone 多，就能判斷意思是抓住新變化、順勢掌握商機喔！"
          },
          {
            label: "③ 數據與比較級細節（over 80 percent）",
            highlight: "Taiwan made over 80 percent of the world’s AI servers in 2025.",
            explain: "看到『over 80 percent（超過 80%）』與『making more money from AI servers than from iPhones』，第 42 題問哪個敘述正確，只要對照原文的比較關係就能秒選『AI 伺服器賣得比智慧型手機好』。",
            voice: "解題技巧三，數據與比較級細節。看到超過百分之八十以及 more money than，對照選項就能很快選出 AI 伺服器銷售表現優於智慧型手機喔！"
          }
        ]
      },
      {
        title: "113 統測精選：黃仁勳與 NVIDIA 的成功心法",
        en: "Jensen Huang is the chief executive of NVIDIA, a leading company that makes chips used in artificial intelligence (AI). In 2023, Huang was listed among the 100 most influential people in AI. In a speech to university graduates in Taiwan, Huang shared that his company nearly closed down in 1996 due to rapid changes in the industry. They soon realized that they had made a mistake, and Huang humbly asked a major customer for help. With the customer’s support, the company moved on to invent the chip that led to their future success. Huang’s advice is to always honestly face your mistakes and seek help.",
        zh: "黃仁勳是 AI 晶片領導廠商 NVIDIA（輝達）的執行長。2023 年他名列 AI 領域百大最具影響力人物之一。他在台灣的畢業演說中分享，1996 年公司因產業劇變差點倒閉。他們很快意識到自己犯了錯，黃仁勳謙虛地向大客戶尋求協助。在客戶的支持下，公司繼續發明出促成未來成功的晶片。他的建議是：永遠誠實面對錯誤並尋求協助。",
        questions: [
          {
            num: 36,
            q: "What is the main idea of this passage?",
            options: ["(A) How to come up with a speech", "(B) How to succeed in chip making", "(C) How to seize opportunities in AI", "(D) How to deal with difficult situations"],
            ans: 3,
            exp: "文章主軸分享公司面臨倒閉危機時如何面對錯誤並尋求協助，即「如何處理困境」。"
          },
          {
            num: 38,
            q: "Why did Huang’s company nearly close down in 1996?",
            options: ["(A) Lack of AI engineers", "(B) Rapid changes in the industry", "(C) High taxes in Taiwan", "(D) Too many customers"],
            ans: 1,
            exp: "原文為 nearly closed down in 1996 due to rapid changes in the industry。"
          }
        ],
        skills: [
          {
            label: "① 抓故事轉折點（nearly closed down）",
            highlight: "his company nearly closed down in 1996 due to rapid changes in the industry.",
            explain: "人物傳記類文章最愛考『遇到什麼困難 → 怎麼解決』。看到 nearly closed down（差點倒閉）就是關鍵轉折，搭配 due to（由於）說明原因。",
            voice: "解題技巧一，抓故事轉折點。人物文章常考遇到什麼困難，這裡的 nearly closed down 就是差點倒閉的意思，搭配 due to 說明原因。"
          },
          {
            label: "② 抓核心建議與主旨句（advice）",
            highlight: "Huang’s advice is to always honestly face your mistakes and seek help.",
            explain: "演說與勵志類文章的最後一句通常是作者的『核心主旨』。這句直接點出主旨：誠實面對錯誤並尋求協助（How to deal with difficult situations）。",
            voice: "解題技巧二，抓核心建議。最後一句直接寫出黃仁勳的建議是誠實面對錯誤並尋求協助，這通常就是整篇文章的主旨題答案！"
          },
          {
            label: "③ 事件排序題（圈出時間與先後順序）",
            highlight: "With the customer’s support, the company moved on to invent the chip that led to their future success.",
            explain: "遇到事件排序題（第 38 題），先標出順序：① 1996 年差點倒閉 → ② 承認錯誤向客戶求助 → ③ 發明新晶片 → ④ 2023 年成為百大影響力人物。",
            voice: "解題技巧三，事件排序題。照著故事時間線排列：先是公司差點倒閉，接著向客戶求助，再發明新晶片，最後在二零二三年入選百大影響力人物。"
          }
        ]
      },
      {
        title: "114 統測精選：AI 時代的超級電腦",
        en: "With the rise of AI, supercomputers have become more important than ever. During the pandemic, a supercomputer helped scientists isolate and identify the spike protein in COVID-19 virus. It analyzed and compared samples from different countries to better understand the spike protein. In Taiwan, the Taiwan Computing Cloud supercomputer helps pig farmers select healthy young pigs and predict the growth of these pigs. Another supercomputer system, the Central Weather Bureau’s supercomputer, improves the accuracy of weather forecasting and strengthens Taiwan’s earthquake early warning system.",
        zh: "隨著 AI 興起，超級電腦變得比以往更重要。疫情期間，超級電腦幫助科學家分離並辨識新冠病毒的棘蛋白。「它」分析並比較來自不同國家的樣本以更了解棘蛋白。在台灣，臺灣 AI 雲超級電腦協助豬農挑選健康小豬並預測生長；中央氣象署的超級電腦則提升天氣預報準確度並強化地震預警系統。",
        questions: [
          {
            num: 36,
            q: "What is the main idea of this passage?",
            options: ["(A) The theories of supercomputing", "(B) The pros and cons of supercomputers", "(C) The use and impact of supercomputers", "(D) The history of COVID-19"],
            ans: 2,
            exp: "文章列舉超級電腦在全球疫情與台灣農業、氣象等應用，主旨為「超級電腦的應用與影響」。"
          },
          {
            num: 37,
            q: "What does “It” refer to in the third sentence?",
            options: ["(A) The rise of AI", "(B) The pandemic", "(C) A supercomputer", "(D) The spike protein"],
            ans: 2,
            exp: "往前一句找單數主詞，就是 a supercomputer（超級電腦）。"
          }
        ],
        skills: [
          {
            label: "① 代名詞指涉題（It 指什麼？）",
            highlight: "a supercomputer helped scientists isolate and identify the spike protein in COVID-19 virus. It analyzed and compared samples",
            explain: "第 37 題問 It 指的是什麼？往前一句找『單數主詞』，就是 a supercomputer（一台超級電腦），因為只有超級電腦能分析並比較多國樣本。",
            voice: "解題技巧一，代名詞指涉題。問 It 指什麼時，往前一句找單數主詞，就能確定指的是前面提到的 a supercomputer，超級電腦。"
          },
          {
            label: "② 舉例辨識（In Taiwan 在地應用）",
            highlight: "the Taiwan Computing Cloud supercomputer helps pig farmers select healthy young pigs",
            explain: "這段列出台灣超級電腦的具體應用：幫助豬農挑小豬（提升畜牧品質）、提升氣象預報準確度、強化地震預警系統。",
            voice: "解題技巧二，舉例辨識。這段提到臺灣 AI 雲協助豬農挑選健康小豬，對應到選項就是提升台灣的畜牧品質。"
          },
          {
            label: "③ 段落主旨總結（use and impact）",
            highlight: "supercomputers have become more important than ever.",
            explain: "文章先講超級電腦的重要性，再舉全球疫情與台灣農業、氣象等例子，因此整篇主旨是『超級電腦的應用與影響（The use and impact of supercomputers）』。",
            voice: "解題技巧三，主旨總結。整篇文章介紹超級電腦在疫情、農業與氣象的應用，所以主旨是超級電腦的用途與影響。"
          }
        ]
      },
      {
        title: "115 統測精選：航海女力（台灣女性船長與引水人）",
        en: "May 18 is International Day for Women in Maritime, which recognizes the importance of women in the ocean transport industry. In Taiwan, women represent only 4% of seafarers. Among the 260 women seafarers, Huang Chao-ling is Taiwan’s first and only female harbor pilot. She guides ships safely in and out of the port, which is a tough job that requires taking risks. Another front-runner is Lin Chia-ling, Taiwan’s first woman oil tanker captain. Today, the maritime industry is working to create a gender-friendly workplace. Such efforts are seeing results, with the number of Taiwanese women captains standing at 22 in 2024, up from 6 about ten years ago.",
        zh: "5 月 18 日是國際海事女性日，肯定女性在海運產業的重要性。在台灣，女性僅佔航海人員的 4%。在這 260 名女性航海人員中，黃昭玲是台灣第一位也是唯一的女性引水人，引導船隻安全進出港口，這是一份需要承擔風險的艱難工作。另一位先驅是台灣第一位女性油輪船長林嘉玲。如今海運業正致力打造性別友善職場，成果顯著，台灣女性船長人數在 2024 年已達 22 人，較約十年前的 6 人大幅成長。",
        questions: [
          {
            num: 22,
            q: "Why is Huang Chao-ling’s job as a harbor pilot considered a “tough” job?",
            options: ["(A) Because it is only a part-time job.", "(B) Because it requires taking risks.", "(C) Because she works far from the ocean.", "(D) Because no ships enter the port."],
            ans: 1,
            exp: "原文明確指出 which is a tough job that requires taking risks（這是一份需要承擔風險的艱難工作）。"
          },
          {
            num: 24,
            q: "How many Taiwanese women captains were there in 2024?",
            options: ["(A) 4", "(B) 6", "(C) 22", "(D) 260"],
            ans: 2,
            exp: "原文最後一句寫出 with the number of Taiwanese women captains standing at 22 in 2024（2024 年台灣女性船長人數為 22 人）。"
          },
          {
            num: 25,
            q: "What is the maritime industry working to do today?",
            options: ["(A) To reduce the number of ships", "(B) To create a gender-friendly workplace", "(C) To replace captains with robots", "(D) To stop women from entering ports"],
            ans: 1,
            exp: "原文寫道 Today, the maritime industry is working to create a gender-friendly workplace（致力打造性別友善職場）。"
          }
        ],
        skills: [
          {
            label: "① 抓主旨與節日意義（第一句）",
            highlight: "May 18 is International Day for Women in Maritime, which recognizes the importance of women in the ocean transport industry.",
            explain: "看到節日名稱加上 which recognizes...，立刻知道這篇文章在介紹「女性在海運產業的重要性與成就」。",
            voice: "解題技巧一，抓主旨與節日意義。第一句提到國際海事女性日，肯定女性在海運業的重要性，這就是整篇文章的核心主題。"
          },
          {
            label: "② 人物與職稱對照（黃昭玲 vs. 林嘉玲）",
            highlight: "Huang Chao-ling is Taiwan’s first and only female harbor pilot.",
            explain: "文章舉兩位代表人物：黃昭玲是「引水人（harbor pilot）」；林嘉玲是「油輪船長（oil tanker captain）」。作答時別把兩人的職稱搞混！",
            voice: "解題技巧二，人物與職稱對照。黃昭玲是台灣唯一的女性引水人，林嘉玲則是第一位女性油輪船長，閱讀時要把人名跟職稱連起來。"
          },
          {
            label: "③ 數字成長比較（up from 6 to 22）",
            highlight: "the number of Taiwanese women captains standing at 22 in 2024, up from 6 about ten years ago.",
            explain: "看到 standing at 22（目前 22 人），up from 6（從 6 人上升），這類「前後數字變化」是統測最愛考的細節題！",
            voice: "解題技巧三，數字成長比較。看到二十二人，而且是從十年前的六人上升，就知道這是考性別友善職場的成果。"
          }
        ]
      }
    ],

  reorderSets: [
      {
        title: "113 統測非選重組挑戰",
        parts: ["work on", "to see that", "It is good", "solving pollution problems", "more people"],
        answer: "It is good to see that more people work on solving pollution problems.",
        hint: "It is good 開頭，搭配 to see that + 子句"
      },
      {
        title: "115 統測非選重組挑戰",
        parts: ["fake health information online", "The police officer", "was made by AI", "the expert who gave", "reported that"],
        answer: "The police officer reported that the expert who gave fake health information online was made by AI.",
        hint: "The police officer reported that 開頭，關係代名詞 who 修飾 the expert"
      },
      {
        title: "112 統測非選重組挑戰",
        parts: ["how to deal with", "was formed to", "the high inflation rate", "The research team", "find out"],
        answer: "The research team was formed to find out how to deal with the high inflation rate.",
        hint: "The research team was formed to 開頭，表示「研究團隊被成立來……」"
      },
      {
        title: "111 統測非選重組挑戰",
        parts: ["are conducting research", "fatal diseases", "to stop", "Many scientists", "the spread of"],
        answer: "Many scientists are conducting research to stop the spread of fatal diseases.",
        hint: "Many scientists 開頭，後面接現在進行式 are conducting research"
      },
      {
        title: "114 統測非選重組挑戰",
        parts: ["are a bad gift choice", "the cutting of", "Knives or scissors", "as they symbolize", "a solid friendship"],
        answer: "Knives or scissors are a bad gift choice as they symbolize the cutting of a solid friendship.",
        hint: "Knives or scissors 開頭，as 表示「因為」連接原因子句"
      }
    ],

  quizQuestions: [
      { q: "114 統測：All tickets for the concert were ______ out in five minutes.", options: ["sell", "sold", "selling", "sells"], ans: 1, exp: "be sold out（售完）為被動語態，sell 的過去分詞是 sold。" },
      { q: "113 統測：May has to ______ her fear of flying if she wants to travel by airplane.", options: ["abandon", "conquer", "pursue", "burst"], ans: 1, exp: "conquer her fear of flying = 克服搭機恐懼。" },
      { q: "112 統測：If you keep blowing air into the balloon, it will ______ with a loud bang.", options: ["approach", "pursue", "burst", "sell"], ans: 2, exp: "burst 是 AAA 三態不變動詞，意為「爆裂」。" },
      { q: "111 統測：We had better leave early to ______ the heavy traffic to get home on time.", options: ["avoid", "drop", "invite", "mind"], ans: 0, exp: "avoid the heavy traffic = 避免交通壅塞。" },
      { q: "112 統測：Since my teeth are very ______ to sweets, I don’t eat candies and cookies.", options: ["attractive", "effective", "positive", "sensitive"], ans: 3, exp: "be sensitive to = 對……敏感。" },
      { q: "113 統測：It is ______ for drivers not to stop at the crosswalk and allow walkers to cross first.", options: ["illegal", "national", "political", "unusual"], ans: 0, exp: "against the law（違法）同義字為 illegal。" },
      { q: "114 統測：The room was so ______ that I couldn’t even find space for these new chairs.", options: ["available", "crowded", "empty", "positive"], ans: 1, exp: "couldn’t find space（找不到空間）代表房間很擁擠 crowded。" },
      { q: "115 統測：Weather forecasts for one or two days ahead are quite ______, providing correct weather information.", options: ["accurate", "doubtful", "false", "inferior"], ans: 0, exp: "providing correct information（提供正確資訊）代表相當準確 accurate。" },
      { q: "115 統測：In order to ______ more customers, the bakery café offers a 20% discount.", options: ["attract", "blame", "excuse", "prevent"], ans: 0, exp: "提供折扣是為了「吸引（attract）」更多顧客。" },
      // 112–115 統測對話題 (Dialogue) 精選
      { q: "115 對話題｜Clerk: That’ll be NT$ 350. ______  Customer: No, just the charger.", options: ["(A) Is that all?", "(B) Anything else?", "(C) Cash or credit card?", "(D) It works well, right?"], ans: 1, exp: "顧客回答「No, just the charger.（不，只要充電器就好）」，代表店員剛剛是在問「還需要別的東西嗎？（Anything else?）」。" },
      { q: "114 對話題｜Dad: If you use the phone too much, you might hurt your eyes.  Son: ______  Dad: Yeah, let’s go jogging.", options: ["(A) Then I should use it less.", "(B) Should I use a new phone?", "(C) Do you like to watch videos?", "(D) So you should play online games."], ans: 0, exp: "爸爸提醒滑太多會傷眼，後面又接著說「好啊，我們去慢跑」，代表兒子是回應「那我應該少用一點（Then I should use it less.）」。" },
      { q: "114 對話題｜Jack: Really? Edison didn’t invent the light bulb? ______  Paul: Humphry Davy created the first electric light.", options: ["(A) Who finally switched it off?", "(B) Then who came up with it first?", "(C) Who bought the first light bulb?", "(D) Who did he invite home?"], ans: 1, exp: "保羅接著回答誰發明了第一個電燈，所以傑克是在問「那最初是誰想出來的？（Then who came up with it first?）」。" },
      { q: "113 對話題｜Customer: I can’t use chopsticks. Can I have a fork, please?  Stall owner: ______  Customer: Thank you.", options: ["(A) You’re very welcome.", "(B) Of course, here you go.", "(C) Oyster is also delicious.", "(D) Sure, we have instant noodles."], ans: 1, exp: "客人要求拿叉子，老闆答應並遞上時要用「Of course, here you go.（當然，給你）」。" },
      { q: "113 對話題｜Tina: An old friend is coming tomorrow.  Mike: ______  Tina: He wants to tell me about his girlfriend.", options: ["(A) How old is he?", "(B) Why is he coming?", "(C) When will you see him?", "(D) Who was he looking for?"], ans: 1, exp: "蒂娜回答「他想跟我講他女友的事（來訪原因）」，所以麥克問的是「他為什麼要來？（Why is he coming?）」。" },
      { q: "112 對話題｜Roy: You mean da Vinci’s Mona Lisa?  Jane: ______ I saw it at the Louvre.", options: ["(A) No way!", "(B) That’s the one.", "(C) You’re lucky!", "(D) Don’t mention it."], ans: 1, exp: "羅伊確認是不是達文西的《蒙娜麗莎》，珍回答「沒錯，就是那幅（That’s the one.）」。" },
      { q: "112 對話題｜Anita: I really want to try their Peking duck. ______  Sergio: Once in a long while.", options: ["(A) Is it far away from here?", "(B) Does it really taste good?", "(C) Have you ever been there?", "(D) Do you still go there often?"], ans: 3, exp: "賽吉歐回答「很久才去一次（Once in a long while.）」屬於頻率，因此問句要問「你現在還常去嗎？（Do you still go there often?）」。" },
      { q: "111 字彙題｜To ease his pressure, Mr. Hung decided to listen to bedtime music for ______.", options: ["(A) presentation", "(B) publication", "(C) relaxation", "(D) reputation"], ans: 2, exp: "「為了舒緩壓力（ease his pressure）」，聽睡前音樂是為了「放鬆（relaxation）」。" }
    ],

  clozeSets: [
      {
        title: "112 統測克漏字：台灣東海岸賞鯨",
        passage: "Taiwan’s east coast offers marvelous views of ocean wildlife. It’s rather easy to spot whales, __(21)__ whales swim past Taiwan’s east coast every year between April and October. Today, whale watching __(22)__ a popular activity. Whale watching tours have been around since 1997. To get a closer look at the whales, boats should __(23)__ the animals from behind.",
        questions: [
          {
            num: 21,
            options: ["(A) for", "(B) nor", "(C) so", "(D) yet"],
            ans: 0,
            exp: "for 作對等連接詞表「因為」，解釋前句容易看見鯨魚的原因。",
            skill: {
              label: "💡 解題技巧：連接詞因果判斷",
              highlight: "It’s rather easy to spot whales, __(21)__ whales swim past Taiwan’s east coast every year between April and October.",
              explain: "前句說「很容易看到鯨魚」，後句說「鯨魚每年 4–10 月都會游過東海岸」。後句是在解釋原因，因此選表「因為」的對等連接詞 for。",
              voice: "解題技巧，連接詞因果判斷。前句說很容易看到鯨魚，後句解釋原因，所以第二十一題要選代表因為的 for。"
            }
          },
          {
            num: 22,
            options: ["(A) became", "(B) become", "(C) has become", "(D) will become"],
            ans: 2,
            exp: "搭配時間軸延續至今，用現在完成式 has become。",
            skill: {
              label: "💡 解題技巧：時態時間暗號",
              highlight: "Today, whale watching __(22)__ a popular activity. Whale watching tours have been around since 1997.",
              explain: "後面出現 since 1997（自從 1997 年以來），代表動作從過去一直延續到現在，所以賞鯨「已經成為」熱門活動要用現在完成式 has become。",
              voice: "解題技巧，時態時間暗號。看到後面的 since 1997，代表從過去延續到現在，所以第二十二題要用現在完成式 has become。"
            }
          },
          {
            num: 23,
            options: ["(A) accept", "(B) admit", "(C) affect", "(D) approach"],
            ans: 3,
            exp: "approach = 接近（及物動詞直接加受詞 the animals）。",
            skill: {
              label: "💡 解題技巧：及物動詞字義與搭配",
              highlight: "boats should __(23)__ the animals from behind.",
              explain: "句意是「船隻應該從後方接近鯨魚」，而且空格後面直接接受詞 the animals、沒有介系詞，選及物動詞 approach（接近）最精準。",
              voice: "解題技巧，及物動詞搭配。要從後方接近鯨魚，空格後面直接接 the animals，所以選 approach。"
            }
          }
        ]
      },
      {
        title: "113 統測克漏字：蘭嶼飛魚季",
        passage: "Living on Orchid Island, the Yami (Tao) people keep their traditions going. Flying fish __(21)__ as a gift from heaven. __(22)__ the years, hundreds and thousands of tourists have visited Orchid Island. One thing tourists should not do is touching the fishing boats. __(24)__ thing tourists should not do is entering the backyard of houses.",
        questions: [
          {
            num: 21,
            options: ["(A) regard", "(B) regarded", "(C) are regarded", "(D) are regarding"],
            ans: 2,
            exp: "飛魚「被視為」上天的禮物，用被動語態 are regarded as。",
            skill: {
              label: "💡 解題技巧：被動語態線索",
              highlight: "Flying fish __(21)__ as a gift from heaven.",
              explain: "主詞是「飛魚（Flying fish）」，不會自己主動「視為」，而是「被族人視為上天的禮物」。加上空格後有 as，固定搭配 be regarded as。",
              voice: "解題技巧，被動語態線索。飛魚是被視為上天的禮物，加上空格後面有 as，所以第二十一題要選被動 are regarded。"
            }
          },
          {
            num: 22,
            options: ["(A) About", "(B) Below", "(C) Over", "(D) Without"],
            ans: 2,
            exp: "Over the years = 多年來，常搭配現在完成式。",
            skill: {
              label: "💡 解題技巧：完成式介系詞片語",
              highlight: "__(22)__ the years, hundreds and thousands of tourists have visited Orchid Island.",
              explain: "後面動詞是現在完成式 have visited，搭配時間複數名詞 the years 時，固定使用 Over the years（這些年來／多年來）。",
              voice: "解題技巧，完成式介系詞。後面有現在完成式 have visited，搭配 the years 要選 Over the years，意思是這些年來。"
            }
          },
          {
            num: 24,
            options: ["(A) Another", "(B) Other", "(C) Any other", "(D) No other"],
            ans: 0,
            exp: "前句用 One thing，後句對應單數名詞 thing 要用 Another（另一個）。",
            skill: {
              label: "💡 解題技巧：對應詞組配對",
              highlight: "One thing tourists should not do is touching the fishing boats. __(24)__ thing tourists should not do is entering the backyard of houses.",
              explain: "前一句用 One thing...，下一句對應的單數名詞也是 thing，代表「另一件不該做的事」，選 Another。",
              voice: "解題技巧，對應詞組配對。前句說 One thing，後句接單數的 thing，所以選 Another，代表另一件事。"
            }
          }
        ]
      },
      {
        title: "114 統測克漏字：技藝奧運台灣之光",
        passage: "Taiwan won 43 awards at the 47th WorldSkills Competition. About 1,400 students competed in over 60 skill categories __(21)__ robotics, carpentry, and air conditioning. Encouraged __(22)__ his father, Tsai tried woodworking in kindergarten. Chen joined a training program and __(23)__ the six-month course when most people dropped out.",
        questions: [
          {
            num: 21,
            options: ["(A) compared with", "(B) except for", "(C) such as", "(D) rather than"],
            ans: 2,
            exp: "such as 用於「列舉」後方機器人、木工等類別。",
            skill: {
              label: "💡 解題技巧：列舉訊號詞",
              highlight: "over 60 skill categories __(21)__ robotics, carpentry, and air conditioning.",
              explain: "前面是抽象名詞「超過 60 個技能類別」，後面列舉機器人、木工、空調等具體項目，直接選表「例如」的 such as。",
              voice: "解題技巧，列舉訊號詞。前面說技能類別，後面列出機器人、木工、空調等例子，所以選 such as。"
            }
          },
          {
            num: 22,
            options: ["(A) at", "(B) by", "(C) from", "(D) with"],
            ans: 1,
            exp: "被動分詞構句 Encouraged by（被父親鼓勵）用介系詞 by。",
            skill: {
              label: "💡 解題技巧：被動分詞構句介系詞",
              highlight: "Encouraged __(22)__ his father, Tsai tried woodworking in kindergarten.",
              explain: "句首是過去分詞 Encouraged，表達「被他的父親鼓勵」，動作執行者前面固定用介系詞 by。",
              voice: "解題技巧，被動介系詞。Encouraged 是被鼓勵的意思，後面動作執行者 his father 前面要接 by。"
            }
          },
          {
            num: 23,
            options: ["(A) complete", "(B) completed", "(C) completing", "(D) will complete"],
            ans: 1,
            exp: "and 連接兩個過去式動詞（joined ... and completed）。",
            skill: {
              label: "💡 解題技巧：對等連接詞時態一致",
              highlight: "Chen joined a training program and __(23)__ the six-month course",
              explain: "對等連接詞 and 前後詞性與時態要對稱！前面是過去式 joined，所以空格也要選過去式 completed。",
              voice: "解題技巧，對等連接詞時態一致。and 前面是過去式 joined，後面也要對稱選過去式 completed。"
            }
          }
        ]
      },
      {
        title: "115 統測克漏字：淡江大橋與航海女力",
        passage: "In Taiwan, women represent only 4% of seafarers. __(21)__ the 260 women seafarers, many have proved it can be a rewarding career. Expressing a sense of art and beauty, the Tamkang Bridge’s 200-meter tower rises into the sky, as if a dancer __(27)__ both hands in prayer.",
        questions: [
          {
            num: 21,
            options: ["(A) Among", "(B) During", "(C) Near", "(D) Opposite"],
            ans: 0,
            exp: "Among + 複數群體，表示「在 260 名女性航海人員之中」。",
            skill: {
              label: "💡 解題技巧：群體範圍介系詞",
              highlight: "__(21)__ the 260 women seafarers, many have proved it can be a rewarding career.",
              explain: "後面是複數群體「260 名女性航海人員」，表達「在……之中」，必須使用 Among（三者以上之中）。",
              voice: "解題技巧，群體範圍介系詞。在兩百六十名女性航海人員之中，表示三者以上之中，要選 Among。"
            }
          },
          {
            num: 27,
            options: ["(A) was lifting", "(B) were lifting", "(C) is lifting", "(D) lifts"],
            ans: 1,
            exp: "as if 假設語氣與現在事實相反，be 動詞一律用 were。",
            skill: {
              label: "💡 解題技巧：假設語氣 as if 陷阱",
              highlight: "as if a dancer __(27)__ both hands in prayer.",
              explain: "橋塔並不是真正的舞者，as if（彷彿）引導與現在事實相反的比喻，be 動詞不論單複數一律用 were，所以選 were lifting！",
              voice: "解題技巧，假設語氣陷阱。as if 表達彷彿，與現在事實相反時，be 動詞不論單複數一律用 were，所以要選 were lifting。"
            }
          }
        ]
      },
      {
        title: "111 統測克漏字：兒童何時該學電腦",
        passage: "When should a child start to learn to use a computer? The answer depends on __(21)__ you ask. Some educators believe computer skills are essential for every child. __(22)__, children should start before elementary school. However, computers could have a negative effect __(23)__ the mental development of children. Children do not use their imagination enough __(24)__ the screen shows everything. Perhaps the best way __(25)__ to use them only for a short period of time.",
        questions: [
          {
            num: 21,
            options: ["(A) which", "(B) whom", "(C) whose", "(D) how"],
            ans: 1,
            exp: "depends on + 受格疑問代名詞 whom（你問誰）。",
            skill: {
              label: "💡 解題技巧：介系詞後的受格代名詞",
              highlight: "The answer depends on __(21)__ you ask.",
              explain: "介系詞 on 後面接名詞子句，子句中 ask 缺少受詞「你問誰」，因此選受格 whom。",
              voice: "解題技巧，介系詞後的受格代名詞。ask 後面缺少詢問的對象，代表你問誰，所以要選 whom。"
            }
          },
          {
            num: 22,
            options: ["(A) Instead", "(B) Nonetheless", "(C) Otherwise", "(D) Therefore"],
            ans: 3,
            exp: "Therefore 表示「因此」，連接前句原因與後句結論。",
            skill: {
              label: "💡 解題技巧：因果轉折副詞",
              highlight: "computer skills are essential for every child. __(22)__, children should start before elementary school.",
              explain: "前句說電腦技能很重要，後句得出結論「因此孩子應該在小學前開始學」，選 Therefore。",
              voice: "解題技巧，因果連接副詞。前句說電腦技能不可或缺，後句是結論，所以選 Therefore，意思是因此。"
            }
          },
          {
            num: 23,
            options: ["(A) near", "(B) from", "(C) on", "(D) at"],
            ans: 2,
            exp: "have a negative effect on = 對……有負面影響。",
            skill: {
              label: "💡 解題技巧：固定介系詞搭配",
              highlight: "have a negative effect __(23)__ the mental development",
              explain: "effect / impact / influence 表示「對……的影響」時，後面固定接介系詞 on。",
              voice: "解題技巧，固定介系詞。看到 effect 要馬上想到 on，have an effect on 就是對某事有影響。"
            }
          },
          {
            num: 24,
            options: ["(A) because", "(B) or", "(C) so that", "(D) rather than"],
            ans: 0,
            exp: "because 引導原因子句（因為螢幕已經顯示一切）。",
            skill: {
              label: "💡 解題技巧：原因連接詞",
              highlight: "Children do not use their imagination enough __(24)__ the screen shows everything.",
              explain: "前句說孩子沒有充分使用想像力，後句解釋原因「因為螢幕都顯示好了」，選 because。",
              voice: "解題技巧，原因連接詞。後句在解釋為什麼孩子缺乏想像力，所以選 because。"
            }
          },
          {
            num: 25,
            options: ["(A) are", "(B) is", "(C) have", "(D) has"],
            ans: 1,
            exp: "主詞是單數 the best way，be 動詞選 is。",
            skill: {
              label: "💡 解題技巧：單複數主詞動詞一致",
              highlight: "Perhaps the best way __(25)__ to use them only for a short period of time.",
              explain: "這句的真正主詞是單數名詞 the best way（最好的方法），後面接不定詞 to use，動詞選單數 be 動詞 is。",
              voice: "解題技巧，主詞動詞一致。主詞是最好的方法，是單數，所以要選單數 be 動詞 is。"
            }
          }
        ]
      },
      {
        title: "114 統測克漏字：電子煙的真相與規範",
        passage: "E-cigarettes were once advertised as a healthier choice. Their cool designs have made the public believe they are harmless. __(25)__, the truth is e-cigarettes contain nicotine. According to an expert, __(26)__ a teaspoonful of liquid nicotine could kill a person. Despite the risks, the number of high school students who smoke e-cigarettes __(27)__ worldwide in the past five years. __(28)__, Taiwan’s government banned e-cigarettes starting in 2023.",
        questions: [
          {
            num: 25,
            options: ["(A) However", "(B) Therefore", "(C) At last", "(D) By chance"],
            ans: 0,
            exp: "However（然而）表語氣轉折，對比廣告說無害與實際含尼古丁。",
            skill: {
              label: "💡 解題技巧：語氣轉折詞",
              highlight: "believe they are harmless. __(25)__, the truth is e-cigarettes contain nicotine.",
              explain: "前句說大眾以為「無害（harmless）」，後句說事實上「含有尼古丁」，前後語意相反，選 However。",
              voice: "解題技巧，語氣轉折。前句說以為無害，後句說事實含有尼古丁，語氣轉折要選 However。"
            }
          },
          {
            num: 26,
            options: ["(A) as far as", "(B) as tall as", "(C) as little as", "(D) as many as"],
            ans: 2,
            exp: "as little as = 少至……（不可數的 liquid nicotine 用 little）。",
            skill: {
              label: "💡 解題技巧：量詞與強調語氣",
              highlight: "__(26)__ a teaspoonful of liquid nicotine could kill a person.",
              explain: "一茶匙的量非常少，卻足以致命，強調「少至……就足以」要用 as little as。",
              voice: "解題技巧，強調數量很少。一茶匙液態尼古丁非常少卻能致命，所以選 as little as。"
            }
          },
          {
            num: 27,
            options: ["(A) double", "(B) has doubled", "(C) will double", "(D) have doubled"],
            ans: 1,
            exp: "the number of 搭配單數動詞，in the past five years 用現在完成式 has doubled。",
            skill: {
              label: "💡 解題技巧：the number of 單數＋完成式",
              highlight: "the number of high school students who smoke e-cigarettes __(27)__ worldwide in the past five years.",
              explain: "主詞是單數的 the number（數量），加上時間暗號 in the past five years（過去五年來），必須選單數現在完成式 has doubled。",
              voice: "解題技巧，the number of 是單數主詞，加上 in the past five years 要用現在完成式，所以選 has doubled。"
            }
          },
          {
            num: 28,
            options: ["(A) To stop this rise", "(B) Due to the price", "(C) With regard to fashion", "(D) Instead of taking action"],
            ans: 0,
            exp: "To stop this rise（為了阻止這種上升趨勢），連接政府禁止電子煙的原因。",
            skill: {
              label: "💡 解題技巧：上下文目的判斷",
              highlight: "__(28)__, Taiwan’s government banned e-cigarettes starting in 2023.",
              explain: "前段剛說吸食人數翻倍上升，所以政府禁止電子煙的目的當然是「為了阻止這股上升趨勢（To stop this rise）」。",
              voice: "解題技巧，上下文目的判斷。前面說吸食人數翻倍，政府禁止的目的是為了阻止上升趨勢，所以選 A。"
            }
          }
        ]
      }
    ]
};
