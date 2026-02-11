/* ============================================================
   AI算法男模拟器 - 游戏引擎
   ============================================================ */

// ==================== 会议/期刊数据 ====================
const VENUES = {
    // 按方向分类的顶会/顶刊
    cv: {
        top: ['CVPR Oral', 'ICCV Oral', 'ECCV Oral', 'NeurIPS Spotlight', 'ICLR Oral'],
        good: ['CVPR', 'ICCV', 'ECCV', 'NeurIPS', 'ICML'],
        mid: ['AAAI', 'IJCAI', 'WACV', 'BMVC', 'ACCV'],
        journal: ['TPAMI', 'IJCV', 'TIP']
    },
    graphics: {
        top: ['SIGGRAPH Best Paper', 'SIGGRAPH Asia Best Paper', 'ACM TOG'],
        good: ['SIGGRAPH', 'SIGGRAPH Asia', 'Eurographics'],
        mid: ['Pacific Graphics', 'CGF', 'Computer Graphics Forum'],
        journal: ['ACM TOG', 'CGF', 'The Visual Computer']
    },
    world_model: {
        top: ['NeurIPS Oral', 'ICML Oral', 'ICLR Oral', 'Nature Machine Intelligence'],
        good: ['NeurIPS', 'ICML', 'ICLR', 'CoRL'],
        mid: ['AAAI', 'AISTATS', 'UAI', 'NeurIPS Workshop'],
        journal: ['JMLR', 'Nature Machine Intelligence', 'TMLR']
    },
    vlm: {
        top: ['CVPR Oral', 'NeurIPS Oral', 'ICLR Oral', 'ACL Best Paper'],
        good: ['CVPR', 'NeurIPS', 'ICLR', 'ACL', 'EMNLP'],
        mid: ['AAAI', 'NAACL', 'EACL', 'COLING', 'Findings of ACL'],
        journal: ['TPAMI', 'TACL', 'TMLR']
    },
    vla: {
        top: ['CoRL Best Paper', 'RSS Oral', 'NeurIPS Oral', 'ICRA Best Paper'],
        good: ['CoRL', 'RSS', 'NeurIPS', 'ICRA', 'ICLR'],
        mid: ['IROS', 'AAAI', 'AISTATS', 'Humanoids'],
        journal: ['Science Robotics', 'T-RO', 'RA-L']
    },
    llm: {
        top: ['NeurIPS Oral', 'ICML Oral', 'ICLR Oral', 'ACL Best Paper'],
        good: ['NeurIPS', 'ICML', 'ICLR', 'ACL', 'EMNLP'],
        mid: ['AAAI', 'NAACL', 'COLM', 'Findings of EMNLP'],
        journal: ['TACL', 'JMLR', 'Nature', 'Science']
    },
    agent: {
        top: ['NeurIPS Oral', 'ICML Oral', 'ICLR Oral'],
        good: ['NeurIPS', 'ICML', 'ICLR', 'AAMAS'],
        mid: ['AAAI', 'IJCAI', 'AAMAS', 'NeurIPS Workshop'],
        journal: ['JAIR', 'JMLR', 'AIJ']
    },
    rl: {
        top: ['NeurIPS Oral', 'ICML Oral', 'ICLR Oral', 'Nature'],
        good: ['NeurIPS', 'ICML', 'ICLR'],
        mid: ['AAAI', 'AISTATS', 'UAI', 'RLC'],
        journal: ['JMLR', 'Nature', 'Science', 'TMLR']
    },
    llmsys: {
        top: ['OSDI Best Paper', 'SOSP Best Paper', 'MLSys Best Paper'],
        good: ['OSDI', 'SOSP', 'MLSys', 'NSDI', 'EuroSys'],
        mid: ['ATC', 'SoCC', 'ASPLOS', 'ISCA'],
        journal: ['TOCS', 'TMLR', 'IEEE TC']
    },
    embodied: {
        top: ['CoRL Best Paper', 'RSS Best Paper', 'ICRA Best Paper', 'Science Robotics'],
        good: ['CoRL', 'RSS', 'ICRA', 'NeurIPS'],
        mid: ['IROS', 'Humanoids', 'AAAI', 'RA-L'],
        journal: ['Science Robotics', 'T-RO', 'RA-L', 'Nature Machine Intelligence']
    }
};

