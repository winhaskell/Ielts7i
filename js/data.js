const IELTS_DATA = {
  // 设定你的目标考试日期（YYYY-MM-DD），顶部导航栏会自动计算倒计时
  targetExamDate: "2027-01-23",

  // 最近考题回忆库
  recentTopics: [
    {
      id: "rec-01",
      category: "writing",
      categoryLabel: "写作 Task 2",
      date: "2026-12-05 亚太区",
      title: "Some people think that the government should invest more money in public transport than in building new roads. To what extent do you agree or disagree?",
      tip: "思路切入：环保减排 + 缓解大城市核心区拥堵 vs 偏远地区基建通达性。"
    },
    {
      id: "rec-02",
      category: "speaking",
      categoryLabel: "口语 Part 2",
      date: "2026-12-05 机经",
      title: "Describe a piece of technology (not a phone) that you would like to own.",
      tip: "推荐素材：墨水屏阅读器（护眼/专注阅读外刊）或降噪耳机（咖啡馆学习神器）。"
    },
    {
      id: "rec-03",
      category: "listening",
      categoryLabel: "听力 Part 4",
      date: "2026-11-28 机经",
      title: "海洋塑料微粒对深海生态系统的影响及新型生物降解材料研究进展。",
      tip: "高频考点词：microplastics, marine ecosystem, biodegradable, sediment。"
    },
    {
      id: "rec-04",
      category: "reading",
      categoryLabel: "阅读 Passage 3",
      date: "2026-11-28 机经",
      title: "The Evolution of Urban Architecture and Biophilic Design（亲自然建筑设计演变）",
      tip: "题型组合：List of Headings + 单选题 + 观点匹配题。"
    }
  ],

  // 本季高频预测题库
  forecastTopics: [
    {
      id: "for-01",
      category: "speaking",
      categoryLabel: "口语必考新题",
      date: "本季高频 Top 1",
      title: "Describe a historical building you have visited.",
      tip: "可结合你熟悉的建筑设计视角（结构、采光、修复历史）展开，极易拿高分！"
    },
    {
      id: "for-02",
      category: "writing",
      categoryLabel: "写作小作文预测",
      date: "本季重点关注",
      title: "地图题（Map）：某大学校园在 2010 年与现在的布局对比变化。",
      tip: "重点复习方位介词及改造词汇：demolished, replaced by, expanded, relocated。"
    },
    {
      id: "for-03",
      category: "writing",
      categoryLabel: "写作大作文预测",
      date: "本季高频报告类",
      title: "In many countries, young people are leaving rural areas to study or work in cities. What are the reasons? Do the advantages outweigh the disadvantages?",
      tip: "双边讨论结构：原因段（教育资源+就业机会）+ 利弊权衡段。"
    }
  ],

  // 1对1 辅导老师列表
  tutors: [
    {
      id: "tutor-01",
      name: "Sarah Jenkins",
      role: "前英国文化协会口语考官",
      specialty: "口语模考 & 7.5+ 逻辑纠偏",
      avatar: "images/tutor-avatar.jpg",
      slots: ["周三 19:30", "周六 10:00", "周日 15:00"]
    },
    {
      id: "tutor-02",
      name: "David Chen",
      role: "雅思写作 8.5 分学术导师",
      specialty: "Task 1/2 逐句精批 & 论证升级",
      avatar: "images/tutor-avatar.jpg",
      slots: ["周四 20:00", "周六 14:30", "周日 20:00"]
    }
  ]
};

