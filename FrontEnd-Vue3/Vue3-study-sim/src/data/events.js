export const events = [
  {
    route_name: "保研路线",
    initial_attributes: {
      学习力: 5,
      精力: 5,
      社交力: 3,
      学术声望: 0,
      心态: 5,
    },
    rounds: [
      {
        round: 1,
        event: "开学初适应",
        description: "大学刚开学，你面前有多个选择要做。",
        options: [
          {
            label: "加入学术社团",
            effect: { 学习力: 1, 社交力: 1 },
          },
          {
            label: "去玩社交活动",
            effect: { 社交力: 2, 学习力: -1 },
          },
          {
            label: "自己安排学习计划",
            effect: { 学习力: 2, 心态: -1 },
          },
        ],
      },
      {
        round: 2,
        event: "是否参与科研课题？",
        description: "有老师邀请你参与大一科研小项目。",
        options: [
          {
            label: "接受并全力投入",
            effect: { 学术声望: 2, 精力: -2 },
          },
          {
            label: "适度参与",
            effect: { 学术声望: 1, 精力: -1 },
          },
          {
            label: "婉拒专注学业",
            effect: { 学习力: 1 },
          },
        ],
      },
      {
        round: 3,
        event: "课程压力来临",
        description: "你感觉课程难度增加，期中考试临近。",
        options: [
          {
            label: "坚持早起复习",
            effect: { 学习力: 2, 心态: -1 },
          },
          {
            label: "熬夜临时抱佛脚",
            effect: { 学习力: 1, 精力: -2 },
          },
          {
            label: "佛系复习，随缘考试",
            effect: { 心态: 2, 学习力: -2 },
          },
        ],
      },
      {
        round: 4,
        event: "导师布置了论文任务",
        description: "写一篇论文可获得推荐信机会。",
        options: [
          {
            label: "认真写论文",
            effect: { 学术声望: 2, 精力: -2 },
          },
          {
            label: "套模板应付",
            effect: { 学术声望: 1, 心态: +1 },
          },
          {
            label: "拖延不交",
            effect: { 学术声望: -1, 心态: 2 },
          },
        ],
      },
      {
        round: 5,
        event: "是否申请保研名额？",
        description: "你的成绩还不错，是否准备冲刺保研？",
        options: [
          {
            label: "全力冲刺",
            effect: { 学术声望: 3, 心态: -2 },
          },
          {
            label: "犹豫观望",
            effect: { 学术声望: 1 },
          },
          {
            label: "转战考研",
            effect: { 学习力: 2 },
          },
        ],
      },
    ],
    // ending_conditions: {
    //   成功保研: {
    //     require: { 学术声望: 6, 学习力: 8 },
    //     description: "你顺利获得了导师推荐，进入研究生阶段。",
    //   },
    //   失败落榜: {
    //     require: { 学术声望: "<6" },
    //     description: "你未能获得保研名额，但也积累了不少经验。",
    //   },
    // },
    ending_conditions: {
      成功保研: {
        require: { 学术声望: ">=6", 学习力: ">=7" },
        description: "你顺利获得了导师推荐，进入研究生阶段。",
      },
      学术潜力股: {
        require: { 学术声望: ">=5", 学习力: "<7" },
        description:
          "尽管没获得保研名额，但你在科研方面的潜力被老师看好，将推荐你走其他途径继续深造。",
      },
      心态崩溃: {
        require: { 心态: "<=2" },
        description: "持续的压力让你感到身心俱疲，最终选择暂停保研计划。",
      },
      社交达人: {
        require: { 社交力: ">=7", 学术声望: "<4" },
        description:
          "你在大学期间拓展了广泛人脉，最终进入了你感兴趣的行业实习，就业前景光明。",
      },
      全能发展: {
        require: { 学术声望: ">=4", 学习力: ">=6", 社交力: ">=6" },
        description:
          "你在学习、社交与科研之间找到了良好平衡，成为大家眼中的校园风云人物。",
      },
      重新规划: {
        require: { 学术声望: "<3", 学习力: ">=7" },
        description:
          "你果断放弃保研，专注于考研准备，虽然曲折，但目标更加清晰坚定。",
      },
      失败落榜: {
        require: { 学术声望: "<6" },
        description: "你未能获得保研名额，但也积累了不少经验。",
      },
    },
  },
  {
    route_name: "考研路线",
    initial_attributes: {
      学习力: 4,
      精力: 4,
      心态: 5,
      应试技巧: 3,
    },
    rounds: [
      {
        round: 1,
        event: "是否提早确定目标院校",
        options: [
          { label: "调研信息，早做准备", effect: { 学习力: 1, 心态: 1 } },
          { label: "听天由命，边走边看", effect: { 心态: -1 } },
        ],
      },
      {
        round: 2,
        event: "是否参加辅导班",
        options: [
          { label: "报名考研辅导班", effect: { 应试技巧: 2, 精力: -1 } },
          { label: "自学为主", effect: { 学习力: 1 } },
        ],
      },
      {
        round: 3,
        event: "中途是否实习",
        options: [
          { label: "暑期实习", effect: { 精力: -2, 心态: -1 } },
          { label: "全力备考", effect: { 学习力: 2 } },
        ],
      },
      {
        round: 4,
        event: "考前状态管理",
        options: [
          { label: "规律作息", effect: { 心态: 2, 应试技巧: 1 } },
          { label: "疯狂刷题", effect: { 学习力: 1, 精力: -2 } },
        ],
      },
    ],
    ending_conditions: {
      成功上岸: {
        require: { 学习力: 6, 应试技巧: 4 },
        description: "你顺利通过初试复试，成功上岸心仪院校！",
      },
      失利复读: {
        require: { 学习力: "<6" },
        description: "你离成功只差一步，来年卷土重来！",
      },
    },
  },
];
