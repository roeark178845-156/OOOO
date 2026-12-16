export type ArticleBlock =
  | { type: "paragraph"; text: string; emphasize?: boolean }
  | { type: "subheading"; text: string }
  | { type: "leadItem"; lead: string; text: string }
  | { type: "bulletList"; items: string[] }
  | { type: "orderedList"; items: string[] }
  | { type: "plainList"; items: string[] }
  | { type: "reminder"; lead: string; text: string };

export interface SeniorArticle {
  id: string;
  number: string;
  slug: string;
  path: string;
  buttonLabel: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  accentBar: string;
  badgeBg: string;
  blocks: ArticleBlock[];
}

export const SENIOR_KNOWLEDGE_ARTICLES: SeniorArticle[] = [
  {
    id: "morning-routine",
    number: "01",
    slug: "morning-routine",
    path: "/senior-knowledge/morning-routine",
    buttonLabel: "01｜早晨起床健康指南",
    title: "早上起床後，先做這幾件事讓身體慢慢醒來",
    seoTitle: "早晨起床健康指南｜樂齡新知站｜玩美人生團隊",
    seoDescription:
      "早上醒來先別急著下床！認識睡醒伸展、側身慢慢坐起、補充水分與早晨安全活動的樂齡健康指南，幫助長輩安心開啟每一天。",
    accentBar: "bg-[#4F9D9D]",
    badgeBg: "bg-[#4F9D9D]",
    blocks: [
      {
        type: "paragraph",
        text: "早上醒來時，先別急著下床！經過一整晚的休息，起床時可以放慢速度，讓身體慢慢適應。",
      },
      {
        type: "subheading",
        text: "早晨可以做這幾件事：",
      },
      {
        type: "leadItem",
        lead: "醒來先伸展：",
        text: "躺在床上輕輕活動手指、腳踝，伸伸懶腰，讓身體慢慢活動。",
      },
      {
        type: "leadItem",
        lead: "慢慢坐起來：",
        text: "先側身，再用手支撐坐起來，坐穩後再慢慢站起，不要突然起身。",
      },
      {
        type: "leadItem",
        lead: "補充水分：",
        text: "起床後可以喝一些白開水，幫助補充身體水分。",
      },
      {
        type: "leadItem",
        lead: "活動筋骨：",
        text: "做一些簡單的肩膀、手腳伸展，也可以到安全的地方走動一下。",
      },
      {
        type: "leadItem",
        lead: "安排早晨活動：",
        text: "到公園散步、照顧花草，或做自己喜歡的事情，讓一天有個好開始。",
      },
      {
        type: "reminder",
        lead: "溫馨提醒：",
        text: "如果起床時容易頭暈，記得先坐著休息，不要急著站起來。如果經常頭暈或有不舒服的情況，建議就醫檢查。",
      },
    ],
  },
  {
    id: "healthy-breakfast",
    number: "02",
    slug: "healthy-breakfast",
    path: "/senior-knowledge/healthy-breakfast",
    buttonLabel: "02｜樂齡營養早餐",
    title: "年紀大了，早餐可以怎麼吃？",
    seoTitle: "樂齡營養早餐｜樂齡新知站｜玩美人生團隊",
    seoDescription:
      "年紀大了早餐怎麼吃更健康？整理蛋白質、主食、蔬果與水分的樂齡早餐搭配原則及簡單早餐推薦，讓長輩天天吃出營養與活力。",
    accentBar: "bg-[#F47721]",
    badgeBg: "bg-[#F47721]",
    blocks: [
      {
        type: "paragraph",
        text: "早餐是一天很重要的一餐！隨著年紀增長，身體對營養的需求也需要多加留意。早餐不一定要吃得很豐盛，但要注意營養均衡，才能維持日常活動所需的體力。",
      },
      {
        type: "subheading",
        text: "長輩早餐可以這樣搭配：",
      },
      {
        type: "bulletList",
        items: [
          "蛋白質：雞蛋、豆漿、牛奶、豆腐，幫助維持肌肉。",
          "主食：地瓜、燕麥、全麥吐司、雜糧饅頭，補充活動所需的能量。",
          "蔬菜水果：番茄、青菜、香蕉、芭樂等，增加膳食纖維與營養。",
          "水分：早餐搭配白開水，養成補充水分的習慣。",
        ],
      },
      {
        type: "subheading",
        text: "簡單早餐推薦：",
      },
      {
        type: "orderedList",
        items: [
          "水煮蛋＋無糖豆漿＋全麥吐司。",
          "地瓜＋牛奶＋一份水果。",
          "燕麥粥＋蒸蛋＋燙青菜。",
          "雜糧饅頭＋豆漿＋小番茄。",
        ],
      },
      {
        type: "reminder",
        lead: "小提醒：",
        text: "不要長期只吃稀飯配醬菜，容易營養不夠。如果牙口不好，可以選擇蒸蛋、豆腐或煮軟的蔬菜。如果有糖尿病、腎臟病等特殊飲食需求，記得依照醫師或營養師的建議調整。",
      },
      {
        type: "paragraph",
        text: "每天好好吃早餐，讓身體有足夠的營養，也為自己的一天加滿活力！",
      },
    ],
  },
  {
    id: "healthy-cooking",
    number: "03",
    slug: "healthy-cooking",
    path: "/senior-knowledge/healthy-cooking",
    buttonLabel: "03｜清淡飲食也能美味",
    title: "吃得清淡不代表沒有味道！",
    seoTitle: "清淡飲食也能美味｜樂齡新知站｜玩美人生團隊",
    seoDescription:
      "清淡飲食不必只能吃水煮菜！善用天然辛香料、蒸煮料理與食材天然甜味，搭配簡單家常菜推薦，讓樂齡飲食少鹽又美味。",
    accentBar: "bg-[#70B642]",
    badgeBg: "bg-[#70B642]",
    blocks: [
      {
        type: "paragraph",
        text: "很多人聽到清淡飲食，就想到水煮菜、白稀飯，覺得吃起來沒什麼味道。其實，健康飲食不代表只能吃得很單調，只要善用天然食材，一樣可以做出美味的家常菜！",
      },
      {
        type: "subheading",
        text: "讓料理更美味的小方法：",
      },
      {
        type: "leadItem",
        lead: "利用天然辛香料：",
        text: "蔥、薑、蒜、洋蔥、香菇、九層塔，都能增加料理香氣。",
      },
      {
        type: "leadItem",
        lead: "多選擇蒸煮料理：",
        text: "清蒸魚、香菇蒸雞、蔬菜湯，少油又能保留食材風味。",
      },
      {
        type: "leadItem",
        lead: "善用食材天然甜味：",
        text: "南瓜、玉米、紅蘿蔔、番茄煮熟後都有自然的甜味。",
      },
      {
        type: "leadItem",
        lead: "減少過多調味料：",
        text: "少放鹽、醬油、沙茶醬及加工調味料，避免吃進太多鈉。",
      },
      {
        type: "subheading",
        text: "推薦幾道簡單家常菜：",
      },
      {
        type: "plainList",
        items: [
          "香菇蒸雞",
          "番茄豆腐蛋花湯",
          "南瓜燉蔬菜",
          "蔥薑清蒸魚",
          "玉米紅蘿蔔排骨湯",
        ],
      },
      {
        type: "paragraph",
        text: "吃得健康，不代表要放棄美味！從每天的一餐開始，慢慢調整飲食習慣，就能吃得更均衡、更安心。",
      },
      {
        type: "reminder",
        lead: "記得：",
        text: "少鹽、適量用油、多吃蔬果，讓健康與美味一起上桌！",
      },
    ],
  },
  {
    id: "health-checkup",
    number: "04",
    slug: "health-checkup",
    path: "/senior-knowledge/health-checkup",
    buttonLabel: "04｜免費健康檢查",
    title: "免費健康檢查有哪些項目？",
    seoTitle: "免費健康檢查｜樂齡新知站｜玩美人生團隊",
    seoDescription:
      "認識國民健康署成人預防保健服務與 65 歲以上長者免費健康檢查項目，包括基本身體、血液、尿液檢查與癌症篩檢查詢提醒。",
    accentBar: "bg-[#E65B50]",
    badgeBg: "bg-[#E65B50]",
    blocks: [
      {
        type: "paragraph",
        text: "身體健康很重要！有些健康問題在初期不一定會出現明顯症狀，因此定期檢查，可以幫助我們及早了解身體狀況。",
      },
      {
        type: "paragraph",
        text: "台灣國民健康署提供成人預防保健服務，符合資格的民眾可以免費接受檢查。",
      },
      {
        type: "paragraph",
        text: "65歲以上長輩，每年可以接受一次成人預防保健服務。",
        emphasize: true,
      },
      {
        type: "subheading",
        text: "檢查項目包括：",
      },
      {
        type: "leadItem",
        lead: "基本身體檢查：",
        text: "身高、體重、血壓、腰圍及身體質量指數（BMI）。",
      },
      {
        type: "leadItem",
        lead: "血液檢查：",
        text: "血糖、總膽固醇、三酸甘油脂、肝功能、腎功能及尿酸等。",
      },
      {
        type: "leadItem",
        lead: "尿液檢查：",
        text: "檢查尿液中的蛋白質，協助了解腎臟健康。",
      },
      {
        type: "leadItem",
        lead: "健康評估：",
        text: "了解個人疾病史、用藥情況及生活習慣。",
      },
      {
        type: "leadItem",
        lead: "健康諮詢：",
        text: "由醫療人員提供飲食、運動、體重管理及健康保健建議。",
      },
      {
        type: "paragraph",
        text: "另外，符合資格的民眾，也可以留意政府提供的癌症篩檢服務，例如大腸癌、乳癌、子宮頸癌及肺癌篩檢等，這些是另外的篩檢項目，並非每一項都包含在成人健康檢查內。",
      },
      {
        type: "subheading",
        text: "去哪裡檢查？",
      },
      {
        type: "paragraph",
        text: "可以到國民健康署網站查詢提供服務的醫療院所，或直接詢問附近的醫院、診所。",
      },
      {
        type: "reminder",
        lead: "小提醒：",
        text: "記得攜帶健保卡，檢查前先詢問醫療院所是否需要空腹及如何預約。",
      },
      {
        type: "paragraph",
        text: "健康不能等到不舒服才開始注意，定期檢查、了解自己的身體，才能更安心地享受生活！",
      },
    ],
  },
  {
    id: "senior-card",
    number: "05",
    slug: "senior-card",
    path: "/senior-knowledge/senior-card",
    buttonLabel: "05｜敬老卡申請與使用",
    title: "敬老卡怎麼申請？可以用在哪些地方？",
    seoTitle: "敬老卡申請與使用｜樂齡新知站｜玩美人生團隊",
    seoDescription:
      "年滿 65 歲敬老卡申請資格、應備資料、申請地點及常見大眾運輸與運動藝文場所補助用途說明，幫助長者善用政府福利。",
    accentBar: "bg-[#F5C400]",
    badgeBg: "bg-[#D45F10]",
    blocks: [
      {
        type: "paragraph",
        text: "年滿65歲的朋友，別忘了留意自己居住縣市提供的敬老卡福利！",
      },
      {
        type: "paragraph",
        text: "敬老卡是政府提供給符合資格長者使用的福利卡，部分縣市會提供每月補助點數，可以用在指定交通工具或合作場所，讓大家外出時更加方便。",
      },
      {
        type: "subheading",
        text: "一、誰可以申請？",
      },
      {
        type: "paragraph",
        text: "一般來說，年滿65歲的長者可以申請，但多數縣市也要求申請人設籍當地。部分縣市對原住民長者另有不同年齡規定，詳細資格要依各地公告為準。",
      },
      {
        type: "subheading",
        text: "二、要準備什麼資料？",
      },
      {
        type: "paragraph",
        text: "常見申請資料包括：",
      },
      {
        type: "plainList",
        items: ["國民身分證。", "近期照片。", "申請表及其他縣市要求的文件。"],
      },
      {
        type: "subheading",
        text: "三、去哪裡申請？",
      },
      {
        type: "paragraph",
        text: "通常可以到戶籍所在地的區公所、鄉鎮市公所或指定服務據點辦理。部分縣市也提供線上申請服務。",
      },
      {
        type: "subheading",
        text: "四、敬老卡可以用在哪裡？",
      },
      {
        type: "paragraph",
        text: "依各縣市規定，常見用途包括：",
      },
      {
        type: "plainList",
        items: [
          "公車、捷運等大眾運輸。",
          "部分縣市的臺鐵乘車補助。",
          "指定計程車服務。",
          "部分運動中心或藝文場所。",
        ],
      },
      {
        type: "paragraph",
        text: "不過，每個縣市的補助點數、使用範圍及申請方式都不一樣，並不是所有敬老卡都能使用以上服務。",
      },
      {
        type: "reminder",
        lead: "小提醒：",
        text: "申請前可以先向當地區公所或社會局詢問，確認需要的資料及使用規定。",
      },
      {
        type: "paragraph",
        text: "政府提供的福利記得好好利用，讓出門、運動及日常生活都更加便利！",
      },
    ],
  },
  {
    id: "transport-discounts",
    number: "06",
    slug: "transport-discounts",
    path: "/senior-knowledge/transport-discounts",
    buttonLabel: "06｜長者交通優惠",
    title: "長者搭乘大眾運輸有哪些優惠？",
    seoTitle: "長者交通優惠｜樂齡新知站｜玩美人生團隊",
    seoDescription:
      "整理臺灣高鐵、臺鐵敬老半價票、國內航空與各縣市公車捷運敬老優惠及出門前注意事項，讓年滿 65 歲長者輕鬆安心出遊。",
    accentBar: "bg-[#4F9D9D]",
    badgeBg: "bg-[#4F9D9D]",
    blocks: [
      {
        type: "paragraph",
        text: "想出門旅遊、探親，或和朋友相約吃飯，搭乘大眾運輸是方便又省力的選擇！",
      },
      {
        type: "paragraph",
        text: "在台灣，年滿65歲的國民搭乘部分大眾運輸工具，可以享有敬老票優惠。",
      },
      {
        type: "subheading",
        text: "一、臺灣高鐵",
      },
      {
        type: "paragraph",
        text: "年滿65歲的國民，搭乘高鐵可以購買敬老票，享有全票票價半價優惠。購票及搭車時，記得攜帶身分證等有效證件，以供查驗。",
      },
      {
        type: "subheading",
        text: "二、臺灣鐵路（臺鐵）",
      },
      {
        type: "paragraph",
        text: "年滿65歲的國民搭乘臺鐵，也可以購買敬老票，享有全票半價優惠。",
      },
      {
        type: "subheading",
        text: "三、國內航空",
      },
      {
        type: "paragraph",
        text: "符合年齡資格的長者，搭乘國內航線也有敬老票優惠，實際票價及購票方式可以向航空公司確認。",
      },
      {
        type: "subheading",
        text: "四、公車及捷運",
      },
      {
        type: "paragraph",
        text: "各縣市對長者搭乘公車、捷運的優惠方式不同，有些提供優惠票價，有些則可以使用敬老卡補助點數。",
      },
      {
        type: "subheading",
        text: "出門前記得注意：",
      },
      {
        type: "plainList",
        items: [
          "攜帶身分證及敬老卡。",
          "先確認搭乘路線及票價優惠。",
          "如果使用敬老卡，記得確認卡片是否已開卡及有無可用點數。",
          "搭車時留意上下車安全，不要急著上下車。",
        ],
      },
      {
        type: "reminder",
        lead: "小提醒：",
        text: "高鐵、臺鐵的敬老半價票與各縣市敬老卡補助是不同的優惠制度。敬老卡不能直接當成全國通用的免費交通卡，使用範圍及補助金額仍要依各縣市規定。",
      },
      {
        type: "paragraph",
        text: "多利用長者交通優惠，想去的地方就安排時間走走，讓生活多一些風景，也多一些美好回憶！",
      },
    ],
  },
];
