import { StageId, StatDelta } from '../types/game';

export interface YearLifeEvent {
  stageId: StageId;
  age: number;
  gradeLabel: string; // e.g. 國小四年級, 國二, 高三, 大二, 小聯盟 2A, MLB 新人年
  tag: string;        // e.g. ⚾ 生涯首安, 🩹 對抗傷勢, 💘 青春戀愛, 📱 外流危機
  emoji: string;
  title: string;
  story: string;
  delta: StatDelta;
}

/**
 * 18 vivid baseball life milestones (3 per stage) emphasizing age, grade,
 * first at-bat, injury recovery, romance, leak scandals, draft, and MLB call-up.
 */
export const YEAR_LIFE_EVENTS: Record<StageId, YearLifeEvent[]> = {
  elementary: [
    {
      stageId: 'elementary',
      age: 10,
      gradeLabel: '國小四年級',
      tag: '⚾ 第一次打擊',
      emoji: '⚾',
      title: '生涯第一次站上打擊區！',
      story: '你緊握鋁棒雙手微微發抖，盯緊來球用力一揮——小白球穿越游擊防線，敲出人生第一支安打！',
      delta: { skill: 5, mentality: 4 },
    },
    {
      stageId: 'elementary',
      age: 11,
      gradeLabel: '國小五年級',
      tag: '🩹 對抗傷勢',
      emoji: '🩹',
      title: '過度練投拉傷手肘・首次復健',
      story: '為了搶進先發名單偷偷加練 100 球，導致右手肘發炎被迫休兵三週。你學會傾聽身體與科學熱身。',
      delta: { skill: -2, mentality: 6 },
    },
    {
      stageId: 'elementary',
      age: 12,
      gradeLabel: '國小六年級',
      tag: '🏆 威廉波特夢',
      emoji: '🏆',
      title: '國小畢業前夕入選縣市代表隊！',
      story: '你在縣長盃投打俱佳成為全校偶像，全班同學在黑板上寫滿祝福，期待你站上國際少棒舞台。',
      delta: { skill: 5, reputation: 5 },
    },
  ],
  junior: [
    {
      stageId: 'junior',
      age: 13,
      gradeLabel: '國中一年級',
      tag: '💘 青春初戀',
      emoji: '💘',
      title: '球場邊的加油紙條・初戀萌芽',
      story: '剛升上國一，隔壁班的女孩下課後常在看台看你練球，還偷偷塞了運動飲料與加油紙條進你球袋！',
      delta: { mentality: 5, reputation: 4 },
    },
    {
      stageId: 'junior',
      age: 14,
      gradeLabel: '國中二年級',
      tag: '📱 外流風波',
      emoji: '📱',
      title: '校內匿名群組爆發私密照外流！',
      story: '國二下學期班級群組突然瘋傳不實合成照，整個校園人心惶惶，你親眼見證數位隱私失守的殺傷力。',
      delta: { cyber: 4, mentality: -2 },
    },
    {
      stageId: 'junior',
      age: 15,
      gradeLabel: '國中三年級',
      tag: '🔥 逆轉全壘打',
      emoji: '🔥',
      title: 'U15 全國賽七局下再見轟！',
      story: '國三畢業戰敲出驚天再見全壘打！看台上好幾名高中木棒組名校教練立刻衝下來找你談保送。',
      delta: { skill: 6, reputation: 5 },
    },
  ],
  senior: [
    {
      stageId: 'senior',
      age: 16,
      gradeLabel: '高中一年級',
      tag: '💪 魔鬼特訓',
      emoji: '💪',
      title: '高一木棒組震撼教育・球速飆升',
      story: '每天清晨五點晨操加上 500 次揮棒，手掌磨破又結繭，但你的球威與長打力量脫胎換骨！',
      delta: { skill: 7, mentality: 4 },
    },
    {
      stageId: 'senior',
      age: 17,
      gradeLabel: '高中二年級',
      tag: '💔 感情與低潮',
      emoji: '💔',
      title: '黑豹旗關鍵失誤＋遠距離戀愛考驗',
      story: '全國轉播賽事發生致命失誤遭網路酸民圍剿，和女友也因長期集訓聚少離多鬧脾氣，身心備受煎熬。',
      delta: { mentality: 6, reputation: -3 },
    },
    {
      stageId: 'senior',
      age: 18,
      gradeLabel: '高中三年級',
      tag: '🎯 球探鎖定',
      emoji: '🎯',
      title: '高三畢業前夕・美職球探現身看台！',
      story: '你在玉山盃投打大爆發，球探雷達測出驚人數據，網路上開始出現你的選秀討論串與各種真假邀約。',
      delta: { skill: 6, reputation: 6 },
    },
  ],
  university: [
    {
      stageId: 'university',
      age: 19,
      gradeLabel: '大學一年級',
      tag: '🎓 校園新生活',
      emoji: '🎓',
      title: '大一菜鳥扛四棒・雙修資訊管理',
      story: '進入頂尖大學甲組校隊並選修資訊安全課程，成為隊上唯一看得懂程式碼與運科報表的怪才。',
      delta: { skill: 5, cyber: 5 },
    },
    {
      stageId: 'university',
      age: 20,
      gradeLabel: '大學二年級',
      tag: '🏥 重大傷勢',
      emoji: '🏥',
      title: '韌帶撕裂危機！咬牙復健重返球場',
      story: '大二賽季中突然傳來劇痛，診斷為手肘韌帶受損！歷經手術與 8 個月枯燥復健，你帶著更強大的心志歸隊。',
      delta: { skill: -3, mentality: 9 },
    },
    {
      stageId: 'university',
      age: 21,
      gradeLabel: '大學三年級',
      tag: '💕 戀愛與並肩',
      emoji: '💕',
      title: '與運科實驗室夥伴墜入愛河',
      story: '復健期間每天幫你紀錄數據的學妹／學姊成了你的戀人，兩人一起研究運動科學，也立志守護選手隱私。',
      delta: { mentality: 6, reputation: 5 },
    },
  ],
  milb: [
    {
      stageId: 'milb',
      age: 23,
      gradeLabel: '小聯盟 1A（旅外第 1 年）',
      tag: '✈️ 隻身旅美',
      emoji: '✈️',
      title: '簽約旅外！搭 8 小時客場巴士苦戰',
      story: '告別家人與戀人飛往美國，在陌生語言與狹窄巴士中咬牙適應美式球風，用球棒打出存在感。',
      delta: { skill: 6, mentality: 6 },
    },
    {
      stageId: 'milb',
      age: 24,
      gradeLabel: '小聯盟 2A（旅外第 2 年）',
      tag: '📸 私生活外流',
      emoji: '📸',
      title: '八卦媒體偷拍＋社群假帳號冒名！',
      story: '打進 2A 明星賽後知名度暴漲，竟有狗仔外流你的復健照並出現冒名詐騙帳號，你必須冷靜應戰！',
      delta: { reputation: -2, cyber: 5 },
    },
    {
      stageId: 'milb',
      age: 25,
      gradeLabel: '小聯盟 3A（旅外第 3 年）',
      tag: '📞 大聯盟徵召',
      emoji: '📞',
      title: '凌晨三點電話響起：「明天升上 MLB！」',
      story: '總教練在休息室當眾宣布你獲得大聯盟擴編徵召，全隊衝上來把你澆成落湯雞——你真的做到了！',
      delta: { skill: 7, reputation: 7, mentality: 5 },
    },
  ],
  mlb: [
    {
      stageId: 'mlb',
      age: 26,
      gradeLabel: 'MLB 新人年',
      tag: '🏟️ 大聯盟初登場',
      emoji: '🏟️',
      title: '四萬人起立鼓掌！MLB 生涯首秀',
      story: '踏上夢想中的大聯盟紅土，電視轉播鏡頭對準你的台灣家鄉，這一刻所有汗水都化為榮耀！',
      delta: { skill: 6, reputation: 8 },
    },
    {
      stageId: 'mlb',
      age: 28,
      gradeLabel: 'MLB 全明星年',
      tag: '💍 愛情與榮耀',
      emoji: '💍',
      title: '入選 MLB 明星賽＆球場浪漫求婚！',
      story: '在全場球迷見證下向一路陪伴復健與旅外的伴侶求婚成功，同時受邀擔任台灣教育資安公益大使。',
      delta: { reputation: 8, mentality: 6 },
    },
    {
      stageId: 'mlb',
      age: 30,
      gradeLabel: 'MLB 世界大賽年',
      tag: '🏆 世界大賽 G7',
      emoji: '🏆',
      title: '世界大賽第七戰・九局下半最終決戰！',
      story: '生涯最輝煌的舞台就在眼前！場上要拚冠軍金盃，場下更要守住球團與教育界的終極資安防線！',
      delta: { skill: 6, mentality: 6 },
    },
  ],
};