// ==================== 高校数据库 ====================
// tier: S/A/B/C 决定属性范围; region: 地区; flag: emoji国旗
const UNIVERSITIES = [
    // ===== 中国 C9 (9所) =====
    { name: '清华大学',           tier: 'S', region: '中国 · C9',    flag: '🇨🇳' },
    { name: '北京大学',           tier: 'S', region: '中国 · C9',    flag: '🇨🇳' },
    { name: '上海交通大学',       tier: 'S', region: '中国 · C9',    flag: '🇨🇳' },
    { name: '复旦大学',           tier: 'A', region: '中国 · C9',    flag: '🇨🇳' },
    { name: '浙江大学',           tier: 'S', region: '中国 · C9',    flag: '🇨🇳' },
    { name: '中国科学技术大学',   tier: 'S', region: '中国 · C9',    flag: '🇨🇳' },
    { name: '南京大学',           tier: 'A', region: '中国 · C9',    flag: '🇨🇳' },
    { name: '哈尔滨工业大学',     tier: 'A', region: '中国 · C9',    flag: '🇨🇳' },
    { name: '西安交通大学',       tier: 'A', region: '中国 · C9',    flag: '🇨🇳' },
    // ===== 中国 985 (非C9，30所) =====
    { name: '中国人民大学',       tier: 'A', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '中山大学',           tier: 'A', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '华中科技大学',       tier: 'A', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '武汉大学',           tier: 'A', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '东南大学',           tier: 'A', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '北京航空航天大学',   tier: 'A', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '同济大学',           tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '北京理工大学',       tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '天津大学',           tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '华南理工大学',       tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '电子科技大学',       tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '大连理工大学',       tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '中南大学',           tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '四川大学',           tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '西北工业大学',       tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '华东师范大学',       tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '湖南大学',           tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '山东大学',           tier: 'C', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '吉林大学',           tier: 'C', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '厦门大学',           tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '重庆大学',           tier: 'C', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '兰州大学',           tier: 'C', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '东北大学',           tier: 'C', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '中国农业大学',       tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '国防科技大学',       tier: 'A', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '中国海洋大学',       tier: 'C', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '西北农林科技大学',   tier: 'C', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '中央民族大学',       tier: 'C', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '北京师范大学',       tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    { name: '南开大学',           tier: 'B', region: '中国 · 985',   flag: '🇨🇳' },
    // ===== 北美 Top 50 =====
    { name: 'MIT',                tier: 'S', region: '美国 · 波士顿',     flag: '🇺🇸' },
    { name: 'Stanford University', tier: 'S', region: '美国 · 加州',       flag: '🇺🇸' },
    { name: 'Carnegie Mellon University', tier: 'S', region: '美国 · 匹兹堡', flag: '🇺🇸' },
    { name: 'UC Berkeley',        tier: 'S', region: '美国 · 加州',       flag: '🇺🇸' },
    { name: 'Princeton University', tier: 'S', region: '美国 · 新泽西',    flag: '🇺🇸' },
    { name: 'Harvard University',  tier: 'S', region: '美国 · 波士顿',    flag: '🇺🇸' },
    { name: 'Caltech',            tier: 'S', region: '美国 · 加州',       flag: '🇺🇸' },
    { name: 'University of Washington', tier: 'A', region: '美国 · 西雅图', flag: '🇺🇸' },
    { name: 'Georgia Tech',       tier: 'A', region: '美国 · 亚特兰大',   flag: '🇺🇸' },
    { name: 'University of Illinois Urbana-Champaign', tier: 'A', region: '美国 · 伊利诺伊', flag: '🇺🇸' },
    { name: 'University of Michigan', tier: 'A', region: '美国 · 密歇根',  flag: '🇺🇸' },
    { name: 'Columbia University', tier: 'A', region: '美国 · 纽约',       flag: '🇺🇸' },
    { name: 'Cornell University',  tier: 'A', region: '美国 · 纽约州',     flag: '🇺🇸' },
    { name: 'UCLA',               tier: 'A', region: '美国 · 加州',       flag: '🇺🇸' },
    { name: 'UT Austin',          tier: 'A', region: '美国 · 德州',       flag: '🇺🇸' },
    { name: 'University of Pennsylvania', tier: 'A', region: '美国 · 费城', flag: '🇺🇸' },
    { name: 'Johns Hopkins University', tier: 'A', region: '美国 · 巴尔的摩', flag: '🇺🇸' },
    { name: 'NYU',                tier: 'A', region: '美国 · 纽约',       flag: '🇺🇸' },
    { name: 'UC San Diego',       tier: 'A', region: '美国 · 加州',       flag: '🇺🇸' },
    { name: 'Duke University',    tier: 'A', region: '美国 · 北卡',       flag: '🇺🇸' },
    { name: 'Northwestern University', tier: 'A', region: '美国 · 芝加哥', flag: '🇺🇸' },
    { name: 'University of Chicago', tier: 'A', region: '美国 · 芝加哥',   flag: '🇺🇸' },
    { name: 'Rice University',    tier: 'A', region: '美国 · 休斯顿',     flag: '🇺🇸' },
    { name: 'USC',                tier: 'A', region: '美国 · 洛杉矶',     flag: '🇺🇸' },
    { name: 'Yale University',    tier: 'S', region: '美国 · 康涅狄格',   flag: '🇺🇸' },
    { name: 'University of Maryland', tier: 'B', region: '美国 · 马里兰',  flag: '🇺🇸' },
    { name: 'University of Wisconsin-Madison', tier: 'B', region: '美国 · 威斯康星', flag: '🇺🇸' },
    { name: 'University of Massachusetts Amherst', tier: 'B', region: '美国 · 马萨诸塞', flag: '🇺🇸' },
    { name: 'Purdue University',  tier: 'B', region: '美国 · 印第安纳',   flag: '🇺🇸' },
    { name: 'Ohio State University', tier: 'B', region: '美国 · 俄亥俄',  flag: '🇺🇸' },
    { name: 'Penn State University', tier: 'B', region: '美国 · 宾州',     flag: '🇺🇸' },
    { name: 'University of Minnesota', tier: 'B', region: '美国 · 明尼苏达', flag: '🇺🇸' },
    { name: 'UC Santa Barbara',   tier: 'B', region: '美国 · 加州',       flag: '🇺🇸' },
    { name: 'UC Davis',           tier: 'B', region: '美国 · 加州',       flag: '🇺🇸' },
    { name: 'UC Irvine',          tier: 'B', region: '美国 · 加州',       flag: '🇺🇸' },
    { name: 'Boston University',  tier: 'B', region: '美国 · 波士顿',     flag: '🇺🇸' },
    { name: 'Stony Brook University', tier: 'B', region: '美国 · 纽约',   flag: '🇺🇸' },
    { name: 'University of Virginia', tier: 'B', region: '美国 · 弗吉尼亚', flag: '🇺🇸' },
    { name: 'Northeastern University', tier: 'B', region: '美国 · 波士顿', flag: '🇺🇸' },
    { name: 'Arizona State University', tier: 'C', region: '美国 · 亚利桑那', flag: '🇺🇸' },
    // ===== 加拿大 =====
    { name: 'University of Toronto', tier: 'S', region: '加拿大 · 多伦多',   flag: '🇨🇦' },
    { name: 'University of Montreal (Mila)', tier: 'S', region: '加拿大 · 蒙特利尔', flag: '🇨🇦' },
    { name: 'University of British Columbia', tier: 'A', region: '加拿大 · 温哥华', flag: '🇨🇦' },
    { name: 'University of Alberta',  tier: 'A', region: '加拿大 · 阿尔伯塔', flag: '🇨🇦' },
    { name: 'McGill University',      tier: 'A', region: '加拿大 · 蒙特利尔', flag: '🇨🇦' },
    { name: 'University of Waterloo',  tier: 'B', region: '加拿大 · 安大略',  flag: '🇨🇦' },
    { name: 'Simon Fraser University', tier: 'B', region: '加拿大 · 温哥华',  flag: '🇨🇦' },
    // ===== 英国 =====
    { name: 'University of Oxford',    tier: 'S', region: '英国 · 牛津',     flag: '🇬🇧' },
    { name: 'University of Cambridge', tier: 'S', region: '英国 · 剑桥',     flag: '🇬🇧' },
    { name: 'Imperial College London', tier: 'S', region: '英国 · 伦敦',     flag: '🇬🇧' },
    { name: 'UCL',                    tier: 'A', region: '英国 · 伦敦',     flag: '🇬🇧' },
    { name: 'University of Edinburgh', tier: 'A', region: '英国 · 爱丁堡',   flag: '🇬🇧' },
    { name: 'University of Manchester', tier: 'B', region: '英国 · 曼彻斯特', flag: '🇬🇧' },
    // ===== 德国 =====
    { name: 'TU Munich',             tier: 'S', region: '德国 · 慕尼黑',   flag: '🇩🇪' },
    { name: 'RWTH Aachen',           tier: 'A', region: '德国 · 亚琛',     flag: '🇩🇪' },
    { name: 'Max Planck Institute',   tier: 'S', region: '德国',            flag: '🇩🇪' },
    { name: 'University of Freiburg', tier: 'A', region: '德国 · 弗莱堡',   flag: '🇩🇪' },
    { name: 'TU Berlin',             tier: 'B', region: '德国 · 柏林',     flag: '🇩🇪' },
    { name: 'Heidelberg University',  tier: 'A', region: '德国 · 海德堡',   flag: '🇩🇪' },
    // ===== 欧洲其他 =====
    { name: 'ETH Zurich',            tier: 'S', region: '瑞士 · 苏黎世',   flag: '🇨🇭' },
    { name: 'EPFL',                  tier: 'S', region: '瑞士 · 洛桑',     flag: '🇨🇭' },
    { name: 'KTH Royal Institute',   tier: 'B', region: '瑞典 · 斯德哥尔摩', flag: '🇸🇪' },
    { name: 'TU Delft',              tier: 'B', region: '荷兰 · 代尔夫特', flag: '🇳🇱' },
    { name: 'Sorbonne University',   tier: 'A', region: '法国 · 巴黎',     flag: '🇫🇷' },
    { name: 'INRIA',                 tier: 'A', region: '法国',            flag: '🇫🇷' },
    // ===== 澳洲 =====
    { name: 'University of Melbourne', tier: 'A', region: '澳洲 · 墨尔本', flag: '🇦🇺' },
    { name: 'University of Sydney',   tier: 'A', region: '澳洲 · 悉尼',   flag: '🇦🇺' },
    { name: 'Australian National University', tier: 'A', region: '澳洲 · 堪培拉', flag: '🇦🇺' },
    { name: 'UNSW Sydney',           tier: 'B', region: '澳洲 · 悉尼',   flag: '🇦🇺' },
    { name: 'University of Queensland', tier: 'B', region: '澳洲 · 布里斯班', flag: '🇦🇺' },
    { name: 'Monash University',     tier: 'B', region: '澳洲 · 墨尔本', flag: '🇦🇺' },
    // ===== 日本 =====
    { name: '东京大学',              tier: 'S', region: '日本 · 东京',     flag: '🇯🇵' },
    { name: '京都大学',              tier: 'A', region: '日本 · 京都',     flag: '🇯🇵' },
    { name: '大阪大学',              tier: 'B', region: '日本 · 大阪',     flag: '🇯🇵' },
    { name: '东京工业大学',          tier: 'A', region: '日本 · 东京',     flag: '🇯🇵' },
    { name: '东北大学(日本)',        tier: 'B', region: '日本 · 仙台',     flag: '🇯🇵' },
    // ===== 新加坡 =====
    { name: 'National University of Singapore', tier: 'S', region: '新加坡', flag: '🇸🇬' },
    { name: 'Nanyang Technological University', tier: 'A', region: '新加坡', flag: '🇸🇬' },
    // ===== 韩国 =====
    { name: 'KAIST',                 tier: 'A', region: '韩国 · 大田',     flag: '🇰🇷' },
    { name: 'Seoul National University', tier: 'A', region: '韩国 · 首尔', flag: '🇰🇷' },
    { name: 'POSTECH',               tier: 'B', region: '韩国 · 浦项',     flag: '🇰🇷' },
    { name: 'Yonsei University',     tier: 'B', region: '韩国 · 首尔',     flag: '🇰🇷' },
    // ===== 沙特 =====
    { name: 'KAUST',                 tier: 'A', region: '沙特 · 吉达',     flag: '🇸🇦' },
    { name: 'King Fahd University',  tier: 'B', region: '沙特 · 宰赫兰',   flag: '🇸🇦' },
    // ===== 以色列 =====
    { name: 'Technion',              tier: 'A', region: '以色列 · 海法',   flag: '🇮🇱' },
    { name: 'Hebrew University',     tier: 'B', region: '以色列 · 耶路撒冷', flag: '🇮🇱' },
];

// 不同 tier 的属性范围: [研究min, 研究max, 工程min, 工程max, 声望min, 声望max, 人脉min, 人脉max]
const TIER_STATS = {
    S: { research: [36, 45], engineering: [28, 38], reputation: [12, 20], network: [28, 38] },
    A: { research: [26, 36], engineering: [22, 32], reputation: [6, 14],  network: [18, 28] },
    B: { research: [18, 28], engineering: [16, 26], reputation: [2, 8],   network: [10, 20] },
    C: { research: [12, 22], engineering: [12, 22], reputation: [1, 5],   network: [5, 14] }
};

// ==================== 随机姓名生成器 ====================
const NAME_GENERATOR = {
    surnames: ['赵','钱','孙','李','周','吴','郑','王','冯','陈','褚','卫','蒋','沈','韩','杨',
               '朱','秦','尤','许','何','吕','施','张','孔','曹','严','华','金','魏','陶','姜',
               '戚','谢','邹','喻','柏','水','窦','章','云','苏','潘','葛','奚','范','彭','郎',
               '鲁','韦','昌','马','苗','凤','花','方','俞','任','袁','柳','丰','鲍','史','唐',
               '费','廉','岑','薛','雷','贺','倪','汤','滕','殷','罗','毕','郝','邬','安','常',
               '乐','于','时','傅','皮','卞','齐','康','伍','余','元','卜','顾','孟','平','黄',
               '穆','萧','尹','姚','邵','湛','汪','祁','毛','禹','狄','米','贝','明','臧','计',
               '伏','成','戴','谈','宋','茅','庞','熊','纪','舒','屈','项','祝','董','梁','杜',
               '阮','蓝','闵','席','季','麻','强','贾','路','娄','危','江','童','颜','郭','梅',
               '林','刘','徐','高','夏','蔡','田','胡','凌','霍','万','柯','卢','莫','龚','程',
               '嵇','邢','滑','裴','陆','荣','翁','荀','羊','甄','麴','应','宗','丁','宣','贲',
               '邓','郁','单','杭','洪','包','诸','左','石','崔','吉','钮','龚'],
    givenSingle: ['伟','芳','娜','秀','敏','静','丽','强','磊','军','洋','勇','艳','杰','娟','涛',
                  '明','超','秀','刚','桂','英','华','慧','建','平','文','辉','玲','力','斌','峰',
                  '波','宇','浩','凯','鑫','毅','飞','彬','博','诚','达','维','昊','天','翔','鹏',
                  '睿','哲','然','煜','晨','旭','航','逸','阳','鸣','渊','恒','霖','泽','楠','昕',
                  '瑞','启','铭','聪','奕','澄','骏','晓','志','琛'],
    givenDouble: [
        ['子','思','梦','雨','晓','嘉','瑞','紫','志','家','一','天','俊','浩','明','博','文','宇','心','若'],
        ['轩','豪','杰','涵','琪','萱','宇','泽','辰','晨','阳','然','铭','航','睿','逸','鹏','达','博','恒',
         '鑫','毅','琛','昊','翔','林','煜','霖','扬','清','哲','启','弘','澄','峰']
    ]
};

function generateRandomName() {
    const surname = pickRandom(NAME_GENERATOR.surnames);
    if (Math.random() < 0.55) {
        // 双字名
        const c1 = pickRandom(NAME_GENERATOR.givenDouble[0]);
        const c2 = pickRandom(NAME_GENERATOR.givenDouble[1]);
        return surname + c1 + c2;
    } else {
        return surname + pickRandom(NAME_GENERATOR.givenSingle);
    }
}

function generateUniversityStats(uni) {
    const ts = TIER_STATS[uni.tier];
    return {
        name: uni.name,
        tier: uni.tier,
        region: uni.region,
        flag: uni.flag,
        research:    randInt(ts.research[0], ts.research[1]),
        engineering: randInt(ts.engineering[0], ts.engineering[1]),
        reputation:  randInt(ts.reputation[0], ts.reputation[1]),
        network:     randInt(ts.network[0], ts.network[1])
    };
}

// ==================== 游戏数据 ====================
const DATA = {

    directions: {
        cv:          { name: '计算机视觉',  paperBonus: 1.0, productBonus: 1.2, hotness: 0.7, desc: '成熟稳定' },
        graphics:    { name: '图形学',      paperBonus: 0.9, productBonus: 1.3, hotness: 0.6, desc: '小众高壁垒' },
        world_model: { name: '世界模型',    paperBonus: 1.3, productBonus: 0.9, hotness: 1.4, desc: '前沿热门' },
        vlm:         { name: 'VLM',         paperBonus: 1.2, productBonus: 1.1, hotness: 1.3, desc: '多模态之王' },
        vla:         { name: 'VLA',         paperBonus: 1.1, productBonus: 1.0, hotness: 1.2, desc: '前沿方向' },
        llm:         { name: '大语言模型',  paperBonus: 1.0, productBonus: 1.4, hotness: 1.5, desc: '最卷赛道' },
        agent:       { name: 'Agent',       paperBonus: 1.1, productBonus: 1.5, hotness: 1.4, desc: '潜力巨大' },
        rl:          { name: '强化学习',    paperBonus: 1.2, productBonus: 0.7, hotness: 0.8, desc: '理论为主' },
        llmsys:      { name: 'LLM系统',    paperBonus: 0.8, productBonus: 1.3, hotness: 1.2, desc: '基础设施' },
        embodied:    { name: '具身智能',    paperBonus: 1.0, productBonus: 1.1, hotness: 1.1, desc: '星辰大海' }
    },

    careers: {
        phd:             { name: '博士生',          salary: 30000,  researchBonus: 10, engineeringBonus: 0,  level: 0, path: 'academic' },
        postdoc:         { name: '博士后',          salary: 60000,  researchBonus: 6,  engineeringBonus: 0,  level: 1, path: 'academic' },
        asst_prof:       { name: '助理教授',        salary: 110000, researchBonus: 5,  engineeringBonus: 0,  level: 2, path: 'academic' },
        assoc_prof:      { name: '副教授',          salary: 160000, researchBonus: 3,  engineeringBonus: 0,  level: 3, path: 'academic' },
        full_prof:       { name: '正教授',          salary: 220000, researchBonus: 2,  engineeringBonus: 0,  level: 4, path: 'academic' },
        junior_engineer: { name: '初级算法工程师',  salary: 120000, researchBonus: 0,  engineeringBonus: 10, level: 0, path: 'industry' },
        senior_engineer: { name: '高级算法工程师',  salary: 220000, researchBonus: 0,  engineeringBonus: 6,  level: 1, path: 'industry' },
        staff_engineer:  { name: 'Staff工程师',     salary: 380000, researchBonus: 0,  engineeringBonus: 5,  level: 2, path: 'industry' },
        principal:       { name: 'Principal科学家', salary: 550000, researchBonus: 3,  engineeringBonus: 3,  level: 3, path: 'industry' },
        vp:              { name: 'VP/Fellow',       salary: 800000, researchBonus: 2,  engineeringBonus: 2,  level: 4, path: 'industry' },
        startup_member:  { name: '创业公司成员',    salary: 80000,  researchBonus: 3,  engineeringBonus: 8,  level: 0, path: 'startup' },
        startup_lead:    { name: '技术负责人',      salary: 130000, researchBonus: 3,  engineeringBonus: 5,  level: 1, path: 'startup' },
        cto:             { name: 'CTO',             salary: 200000, researchBonus: 2,  engineeringBonus: 3,  level: 2, path: 'startup' },
        founder:         { name: '创始人/CEO',      salary: 100000, researchBonus: 0,  engineeringBonus: 2,  level: 3, path: 'startup' }
    },

    // 晋升路径
    promotions: {
        academic: ['phd', 'postdoc', 'asst_prof', 'assoc_prof', 'full_prof'],
        industry: ['junior_engineer', 'senior_engineer', 'staff_engineer', 'principal', 'vp'],
        startup:  ['startup_member', 'startup_lead', 'cto', 'founder']
    },

    // 行动定义
    actions: [
        {
            id: 'write_paper',
            name: '写论文',
            icon: '📝',
            desc: '潜心研究，争取发一篇顶会/顶刊论文',
            energyCost: 25,
            moodCost: 10,
            moneyCost: 0,
            category: 'research'
        },
        {
            id: 'open_source',
            name: '做开源',
            icon: '💻',
            desc: '开发开源项目，积累GitHub Stars和影响力',
            energyCost: 20,
            moodCost: 5,
            moneyCost: 0,
            category: 'engineering'
        },
        {
            id: 'build_product',
            name: '做产品',
            icon: '🚀',
            desc: '开发AI产品/工具，寻求商业化变现',
            energyCost: 30,
            moodCost: 15,
            moneyCost: 0,
            category: 'product'
        },
        {
            id: 'network',
            name: '社交/参会',
            icon: '🤝',
            desc: '参加学术会议、行业聚会，拓展人脉',
            energyCost: 15,
            moodCost: -5,
            moneyCost: 2000,
            category: 'social'
        },
        {
            id: 'study',
            name: '学习提升',
            icon: '📖',
            desc: '学习新技术、新论文，提升自身能力',
            energyCost: 15,
            moodCost: 5,
            moneyCost: 0,
            category: 'study'
        },
        {
            id: 'side_project',
            name: '接外包/咨询',
            icon: '💰',
            desc: '利用AI技能做咨询或接外包赚外快',
            energyCost: 20,
            moodCost: 10,
            moneyCost: 0,
            category: 'money'
        },
        {
            id: 'rest',
            name: '休息调整',
            icon: '😴',
            desc: '旅游/度假/养生，恢复精力和心情（需花费$5,000）',
            energyCost: -40,
            moodCost: -25,
            moneyCost: 5000,
            category: 'rest'
        },
        {
            id: 'job_hop',
            name: '跳槽/转型',
            icon: '🔄',
            desc: '寻找新的职业机会，可能升职加薪',
            energyCost: 20,
            moodCost: 15,
            moneyCost: 0,
            category: 'career'
        }
    ]
};

// ==================== 事件系统 ====================
const EVENTS = {
    // 随机事件（每回合可能触发）
    random: [
        // ============================================
        // ===== 正面事件 =====
        // ============================================
        {
            id: 'paper_cited',
            title: '📈 论文被大量引用！',
            desc: '你之前发表的一篇论文突然被大量引用，在学术圈引起了关注。Google Scholar的引用数蹭蹭往上涨！',
            condition: (s) => s.papers > 0,
            weight: 8,
            effects: { reputation: [10, 20], mood: [5, 10] },
            type: 'positive'
        },
        {
            id: 'big_shot_retweet',
            title: '🔥 大佬转发了你的工作！',
            desc: '一位AI领域的知名大佬在Twitter/X上转发了你的最新研究成果，并给予了高度评价。你的关注者一夜之间暴涨！',
            condition: (s) => s.reputation > 20,
            weight: 6,
            effects: { reputation: [12, 22], network: [8, 15] },
            type: 'positive'
        },
        {
            id: 'github_viral',
            title: '⭐ 开源项目火了！',
            desc: '你的GitHub项目被Hacker News推上了首页！Star数从几百直接飙升到几千，Issues和PR像雪花一样飘来。',
            condition: (s) => s.stars > 100,
            weight: 5,
            effects: { reputation: [10, 20], stars: [1000, 5000], wealth: [5000, 20000] },
            type: 'positive'
        },
        {
            id: 'angel_investment',
            title: '💰 天使投资人找上门！',
            desc: '一位天使投资人对你的AI项目非常感兴趣，愿意投资种子轮。你获得了一笔不小的融资。',
            condition: (s) => s.products > 0 && s.reputation > 30,
            weight: 4,
            effects: { wealth: [50000, 200000], network: [10, 15] },
            type: 'positive'
        },
        {
            id: 'keynote_invite',
            title: '🎤 受邀做Keynote演讲！',
            desc: '你收到了一个顶级AI会议的Keynote演讲邀请。这是对你研究工作的极大肯定！',
            condition: (s) => s.reputation > 55 && s.papers > 5,
            weight: 3,
            effects: { reputation: [18, 28], network: [15, 25], wealth: [5000, 15000] },
            type: 'positive'
        },
        {
            id: 'media_coverage',
            title: '📺 媒体报道了你的成果！',
            desc: '量子位/机器之心/AI科技大本营等媒体报道了你的最新研究成果，科技博主纷纷转载。',
            condition: (s) => s.reputation > 20,
            weight: 7,
            effects: { reputation: [8, 15], mood: [5, 8] },
            type: 'positive'
        },
        {
            id: 'research_grant',
            title: '🏆 获得研究经费！',
            desc: '你的研究课题申请到了一笔可观的研究经费/国自然青基，终于不用为GPU发愁了！',
            condition: (s) => DATA.careers[s.career].path === 'academic',
            weight: 6,
            effects: { wealth: [20000, 80000], research: [5, 10], mood: [10, 15] },
            type: 'positive'
        },
        {
            id: 'stock_vest',
            title: '📈 公司股票大涨！',
            desc: '你所在公司发布了新的AI产品，股价大涨，你手里的RSU/期权价值翻倍！',
            condition: (s) => DATA.careers[s.career].path === 'industry',
            weight: 6,
            effects: { wealth: [30000, 150000], mood: [10, 15] },
            type: 'positive'
        },
        {
            id: 'headhunter',
            title: '📞 猎头疯狂来电！',
            desc: '你的LinkedIn收到了十几个猎头消息，各大AI公司都想挖你。虽然没有跳槽，但心情很好。',
            condition: (s) => s.reputation > 25,
            weight: 7,
            effects: { mood: [10, 15], network: [5, 8] },
            type: 'positive'
        },
        {
            id: 'mentee_success',
            title: '👨‍🎓 你带的学生发了顶会！',
            desc: '你指导的一位junior研究者成功发表了一篇顶会论文，你作为通讯作者也获得了声望。',
            condition: (s) => s.reputation > 45 && s.papers > 3,
            weight: 5,
            effects: { reputation: [8, 12], papers: [1, 1], mood: [10, 15] },
            type: 'positive'
        },
        {
            id: 'consulting_gig',
            title: '💼 高薪咨询机会！',
            desc: '一家传统企业想要做AI转型，愿意高价聘请你做技术顾问。一个季度就赚了不少。',
            condition: (s) => s.reputation > 25 && s.engineering > 35,
            weight: 6,
            effects: { wealth: [15000, 50000], network: [5, 8] },
            type: 'positive'
        },
        {
            id: 'oral_romance',
            title: '💕 会场邂逅！',
            desc: '你在顶会上做Oral Presentation，台下一位优秀的小学妹/学弟被你的研究深深吸引，会后主动来找你交流。你们聊得很投机，互换了联系方式...',
            condition: (s) => s.papers > 2 && s.reputation > 15 && s.relationship === 'single',
            weight: 5,
            effects: { mood: [15, 25], network: [5, 10], energy: [5, 10] },
            type: 'positive',
            autoAction: 'start_dating'
        },
        {
            id: 'academician_mentor',
            title: '🎓 被院士/Fellow提点！',
            desc: '在一次学术晚宴上，一位IEEE Fellow/中科院院士对你的工作表现出浓厚兴趣，主动与你深入讨论，并指出了你研究中的关键突破方向。大佬的一句话，顶你摸索一年！',
            condition: (s) => s.papers > 3 && s.network > 25,
            weight: 4,
            effects: { research: [10, 18], reputation: [8, 15], network: [10, 18], mood: [10, 15] },
            type: 'positive'
        },
        {
            id: 'become_top_disciple',
            title: '👑 成为嫡中嫡！',
            desc: '你的导师/领域大佬公开在多个场合力挺你的工作，把你介绍给了圈子里所有重要的人。你成为了公认的"嫡传弟子"，各种资源和机会接踵而至。论文投稿也明显更顺了...',
            condition: (s) => s.reputation > 35 && s.network > 35 && s.papers > 5,
            weight: 2,
            effects: { reputation: [20, 30], network: [15, 25], research: [8, 12], mood: [15, 20] },
            type: 'positive'
        },
        {
            id: 'patent_income',
            title: '📋 专利授权收入！',
            desc: '你之前申请的一项AI相关专利被一家大公司看中，愿意高价购买使用授权。知识产权变现了！',
            condition: (s) => s.research > 40 && s.papers > 2,
            weight: 4,
            effects: { wealth: [20000, 80000], mood: [8, 12] },
            type: 'positive'
        },
        {
            id: 'best_paper',
            title: '🏅 获得Best Paper Award！',
            desc: '你的论文在顶会上获得了Best Paper Award！这是学术界的最高荣誉之一，你的名字瞬间传遍了整个AI社区！',
            condition: (s) => s.papers > 5 && s.research > 50,
            weight: 2,
            effects: { reputation: [25, 35], mood: [20, 25], wealth: [10000, 30000], network: [10, 15] },
            type: 'positive'
        },
        {
            id: 'side_income',
            title: '💡 知识付费机会！',
            desc: '一个平台邀请你开设AI技术课程/写专栏，按照你的名气，应该能有不错的收入。',
            condition: (s) => s.reputation > 30,
            weight: 5,
            effects: { wealth: [5000, 30000], reputation: [3, 8] },
            type: 'positive'
        },
        {
            id: 'collaboration',
            title: '🤝 知名团队邀请合作！',
            desc: '一个国际知名的AI研究团队主动联系你，想在你的研究方向上进行深度合作。',
            condition: (s) => s.reputation > 35 && s.network > 30,
            weight: 4,
            effects: { research: [5, 10], network: [10, 15], reputation: [5, 10] },
            type: 'positive'
        },
        {
            id: 'conference_travel',
            title: '✈️ 出国参加顶会！',
            desc: '你的论文被接收了，你需要去参加会议做Presentation。虽然旅途劳累，但收获满满。',
            condition: (s) => s.papers > 0,
            weight: 5,
            effects: { network: [8, 12], reputation: [3, 5], energy: [-10, -5], mood: [5, 10] },
            type: 'positive'
        },
        {
            id: 'product_viral',
            title: '📱 产品爆了！',
            desc: '你开发的AI产品突然在社交媒体上病毒式传播，用户数一天之内翻了10倍！服务器都快撑不住了！',
            condition: (s) => s.products > 0,
            weight: 3,
            effects: { wealth: [50000, 300000], reputation: [15, 25], mood: [15, 20] },
            type: 'positive'
        },
        {
            id: 'baby_born',
            title: '👶 喜得贵子/千金！',
            desc: '恭喜你升级做了爸爸！虽然以后会更忙更累，但看着小宝贝的脸，觉得一切都值了。同事们纷纷送来祝福和礼物。',
            condition: (s) => (s.milestones?.married || s.relationship === 'married') && s.turn > 20 && !s.milestones?.has_baby,
            weight: 4,
            effects: { mood: [15, 25], energy: [-10, -5], wealth: [-5000, -2000] },
            type: 'positive',
            flag: 'has_baby'
        },
        {
            id: 'open_source_sponsor',
            title: '🎁 获得企业赞助！',
            desc: '一家科技公司决定赞助你的开源项目，每月提供一笔可观的赞助金。你的开源之路更有底气了！',
            condition: (s) => s.stars > 500,
            weight: 5,
            effects: { wealth: [10000, 40000], mood: [8, 12], reputation: [5, 8] },
            type: 'positive'
        },
        {
            id: 'award_ceremony',
            title: '🏆 入选福布斯/MIT 35岁以下创新者！',
            desc: '你被评选为MIT Technology Review "35 Innovators Under 35"或福布斯30 Under 30！各大媒体争相报道，你的名声大噪。',
            condition: (s) => s.reputation > 50 && s.turn < 60,
            weight: 2,
            effects: { reputation: [20, 30], network: [15, 20], mood: [15, 20], wealth: [5000, 10000] },
            type: 'positive'
        },
        {
            id: 'lucky_investment',
            title: '📈 投资回报丰厚！',
            desc: '你之前投资的一家AI创业公司成功上市/被收购，你持有的股份价值暴涨！没想到无心插柳柳成荫。',
            condition: (s) => s.wealth > 100000 && s.turn > 12,
            weight: 3,
            effects: { wealth: [50000, 250000], mood: [15, 20] },
            type: 'positive'
        },
        {
            id: 'phd_graduation',
            title: '🎓 博士顺利毕业！',
            desc: '经过多年的煎熬，你的博士论文终于通过答辩了！导师在朋友圈发文夸赞你是他带过的最优秀的学生之一。',
            condition: (s) => s.career === 'phd' && s.turn > 8 && s.papers > 2,
            weight: 6,
            effects: { mood: [20, 25], reputation: [5, 10], energy: [10, 15] },
            type: 'positive'
        },

        // ============================================
        // ===== 负面事件 =====
        // ============================================
        {
            id: 'paper_rejected',
            title: '❌ 论文被拒了！',
            desc: '你苦心准备的论文被Reviewer无情拒稿，评审意见写着："Lack of novelty, incremental work, not ready for publication." 其中一个Reviewer明显没看懂你的论文...',
            condition: (s) => true,
            weight: 10,
            effects: { mood: [-15, -10], energy: [-10, -5] },
            type: 'negative'
        },
        {
            id: 'burnout',
            title: '🔥 职业倦怠！',
            desc: '连续高强度工作让你感到身心俱疲。你开始怀疑自己选择的道路，凌晨3点盯着屏幕发呆...',
            condition: (s) => s.energy < 40 || s.mood < 30,
            weight: 8,
            effects: { energy: [-18, -10], mood: [-18, -12], research: [-3, -1] },
            type: 'negative'
        },
        {
            id: 'scooped',
            title: '😱 被抢发了！',
            desc: '你研究了半年的idea，发现某个大组已经挂出了几乎一模一样的论文在arXiv上。你的心态崩了，半年的工作打了水漂...',
            condition: (s) => s.research > 30,
            weight: 7,
            effects: { mood: [-20, -15], energy: [-10, -5] },
            type: 'negative'
        },
        {
            id: 'gpu_shortage',
            title: '💻 算力危机！',
            desc: '公司/学校的GPU集群满了，你的实验排队排到了两周后。甚至有人半夜偷偷kill你的进程抢卡。进度严重受阻。',
            condition: (s) => true,
            weight: 8,
            effects: { mood: [-8, -5], research: [-2, -1] },
            type: 'negative'
        },
        {
            id: 'layoff_news',
            title: '📉 行业裁员潮！',
            desc: 'AI行业出现一波裁员潮，几家知名公司宣布缩减AI团队。虽然你暂时安全，但心里还是有点慌。隔壁组已经有人收到了"毕业"通知...',
            condition: (s) => DATA.careers[s.career].path === 'industry',
            weight: 5,
            effects: { mood: [-15, -10], energy: [-5, -3] },
            type: 'negative'
        },
        {
            id: 'bug_disaster',
            title: '🐛 严重Bug！',
            desc: '你的开源项目/产品出现了一个严重的Bug，用户在Issues里疯狂吐槽。你不得不通宵达旦地修复。',
            condition: (s) => s.stars > 50 || s.products > 0,
            weight: 6,
            effects: { reputation: [-8, -3], mood: [-10, -5], energy: [-15, -10] },
            type: 'negative'
        },
        {
            id: 'health_warning',
            title: '🏥 身体亮红灯！',
            desc: '体检报告显示你有好几项指标异常。医生严肃地告诫你：再这样熬夜下去，颈椎和腰椎都要出大问题了。你不得不认真考虑健康问题。',
            condition: (s) => s.energy < 45,
            weight: 7,
            effects: { energy: [-15, -10], mood: [-10, -5] },
            type: 'negative'
        },
        {
            id: 'rent_increase',
            title: '🏠 房租涨价了！',
            desc: '房东通知你下个季度房租要涨20%。在这个寸土寸金的科技城市，住房成本越来越高。你认真考虑过是不是该搬到更远的地方住...',
            condition: (s) => true,
            weight: 6,
            effects: { wealth: [-5000, -2000], mood: [-8, -5] },
            type: 'negative'
        },
        {
            id: 'direction_cold',
            title: '❄️ 你的方向凉了！',
            desc: '曾经火热的研究方向突然不再受关注，顶会上相关论文明显减少。投资人也开始对这个方向失去兴趣。你发现自己投出去的论文越来越难中了...',
            condition: (s) => s.turn > 8,
            weight: 3,
            effects: { reputation: [-10, -5], mood: [-15, -10] },
            type: 'negative'
        },
        {
            id: 'imposter_syndrome',
            title: '😰 冒名顶替综合症发作！',
            desc: '参加完一场学术会议后，你觉得所有人都比你厉害。你开始怀疑自己是不是真的适合做AI研究...',
            condition: (s) => s.reputation < 40,
            weight: 6,
            effects: { mood: [-15, -10], energy: [-5, -3] },
            type: 'negative'
        },
        {
            id: 'age_35_crisis',
            title: '⏰ 35岁危机！',
            desc: '你突然意识到自己已经35岁了。朋友圈里都是同龄人晒娃、买房的消息，而你还在为一个deadline发愁。HR开始对你的年龄指指点点...',
            condition: (s) => s.turn >= 40 && s.turn <= 48,
            weight: 10,
            effects: { mood: [-20, -15], energy: [-10, -5] },
            type: 'negative'
        },
        {
            id: 'peer_pressure',
            title: '😤 同行压力！',
            desc: '你的同学/前同事刚刚拿到了大厂的Staff offer，年薪是你的好几倍。朋友圈各种晒Offer，你的心态有点崩...',
            condition: (s) => true,
            weight: 5,
            effects: { mood: [-12, -8] },
            type: 'negative'
        },
        {
            id: 'crypto_loss',
            title: '📉 激进炒币血亏！',
            desc: '你听了朋友的推荐，拿积蓄的一部分梭哈了某AI概念币。结果那个币一夜之间暴跌90%，项目方跑路了。你望着账户里剩下的零头，欲哭无泪...',
            condition: (s) => s.wealth > 20000,
            weight: 5,
            effects: { wealth: [-30000, -10000], mood: [-20, -15], energy: [-8, -5] },
            type: 'negative'
        },
        {
            id: 'replaced_by_young',
            title: '👦 被年轻人取代！',
            desc: '老板觉得新来的00后实习生"研究能力更强、加班更猛、要价更低"，决定优化你的岗位。你被叫去HR办公室进行了一场"N+1友好沟通"...',
            condition: (s) => s.turn > 24 && DATA.careers[s.career].path === 'industry' && s.reputation < 50,
            weight: 4,
            effects: { mood: [-25, -18], energy: [-15, -10], reputation: [-5, -3] },
            type: 'negative',
            choices: [
                { text: '😤 接受裁员，拿赔偿重新开始', hint: '获得一笔赔偿金，但需要重新找工作', action: 'accept_layoff' },
                { text: '⚔️ 跟公司死磕到底', hint: '可能拿到更多赔偿，但消耗精力', action: 'fight_layoff' }
            ]
        },
        {
            id: 'freelance_no_pay',
            title: '💸 甲方跑路不结尾款！',
            desc: '你花了两个月做的AI外包项目，甲方验收后各种挑毛病，最后直接拉黑了你。几万块的尾款就这么打了水漂。你在群里发消息控诉，但没人搭理...',
            condition: (s) => s.engineering > 25,
            weight: 5,
            effects: { wealth: [-15000, -5000], mood: [-18, -12], energy: [-10, -5] },
            type: 'negative'
        },
        {
            id: 'code_stolen',
            title: '😡 代码被白嫖/抄袭！',
            desc: '你发现一家公司直接把你的开源代码改了个名字就商用了，连License都没遵守。你在Twitter上公开维权，但对方完全不理你。',
            condition: (s) => s.stars > 200,
            weight: 4,
            effects: { mood: [-15, -10], energy: [-8, -5] },
            type: 'negative'
        },
        {
            id: 'advisor_conflict',
            title: '😤 和导师/老板严重分歧！',
            desc: '你和导师/老板在研究方向上产生了严重分歧。他坚持让你做一个你认为没前途的方向，你据理力争但毫无用处。你开始考虑是否要换组...',
            condition: (s) => s.turn > 4,
            weight: 5,
            effects: { mood: [-18, -12], energy: [-8, -5], research: [-3, -1] },
            type: 'negative'
        },
        {
            id: 'reviewer_drama',
            title: '🤬 遇到恶意审稿人！',
            desc: '你的论文遇到一个明显是竞争对手的Reviewer，给了一堆不合理的差评。你花了大量时间写Rebuttal，但AC还是采纳了他的意见...',
            condition: (s) => s.papers > 0,
            weight: 6,
            effects: { mood: [-15, -10], energy: [-10, -8] },
            type: 'negative'
        },
        {
            id: 'project_fail',
            title: '💀 项目彻底失败！',
            desc: '你投入了大量时间精力的一个项目，经过反复实验验证发现核心假设是错的。几个月的工作全部废掉，得从头来过...',
            condition: (s) => true,
            weight: 5,
            effects: { mood: [-20, -15], energy: [-15, -10], research: [-2, -1] },
            type: 'negative'
        },
        {
            id: 'startup_cash_burn',
            title: '🔥 创业公司烧钱太快！',
            desc: '你所在的创业公司现金流告急，投资人迟迟不打款。老板开始拖欠工资，但画的饼越来越大...',
            condition: (s) => DATA.careers[s.career].path === 'startup',
            weight: 6,
            effects: { wealth: [-10000, -5000], mood: [-15, -10], energy: [-8, -5] },
            type: 'negative'
        },
        {
            id: 'social_media_storm',
            title: '🌪️ 被网暴了！',
            desc: '你在社交媒体上的一句话被断章取义，引发了一场小型网暴。评论区充满了恶意攻击，你不得不暂时关闭评论区。',
            condition: (s) => s.reputation > 20,
            weight: 4,
            effects: { mood: [-20, -15], reputation: [-8, -3], energy: [-10, -5] },
            type: 'negative'
        },
        {
            id: 'compute_bill',
            title: '💳 云计算账单爆炸！',
            desc: '你忘记关掉实验用的云GPU实例，一个月后收到了一张令人窒息的云计算账单。肉疼！',
            condition: (s) => true,
            weight: 5,
            effects: { wealth: [-8000, -2000], mood: [-10, -5] },
            type: 'negative'
        },
        {
            id: 'academic_politics',
            title: '🏛️ 学术政治！',
            desc: '你发现某些学术圈的"潜规则"——论文是否接收有时候不完全取决于质量。一些人的名声更多靠的是关系网而非实力。你感到很失望...',
            condition: (s) => DATA.careers[s.career].path === 'academic' && s.turn > 8,
            weight: 5,
            effects: { mood: [-12, -8], energy: [-5, -3] },
            type: 'negative'
        },
        {
            id: 'breakup',
            title: '💔 感情破裂！',
            desc: '由于你常年加班、出差、熬夜改论文，另一半终于忍受不了提出了分手。你独自坐在空荡荡的出租屋里，第一次感到深深的孤独...',
            condition: (s) => s.turn > 8 && s.relationship === 'dating' && s.mood < 50,
            weight: 4,
            effects: { mood: [-25, -18], energy: [-15, -10] },
            type: 'negative',
            autoAction: 'break_up'
        },
        {
            id: 'data_leak',
            title: '🔐 数据泄露事故！',
            desc: '你负责的项目出现了训练数据泄露事故，公司面临巨额罚款的风险。虽然不完全是你的锅，但你被指名批评了...',
            condition: (s) => DATA.careers[s.career].path === 'industry',
            weight: 3,
            effects: { reputation: [-10, -5], mood: [-15, -10], energy: [-8, -5] },
            type: 'negative'
        },
        {
            id: 'visa_trouble',
            title: '📄 签证出问题了！',
            desc: '你的工作签证续签被拒/延迟了，可能不得不短时间内做出重大的人生选择。焦虑到整晚睡不着觉...',
            condition: (s) => s.schoolData && !s.schoolData.region.startsWith('中国') && s.turn > 4,
            weight: 3,
            effects: { mood: [-20, -15], energy: [-15, -10] },
            type: 'negative'
        },

        // ============================================
        // ===== 中性/选择事件 =====
        // ============================================
        {
            id: 'hot_direction_shift',
            title: '🔄 行业风向突变！',
            desc: '一篇划时代的论文发布（比如又出了一个GPT时刻），整个AI行业的注意力瞬间转移到了新方向。你需要决定是否要跟风转向。',
            condition: (s) => s.turn > 4,
            weight: 4,
            effects: {},
            type: 'special',
            choices: [
                { text: '🔥 跟随热点，调整方向', hint: '可能获得更多机会，但之前的积累会打折', action: 'shift_direction' },
                { text: '🧘 坚持自我，不为所动', hint: '保持深耕优势，但可能错过风口', action: 'stay_direction' }
            ]
        },
        {
            id: 'big_company_offer',
            title: '🏢 大厂递来橄榄枝！',
            desc: '一家顶级AI公司（OpenAI/Google DeepMind/字节跳动）的HR联系你，给出了一份非常有诚意的offer，包含丰厚的签字费和RSU。',
            condition: (s) => s.reputation > 25 && DATA.careers[s.career].path !== 'industry',
            weight: 4,
            effects: {},
            type: 'special',
            choices: [
                { text: '✅ 接受offer，加入大厂', hint: '薪资大幅提升，但研究自由度降低', action: 'join_big_company' },
                { text: '❌ 婉拒，继续当前道路', hint: '保持现有节奏，但错过高薪', action: 'reject_offer' }
            ]
        },
        {
            id: 'startup_opportunity',
            title: '🚀 创业机会来了！',
            desc: '一位成功的连续创业者找到你，想拉你一起创业做一个AI产品。他有资金和人脉，缺的就是你的技术。而且估值已经不低了。',
            condition: (s) => s.engineering > 40 && s.reputation > 20 && DATA.careers[s.career].path !== 'startup',
            weight: 3,
            effects: {},
            type: 'special',
            choices: [
                { text: '🚀 加入创业！', hint: '高风险高回报，可能暴富也可能血亏', action: 'join_startup' },
                { text: '🛡️ 稳妥为上', hint: '保持稳定收入，继续积累', action: 'reject_startup' }
            ]
        },
        {
            id: 'ai_winter',
            title: '❄️ AI寒冬警报！',
            desc: '一篇知名评论文章宣称"AI泡沫即将破裂"，引发了行业大讨论。投资开始收紧，招聘开始冻结，你感到了阵阵寒意...',
            condition: (s) => s.turn > 12,
            weight: 2,
            effects: { mood: [-10, -5] },
            type: 'negative',
            isGlobal: true,
            globalEffect: 'ai_winter'
        },
        {
            id: 'ai_boom',
            title: '🚀 AI行业大爆发！',
            desc: '一项突破性的AI技术发布，引爆了整个行业！各大公司疯狂扩招，投资人抢着撒钱，AI从业者身价暴涨！连实习生都开出了天价offer！',
            condition: (s) => s.turn > 8,
            weight: 3,
            effects: { mood: [10, 15], wealth: [10000, 50000] },
            type: 'positive',
            isGlobal: true,
            globalEffect: 'ai_boom'
        },
        {
            id: 'academic_return',
            title: '🎓 高校抛来教职！',
            desc: '一所知名大学的AI学院向你发出了助理教授的offer，提供启动经费和独立实验室。稳定的铁饭碗很诱人。',
            condition: (s) => s.papers > 5 && s.reputation > 35 && DATA.careers[s.career].path !== 'academic',
            weight: 3,
            effects: {},
            type: 'special',
            choices: [
                { text: '🎓 接受教职，回归学术', hint: '稳定清闲但薪资一般', action: 'join_academic' },
                { text: '💼 留在业界', hint: '保持高薪和产业影响力', action: 'stay_industry' }
            ]
        },
        {
            id: 'acquisition_offer',
            title: '🏦 有人要收购你的项目！',
            desc: '一家大公司对你的AI项目/产品表示了强烈的收购意愿，开出了一个让你心动的价格。',
            condition: (s) => s.products > 0 && s.reputation > 40,
            weight: 2,
            effects: {},
            type: 'special',
            choices: [
                { text: '💰 卖掉套现！', hint: '获得一大笔钱，但失去项目', action: 'sell_project' },
                { text: '🙅 拒绝，继续做大', hint: '保留项目继续发展，可能更值钱', action: 'keep_project' }
            ]
        },
        {
            id: 'personal_life',
            title: '❤️ 感情生活有变化',
            desc: '你的个人生活发生了一些变化，你的另一半希望你能多花点时间陪伴家人。你需要重新思考工作与生活的平衡。',
            condition: (s) => s.turn > 8 && (s.relationship === 'dating' || s.relationship === 'married'),
            weight: 5,
            effects: {},
            type: 'special',
            choices: [
                { text: '👨‍👩‍👧 投入更多时间给生活', hint: '心情提升，但精力和研究可能受影响', action: 'life_balance' },
                { text: '💻 继续All-in工作', hint: '保持冲劲，但可能影响心情和感情', action: 'all_in_work' }
            ]
        },
        {
            id: 'crypto_temptation',
            title: '🪙 朋友拉你炒币！',
            desc: '一个朋友告诉你某个AI概念币要"起飞"了，怂恿你赶紧上车。他自己据说已经赚了3倍。要不要赌一把？',
            condition: (s) => s.wealth > 30000,
            weight: 4,
            effects: {},
            type: 'special',
            choices: [
                { text: '🎰 梭哈！搏一搏单车变摩托', hint: '50%概率翻倍，50%概率亏大半', action: 'crypto_yolo' },
                { text: '🙅 不碰，我只信AI', hint: '稳妥选择，避免风险', action: 'crypto_no' }
            ]
        },
        {
            id: 'overseas_opportunity',
            title: '🌏 海外机会！',
            desc: '你收到了一份来自海外顶级AI实验室的工作邀请。薪资很高，但要离开熟悉的环境。',
            condition: (s) => s.reputation > 30 && s.papers > 3,
            weight: 3,
            effects: {},
            type: 'special',
            choices: [
                { text: '✈️ 远渡重洋，追求梦想', hint: '薪资+50%，人脉大增，但短期心情下降', action: 'go_overseas' },
                { text: '🏠 留在国内发展', hint: '保持稳定，深耕本土市场', action: 'stay_domestic' }
            ]
        },
        {
            id: 'teach_or_research',
            title: '📚 教学任务来了！',
            desc: '学校安排你教一门AI课程。虽然能涨人脉和声望，但会占用你大量的研究时间。',
            condition: (s) => DATA.careers[s.career].path === 'academic' && s.turn > 4,
            weight: 5,
            effects: {},
            type: 'special',
            choices: [
                { text: '📖 认真教学，培养后辈', hint: '人脉+声望提升，但研究时间减少', action: 'accept_teaching' },
                { text: '🔬 推掉教学，专注研究', hint: '保持研究效率，但人脉增长慢', action: 'reject_teaching' }
            ]
        },

        // ============================================
        // ===== 晋升/升职相关事件 =====
        // ============================================
        {
            id: 'boss_promotion',
            title: '🎊 老板主动给你升职！',
            desc: '你的直属老板在季度Review中对你的表现赞不绝口，当场拍板给你升职加薪！"你是我们团队今年最亮眼的star！"',
            condition: (s) => {
                const career = DATA.careers[s.career];
                const path = career.path;
                const pathCareers = DATA.promotions[path];
                const idx = pathCareers.indexOf(s.career);
                return idx < pathCareers.length - 1 && s.turn > 6 && (s.research > 40 || s.engineering > 40);
            },
            weight: 4,
            effects: {},
            type: 'positive',
            autoAction: 'boss_promote'
        },
        {
            id: 'headhunt_promotion',
            title: '🏢 竞对公司高薪挖你！',
            desc: '一家竞争对手公司的VP亲自约你喝咖啡，开出了比现在高60%的薪资+升一级title的package。你的老板得知后慌了...',
            condition: (s) => {
                const career = DATA.careers[s.career];
                const path = career.path;
                if (path !== 'industry') return false;
                const pathCareers = DATA.promotions[path];
                const idx = pathCareers.indexOf(s.career);
                return idx < pathCareers.length - 1 && s.reputation > 30 && s.turn > 8;
            },
            weight: 4,
            effects: {},
            type: 'special',
            choices: [
                { text: '🚀 跳槽！此处不留爷', hint: '升职+大幅加薪，但需要重新适应环境', action: 'accept_headhunt' },
                { text: '🛡️ 用offer谈判，留下涨薪', hint: '用竞对offer和老板谈判，可能counter offer', action: 'counter_offer' }
            ]
        },
        {
            id: 'performance_review_good',
            title: '📊 年度绩效S级！',
            desc: '年终绩效评估结果出来了——你拿到了全组最高的S级评分！HR小姐姐偷偷告诉你，明年初的晋升名单上有你的名字。',
            condition: (s) => {
                const career = DATA.careers[s.career];
                const pathCareers = DATA.promotions[career.path];
                const idx = pathCareers.indexOf(s.career);
                return idx < pathCareers.length - 1 && s.turn > 4 && (s.turn % 4 === 0);
            },
            weight: 5,
            effects: { mood: [10, 15], reputation: [3, 8] },
            type: 'positive',
            autoAction: 'performance_promote'
        },
        {
            id: 'skip_level_promotion',
            title: '🚀 跳级晋升！',
            desc: '由于你的出色表现和影响力，公司决定破格给你跳级晋升！这在公司历史上都非常罕见。你一下子成了团队里的传奇人物。',
            condition: (s) => {
                const career = DATA.careers[s.career];
                const path = career.path;
                const pathCareers = DATA.promotions[path];
                const idx = pathCareers.indexOf(s.career);
                return idx < pathCareers.length - 2 && s.reputation > 55 && s.turn > 16;
            },
            weight: 1,
            effects: {},
            type: 'positive',
            autoAction: 'skip_level_promote'
        },
        {
            id: 'rival_company_poach',
            title: '💎 顶级AI公司挖角！',
            desc: 'OpenAI/DeepMind/Anthropic的recruiter拿着一份让你无法拒绝的offer找上门来。Base翻倍，signing bonus六位数，还有一大堆RSU。你犹豫了...',
            condition: (s) => s.reputation > 45 && s.papers > 5 && DATA.careers[s.career].path === 'industry',
            weight: 2,
            effects: {},
            type: 'special',
            choices: [
                { text: '✈️ 走！去顶级AI公司', hint: '薪资翻倍+升职，声望大涨', action: 'join_top_ai_company' },
                { text: '🏠 留下来，这里挺好', hint: '保持稳定，老板可能给你更好的retention', action: 'stay_for_retention' }
            ]
        },

        // ============================================
        // ===== 婚恋/感情相关事件 =====
        // ============================================
        {
            id: 'dating_app_match',
            title: '💘 交友软件匹配成功！',
            desc: '你在某交友软件上匹配到了一位和你很聊得来的人，TA也是科技行业从业者。约了第一次见面，对方比照片还好看！',
            condition: (s) => s.relationship === 'single' && s.turn > 4,
            weight: 5,
            effects: { mood: [10, 18] },
            type: 'positive',
            autoAction: 'start_dating'
        },
        {
            id: 'conference_romance',
            title: '💕 学术会议上的心动！',
            desc: '在顶会的Poster Session上，你遇到了一位和你做同方向研究的人。你们聊了整整一个下午，从学术聊到人生，散场后一起去吃了晚饭...',
            condition: (s) => s.relationship === 'single' && s.papers > 1 && s.turn > 6,
            weight: 4,
            effects: { mood: [15, 20], network: [3, 8] },
            type: 'positive',
            autoAction: 'start_dating'
        },
        {
            id: 'honeytrap_scam',
            title: '🚨 旅游遭遇仙人跳！',
            desc: '趁着假期你去旅游散心，在酒吧遇到一个热情的异性主动搭讪。你以为是艳遇，结果回到酒店后，门突然被踹开，几个彪形大汉冲进来索要"精神损失费"...',
            condition: (s) => s.relationship === 'single' && s.wealth > 30000 && s.turn > 8,
            weight: 3,
            effects: { wealth: [-25000, -8000], mood: [-25, -18], energy: [-15, -10] },
            type: 'negative'
        },
        {
            id: 'blind_date_disaster',
            title: '😅 尴尬的相亲！',
            desc: '你妈逼你去相亲，对方一听你是做AI的，立刻问："那你能不能帮我做个App？要像抖音那样的。" 你微笑着喝完了咖啡，然后落荒而逃...',
            condition: (s) => s.relationship === 'single' && s.turn > 12,
            weight: 5,
            effects: { mood: [-8, -3], energy: [-5, -2] },
            type: 'negative'
        },
        {
            id: 'relationship_upgrade',
            title: '💑 感情升温，确定关系！',
            desc: '经过一段时间的相处，你们决定正式确立恋爱关系。TA很理解你加班的辛苦，还会给你送夜宵。你觉得自己是世界上最幸福的程序员！',
            condition: (s) => s.relationship === 'dating' && s.turn > 8 && s.mood > 35,
            weight: 5,
            effects: { mood: [15, 22], energy: [5, 10] },
            type: 'positive'
        },
        {
            id: 'propose_success',
            title: '💍 求婚成功！',
            desc: '你精心策划了一场浪漫的求婚——在你们第一次约会的餐厅，你单膝跪地掏出了戒指。TA热泪盈眶地说了"我愿意"！朋友圈被祝福刷屏！',
            condition: (s) => s.relationship === 'dating' && s.turn > 16 && s.wealth > 50000 && !s.milestones?.married,
            weight: 3,
            effects: { mood: [20, 30], energy: [10, 15], wealth: [-20000, -10000] },
            type: 'positive',
            flag: 'married',
            autoAction: 'get_married'
        },
        {
            id: 'long_distance_struggle',
            title: '💔 异地恋的煎熬！',
            desc: '因为工作调动/出差，你和另一半开始了异地恋。每天只能视频聊天，节假日才能见面。你开始怀疑这段感情能不能撑下去...',
            condition: (s) => s.relationship === 'dating' && s.turn > 10,
            weight: 4,
            effects: { mood: [-15, -10], energy: [-8, -5] },
            type: 'negative'
        },
        {
            id: 'partner_jealous',
            title: '😤 另一半吃醋了！',
            desc: '你和一位异性同事频繁讨论论文到深夜，你的另一半看到了聊天记录，大发雷霆。你解释说"我们真的只是在讨论Transformer的attention机制"，但TA不信...',
            condition: (s) => (s.relationship === 'dating' || s.milestones?.married) && s.papers > 3,
            weight: 4,
            effects: { mood: [-12, -8], energy: [-5, -3] },
            type: 'negative'
        },
        {
            id: 'divorce_crisis',
            title: '⚡ 婚姻危机！',
            desc: '你连续几个月996加班，另一半终于爆发了："你到底是嫁给了AI还是嫁给了我？！" 你们爆发了一场激烈的争吵，TA摔门而去...',
            condition: (s) => s.milestones?.married && s.energy < 35 && s.mood < 40,
            weight: 3,
            effects: {},
            type: 'special',
            choices: [
                { text: '💑 痛改前非，多陪家人', hint: '修复关系，心情大增但研究/工程下降', action: 'save_marriage' },
                { text: '💻 我选择AI（离婚）', hint: '全力投入工作，但心情暴跌', action: 'choose_divorce' }
            ]
        },
        {
            id: 'couple_vacation',
            title: '🏖️ 甜蜜二人世界！',
            desc: '你和另一半请了年假去马尔代夫度假，在沙滩上躺了一周，什么代码也没写。回来后觉得世界都美好了！',
            condition: (s) => (s.relationship === 'dating' || s.milestones?.married) && s.wealth > 20000,
            weight: 4,
            effects: { mood: [18, 25], energy: [15, 20], wealth: [-12000, -6000] },
            type: 'positive'
        },
        {
            id: 'online_catfish',
            title: '🎣 网恋翻车！',
            desc: '你在网上认识了一个"清纯学妹"，聊了一个月感觉很投缘。结果第一次见面发现对方是个40岁油腻大叔在用AI换脸... 你对AI的力量有了新的认知。',
            condition: (s) => s.relationship === 'single' && s.turn > 6,
            weight: 3,
            effects: { mood: [-15, -8], research: [1, 3] },
            type: 'negative'
        },
        {
            id: 'gold_digger',
            title: '💸 遇到拜金对象！',
            desc: '你交往的对象在得知你的收入后，开始频繁要求买奢侈品、出国旅游。你的支付宝账单像坐了火箭。朋友们纷纷提醒你"小心点"...',
            condition: (s) => s.relationship === 'dating' && s.wealth > 80000,
            weight: 3,
            effects: { wealth: [-20000, -8000], mood: [-12, -5] },
            type: 'negative'
        },
        {
            id: 'breakup_dating',
            title: '💔 和平分手',
            desc: '经过深思熟虑，你们决定和平分手。"我们都是好人，只是不适合。"你发了一条文艺的朋友圈，然后默默删掉了所有合照...',
            condition: (s) => s.relationship === 'dating' && s.mood < 40 && s.turn > 12,
            weight: 3,
            effects: { mood: [-18, -12], energy: [-10, -5] },
            type: 'negative',
            autoAction: 'break_up'
        },

        // ============================================
        // ===== 发展多元性事件 =====
        // ============================================
        {
            id: 'give_talk_viral',
            title: '🎙️ Talk火遍全网！',
            desc: '你在一次技术分享会上的演讲视频被上传到B站/YouTube，播放量突破50万！弹幕疯狂刷"大佬带带我"，你收获了一大波忠实粉丝！',
            condition: (s) => s.reputation > 25 && s.papers > 2,
            weight: 4,
            effects: { reputation: [12, 20], mood: [10, 15], network: [8, 15] },
            type: 'positive',
            autoAction: 'gain_fans'
        },
        {
            id: 'fan_collab_paper',
            title: '📝 粉丝求合作写论文！',
            desc: '一位在你Talk后成为迷弟/迷妹的优秀研究者主动找你合作。TA有一个非常棒的idea，和你的研究方向完美互补。你们决定一起写一篇论文！',
            condition: (s) => s.fans > 0 && s.papers > 3 && s.research > 35,
            weight: 4,
            effects: {},
            type: 'positive',
            autoAction: 'fan_paper_collab'
        },
        {
            id: 'fan_collab_opensource',
            title: '💻 粉丝加入开源项目！',
            desc: '你的一群忠实粉丝主动要求成为你开源项目的contributor。他们组建了一个小型社区，开始帮你修bug、加feature。开源的力量让你感动不已！',
            condition: (s) => s.fans > 0 && s.stars > 200,
            weight: 4,
            effects: { stars: [200, 800], engineering: [3, 6], mood: [8, 12] },
            type: 'positive'
        },
        {
            id: 'a16z_investment',
            title: '💰 a16z要投你！',
            desc: 'Andreessen Horowitz (a16z) 的合伙人在Twitter上看到了你的项目，主动DM你约了一个pitch meeting。他们对你的AI产品非常感兴趣，愿意领投Pre-Seed轮！',
            condition: (s) => s.products > 0 && s.reputation > 35 && s.stars > 300 && !s.investmentRound,
            weight: 2,
            effects: {},
            type: 'special',
            choices: [
                { text: '🤝 接受投资，all in创业', hint: '获得大笔融资，转型创业路线', action: 'accept_a16z' },
                { text: '🙅 婉拒，我还没准备好', hint: '保持自由，但错过融资机会', action: 'reject_a16z' }
            ]
        },
        {
            id: 'sequoia_investment',
            title: '💎 红杉资本看上你了！',
            desc: '红杉资本(Sequoia)的投资经理在一次Demo Day上被你的产品惊艳到了。他们想领投你的A轮融资，估值比你想象的高得多！',
            condition: (s) => s.investmentRound === 'pre-seed' && s.products > 0 && s.reputation > 45,
            weight: 2,
            effects: {},
            type: 'special',
            choices: [
                { text: '🚀 接受A轮，加速扩张', hint: '获得更大笔融资，公司估值飙升', action: 'accept_series_a' },
                { text: '🐢 暂缓融资，先把产品做好', hint: '保持股权，慢慢发展', action: 'reject_series_a' }
            ]
        },
        {
            id: 'podcast_invite',
            title: '🎧 播客访谈邀请！',
            desc: '一档热门科技播客邀请你做嘉宾，聊聊你的AI研究和创业经历。节目播出后反响热烈，很多听众表示"被你的故事激励了"。',
            condition: (s) => s.reputation > 30 && s.turn > 8,
            weight: 5,
            effects: { reputation: [8, 15], network: [5, 10], mood: [5, 8] },
            type: 'positive',
            autoAction: 'gain_fans_small'
        },
        {
            id: 'twitter_thread_viral',
            title: '🐦 推特长文爆了！',
            desc: '你写了一个关于AI技术趋势的Twitter/X thread，意外获得了10万+的浏览量。各路大佬纷纷转发评论，你的follower一夜暴涨5000+！',
            condition: (s) => s.reputation > 20 && s.research > 30,
            weight: 5,
            effects: { reputation: [10, 18], network: [8, 12], mood: [8, 12] },
            type: 'positive',
            autoAction: 'gain_fans'
        },
        {
            id: 'mentor_junior',
            title: '👨‍🏫 带出了一个明星学生！',
            desc: '你指导的一位junior（也是你的粉丝），在你的帮助下发了一篇顶会一作论文。TA在致谢里把你放在第一位，还在Twitter上公开感谢你。你感到非常欣慰。',
            condition: (s) => s.fans > 0 && s.papers > 5 && s.reputation > 35,
            weight: 3,
            effects: { reputation: [10, 15], mood: [12, 18], papers: [1, 1], network: [5, 8] },
            type: 'positive'
        },
        {
            id: 'tech_meetup_organizer',
            title: '🎪 你组织了一场技术Meetup！',
            desc: '你组织了一场线下AI技术Meetup，没想到报名人数远超预期，场地都坐不下了！你的演讲结束后，一群人排着队想加你微信/LinkedIn。',
            condition: (s) => s.reputation > 25 && s.network > 25,
            weight: 4,
            effects: { network: [10, 18], reputation: [5, 10], mood: [8, 12] },
            type: 'positive',
            autoAction: 'gain_fans'
        },
        {
            id: 'vc_pitch_fail',
            title: '😓 融资路演被怼惨！',
            desc: '你自信满满地去给VC做pitch，结果被投资人连环追问："你的壁垒在哪？""OpenAI做了怎么办？""你的ARR多少？" 你被问得哑口无言...',
            condition: (s) => s.products > 0 && DATA.careers[s.career].path === 'startup',
            weight: 4,
            effects: { mood: [-15, -10], energy: [-8, -5] },
            type: 'negative'
        },
        {
            id: 'open_source_collab_invite',
            title: '🤝 知名开发者邀请合作！',
            desc: '一位GitHub上有10万follower的知名开发者看到了你的项目，主动提PR并想成为co-maintainer。你们一拍即合，项目影响力直线上升！',
            condition: (s) => s.stars > 500,
            weight: 3,
            effects: { stars: [500, 2000], reputation: [8, 15], engineering: [3, 6], network: [5, 10] },
            type: 'positive'
        },
        {
            id: 'industry_talk_invite',
            title: '🎤 受邀做Industry Talk！',
            desc: '一家知名AI公司邀请你做一场Internal Tech Talk。你准备了精彩的演讲，现场反响热烈，好几位engineer会后来加你的LinkedIn。',
            condition: (s) => s.reputation > 20 && (s.papers > 2 || s.products > 0),
            weight: 5,
            effects: { network: [8, 12], reputation: [5, 8], mood: [5, 8] },
            type: 'positive',
            autoAction: 'gain_fans_small'
        },
        {
            id: 'startup_acquihire',
            title: '🏢 大厂要Acqui-hire你的团队！',
            desc: '一家大型科技公司想通过收购你的小团队来获取你们的技术和人才。给出的条件是：全员高级职位 + 一笔可观的收购费。',
            condition: (s) => DATA.careers[s.career].path === 'startup' && s.reputation > 40 && s.engineering > 40,
            weight: 2,
            effects: {},
            type: 'special',
            choices: [
                { text: '💰 接受Acqui-hire', hint: '获得一大笔钱+大厂高级职位', action: 'accept_acquihire' },
                { text: '🚀 拒绝，继续独立发展', hint: '保持独立，继续创业之路', action: 'reject_acquihire' }
            ]
        },
        {
            id: 'write_book',
            title: '📖 出版社邀你写书！',
            desc: '一家知名出版社的编辑联系你，希望你写一本关于AI技术的书。虽然写书很累，但这是扩大影响力的好机会。',
            condition: (s) => s.reputation > 40 && s.papers > 8,
            weight: 3,
            effects: {},
            type: 'special',
            choices: [
                { text: '📖 接受，写一本传世之作', hint: '声望大增+版税收入，但消耗大量精力', action: 'write_book_yes' },
                { text: '🙅 算了，我的时间更值钱', hint: '保持研究效率', action: 'write_book_no' }
            ]
        }
    ],

    // 里程碑事件
    milestones: [
        { condition: (s) => s.papers >= 1 && !s.milestones?.papers_1, title: '🎉 第一篇论文发表！', desc: '恭喜你发表了人生中第一篇论文！虽然可能只是个小Workshop，但每个大佬都是这样开始的。', effects: { mood: [15, 15], reputation: [5, 5] }, flag: 'papers_1' },
        { condition: (s) => s.papers >= 10 && !s.milestones?.papers_10, title: '📚 论文达到10篇！', desc: '你已经发表了10篇论文，在学术圈有了一定的知名度。', effects: { reputation: [15, 15], mood: [10, 10] }, flag: 'papers_10' },
        { condition: (s) => s.papers >= 30 && !s.milestones?.papers_30, title: '📖 论文达到30篇！', desc: '30篇论文！你已经是领域内的重要研究者了。', effects: { reputation: [20, 20], mood: [12, 12] }, flag: 'papers_30' },
        { condition: (s) => s.stars >= 1000 && !s.milestones?.stars_1k, title: '⭐ GitHub Stars破千！', desc: '你的开源项目Star数突破1000！这意味着有上千人认可你的工作。', effects: { reputation: [10, 10], mood: [10, 10] }, flag: 'stars_1k' },
        { condition: (s) => s.stars >= 10000 && !s.milestones?.stars_10k, title: '🌟 GitHub Stars破万！', desc: '10000 Stars！你已经是开源社区的知名贡献者了！', effects: { reputation: [25, 25], wealth: [20000, 20000], mood: [15, 15] }, flag: 'stars_10k' },
        { condition: (s) => s.products >= 1 && !s.milestones?.first_product, title: '🚀 第一个产品上线！', desc: '你的第一个AI产品正式上线了！虽然用户还不多，但这是一个伟大的开始。', effects: { mood: [15, 15], engineering: [5, 5] }, flag: 'first_product' },
        { condition: (s) => s.products >= 3 && !s.milestones?.products_3, title: '🎯 产品矩阵形成！', desc: '你已经开发了3个AI产品，初步形成了产品矩阵！', effects: { reputation: [10, 10], engineering: [5, 5] }, flag: 'products_3' },
        { condition: (s) => s.products >= 5 && !s.milestones?.products_5, title: '🏭 产品线成熟！', desc: '5个产品！你已经是一个成熟的AI产品开发者了。', effects: { reputation: [15, 15], wealth: [10000, 10000] }, flag: 'products_5' },
        { condition: (s) => s.wealth >= 1000000 && !s.milestones?.millionaire, title: '💰 百万美元！', desc: '你的总财富突破了100万美元！距离500万的退休目标还有一段路要走，但你已经超越了大多数人。', effects: { mood: [20, 20] }, flag: 'millionaire' },
        { condition: (s) => s.wealth >= 2500000 && !s.milestones?.halfway, title: '💎 250万美元！', desc: '你已经完成了退休目标的一半！继续加油！', effects: { mood: [15, 15] }, flag: 'halfway' },
        { condition: (s) => s.hindex >= 20 && !s.milestones?.hindex_20, title: '📊 H-Index达到20！', desc: '你的H-Index达到了20，在学术圈算是相当不错的水平了。', effects: { reputation: [15, 15] }, flag: 'hindex_20' }
    ]
};

// ==================== 论文名称生成器 ====================
const PAPER_NAME_PARTS = {
    prefix: ['Efficient', 'Scalable', 'Unified', 'Adaptive', 'Progressive', 'Dynamic', 'Robust',
             'Self-Supervised', 'Zero-Shot', 'Few-Shot', 'Multi-Modal', 'Hierarchical', 'Real-Time',
             'End-to-End', 'Generalizable', 'Lightweight', 'Cross-Domain', 'Distributed', 'Federated',
             'Attention-Based', 'Contrastive', 'Diffusion-Based', 'Flow-Based', 'Graph-Based'],
    middle: ['Transformer', 'Diffusion Model', 'Neural Network', 'Representation Learning',
             'Foundation Model', 'Language Model', 'Vision Model', 'World Model', 'Agent',
             'Reinforcement Learning', 'Generative Model', 'Retrieval System', 'Alignment',
             'Reasoning Framework', 'Embodied System', 'Multimodal Architecture', 'Token Prediction',
             'Mixture of Experts', 'State Space Model', 'Neural Architecture'],
    suffix: ['for Visual Understanding', 'with Human Feedback', 'via Chain-of-Thought',
             'in Open-World Environments', 'for Autonomous Agents', 'at Scale',
             'with Minimal Supervision', 'for 3D Generation', 'for Code Generation',
             'for Scientific Discovery', 'through Self-Play', 'for Embodied AI',
             'via Knowledge Distillation', 'with Long-Context', 'for Video Generation',
             'in Low-Resource Settings', 'for Multi-Task Learning', 'via Preference Optimization']
};

function generatePaperName() {
    return `${pickRandom(PAPER_NAME_PARTS.prefix)} ${pickRandom(PAPER_NAME_PARTS.middle)} ${pickRandom(PAPER_NAME_PARTS.suffix)}`;
}

// ==================== 产品名称生成器 ====================
const PRODUCT_NAME_PARTS = {
    prefix: ['AI', 'Smart', 'Deep', 'Neural', 'Auto', 'Hyper', 'Meta', 'Omni', 'Turbo', 'Quantum',
             'Zen', 'Neo', 'Flux', 'Nova', 'Apex', 'Arc', 'Vox', 'Dex', 'Syn', 'Lux'],
    suffix: ['GPT', 'Mind', 'Flow', 'Lab', 'Lens', 'Canvas', 'Studio', 'Copilot', 'Agent',
             'Spark', 'Hub', 'Space', 'Cloud', 'Forge', 'Core', 'Wave', 'Pulse', 'Link',
             'Craft', 'Vision', 'Think', 'Bot', 'Desk', 'Verse', 'Search', 'Write', 'Code']
};

function generateProductName() {
    return `${pickRandom(PRODUCT_NAME_PARTS.prefix)}${pickRandom(PRODUCT_NAME_PARTS.suffix)}`;
}

// ==================== 游戏状态 ====================
let state = {};

function initState() {
    return {
        name: '小明',
        school: null,
        schoolData: null,  // 存储随机抽到的院校信息
        direction: null,
        career: null,
        turn: 0,
        maxTurns: 120,
        
        research: 15,
        engineering: 15,
        network: 8,
        reputation: 2,
        energy: 70,
        mood: 60,
        
        papers: 0,
        stars: 0,
        products: 0,
        hindex: 0,
        wealth: 0,
        
        quarterlyIncome: 0,
        milestones: {},
        globalEffects: {},
        eventQueue: [],
        gameOver: false,
        productIncome: 0,
        openSourceIncome: 0,
        startupEquity: 0,
        
        // 详细记录
        paperList: [],     // 发表的论文列表 [{name, venue, quality, turn}]
        productList: [],   // 产品列表 [{name, turn, income}]
        fans: 0,           // 粉丝/迷弟迷妹数
        talkCount: 0,      // talk次数
        collabCount: 0,    // 合作次数
        relationship: 'single', // single/dating/married/divorced
        investmentRound: null   // 融资轮次
    };
}

// ==================== 工具函数 ====================
function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
}

