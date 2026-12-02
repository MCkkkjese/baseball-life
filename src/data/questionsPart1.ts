import { QuizQuestion } from '../types/game';

export const QUESTIONS_PART_1: QuizQuestion[] = [
  // ==================== Stage 1: Elementary (國小少棒) ====================
  {
    id: 'elem-1',
    stageId: 'elementary',
    difficulty: '大學進階',
    categoryTag: '密碼學與雜湊安全',
    scenarioTitle: '校園雲端成績與球隊點名系統的密碼儲存危機',
    baseballContext:
      '10 歲的你剛加入國小少棒隊，學校委外開發「校園運動與成績系統」。你在資訊課聽見工程師說：「放心，學生的密碼我們都用 MD5 雜湊存起來了，絕對安全！」',
    question:
      '從現代密碼學與資訊安全標準（如 NIST SP 800-63B / OWASP）的角度來看，單純使用無加鹽 MD5 儲存校園帳號密碼的最大缺陷，以及最正確的改善方案為何？',
    options: [
      {
        id: 'A',
        text: 'MD5 無法解密會導致忘記密碼時系統無法寄回原密碼；應改用 AES-256 對稱加密以便管理員隨時還原。',
      },
      {
        id: 'B',
        text: '無加鹽 MD5 計算過快且易受彩虹表（Rainbow Table）與相同密碼碰撞攻擊；應改用每位使用者獨立隨機鹽值（Unique Salt）搭配記憶體困難雜湊演算法（如 Argon2id 或 bcrypt）。',
      },
      {
        id: 'C',
        text: '只要在前端 JavaScript 先做一次 SHA-256 雜湊再傳給後端直接儲存，就能徹底防禦彩虹表與重送攻擊（Replay Attack）。',
      },
      {
        id: 'D',
        text: '只要全校統一加上同一組固定字串（Global Salt）再做 MD5，即可防止所有離線暴力破解攻擊。',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'MD5 已被證實存在嚴重碰撞弱點且運算極快，攻擊者一旦取得資料庫（SQLi 或洩漏），可利用預先計算的彩虹表或 GPU 高速暴力破解。正確做法是使用每位使用者專屬的密碼學隨機鹽值（Unique Salt），並採用具抗 GPU/ASIC 特性的金鑰衍生函數（如 Argon2id、scrypt 或 bcrypt）。密碼絕不可用可逆加密（如 AES）儲存供管理員還原。',
    legalOrStandardRef: 'OWASP Password Storage Cheat Sheet / NIST SP 800-63B',
    keyTakeaway: '密碼儲存黃金法則：Unique Random Salt + 記憶體困難慢速雜湊（Argon2id / bcrypt），禁止明文或可逆加密儲存。',
    reward: { skill: 5, cyber: 10, mentality: 4 },
    penalty: { cyber: -12, mentality: -6 },
  },
  {
    id: 'elem-2',
    stageId: 'elementary',
    difficulty: '國考／高普考等級',
    categoryTag: '多因素驗證 (MFA) 與抗釣魚',
    scenarioTitle: '教育雲端帳號防盜：哪種 MFA 能擋住即時中間人釣魚？',
    baseballContext:
      '少棒隊教練的「教育部 OpenID / 教育雲帳號」曾遭釣魚網站竊取，導致全隊出賽報名表差點被篡改。學校資訊組長決定為教職員升級多因素驗證（MFA）。',
    question:
      '若攻擊者架設了「即時反代釣魚網站（AiTM, Adversary-in-the-Middle）」，能在受害者輸入帳密與驗證碼的瞬間轉送至真網站竊取 Session Cookie，下列哪一種驗證機制具備「來源綁定（Origin-bound）」特性而能從根本防禦此類攻擊？',
    options: [
      {
        id: 'A',
        text: '簡訊一次性驗證碼（SMS OTP），因為電信網路與網際網路分離，釣魚網站無法攔截。',
      },
      {
        id: 'B',
        text: '時間型一次性密碼（TOTP，如 Google Authenticator），因為每 30 秒更換一次代碼。',
      },
      {
        id: 'C',
        text: 'FIDO2 / WebAuthn（如硬體安全金鑰或 Passkey），透過瀏覽器驗證網域來源並進行非對稱公鑰簽章。',
      },
      {
        id: 'D',
        text: 'Email 驗證碼加上「最喜歡的棒球隊」安全提問雙重認證。',
      },
    ],
    correctOptionId: 'C',
    explanation:
      '在 AiTM（如 Evilginx2）釣魚攻擊下，受害者會親手把 SMS OTP 或 TOTP 6 位數驗證碼輸入到假網站，攻擊者即時轉送即可取得登入憑證。唯有 FIDO2 / WebAuthn（Passkey）由瀏覽器將真實網域（Origin）納入公鑰挑戰簽章中，即使使用者誤入幾乎一模一樣的假網域，金鑰也不會回傳有效簽章，是目前公認的抗釣魚（Phishing-Resistant）MFA 標準。',
    legalOrStandardRef: 'NIST SP 800-63B AAL3 / FIDO2 WebAuthn 標準',
    keyTakeaway: 'SMS OTP 與 TOTP 仍可被 AiTM 即時釣魚繞過；FIDO2 / WebAuthn 因具備網域來源綁定，才能真正抗釣魚。',
    reward: { skill: 4, cyber: 11, reputation: 4 },
    penalty: { cyber: -14, reputation: -6 },
  },
  {
    id: 'elem-3',
    stageId: 'elementary',
    difficulty: '大學進階',
    categoryTag: 'OSINT 與校園公開網站個資外洩',
    scenarioTitle: '學校公告欄 PDF 檔引發的「Google Hacking」個資事件',
    baseballContext:
      '恭喜入選縣市少棒代表隊！學校網站發布賀報並附上「錄取名單暨保險投保清冊.pdf」，內含全隊 18 位國小生的全名、完整身分證字號、出生年月日與家長手機，且未設任何權限控管。',
    question:
      '關於教育現場於校網公開名單導致的 OSINT（公開來源情報）外洩風險，下列敘述與處理原則何者最符合法規與資安實務？',
    options: [
      {
        id: 'A',
        text: '只要把校網首頁的連結刪除（不從伺服器刪檔），Google 搜尋引擎就無法再透過 site: 與 filetype: 語法檢索到該檔案。',
      },
      {
        id: 'B',
        text: '依《個資法》比例原則與最小化原則，公告名單應僅顯示必要資訊（如隱碼後之姓名與班級）；若已誤傳，除立即從伺服器下架檔案外，尚須向搜尋引擎申請移除快取並依規定通報個資外洩事件。',
      },
      {
        id: 'C',
        text: '因為國小生尚未成年，不具備完全行為能力，故其身分證字號不受《個人資料保護法》保護。',
      },
      {
        id: 'D',
        text: '將 PDF 中的文字用黑色矩形色塊在 Word 覆蓋後再匯出 PDF 即可確保底層文字無法被複製還原。',
      },
    ],
    correctOptionId: 'B',
    explanation:
      '在 PDF 上單純畫黑框並不會刪除底層文字（複製貼上即可還原，須使用真正的 Redaction 工具）；只刪網頁連結而不刪檔案，檔案仍可能被 Google Hacking（如 site:edu.tw filetype:pdf 身分證）或 Wayback Machine 檢索。自然人不論年齡均受《個資法》保護，誤公開敏感個資時應立即刪檔、清除搜尋快取並啟動校內個資外洩應變通報。',
    legalOrStandardRef: '《個人資料保護法》第 5 條（比例原則）、第 12 條（外洩通知義務）',
    keyTakeaway: '校網公告應落實資料最小化與真實去識別化；僅刪超連結或用色塊遮字無法防止 OSINT 個資外洩。',
    reward: { skill: 4, cyber: 10, reputation: 6 },
    penalty: { cyber: -12, reputation: -10 },
  },
  {
    id: 'elem-4',
    stageId: 'elementary',
    difficulty: '大學進階',
    categoryTag: '兒少個資與法定代理人同意權',
    scenarioTitle: '免費棒球揮棒分析 App 要求國小生填寫完整個資',
    baseballContext:
      '一位熱心校友推薦全隊下載一款國外的「AI 少棒打擊分析 App」，註冊畫面要求 11 歲的你直接上傳正臉影片、填寫住家地址與學校名稱，並勾選「同意將資料分享給第三方廣告商」。',
    question:
      '從教育現場兒少隱私保護與國際/台灣法制（如我國民法、個資法及美國 COPPA 精神）來看，下列哪一項評估最為精確？',
    options: [
      {
        id: 'A',
        text: '只要 App 免費且使用者自行按下「我同意」，11 歲兒童即可獨立有效授權廠商將其影像與位置資料用於商業廣告推播。',
      },
      {
        id: 'B',
        text: '未滿 13 歲兒童（依 COPPA）或我國限制行為能力人進行非純獲法律上利益之個資商業授權，原則上須經法定代理人同意；且教育現場導入第三方 EdTech 工具前，學校應審查其隱私權政策是否符合目的限制與兒少保護規範。',
      },
      {
        id: 'C',
        text: '影片檔案屬於影音多媒體而非文字，因此不在《個人資料保護法》所定義的「個人資料」範圍內。',
      },
      {
        id: 'D',
        text: '只要教師統一用自己的 Gmail 幫全班 30 位學生註冊同一個共用帳號，就完全不會涉及學生個資與隱私問題。',
      },
    ],
    correctOptionId: 'B',
    explanation:
      '依據我國《個資法》第 2 條，得以直接或間接方式識別該個人之資料（含容貌影像、聲音、定位）均屬個資；兒童與青少年之個資商業授權涉及法定代理人同意權（美國 COPPA 明確規範未滿 13 歲須獲可驗證之家長同意）。此外，多人共用帳號雖隱藏註冊者姓名，但影片內容仍含學生容貌且會導致帳密混用與稽核困難。',
    legalOrStandardRef: '《個人資料保護法》第 2 條 / 《民法》第 77 條 / 美國 COPPA 兒少隱私規範',
    keyTakeaway: '容貌影像屬個資；兒少使用第三方教學 App 涉及法定代理人同意與 EdTech 隱私合規審查。',
    reward: { skill: 5, cyber: 10, mentality: 5 },
    penalty: { cyber: -11, reputation: -8 },
  },

  // ==================== Stage 2: Junior High (國中青少棒) ====================
  {
    id: 'jr-1',
    stageId: 'junior',
    difficulty: '大學進階',
    categoryTag: '中繼資料 (EXIF) 與實體安全風險',
    scenarioTitle: 'IG 限動與隊友部落格原圖外洩的「定位追蹤」危機',
    baseballContext:
      '13 歲的你在 U15 選拔賽一戰成名。你在球隊自架的公開相簿網站上傳了手機剛拍好的「家門口練球照」原檔，幾天後竟有陌生人準確說出你家社區與平常練球時間！',
    question:
      '為什麼上傳未經處理的手機照片原檔到自架網站或雲端硬碟公開分享，可能導致精確住址與作息暴露？最根本的技術防禦做法為何？',
    options: [
      {
        id: 'A',
        text: '因為 JPEG 圖片的檔案名稱預設包含 GPS 經緯度；只要重新命名檔案為 123.jpg 即可徹底清除定位資訊。',
      },
      {
        id: 'B',
        text: '手機照片常內嵌 EXIF（Exchangeable Image File Format）中繼資料，記錄拍攝時間、裝置型號與精確 GPS 座標；應關閉相機定位權限，並在網站後端上傳流程中自動剝除（Strip）所有 EXIF 中繼資料。',
      },
      {
        id: 'C',
        text: '這是因為網站使用了 HTTPS 協定，導致瀏覽器自動將使用者的 GPS 座標寫入圖片標頭。',
      },
      {
        id: 'D',
        text: '只要將圖片從 JPG 轉成 PNG 格式，所有隱私風險（包含背景門牌與制服校名）就會完全消失。',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'EXIF 中繼資料儲存在圖片檔案標頭內，單純重新命名無法移除。雖然大型社群平台通常會在壓縮時自動剝除 EXIF，但自架網站、論壇、雲端原檔或 Email 附件往往會完整保留 GPS 座標與拍攝時間。安全做法是在源頭關閉非必要定位權限，並於伺服器端實作 EXIF 剝除，同時注意畫面背景的視覺線索（校服、門牌）。',
    legalOrStandardRef: 'OWASP File Upload Security / 數位足跡與隱私保護實務',
    keyTakeaway: '原圖檔內含 EXIF（GPS、時間、裝置資訊），改檔名無效，須於拍攝端關閉定位並於上傳端自動剝除中繼資料。',
    reward: { skill: 5, cyber: 10, reputation: 5 },
    penalty: { cyber: -12, mentality: -8 },
  },
  {
    id: 'jr-2',
    stageId: 'junior',
    difficulty: '資安研究所等級',
    categoryTag: '去識別化與重識別攻擊 (k-匿名 / l-多樣性)',
    scenarioTitle: '「已刪掉姓名與學號」的國中運動傷害統計表為何仍被肉搜？',
    baseballContext:
      '國中體育組為了做校內研究，公開了一份「全校校隊運動傷害與心理諮商統計表」，雖然刪除了姓名與學號，但保留了「年級、性別、生日月日、所屬校隊、是否曾接受心理輔導」欄位。結果同學一眼就認出哪一筆是你！',
    question:
      '從資料隱私工程（Privacy Engineering）角度分析，此事件屬於哪種隱私失效問題？又 k-匿名（k-anonymity）模型仍無法防禦下列何種攻擊？',
    options: [
      {
        id: 'A',
        text: '屬於加密演算法弱點；只要把「年級與性別」改用 Base64 編碼，即可達到完美的不可逆去識別化。',
      },
      {
        id: 'B',
        text: '透過「準識別碼（Quasi-identifiers，如年級＋性別＋生日＋校隊）」交叉比對即可達成「重識別（Re-identification）」；即便透過泛化達成 k-匿名，若同一等價類（Equivalence Class）中所有人的敏感屬性值相同（例如同組 k 人皆接受過心理輔導），仍會遭受「同質性攻擊（Homogeneity Attack）」，需進一步導入 l-多樣性（l-diversity）或差分隱私。',
      },
      {
        id: 'C',
        text: '只要資料表刪除姓名、身分證字號與手機等「直接識別碼」，依據學術研究慣例即不可能發生重識別，屬於合法公開資料。',
      },
      {
        id: 'D',
        text: 'k-匿名是指將資料隨機刪除 k 筆，因此只要 k ≥ 3 就能保證絕對不會洩漏任何人的敏感屬性。',
      },
    ],
    correctOptionId: 'B',
    explanation:
      'Latanya Sweeney 的經典研究證明，僅憑「郵遞區號＋生日＋性別」等準識別碼（Quasi-identifiers）就能唯一識別高達 87% 的美國人口。為防範連結攻擊，資料發布常採 k-匿名（確保每組準識別碼組合至少對應 k 個人）；但若該組 k 人的敏感欄位（如心理輔導＝是）完全一致，攻擊者仍可直接推知個人敏感資訊（同質性攻擊），因此需要 l-多樣性（每組敏感值至少有 l 種不同分布）或差分隱私（Differential Privacy）加以補強。',
    legalOrStandardRef: 'ISO/IEC 20889 去識別化技術標準 / Sweeney k-Anonymity & Machanavajjhala l-Diversity',
    keyTakeaway: '刪除姓名不等於去識別化！準識別碼可造成重識別；k-匿名仍怕同質性攻擊，須結合 l-多樣性或差分隱私。',
    reward: { skill: 5, cyber: 12, mentality: 5 },
    penalty: { cyber: -14, reputation: -8 },
  },
  {
    id: 'jr-3',
    stageId: 'junior',
    difficulty: '國考／高普考等級',
    categoryTag: '兒少性剝削防制與數位證據保全',
    scenarioTitle: '國中群組瘋傳同學遭合成的私密影像，該如何合法處置？',
    baseballContext:
      '14 歲那年，校內某匿名 LINE 群組突然有人轉傳一張疑似用 AI 合成的同學不雅照。有隊友起鬨說「快截圖存檔，等下傳給別班問問看是誰做的！」',
    question:
      '依據台灣現行《兒童及少年性剝削防制條例》與校園危機處理原則，面對未滿 18 歲同學之性影像（含 AI 深度偽造合成影像），下列何種認知與處置完全正確？',
    options: [
      {
        id: 'A',
        text: '只要圖片是 AI 合成而非真實拍攝，就不適用《兒童及少年性剝削防制條例》，僅屬一般校園口角糾紛。',
      },
      {
        id: 'B',
        text: '為了幫被害人抓出兇手，學生可以先把該影像轉傳到其他群組詢問線索，這屬於正當防衛不構成違法。',
      },
      {
        id: 'C',
        text: '無正當理由「持有」或「散布、播送、交付」兒少性影像（含合成影像）皆構成刑事犯罪；正確做法是「不下載、不轉傳、不私下討論」，立即通知師長／校方依法進行 24 小時內責任通報，並透過衛福部「性影像處理中心」協助下架與由警方保全證據。',
      },
      {
        id: 'D',
        text: '只需請群組管理員收回訊息即可息事寧人，學校不須依法通報社政與警政單位，以免影響校譽。',
      },
    ],
    correctOptionId: 'C',
    explanation:
      '台灣修法後的《兒童及少年性剝削防制條例》已明確將「以電腦合成或其他科技方法製作關於兒童或少年不實性影像」納入規範，且無正當理由持有（第 39 條）或散布（第 38 條）均負刑責。教育人員知悉後負有法定 24 小時內通報義務，不可為了校譽隱匿；一般師生切勿二度轉傳或私下留存檔案，應聯繫「性影像處理中心」與執法機關介入。',
    legalOrStandardRef: '《兒童及少年性剝削防制條例》第 7、36、38、39 條 / 性別平等教育法',
    keyTakeaway: '面對兒少性影像（含 Deepfake）：不持有、不轉傳、立即啟動法定通報並尋求性影像處理中心下架。',
    reward: { skill: 4, cyber: 10, reputation: 8, mentality: 4 },
    penalty: { cyber: -12, reputation: -15 },
  },
  {
    id: 'jr-4',
    stageId: 'junior',
    difficulty: '大學進階',
    categoryTag: '網路追蹤與瀏覽器指紋辨識',
    scenarioTitle: '無痕模式真的隱身了嗎？破解跨站追蹤與瀏覽器指紋',
    baseballContext:
      '隊友用學校電腦教室的 Chrome「無痕模式（Incognito）」登入免費球賽盜版直播網，自信地說：「開了無痕模式，學校網管和廣告追蹤商就完全看不到我瀏覽什麼，也追蹤不到我了！」',
    question:
      '關於瀏覽器「無痕模式」的隱私邊界與「瀏覽器指紋辨識（Browser Fingerprinting）」技術，下列敘述何者最正確？',
    options: [
      {
        id: 'A',
        text: '無痕模式會自動透過洋蔥路由（Tor）加密所有封包，因此學校防火牆與 ISP 完全無法得知連線網域。',
      },
      {
        id: 'B',
        text: '無痕模式僅在視窗關閉後清除本機瀏覽紀錄與該次 Cookie，無法隱藏 IP 位址與 DNS 查詢（學校網管/ISP 仍可見）；且網站仍可透過 Canvas/WebGL 繪圖特徵、系統字型與螢幕解析度組合成「瀏覽器指紋」進行跨站追蹤。',
      },
      {
        id: 'C',
        text: '只要手動關閉第三方 Cookie，所有網站就徹底失去在無登入狀態下辨識使用者裝置的能力。',
      },
      {
        id: 'D',
        text: '在無痕模式下下載的惡意檔案會在視窗關閉時自動被作業系統刪除，因此不會中毒。',
      },
    ],
    correctOptionId: 'B',
    explanation:
      '無痕模式（Private Browsing）只保護「本機不留歷史紀錄與暫存 Cookie」，不會提供匿名網路連線，學校閘道器、DNS 伺服器、ISP 與目標網站依然看得到來源 IP 與連線紀錄，下載的檔案也會保留在磁碟。此外，即便停用 Cookie，現代追蹤技術仍可利用 Canvas Fingerprinting、User-Agent、安裝字型與硬體參數計算出高唯一性的裝置指紋。',
    legalOrStandardRef: 'EFF Cover Your Tracks / W3C Privacy Principles',
    keyTakeaway: '無痕模式≠匿名！網管與網站仍可見流量，且瀏覽器指紋技術可在無 Cookie 下追蹤裝置。',
    reward: { skill: 4, cyber: 10, mentality: 4 },
    penalty: { cyber: -10, mentality: -6 },
  },

  // ==================== Stage 3: Senior High (高中青棒) ====================
  {
    id: 'sr-1',
    stageId: 'senior',
    difficulty: '國考／高普考等級',
    categoryTag: '魚叉式釣魚與郵件驗證機制 (SPF/DKIM/DMARC)',
    scenarioTitle: '「MLB 球探總監」寄來的試訓邀請函是真的嗎？',
    baseballContext:
      '17 歲黑豹旗奪冠隔天，你收到一封寄件者顯示為 scout-director@mlb-tryouts.com 的英文信，精準點出你昨天的投球球速與學校名字，附上加密壓縮檔 Contract_Offer.zip（密碼 1234）要你立即解壓開啟裡面的 .lnk 捷徑檔。',
    question:
      '這是典型的「魚叉式釣魚（Spear Phishing）」攻擊。關於攻擊手法與企業／校園郵件伺服器防禦偽造寄件者的標準機制，下列敘述何者最正確？',
    options: [
      {
        id: 'A',
        text: '因為對方準確說出我的比賽數據且壓縮檔設有密碼，代表這一定是內部人員寄出的機密檔案，可以放心開啟。',
      },
      {
        id: 'B',
        text: '攻擊者利用加密壓縮檔規避郵件閘道防毒掃描，並利用 .lnk 執行惡意腳本；在網域防禦端，應完整部署 SPF（驗證寄信伺服器 IP）、DKIM（驗證郵件數位簽章完整性）與 DMARC（指定驗證失敗時之拒收/隔離政策）來防範網域偽造。',
      },
      {
        id: 'C',
        text: '只要寄件者欄位顯示 @mlb.com，就代表這封信經過 SMTP 協定強制身分認證，不可能被偽造。',
      },
      {
        id: 'D',
        text: 'SPF 機制主要負責對郵件正文內容進行端對端加密，以防範郵件在傳輸過程中遭竊聽。',
      },
    ],
    correctOptionId: 'B',
    explanation:
      '傳統 SMTP 協定本身不驗證寄件者標頭（Header From），攻擊者極易偽造寄件地址；且常將惡意載荷（如 .lnk、巨集文件）包在加密 ZIP 內以繞過閘道防毒掃描（因防毒軟體無法解開未知密碼的壓縮檔）。防範網域冒充須靠三大郵件認證標準：SPF（核對授權發信 IP）、DKIM（公私鑰簽章防竄改）、DMARC（對齊檢查並設定 p=reject 或 p=quarantine 政策）。',
    legalOrStandardRef: 'RFC 7208 (SPF) / RFC 6376 (DKIM) / RFC 7489 (DMARC)',
    keyTakeaway: '加密壓縮檔夾帶異常副檔名是繞過防毒常見手法；郵件防偽造三本柱為 SPF + DKIM + DMARC。',
    reward: { skill: 5, cyber: 11, reputation: 5 },
    penalty: { cyber: -14, reputation: -8 },
  },
  {
    id: 'sr-2',
    stageId: 'senior',
    difficulty: '大學進階',
    categoryTag: '無線網路安全與中間人攻擊 (Evil Twin / MITM)',
    scenarioTitle: '移地訓練飯店與球場旁的免費「Free_Stadium_WiFi」陷阱',
    baseballContext:
      '高二隨隊到外縣市打全國賽，球場休息室旁出現一個免密碼的 Free_Stadium_WiFi。你連上後想登入校務系統請公假，瀏覽器卻跳出大大的紅色警告：「您的連線不是私人連線（NET::ERR_CERT_AUTHORITY_INVALID）」。',
    question:
      '此時最可能發生了什麼資安攻擊？若使用者強制點擊「繼續前往（不安全）」，會導致什麼嚴重後果？',
    options: [
      {
        id: 'A',
        text: '單純只是球場 Wi-Fi 網速太慢造成憑證下載逾時，點擊繼續前往即可正常加密傳輸。',
      },
      {
        id: 'B',
        text: '極可能連上了攻擊者架設的「邪惡雙胞胎（Evil Twin）」偽造熱點並遭遇 SSL/TLS 中間人攻擊（MITM），攻擊者以自簽憑證攔截解密流量；若強制忽略憑證警告，帳號密碼與 Session Token 將以明文暴露給攻擊者。',
      },
      {
        id: 'C',
        text: '只要網址列仍然看得到 https:// 字樣，即使憑證無效，封包也仍然受到端對端加密保護，攻擊者看不到內容。',
      },
      {
        id: 'D',
        text: '這是網站伺服器遭受 DDoS 攻擊的典型現象，只要重新整理三次即可解決。',
      },
    ],
    correctOptionId: 'B',
    explanation:
      '攻擊者常在公共場所架設同名或誘人的免費熱點（Evil Twin），攔截受害者流量並透過偽造/自簽憑證進行 TLS 中間人攻擊（MITM）。瀏覽器跳出憑證機構無效警告正是防線發揮作用，一旦忽略警告，攻擊者即可解密所有 HTTPS 內容。正確做法是立即斷開不明 Wi-Fi、改用行動網路或可信 VPN，且校方網站應啟用 HSTS（HTTP Strict Transport Security）防止降級攻擊。',
    legalOrStandardRef: 'RFC 6797 (HSTS) / OWASP Transport Layer Security Cheat Sheet',
    keyTakeaway: '公共免費 Wi-Fi 潛藏 Evil Twin 與 MITM 風險，絕不可忽略瀏覽器的 TLS 憑證無效警告。',
    reward: { skill: 5, cyber: 11, mentality: 5 },
    penalty: { cyber: -14, mentality: -6 },
  },
  {
    id: 'sr-3',
    stageId: 'senior',
    difficulty: '國考／高普考等級',
    categoryTag: 'IDN 同形異義字攻擊與網址辨識',
    scenarioTitle: '長得一模一樣的獎學金申請網站：同形異義字攻擊',
    baseballContext:
      '高三申請大學體育績優獎學金時，你在社群貼文看到一個報名網址，肉眼看起來完全是 https://portal.edu.tw 且還掛著綠色鎖頭（HTTPS），但複製到記事本卻變成 https://xn--prtal-9ta.edu.tw！',
    question:
      '上述現象屬於哪一種網域欺騙攻擊？為什麼它還能擁有合法的 HTTPS 鎖頭標誌？',
    options: [
      {
        id: 'A',
        text: '屬於「IDN 同形異義字攻擊（IDN Homograph Attack）」，攻擊者利用西里爾字母等外觀極似的 Unicode 字元註冊 Punycode（xn--）網域；而 HTTPS 憑證（特別是 DV 網域驗證憑證）僅證明連線加密且申請者控制該偽造網域，並不保證該網站是正牌官方機構。',
      },
      {
        id: 'B',
        text: '這是瀏覽器字型損毀造成的亂碼，因為網站有合法的 HTTPS 鎖頭，代表已經過國際憑證機構實地查核為教育部官方網站。',
      },
      {
        id: 'C',
        text: '屬於緩衝區溢位（Buffer Overflow）攻擊，代表使用者的電腦記憶體已被植入木馬。',
      },
      {
        id: 'D',
        text: '這代表該網站使用了最新一代 IPv6 壓縮網址格式，屬於正常的高速連線轉址。',
      },
    ],
    correctOptionId: 'A',
    explanation:
      'IDN（國際化網域名稱）允許使用非 ASCII 字元並透過 Punycode（以 xn-- 開頭）轉換為 DNS 可解析字串。攻擊者常混用外型幾乎相同的西里爾字母（如 о 替代英文字母 o）混淆視聽。更重要的是，免費的 DV（Domain Validation）TLS 憑證非常容易申請，「有 HTTPS 鎖頭 ≠ 網站安全或正牌」，它只代表你與該假網站之間的傳輸被加密了。',
    legalOrStandardRef: 'Unicode Technical Standard #39 (Security Mechanisms) / RFC 3492 (Punycode)',
    keyTakeaway: 'HTTPS 鎖頭只代表傳輸加密，不代表網站可信！須警覺 xn-- 開頭的 IDN 同形異義字釣魚網域。',
    reward: { skill: 4, cyber: 12, mentality: 4 },
    penalty: { cyber: -13, reputation: -7 },
  },
  {
    id: 'sr-4',
    stageId: 'senior',
    difficulty: '國考／高普考等級',
    categoryTag: '勒索軟體防禦與 3-2-1-1-0 備份原則',
    scenarioTitle: '球隊情蒐電腦中了勒索軟體，外接硬碟也一起被加密！',
    baseballContext:
      'U18 世界盃集訓前夕，青棒隊情蒐室電腦誤開來路不明的破解版影片剪輯軟體，瞬間遭到勒索軟體（Ransomware）加密，連平常一直插在電腦上的 USB 備份硬碟與同步中的雲端資料夾也全部變成 .locked 檔案！',
    question:
      '為什麼單純「插著外接硬碟＋即時同步雲端」仍無法抵擋現代勒索軟體？現代資安實務推崇的「3-2-1-1-0 備份原則」中，新增的兩個關鍵要素「1」與「0」分別代表什麼？',
    options: [
      {
        id: 'A',
        text: '因為防毒軟體忘記更新；「1」代表付 1 次贖金測試解密，「0」代表 0 小時內完成匯款。',
      },
      {
        id: 'B',
        text: '因為勒索軟體會橫向掃描所有已掛載的本機/網路磁碟並同步加密；「1」代表至少 1 份「離線／氣隙（Air-gapped）或不可變（Immutable）」備份防止遭篡改加密，「0」代表定期還原演練驗證「0 錯誤（Zero Errors）」。',
      },
      {
        id: 'C',
        text: '「1」代表所有備份都集中放在 1 台最大容量的 NAS，「0」代表設定 0 密碼以便緊急時快速取用。',
      },
      {
        id: 'D',
        text: '「1」代表每年備份 1 次即可，「0」代表備份資料 0 壓縮以節省 CPU 效能。',
      },
    ],
    correctOptionId: 'B',
    explanation:
      '現代勒索軟體不只加密本機檔案，還會透過 SMB/網路芳鄰與常駐掛載的外接硬碟、即時雙向同步資料夾（如未開版本鎖定的雲端磁碟）一併加密甚至先竊取資料進行「雙重勒索」。因此傳統 3-2-1 備份已演進為 3-2-1-1-0：3 份資料、2 種不同媒體、1 份異地、1 份離線／不可變（Immutable/Air-gapped）、0 錯誤（定期驗證可成功還原）。',
    legalOrStandardRef: 'CISA #StopRansomware Guide / NIST SP 1800-26 Data Integrity',
    keyTakeaway: '防勒索關鍵在 3-2-1-1-0：必須有離線或不可變（Immutable）備份，並定期演練確認 0 還原錯誤。',
    reward: { skill: 5, cyber: 12, mentality: 6 },
    penalty: { cyber: -15, mentality: -8 },
  },
];
