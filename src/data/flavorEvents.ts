import { FlavorEvent } from '../types/game';

export const FLAVOR_EVENTS: FlavorEvent[] = [
  // Elementary
  {
    stageId: 'elementary',
    title: '少棒隊第一次先發登場',
    description: '你在縣長盃少棒賽投打俱佳，教練稱讚你不只球感好，連保護球隊平板帳密也很細心。',
    delta: { skill: 5, mentality: 3 },
  },
  {
    stageId: 'elementary',
    title: '入選縣市代表隊集訓',
    description: '頂著烈日苦練基本功，你的傳球準度與打擊爆發力大幅提升。',
    delta: { skill: 6, reputation: 3 },
  },
  // Junior
  {
    stageId: 'junior',
    title: 'U15 全國青少棒關鍵安打',
    description: '七局下兩出局敲出清壘二壘安打，場邊開始出現高中名校球探的身影。',
    delta: { skill: 6, reputation: 4 },
  },
  {
    stageId: 'junior',
    title: '校慶資安宣導小隊長',
    description: '生教組長邀請棒球隊分享如何防範社群詐騙，你的表現贏得全校掌聲。',
    delta: { reputation: 5, cyber: 3 },
  },
  // Senior
  {
    stageId: 'senior',
    title: '黑豹旗全國大賽成名戰',
    description: '在電視轉播下飆出生涯新高球速／長打火力，社群追蹤數一夕暴漲。',
    delta: { skill: 7, reputation: 5 },
  },
  {
    stageId: 'senior',
    title: '雨天室內重量與情蒐特訓',
    description: '趁著梅雨季強化核心肌群，並協助整理加密後的對手打擊熱區報告。',
    delta: { skill: 5, mentality: 4 },
  },
  // University
  {
    stageId: 'university',
    title: '大專聯賽公開一級奪冠',
    description: '帶領大學校隊拿下全國冠軍，並榮獲最佳十人與運動科學獎學金。',
    delta: { skill: 7, reputation: 5, mentality: 3 },
  },
  {
    stageId: 'university',
    title: '修習「資訊安全與倫理」拿下 A+',
    description: '期末報告以校園運動數據隱私為題獲得教授高度評價，技術與法規觀念更紮實。',
    delta: { cyber: 5, mentality: 3 },
  },
  // MiLB
  {
    stageId: 'milb',
    title: '小聯盟 2A 升上 3A 通知',
    description: '克服語言與長途巴士客場疲勞，你用穩定數據敲開 3A 大門，距離大聯盟只剩一步！',
    delta: { skill: 7, mentality: 5 },
  },
  {
    stageId: 'milb',
    title: '春訓受邀參加大聯盟熱身賽',
    description: '與大聯盟明星球員同場較勁毫無懼色，總教練對你的成熟度印象深刻。',
    delta: { skill: 6, reputation: 5 },
  },
  // MLB
  {
    stageId: 'mlb',
    title: 'MLB 初登場萬人起立鼓掌',
    description: '踏上大聯盟紅土的那一刻，多年的汗水與自律全部化為榮耀！',
    delta: { skill: 6, reputation: 8, mentality: 5 },
  },
  {
    stageId: 'mlb',
    title: '入選 MLB 明星賽週',
    description: '你的球衣銷量衝上聯盟前十，同時成為跨國校園資安公益大使。',
    delta: { reputation: 8, mentality: 4 },
  },
];