function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// 根据方向和论文质量返回会议名称
function getVenueName(direction, quality) {
    const venues = VENUES[direction];
    if (!venues) return '某会议';
    switch(quality) {
        case 'top': return pickRandom(venues.top);
        case 'good': return pickRandom(venues.good);
        case 'mid': return pickRandom(venues.mid);
        case 'journal': return pickRandom(venues.journal);
        default: return pickRandom(venues.good);
    }
}

// ==================== 游戏引擎 ====================
let currentRoll = null; // 当前抽签结果

const Game = {
    randomRoll() {
        const uni = pickRandom(UNIVERSITIES);
        const stats = generateUniversityStats(uni);
        const name = generateRandomName();

        currentRoll = { name, university: stats };

        // 更新UI显示
        const card = document.getElementById('roll-result-card');
        card.style.display = '';
        card.classList.add('rolling');
        setTimeout(() => card.classList.remove('rolling'), 500);

        document.getElementById('roll-name').textContent = name;
        document.getElementById('roll-school').textContent = `${stats.flag} ${stats.name}`;
        document.getElementById('roll-region').textContent = `${stats.region} · Tier ${stats.tier}`;
        document.getElementById('roll-research').textContent = stats.research;
        document.getElementById('roll-engineering').textContent = stats.engineering;
        document.getElementById('roll-reputation').textContent = stats.reputation;
        document.getElementById('roll-network').textContent = stats.network;

        // 按tier显示不同颜色
        const colorMap = { S: '#fbbf24', A: '#8b5cf6', B: '#3b82f6', C: '#6b7280' };
        document.getElementById('roll-region').style.color = colorMap[stats.tier] || 'var(--text-muted)';

        // 更新按钮文字
        document.getElementById('roll-btn').innerHTML = '🎲 重新抽签';
        document.getElementById('roll-hint').textContent = '不满意？再抽一次！';
    },

    startGame() {
        if (!currentRoll) {
            alert('请先点击"随机抽签"生成你的角色！');
            return;
        }
        const direction = UI.selectedCards.direction;
        const career = UI.selectedCards.career;

        if (!direction || !career) {
            alert('请选择研究方向和起始职业！');
            return;
        }

        const { name, university } = currentRoll;

        state = initState();
        state.name = name;
        state.school = university.name;
        state.schoolData = university;
        state.direction = direction;
        state.career = career;

        // 院校只影响: 研究、工程、声望、人脉
        state.research = university.research;
        state.engineering = university.engineering;
        state.reputation = university.reputation;
        state.network = university.network;
        // 精力和心情使用固定默认值
        state.energy = 70;
        state.mood = 60;

        const careerData = DATA.careers[career];
        state.research += careerData.researchBonus;
        state.engineering += careerData.engineeringBonus;
        state.quarterlyIncome = Math.floor(careerData.salary / 4);

        if (career === 'startup_member') {
            state.startupEquity = 50000;
        }

        state.turn = 1;

        UI.showScreen('screen-game');
        UI.updateAll();
        UI.addLog('游戏开始', `${name}，${university.flag} ${university.name}毕业（${university.region}），主攻${DATA.directions[direction].name}，开始了TA的AI人生！`, 'info');
        UI.addLog('当前职位', `${DATA.careers[career].name}，季度收入 $${state.quarterlyIncome.toLocaleString()}`, 'info');
    },

    // 执行行动
    doAction(actionId) {
        if (state.gameOver) return;

        const action = DATA.actions.find(a => a.id === actionId);
        if (!action) return;

        // 检查精力
        if (action.energyCost > 0 && state.energy < action.energyCost) {
            UI.showModal('😵', '精力不足！', '你太累了，需要先休息一下恢复精力。', []);
            return;
        }

        // 检查金钱（休息等需要花钱的行动）
        if (action.moneyCost > 0 && state.wealth < action.moneyCost) {
            UI.showModal('💸', '钱不够！', `这个行动需要 $${action.moneyCost.toLocaleString()}，但你的余额不足。穷，是原罪。`, []);
            return;
        }

        // 消耗精力和心情
        state.energy = clamp(state.energy - action.energyCost, 0, 100);
        state.mood = clamp(state.mood - action.moodCost, 0, 100);

        // 消耗金钱
        if (action.moneyCost > 0) {
            state.wealth -= action.moneyCost;
        }

        // 执行行动效果
        let result = this.processAction(actionId);

        // 加上季度工资
        const salaryIncome = state.quarterlyIncome;
        state.wealth += salaryIncome;

        // 加上持续性收入
        state.wealth += state.productIncome;
        state.wealth += state.openSourceIncome;

        // 自然恢复
        state.energy = clamp(state.energy + 5, 0, 100);
        
        // 低心情/精力惩罚
        if (state.mood < 20) {
            state.energy = clamp(state.energy - 5, 0, 100);
        }
        if (state.energy < 20) {
            state.mood = clamp(state.mood - 3, 0, 100);
        }

        // 记录日志
        const year = Math.ceil(state.turn / 4);
        const quarter = ((state.turn - 1) % 4) + 1;
        UI.addLog(`第${year}年 Q${quarter}`, result.message, result.type);
        
        if (salaryIncome > 0) {
            UI.addLog('💵 收入', `工资 +$${salaryIncome.toLocaleString()}${state.productIncome > 0 ? ` · 产品收入 +$${state.productIncome.toLocaleString()}` : ''}${state.openSourceIncome > 0 ? ` · 开源赞助 +$${state.openSourceIncome.toLocaleString()}` : ''}`, 'info');
        }

        // 推进回合
        state.turn++;

        // 更新UI
        UI.updateAll();

        // 检查里程碑
        this.checkMilestones();

        // 每8回合(2年)自动检查一次晋升机会（如果没有通过事件晋升的话）
        if (state.turn % 8 === 0) {
            this.autoPromotionCheck();
        }

        // 触发随机事件
        this.triggerRandomEvents();

        // 检查游戏结束
        this.checkGameEnd();
    },

    processAction(actionId) {
        const dir = DATA.directions[state.direction];
        let msg = '';
        let type = 'info';

        switch (actionId) {
            case 'write_paper': {
                const skill = state.research;
                const luck = Math.random();
                const threshold = 0.2 + (skill / 350); // 更难一些
                const bonus = dir.paperBonus;
                const paperTitle = generatePaperName();
                
                if (luck < threshold * bonus * 0.4) {
                    // 顶会Oral/顶刊级别
                    const venue = getVenueName(state.direction, 'top');
                    state.papers++;
                    state.paperList.push({ name: paperTitle, venue, quality: 'top', turn: state.turn });
                    state.hindex = Math.floor(Math.sqrt(state.papers * 3));
                    state.reputation += randInt(8, 15);
                    state.research += randInt(3, 6);
                    const paperBonus = randInt(5000, 15000);
                    state.wealth += paperBonus;
                    msg = `🎉 第${state.papers}篇论文 "<b>${paperTitle}</b>" 被 <b>${venue}</b> 接收！顶级成果！声望大涨，奖金 +$${paperBonus.toLocaleString()}`;
                    type = 'positive';
                } else if (luck < threshold * bonus) {
                    // 普通顶会
                    const venue = getVenueName(state.direction, 'good');
                    state.papers++;
                    state.paperList.push({ name: paperTitle, venue, quality: 'good', turn: state.turn });
                    state.hindex = Math.floor(Math.sqrt(state.papers * 2.5));
                    state.reputation += randInt(5, 10);
                    state.research += randInt(2, 4);
                    const paperBonus = randInt(2000, 6000);
                    state.wealth += paperBonus;
                    msg = `📄 第${state.papers}篇论文 "<b>${paperTitle}</b>" 被 <b>${venue}</b> 接收！不错的成果，奖金 +$${paperBonus.toLocaleString()}`;
                    type = 'positive';
                } else if (luck < threshold * bonus + 0.2) {
                    // 中等会议
                    const venue = getVenueName(state.direction, 'mid');
                    state.papers++;
                    state.paperList.push({ name: paperTitle, venue, quality: 'mid', turn: state.turn });
                    state.hindex = Math.floor(Math.sqrt(state.papers * 1.5));
                    state.reputation += randInt(2, 5);
                    state.research += randInt(1, 3);
                    msg = `📋 第${state.papers}篇论文 "<b>${paperTitle}</b>" 被 <b>${venue}</b> 接收。虽然不是顶会，但也是一种积累。`;
                    type = 'info';
                } else {
                    // 被拒
                    state.research += randInt(1, 2);
                    const rejectReasons = [
                        'Reviewer说"Lack of novelty"',
                        'Reviewer说"Writing needs significant improvement"',
                        'Reviewer说"Experiments are not convincing enough"',
                        'Reviewer说"The comparison with baselines is unfair"',
                        'Reviewer说"This is incremental work"',
                        '一个Reviewer给了Strong Accept但另外两个给了Strong Reject'
                    ];
                    msg = `😢 论文 "<b>${paperTitle}</b>" 被拒了... ${pickRandom(rejectReasons)}。但在研究过程中你学到了一些东西。`;
                    type = 'negative';
                }
                break;
            }

            case 'open_source': {
                const skill = state.engineering;
                const luck = Math.random();
                const newStars = Math.floor((skill * luck * 4) + randInt(5, 30));
                state.stars += newStars;
                state.engineering += randInt(2, 4);
                state.reputation += randInt(1, 4);
                
                // 开源赞助收入增长
                if (state.stars > 500) {
                    state.openSourceIncome = Math.floor(state.stars * 0.4);
                }
                
                msg = `💻 开源贡献！获得 ${newStars} Stars，总计 ${state.stars.toLocaleString()} Stars`;
                type = 'positive';
                break;
            }

            case 'build_product': {
                const skill = (state.engineering + state.research) / 2;
                const luck = Math.random();
                const bonus = dir.productBonus;
                const prodName = generateProductName();
                
                if (luck < 0.12 * bonus && state.products > 0) {
                    // 现有产品大爆发
                    const latestProd = state.productList.length > 0 ? state.productList[state.productList.length - 1].name : prodName;
                    const income = randInt(20000, 100000);
                    state.wealth += income;
                    state.productIncome += randInt(5000, 20000);
                    state.reputation += randInt(8, 18);
                    msg = `🚀 你的产品 "<b>${latestProd}</b>" 大获成功！收入 +$${income.toLocaleString()}，持续收入增加！`;
                    type = 'positive';
                } else if (luck < 0.45 * bonus) {
                    // 新产品上线或有进展
                    state.products++;
                    state.productList.push({ name: prodName, turn: state.turn, income: 0 });
                    const income = randInt(3000, 25000);
                    state.wealth += income;
                    state.productIncome += randInt(500, 3000);
                    state.engineering += randInt(2, 5);
                    msg = `📦 你的第${state.products}个产品 "<b>${prodName}</b>" 上线了！收入 +$${income.toLocaleString()}`;
                    type = 'positive';
                } else {
                    // 产品进展缓慢
                    state.engineering += randInt(1, 3);
                    msg = '🔨 产品开发中，进展比预期慢，但在积累经验。';
                    type = 'info';
                }
                break;
            }

            case 'network': {
                const gain = randInt(5, 12);
                state.network += gain;
                state.reputation += randInt(1, 4);
                state.mood += randInt(3, 8);
                msg = `🤝 参加了行业活动，人脉 +${gain}，认识了不少有意思的人！（花费 $2,000）`;
                type = 'positive';
                break;
            }

            case 'study': {
                const resGain = randInt(3, 7);
                const engGain = randInt(3, 7);
                state.research += resGain;
                state.engineering += engGain;
                msg = `📖 学习了新知识！研究 +${resGain}，工程 +${engGain}`;
                type = 'info';
                break;
            }

            case 'side_project': {
                const skill = Math.max(state.research, state.engineering);
                const income = Math.floor(skill * randInt(20, 60) + state.reputation * randInt(8, 25));
                state.wealth += income;
                state.engineering += randInt(1, 3);
                msg = `💰 做了一些咨询/外包工作，收入 +$${income.toLocaleString()}`;
                type = 'positive';
                break;
            }

            case 'rest': {
                state.energy = clamp(state.energy + 40, 0, 100);
                state.mood = clamp(state.mood + 25, 0, 100);
                msg = '😴 去旅游/度假休息了一个季度，精力和心情都恢复了不少！（花费 $5,000）';
                type = 'positive';
                break;
            }

            case 'job_hop': {
                this.tryPromotion();
                msg = `🔄 你积极寻找新机会...`;
                type = 'info';
                return { message: msg, type }; // 晋升会有自己的日志
            }
        }

        // Cap stats
        state.research = clamp(state.research, 0, 100);
        state.engineering = clamp(state.engineering, 0, 100);
        state.network = clamp(state.network, 0, 100);
        state.reputation = clamp(state.reputation, 0, 100);

        return { message: msg, type };
    },

    tryPromotion() {
        const career = DATA.careers[state.career];
        const path = career.path;
        const pathCareers = DATA.promotions[path];
        const currentIndex = pathCareers.indexOf(state.career);

        if (currentIndex >= pathCareers.length - 1) {
            UI.addLog('跳槽', '你已经到达了当前路径的顶峰！考虑转换赛道？', 'info');
            return;
        }

        // 晋升概率基于属性
        const nextCareer = pathCareers[currentIndex + 1];
        let promotionChance = 0.25;
        
        if (path === 'academic') {
            promotionChance += state.research / 250 + state.reputation / 250 + state.papers / 60;
        } else if (path === 'industry') {
            promotionChance += state.engineering / 250 + state.research / 350 + state.reputation / 250;
        } else {
            promotionChance += state.engineering / 250 + state.network / 250 + state.reputation / 250;
        }

        promotionChance += state.network / 350;

        if (Math.random() < promotionChance) {
            state.career = nextCareer;
            const newCareer = DATA.careers[nextCareer];
            state.quarterlyIncome = Math.floor(newCareer.salary / 4);
            
            if (path === 'startup') {
                state.startupEquity += randInt(50000, 200000);
            }

            UI.addLog('🎊 晋升', `恭喜！你成功晋升为 ${newCareer.name}！季度收入: $${state.quarterlyIncome.toLocaleString()}`, 'positive');
            state.mood += 15;
            state.reputation += 5;
        } else {
            UI.addLog('跳槽', '暂时没有找到更好的机会，继续积累吧。', 'negative');
            state.mood -= 5;
        }
    },

    // 强制晋升（用于事件触发的晋升）
    forcePromotion(skipLevels = 1) {
        const career = DATA.careers[state.career];
        const path = career.path;
        const pathCareers = DATA.promotions[path];
        const currentIndex = pathCareers.indexOf(state.career);

        const targetIndex = Math.min(currentIndex + skipLevels, pathCareers.length - 1);
        if (targetIndex <= currentIndex) return;

        const nextCareer = pathCareers[targetIndex];
        state.career = nextCareer;
        const newCareer = DATA.careers[nextCareer];
        state.quarterlyIncome = Math.floor(newCareer.salary / 4);
        
        if (path === 'startup') {
            state.startupEquity += randInt(50000, 200000);
        }

        UI.addLog('🎊 晋升', `恭喜！你晋升为 ${newCareer.name}！季度收入: $${state.quarterlyIncome.toLocaleString()}`, 'positive');
        state.mood += 15;
        state.reputation += 5;
    },

    // 处理自动触发的事件动作
    handleAutoAction(action) {
        switch (action) {
            case 'boss_promote':
            case 'performance_promote':
                this.forcePromotion(1);
                break;
            case 'skip_level_promote':
                this.forcePromotion(2);
                break;
            case 'start_dating':
                if (state.relationship === 'single') {
                    state.relationship = 'dating';
                }
                break;
            case 'get_married':
                state.relationship = 'married';
                break;
            case 'break_up':
                state.relationship = 'single';
                break;
            case 'gain_fans':
                state.fans += randInt(100, 500);
                state.talkCount++;
                break;
            case 'gain_fans_small':
                state.fans += randInt(30, 150);
                state.talkCount++;
                break;
            case 'fan_paper_collab': {
                const venue = getVenueName(state.direction, Math.random() < 0.5 ? 'top' : 'good');
                const paperTitle = generatePaperName();
                state.papers++;
                state.paperList.push({ name: paperTitle, venue, quality: 'collab', turn: state.turn });
                state.hindex = Math.floor(Math.sqrt(state.papers * 2.5));
                state.reputation += randInt(8, 15);
                state.research += randInt(3, 5);
                state.collabCount++;
                UI.addLog('📝 合作论文', `与粉丝合作的论文 "<b>${paperTitle}</b>" 发表在 <b>${venue}</b>！`, 'positive');
                break;
            }
        }
    },

    // 定期自动晋升检查（每2年一次）
    autoPromotionCheck() {
        const career = DATA.careers[state.career];
        const path = career.path;
        const pathCareers = DATA.promotions[path];
        const currentIndex = pathCareers.indexOf(state.career);

        if (currentIndex >= pathCareers.length - 1) return;

        let promotionChance = 0.15; // 基础概率
        
        if (path === 'academic') {
            promotionChance += state.research / 300 + state.reputation / 300 + state.papers / 80;
        } else if (path === 'industry') {
            promotionChance += state.engineering / 300 + state.research / 400 + state.reputation / 300;
        } else {
            promotionChance += state.engineering / 300 + state.network / 300 + state.reputation / 300;
        }

        promotionChance += state.network / 400;

        // 长时间不晋升，概率增加
        const yearsAtLevel = Math.floor(state.turn / 4) - (state.lastPromotionYear || 0);
        if (yearsAtLevel > 3) promotionChance += 0.1;
        if (yearsAtLevel > 5) promotionChance += 0.15;

        if (Math.random() < promotionChance) {
            const nextCareer = pathCareers[currentIndex + 1];
            state.career = nextCareer;
            const newCareer = DATA.careers[nextCareer];
            state.quarterlyIncome = Math.floor(newCareer.salary / 4);
            state.lastPromotionYear = Math.floor(state.turn / 4);
            
            if (path === 'startup') {
                state.startupEquity += randInt(50000, 200000);
            }

            const promotionMsgs = [
                `经过长期的出色表现，你的老板在周会上宣布了你的晋升：${newCareer.name}！`,
                `年底Review结果出来了——你被提名晋升为${newCareer.name}！全组鼓掌！`,
                `HR打电话通知你：恭喜，你的晋升申请通过了！新title: ${newCareer.name}！`,
                `老板把你叫到办公室，递给你一份新的offer letter——你升职了！${newCareer.name}！`
            ];
            
            state.eventQueue.push({
                icon: '🎊',
                title: '🎊 升职了！',
                desc: `${pickRandom(promotionMsgs)} 季度收入: $${state.quarterlyIncome.toLocaleString()}`,
                effects: [
                    { label: '心情', value: '15', positive: true },
                    { label: '声望', value: '5', positive: true }
                ],
                type: 'positive'
            });
            state.mood += 15;
            state.reputation += 5;
            this.processEventQueue();
        }
    },

    switchCareerPath(newCareer) {
        state.career = newCareer;
        const careerData = DATA.careers[newCareer];
        state.quarterlyIncome = Math.floor(careerData.salary / 4);
        UI.addLog('🔄 转型', `你转型成为了 ${careerData.name}！季度收入: $${state.quarterlyIncome.toLocaleString()}`, 'special');
    },

    checkMilestones() {
        for (const milestone of EVENTS.milestones) {
            if (milestone.flag && state.milestones[milestone.flag]) continue;
            if (milestone.condition(state)) {
                if (milestone.flag) state.milestones[milestone.flag] = true;
                const effects = this.applyEffects(milestone.effects);
                state.eventQueue.push({
                    icon: milestone.title.split(' ')[0],
                    title: milestone.title,
                    desc: milestone.desc,
                    effects: effects,
                    type: 'milestone'
                });
            }
        }
        this.processEventQueue();
    },

    triggerRandomEvents() {
        // 每回合40%概率触发随机事件（更高频率使游戏更有趣）
        if (Math.random() > 0.42) return;

        const eligible = EVENTS.random.filter(e => e.condition(state));
        if (eligible.length === 0) return;

        // 加权随机选择
        const totalWeight = eligible.reduce((sum, e) => sum + e.weight, 0);
        let roll = Math.random() * totalWeight;
        let selected = null;

        for (const event of eligible) {
            roll -= event.weight;
            if (roll <= 0) {
                selected = event;
                break;
            }
        }

        if (!selected) return;

        // 处理带flag的事件（一次性事件）
        if (selected.flag) {
            if (state.milestones[selected.flag]) return;
            state.milestones[selected.flag] = true;
        }

        // 处理autoAction
        if (selected.autoAction) {
            this.handleAutoAction(selected.autoAction);
        }

        if (selected.choices) {
            // 选择事件
            state.eventQueue.push({
                icon: selected.title.split(' ')[0],
                title: selected.title,
                desc: selected.desc,
                choices: selected.choices,
                type: selected.type
            });
        } else {
            const effects = this.applyEffects(selected.effects);
            state.eventQueue.push({
                icon: selected.title.split(' ')[0],
                title: selected.title,
                desc: selected.desc,
                effects: effects,
                type: selected.type
            });
        }

        this.processEventQueue();
    },

    applyEffects(effects) {
        const result = [];
        for (const [key, range] of Object.entries(effects)) {
            if (!range || range.length < 2) continue;
            const value = randInt(range[0], range[1]);
            
            switch (key) {
                case 'research': state.research = clamp(state.research + value, 0, 100); break;
                case 'engineering': state.engineering = clamp(state.engineering + value, 0, 100); break;
                case 'network': state.network = clamp(state.network + value, 0, 100); break;
                case 'reputation': state.reputation = clamp(state.reputation + value, 0, 100); break;
                case 'energy': state.energy = clamp(state.energy + value, 0, 100); break;
                case 'mood': state.mood = clamp(state.mood + value, 0, 100); break;
                case 'wealth': state.wealth += value; break;
                case 'papers': state.papers += value; break;
                case 'stars': state.stars += value; break;
                case 'products': state.products += value; break;
            }

            const label = {
                research: '研究', engineering: '工程', network: '人脉',
                reputation: '声望', energy: '精力', mood: '心情',
                wealth: '财富', papers: '论文', stars: 'Stars', products: '产品'
            }[key] || key;

            result.push({
                label,
                value: key === 'wealth' ? `$${Math.abs(value).toLocaleString()}` : Math.abs(value).toString(),
                positive: value >= 0
            });
        }
        return result;
    },

    handleChoice(action) {
        switch (action) {
            case 'shift_direction': {
                const dirs = Object.keys(DATA.directions).filter(d => d !== state.direction);
                const hotDirs = dirs.sort((a, b) => DATA.directions[b].hotness - DATA.directions[a].hotness);
                state.direction = hotDirs[0];
                state.research = clamp(state.research - 10, 0, 100);
                state.reputation += 5;
                UI.addLog('转向', `你转向了${DATA.directions[state.direction].name}方向！研究能力暂时下降，但获得了新的机会。`, 'special');
                break;
            }
            case 'stay_direction': {
                state.research += 5;
                state.mood += 5;
                UI.addLog('坚持', `你选择坚持${DATA.directions[state.direction].name}方向，深耕细作。`, 'info');
                break;
            }
            case 'join_big_company': {
                this.switchCareerPath('senior_engineer');
                state.wealth += randInt(30000, 80000);
                state.mood += 10;
                break;
            }
            case 'reject_offer': {
                state.mood += 5;
                state.reputation += 3;
                UI.addLog('拒绝', '你婉拒了大厂的offer，继续走自己的路。', 'info');
                break;
            }
            case 'join_startup': {
                this.switchCareerPath('startup_lead');
                state.startupEquity = randInt(100000, 500000);
                state.mood += 10;
                break;
            }
            case 'reject_startup': {
                state.mood += 5;
                UI.addLog('拒绝', '你选择了稳妥，继续当前的工作。', 'info');
                break;
            }
            case 'join_academic': {
                this.switchCareerPath('asst_prof');
                state.research += 10;
                state.mood += 10;
                break;
            }
            case 'stay_industry': {
                state.mood += 5;
                state.wealth += 10000;
                UI.addLog('留下', '你选择留在业界，继续积累财富。', 'info');
                break;
            }
            case 'sell_project': {
                const sellPrice = randInt(200000, 1000000) + state.reputation * 5000;
                state.wealth += sellPrice;
                state.products = Math.max(0, state.products - 1);
                state.productIncome = Math.floor(state.productIncome * 0.5);
                UI.addLog('💰 卖出', `项目以 $${sellPrice.toLocaleString()} 成交！`, 'positive');
                break;
            }
            case 'keep_project': {
                state.reputation += 10;
                state.productIncome += randInt(5000, 15000);
                UI.addLog('保留', '你决定继续做大项目，产品收入持续增长！', 'positive');
                break;
            }
            case 'life_balance': {
                state.mood += 20;
                state.energy += 10;
                state.research -= 3;
                UI.addLog('平衡', '你开始更注重工作与生活的平衡。', 'positive');
                break;
            }
            case 'all_in_work': {
                state.research += 5;
                state.engineering += 5;
                state.mood -= 10;
                UI.addLog('All-in', '你选择继续全力投入工作！', 'info');
                break;
            }
            case 'crypto_yolo': {
                if (Math.random() < 0.45) {
                    const gain = randInt(30000, 120000);
                    state.wealth += gain;
                    state.mood += 20;
                    UI.addLog('🤑 暴富', `币圈大赚！收入 +$${gain.toLocaleString()}！`, 'positive');
                } else {
                    const loss = randInt(20000, 80000);
                    state.wealth = Math.max(0, state.wealth - loss);
                    state.mood -= 25;
                    UI.addLog('💸 血亏', `币圈暴跌！亏损 -$${loss.toLocaleString()}！韭菜就是你...`, 'negative');
                }
                break;
            }
            case 'crypto_no': {
                state.mood += 3;
                UI.addLog('理智', '你明智地拒绝了炒币的诱惑。专注AI才是正道。', 'info');
                break;
            }
            case 'accept_layoff': {
                const compensation = randInt(30000, 80000);
                state.wealth += compensation;
                // 降级到初级
                const path = DATA.careers[state.career].path;
                if (path === 'industry') {
                    this.switchCareerPath('junior_engineer');
                }
                UI.addLog('裁员', `你接受了N+1赔偿 $${compensation.toLocaleString()}，重新开始找工作。`, 'negative');
                break;
            }
            case 'fight_layoff': {
                if (Math.random() < 0.5) {
                    const compensation = randInt(60000, 150000);
                    state.wealth += compensation;
                    UI.addLog('维权成功', `经过一番周旋，你拿到了 $${compensation.toLocaleString()} 的赔偿！`, 'positive');
                } else {
                    state.energy -= 20;
                    state.mood -= 15;
                    UI.addLog('维权失败', '折腾了很久，最终还是只拿到了标准赔偿。身心俱疲。', 'negative');
                }
                const path = DATA.careers[state.career].path;
                if (path === 'industry') {
                    this.switchCareerPath('junior_engineer');
                }
                break;
            }
            case 'go_overseas': {
                state.quarterlyIncome = Math.floor(state.quarterlyIncome * 1.5);
                state.network += 15;
                state.reputation += 8;
                state.mood -= 10;
                state.energy -= 10;
                UI.addLog('出海', '你踏上了海外之旅！薪资大涨，但远离了熟悉的一切。', 'special');
                break;
            }
            case 'stay_domestic': {
                state.mood += 5;
                state.network += 5;
                UI.addLog('留守', '你决定留在国内发展，深耕本土AI市场。', 'info');
                break;
            }
            case 'accept_teaching': {
                state.network += 12;
                state.reputation += 8;
                state.research -= 5;
                state.mood += 5;
                UI.addLog('教学', '你开始认真教课，虽然研究时间少了，但收获了学生们的喜爱。', 'info');
                break;
            }
            case 'reject_teaching': {
                state.research += 5;
                state.mood -= 3;
                UI.addLog('专注', '你推掉了教学任务，继续专注研究。', 'info');
                break;
            }
            // ===== 晋升相关 =====
            case 'accept_headhunt': {
                this.forcePromotion();
                state.wealth += randInt(30000, 80000); // signing bonus
                state.mood += 10;
                state.energy -= 10;
                UI.addLog('🚀 跳槽', '你跳槽到了竞对公司，升职加薪！签字费到手！', 'positive');
                break;
            }
            case 'counter_offer': {
                if (Math.random() < 0.65) {
                    this.forcePromotion();
                    state.wealth += randInt(15000, 40000);
                    UI.addLog('🎊 谈判成功', '老板慌了，当场给你涨薪+升职！你成功用offer谈判了一波！', 'positive');
                } else {
                    state.mood -= 10;
                    state.wealth += randInt(5000, 15000);
                    UI.addLog('😐 谈判平平', '老板只给了象征性的涨薪，并没有升职。早知道就跳了...', 'negative');
                }
                break;
            }
            case 'join_top_ai_company': {
                this.forcePromotion();
                state.quarterlyIncome = Math.floor(state.quarterlyIncome * 1.8);
                state.wealth += randInt(50000, 150000);
                state.reputation += 15;
                state.mood += 15;
                UI.addLog('🏢 加入顶级AI公司', '你加入了顶级AI公司，薪资翻倍，声望大涨！', 'positive');
                break;
            }
            case 'stay_for_retention': {
                state.wealth += randInt(20000, 60000);
                state.mood += 5;
                state.quarterlyIncome = Math.floor(state.quarterlyIncome * 1.3);
                UI.addLog('🛡️ Retention Package', '老板紧急给你加了retention package，涨薪30%！', 'positive');
                break;
            }
            // ===== 婚恋相关 =====
            case 'save_marriage': {
                state.mood += 25;
                state.energy += 15;
                state.research -= 5;
                state.engineering -= 3;
                UI.addLog('💑 修复关系', '你开始减少加班，多陪家人。关系修复了，但研究进度慢了一些。', 'positive');
                break;
            }
            case 'choose_divorce': {
                state.relationship = 'single';
                state.mood -= 30;
                state.energy -= 10;
                state.research += 5;
                state.wealth -= randInt(30000, 80000);
                UI.addLog('💔 离婚', '你选择了AI。离婚手续办完的那天，你一个人坐在电脑前，不知道是解脱还是失落。', 'negative');
                break;
            }
            // ===== 投资相关 =====
            case 'accept_a16z': {
                const funding = randInt(500000, 2000000);
                state.wealth += funding;
                state.investmentRound = 'pre-seed';
                state.reputation += 15;
                state.mood += 15;
                if (DATA.careers[state.career].path !== 'startup') {
                    this.switchCareerPath('startup_lead');
                }
                state.startupEquity += randInt(200000, 800000);
                UI.addLog('💰 a16z投资', `a16z领投了你的Pre-Seed轮，融资 $${funding.toLocaleString()}！创业之路正式开始！`, 'positive');
                break;
            }
            case 'reject_a16z': {
                state.mood += 3;
                state.reputation += 5;
                UI.addLog('🙅 婉拒投资', '你婉拒了a16z的投资，决定先打磨好产品再说。', 'info');
                break;
            }
            case 'accept_series_a': {
                const funding = randInt(3000000, 10000000);
                state.wealth += Math.floor(funding * 0.1); // 创始人只拿一小部分
                state.investmentRound = 'series-a';
                state.reputation += 20;
                state.mood += 15;
                state.startupEquity += randInt(500000, 2000000);
                UI.addLog('💎 A轮融资', `红杉资本领投A轮，估值飙升！融资 $${funding.toLocaleString()}！`, 'positive');
                break;
            }
            case 'reject_series_a': {
                state.mood += 5;
                UI.addLog('🐢 暂缓融资', '你决定先把产品做到极致再融资。', 'info');
                break;
            }
            case 'accept_acquihire': {
                const acquiPrice = randInt(500000, 2000000);
                state.wealth += acquiPrice;
                this.switchCareerPath('staff_engineer');
                state.reputation += 10;
                UI.addLog('🏢 Acqui-hire', `被大厂收购！获得 $${acquiPrice.toLocaleString()}，转为Staff Engineer！`, 'positive');
                break;
            }
            case 'reject_acquihire': {
                state.mood += 10;
                state.reputation += 5;
                UI.addLog('🚀 独立', '你拒绝了收购，决定继续独立发展。投资人对你的决心很赞赏。', 'positive');
                break;
            }
            case 'write_book_yes': {
                state.reputation += randInt(15, 25);
                state.wealth += randInt(20000, 60000);
                state.energy -= 20;
                state.mood -= 5;
                state.fans += randInt(500, 2000);
                UI.addLog('📖 出书', '你的技术书籍出版了！在豆瓣/Amazon上好评如潮，版税持续到账。', 'positive');
                break;
            }
            case 'write_book_no': {
                state.mood += 3;
                UI.addLog('🙅 拒绝出书', '你礼貌地拒绝了出版社，继续专注于研究。', 'info');
                break;
            }
        }
        UI.updateAll();
    },

    processEventQueue() {
        if (state.eventQueue.length === 0) return;
        const event = state.eventQueue.shift();
        
        if (event.choices) {
            UI.showModal(event.icon, event.title, event.desc, [], event.choices);
        } else {
            UI.showModal(event.icon, event.title, event.desc, event.effects || []);
        }
    },

    checkGameEnd() {
        if (state.wealth >= 5000000) {
            state.gameOver = true;
            setTimeout(() => this.showEnding(true), 500);
        } else if (state.turn > state.maxTurns) {
            state.gameOver = true;
            setTimeout(() => this.showEnding(false), 500);
        }
    },

    showEnding(isWin) {
        const endScreen = document.getElementById('screen-end');
        const icon = document.getElementById('end-icon');
        const title = document.getElementById('end-title');
        const subtitle = document.getElementById('end-subtitle');
        const stats = document.getElementById('end-stats');

        const years = Math.ceil(state.turn / 4);
        const careerName = DATA.careers[state.career].name;

        if (isWin) {
            icon.textContent = '🎉';
            title.textContent = '恭喜，财富自由！';
            title.style.background = 'var(--gradient-gold)';
            title.style.webkitBackgroundClip = 'text';
            title.style.webkitTextFillColor = 'transparent';
            subtitle.textContent = `你在${years}年内积累了超过500万美元，成功实现了财富自由！`;
        } else {
            icon.textContent = '⏰';
            title.textContent = '30年过去了...';
            title.style.background = 'linear-gradient(135deg, #8b95a5, #5a6578)';
            title.style.webkitBackgroundClip = 'text';
            title.style.webkitTextFillColor = 'transparent';
            subtitle.textContent = `你在AI行业奋斗了30年，虽然没达到500万美元的目标，但你的旅程同样精彩。`;
        }

        const relationshipText = state.relationship === 'married' || state.milestones?.married ? '已婚' : 
                                state.relationship === 'dating' ? '恋爱中' : '单身';
        const topPapers = state.paperList ? state.paperList.filter(p => p.quality === 'top').length : 0;
        const fundingText = state.investmentRound === 'series-a' ? 'A轮' : 
                           state.investmentRound === 'pre-seed' ? 'Pre-Seed' : '无';

        stats.innerHTML = `
            <div class="end-stat">
                <div class="end-stat-label">毕业院校</div>
                <div class="end-stat-value" style="font-size:14px">${state.schoolData ? state.schoolData.flag + ' ' + state.school : state.school}</div>
            </div>
            <div class="end-stat">
                <div class="end-stat-label">最终职位</div>
                <div class="end-stat-value">${careerName}</div>
            </div>
            <div class="end-stat">
                <div class="end-stat-label">总财富</div>
                <div class="end-stat-value">$${state.wealth.toLocaleString()}</div>
            </div>
            <div class="end-stat">
                <div class="end-stat-label">发表论文</div>
                <div class="end-stat-value">${state.papers} 篇 (${topPapers}篇顶会)</div>
            </div>
            <div class="end-stat">
                <div class="end-stat-label">产品数量</div>
                <div class="end-stat-value">${state.products} 个</div>
            </div>
            <div class="end-stat">
                <div class="end-stat-label">GitHub Stars</div>
                <div class="end-stat-value">${state.stars.toLocaleString()}</div>
            </div>
            <div class="end-stat">
                <div class="end-stat-label">H-Index</div>
                <div class="end-stat-value">${state.hindex}</div>
            </div>
            <div class="end-stat">
                <div class="end-stat-label">粉丝数</div>
                <div class="end-stat-value">${(state.fans || 0).toLocaleString()}</div>
            </div>
            <div class="end-stat">
                <div class="end-stat-label">感情状态</div>
                <div class="end-stat-value">${relationshipText}${state.milestones?.has_baby ? ' · 有娃' : ''}</div>
            </div>
            <div class="end-stat">
                <div class="end-stat-label">融资情况</div>
                <div class="end-stat-value">${fundingText}</div>
            </div>
            <div class="end-stat">
                <div class="end-stat-label">研究/工程</div>
                <div class="end-stat-value">${state.research}/${state.engineering}</div>
            </div>
            <div class="end-stat">
                <div class="end-stat-label">游戏时长</div>
                <div class="end-stat-value">${years} 年</div>
            </div>
        `;

        UI.showScreen('screen-end');
    }
};

