import { EndingInfo, PlayerStats } from '../types/game';

export function evaluateEnding(
  stats: PlayerStats,
  accuracy: number,
  earlyFailReason?: 'cyber' | 'reputation'
): EndingInfo {
  if (earlyFailReason === 'cyber' || stats.cyber <= 0) {
    return {
      id: 'bad-cyber-breach',
      tier: 'BAD',
      badge: 'BAD END｜資安崩盤',
      title: '重大個資外洩・棒球夢提前止步',
      subtitle: '一次疏忽，毀掉十年苦練的職棒前程',
      description:
        '因長期輕忽帳號防護、誤觸釣魚連結且未妥善保護校園與隊友特種個資，導致球隊機密情蒐與選手醫療資料遭勒索集團外洩。球團與聯盟裁定中止合約，你的棒球人生被迫畫下遺憾句點。',
      baseballCareerLine: '生涯止步於現役階段｜因重大資安違規遭解約',
      cybersecLegacy: '成為各級學校資安教育教材中的「經典反面案例」。',
    };
  }

  if (earlyFailReason === 'reputation' || stats.reputation <= 0) {
    return {
      id: 'bad-reputation-collapse',
      tier: 'BAD',
      badge: 'BAD END｜名譽掃地',
      title: '數位倫理失守・輿論炎上退場',
      subtitle: '場上再強，也救不了崩壞的數位信用',
      description:
        '在高度透明的社群與 AI 時代，因不當散布他人隱私、輕信詐騙或違反著作權與倫理規範，引發排山倒海的輿論風暴與法律訴訟。贊助商全面撤資，大聯盟大門就此關閉。',
      baseballCareerLine: '生涯提前引退｜陷入長期隱私與倫理訴訟',
      cybersecLegacy: '提醒後輩：運動員與教育現場的數位倫理與球技同等重要。',
    };
  }

  if (stats.skill >= 82 && stats.cyber >= 85 && stats.reputation >= 80 && accuracy >= 0.8) {
    return {
      id: 'legend-hof',
      tier: 'LEGEND',
      badge: 'TRUE END｜SSR 傳奇結局',
      title: 'MLB 名人堂「二刀流資安傳奇」',
      subtitle: '古柏鎮永久留名 × 全球教育資安典範',
      description:
        '你不僅在 MLB 繳出史詩級生涯數據、高舉世界大賽冠軍金盃，更在從少棒到職棒的每一個階段完美化解資安與隱私危機。退役後以全票入選美國棒球名人堂，並創立「校園資安與隱私守護基金會」，改寫無數年輕選手的數位未來！',
      baseballCareerLine: 'MLB 生涯 15 季｜世界大賽 MVP｜全票入選古柏鎮名人堂',
      cybersecLegacy: '推動跨國校園零信任與兒少隱私立法，被譽為「體壇最懂資安的傳奇」。',
    };
  }

  if (stats.skill >= 76 && stats.cyber >= 72 && stats.reputation >= 70) {
    return {
      id: 'elite-ws-mvp',
      tier: 'ELITE',
      badge: 'S 級結局｜大聯盟榮耀',
      title: 'MLB 世界大賽主力＆資安形象大使',
      subtitle: '站穩世界最高殿堂的自律王者',
      description:
        '憑藉紮實球技與高水準的資安素養，你成功站穩 MLB 先發主力並奪下世界大賽冠軍！面對媒體、釣魚詐騙與跨國資料合規挑戰總能從容化解，成為台灣青少棒選手最敬仰的榜樣。',
      baseballCareerLine: 'MLB 穩定先發 10 季｜3 度入選明星賽｜世界大賽冠軍成員',
      cybersecLegacy: '定期回台舉辦「教育現場資安營」，培育兼具球技與數位素養的新世代。',
    };
  }

  if (stats.cyber >= 82 && stats.skill < 76) {
    return {
      id: 'special-mlb-ciso',
      tier: 'SPECIAL',
      badge: '隱藏結局｜跨界轉職',
      title: 'MLB 大聯盟球團資訊安全長 (CISO)',
      subtitle: '換個位置，同樣站上世界大賽舞台！',
      description:
        '雖然球員時期的爆發力距離大聯盟超級巨星只差臨門一腳，但你在大學與小聯盟展現出的頂尖資安治理、零信任架構與法規實務能力震驚球團高層！球團破格延攬你出任首位台籍 MLB 資訊安全長，守護全聯盟的運動科學數據與選手隱私。',
      baseballCareerLine: '3A 頂尖主力 → MLB 球團高階主管（獲得冠軍戒）',
      cybersecLegacy: '建立職業運動界首套符合 NIST CSF 與 GDPR 的選手隱私防護標準。',
    };
  }

  if (stats.skill >= 65 && stats.cyber >= 60) {
    return {
      id: 'pro-cpbl-ace',
      tier: 'PRO',
      badge: 'A 級結局｜職棒明星',
      title: '中職選秀狀元＆校園資安守護者',
      subtitle: '衣錦還鄉，稱霸國內職棒舞台',
      description:
        '旅外磨練後帶著豐富的實戰經驗與資安意識回到家鄉，以第一指名加入中華職棒並成為看板球星！雖然與 MLB 長期先發擦肩而過，但你在國內職棒締造無數紀錄，並協助母校全面升級校園資安防護。',
      baseballCareerLine: '旅外 3A 資歷 → 中華職棒年度 MVP ＆ 金手套得主',
      cybersecLegacy: '與教育部合作推廣校園帳號安全與反詐騙課程，影響力遍及全國校隊。',
    };
  }

  return {
    id: 'normal-coach',
    tier: 'NORMAL',
    badge: 'B 級結局｜基層傳承',
    title: '基層棒球隊總教練＆校園數位導師',
    subtitle: '把跌倒過的經驗，化為守護下一代的力量',
    description:
      '這趟從國小到職棒門檻的旅程充滿挑戰，你在球技或進階資安試煉中經歷了不少挫折，最終選擇回到最熱愛的基層棒球教育現場。你把過去踩過的資安陷阱整理成教材，帶領小選手們平安快樂地追夢。',
    baseballCareerLine: '大學甲組／業餘成棒主力 → 國家級基層棒球教練',
    cybersecLegacy: '痛定思痛精進資安素養，誓言不讓任何一位學生重蹈覆轍。',
  };
}