// ==================== UI管理 ====================
const UI = {
    selectedCards: { direction: null, career: null },

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    },

    selectCard(element, group) {
        const container = element.parentElement;
        container.querySelectorAll('.select-card').forEach(c => c.classList.remove('selected'));
        element.classList.add('selected');
        this.selectedCards[group] = element.dataset.value;
    },

    updateAll() {
        // 更新顶部栏
        document.getElementById('display-name').textContent = state.name;
        document.getElementById('display-career').textContent = DATA.careers[state.career]?.name || '';
        
        const year = Math.ceil(state.turn / 4);
        const quarter = ((state.turn - 1) % 4) + 1;
        document.getElementById('display-year').textContent = year;
        document.getElementById('display-quarter').textContent = quarter;
        document.getElementById('display-turn').textContent = state.turn;
        document.getElementById('display-wealth').textContent = state.wealth.toLocaleString();

        // 进度条
        const percent = Math.min((state.wealth / 5000000) * 100, 100);
        document.getElementById('wealth-bar').style.width = percent + '%';
        document.getElementById('wealth-percent').textContent = percent.toFixed(1) + '%';

        // 属性条
        this.updateStat('research', state.research);
        this.updateStat('engineering', state.engineering);
        this.updateStat('network', state.network);
        this.updateStat('reputation', state.reputation);
        this.updateStat('energy', state.energy);
        this.updateStat('mood', state.mood);

        // 额外数据 — 左侧面板
        const careerData = DATA.careers[state.career];
        const careerName = careerData?.name || '—';
        document.getElementById('val-title').textContent = careerName;

        // 公司/单位名称（根据职业路径）
        const pathLabels = { academic: '🏫 高校/研究院', industry: '🏢 大厂', startup: '🚀 创业公司' };
        document.getElementById('val-company').textContent = careerData ? (pathLabels[careerData.path] || '—') : '—';

        document.getElementById('val-papers').textContent = state.papers;
        document.getElementById('val-stars').textContent = state.stars.toLocaleString();
        document.getElementById('val-products').textContent = state.products;
        document.getElementById('val-hindex').textContent = state.hindex;
        
        const totalQuarterIncome = state.quarterlyIncome + state.productIncome + state.openSourceIncome;
        document.getElementById('val-income').textContent = '$' + totalQuarterIncome.toLocaleString();
        document.getElementById('val-product-income').textContent = '$' + state.productIncome.toLocaleString();

        // 渲染行动按钮
        this.renderActions();
    },

    updateStat(name, value) {
        const bar = document.getElementById('bar-' + name);
        const val = document.getElementById('val-' + name);
        if (bar) bar.style.width = clamp(value, 0, 100) + '%';
        if (val) val.textContent = Math.round(clamp(value, 0, 100));
    },

    renderActions() {
        const grid = document.getElementById('actions-grid');
        grid.innerHTML = '';

        for (const action of DATA.actions) {
            const card = document.createElement('div');
            card.className = 'action-card';
            
            const energyDisabled = action.energyCost > 0 && state.energy < action.energyCost;
            const moneyDisabled = action.moneyCost > 0 && state.wealth < action.moneyCost;
            const disabled = energyDisabled || moneyDisabled;
            if (disabled) card.classList.add('disabled');

            let costHtml = '';
            if (action.energyCost > 0) {
                costHtml += `<div class="action-cost">消耗精力: ${action.energyCost}</div>`;
            } else if (action.energyCost < 0) {
                costHtml += `<div class="action-reward">恢复精力: ${Math.abs(action.energyCost)}</div>`;
            }
            if (action.moneyCost > 0) {
                costHtml += `<div class="action-cost">花费: $${action.moneyCost.toLocaleString()}</div>`;
            }

            card.innerHTML = `
                <div class="action-icon">${action.icon}</div>
                <div class="action-name">${action.name}</div>
                <div class="action-desc">${action.desc}</div>
                ${costHtml}
            `;

            card.addEventListener('click', () => {
                if (!disabled && !state.gameOver) {
                    Game.doAction(action.id);
                }
            });

            grid.appendChild(card);
        }
    },

    addLog(time, text, type = '') {
        const log = document.getElementById('log-content');
        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        entry.innerHTML = `
            <span class="log-time">${time}</span>
            <span class="log-text">${text}</span>
        `;
        log.insertBefore(entry, log.firstChild);

        // 限制日志数量
        while (log.children.length > 100) {
            log.removeChild(log.lastChild);
        }
    },

    showModal(icon, title, desc, effects = [], choices = null) {
        const overlay = document.getElementById('modal-overlay');
        document.getElementById('modal-icon').textContent = icon;
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-desc').textContent = desc;

        // 渲染效果标签
        const effectsContainer = document.getElementById('modal-effects');
        effectsContainer.innerHTML = '';
        if (effects && effects.length > 0) {
            for (const eff of effects) {
                const tag = document.createElement('span');
                tag.className = `effect-tag ${eff.positive ? 'positive' : 'negative'}`;
                tag.textContent = `${eff.label} ${eff.positive ? '+' : '-'}${eff.value}`;
                effectsContainer.appendChild(tag);
            }
        }

        // 渲染选择
        const choicesContainer = document.getElementById('modal-choices');
        const btn = document.getElementById('modal-btn');
        choicesContainer.innerHTML = '';

        if (choices && choices.length > 0) {
            btn.style.display = 'none';
            for (const choice of choices) {
                const choiceBtn = document.createElement('button');
                choiceBtn.className = 'choice-btn';
                choiceBtn.innerHTML = `
                    ${choice.text}
                    <span class="choice-hint">${choice.hint}</span>
                `;
                choiceBtn.addEventListener('click', () => {
                    Game.handleChoice(choice.action);
                    this.closeModal();
                });
                choicesContainer.appendChild(choiceBtn);
            }
        } else {
            btn.style.display = '';
        }

        overlay.classList.add('active');
    },

    closeModal() {
        document.getElementById('modal-overlay').classList.remove('active');
        document.getElementById('modal-btn').style.display = '';
        
        // 处理队列中的下一个事件
        setTimeout(() => {
            if (state.eventQueue.length > 0) {
                Game.processEventQueue();
            }
        }, 300);
    }
};

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🤖 AI算法男模拟器已加载');
});
