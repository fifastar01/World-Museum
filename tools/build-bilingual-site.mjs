import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const staticVersion = "20260619-source-restore-v1";

const oldHalls = [
  {
    id: "01",
    slug: "tools",
    file: "01-tools.html",
    title: "身体之外的身体",
    subtitle: "工具、火、材料、机器与智能外包",
    accent: "#0f766e",
    image: "assets/halls/01-tools.png",
    imageAlt: "石器、火塘、陶片、机器部件和芯片组成的暗色博物馆策展桌面",
    timeline: "从石器到芯片，人类先把牙齿、手、肌肉、记忆和判断一点点交给外部器官。",
    thesis: "文明的起点，是人类不断把身体能力外部化。",
    intro: "文明的起点，是人类不断把身体能力外部化。手的能力外包给石器，牙齿外包给刀刃，胃外包给火，皮肤外包给衣服，肌肉外包给发动机，记忆外包给文字，计算外包给芯片，判断外包给 AI。技术不是文明的附属物，技术就是文明的底层器官。",
    units: [
      ["入口", "一只手、一块石头、一枚芯片并置，说明外部牙齿、外部肌肉、外部神经系统。", "这个单元把石器、火和芯片放在同一条线上看：它们都不是单件奇物，而是把身体能力搬到身体之外。现代人每天使用手机、搜索和 AI，本质上仍在延续这条外包能力的长链，也把文明史拉回人的动作。"],
      ["刀刃", "石器不是石头，而是动作程序：材料判断、因果推理、动作序列和用途预期。", "刀刃让手获得新的边界，也让经验能被复制。挑选石料、控制角度、规划用途，已经包含早期工程思维。今天的工具设计、手术器械和软件快捷键，仍然是在把复杂动作压缩成可重复程序。"],
      ["火", "火塘、窑炉、冶炼炉、蒸汽锅炉、发电厂、数据中心是一条连续线。", "火让食物更易消化，也让夜晚、寒冷、陶器、金属和城市能源成为可能。它不是单纯的自然力，而是被管理的能量系统。现代数据中心的散热与供电，仍是火塘问题的技术后代。"],
      ["容器与船", "容器创造储存、计量、运输和发酵；船把河流从障碍变成道路。", "容器让东西可以被保存、分配和延迟使用，船让距离变成通道。没有容器就很难有粮仓、账本和贸易。今天的集装箱、硬盘、云存储，仍然是“把东西装起来并移动”的文明逻辑。"],
      ["材料与机器", "从自然材料到人工材料，从发动机到电机，社会开始围绕机器重排。", "材料革命让人类不再只使用自然给出的形状，而是制造玻璃、青铜、钢铁、塑料和半导体。机器把力量稳定输出，反过来重排工厂、城市和劳动节奏。现代生活就是被材料和机器托举起来的日常。"],
      ["芯片与 AI", "当工具执行动作，机器执行程序，AI 生成判断，技术史进入外部智能阶段。", "芯片把计算压缩进微小材料，AI 则把识别、生成和决策的一部分交给模型。它们并没有离开工具史，而是把工具推进到认知层。关键问题变成：判断被外包之后，人类如何负责和校验？"]
    ],
    nodes: ["阿舍利手斧", "陶罐/容器", "Boulton & Watt 蒸汽机", "Intel 4004", "AI 服务器"],
    links: [
      ["Smithsonian Human Origins: Stone Tools", "https://humanorigins.si.edu/evidence/behavior/stone-tools", "官方教育资源"],
      ["Science Museum Group: Boulton and Watt engine", "https://collection.sciencemuseumgroup.org.uk/objects/co205112", "官方馆藏"],
      ["Smithsonian: Intel 4004", "https://americanhistory.si.edu/collections/object-groups/intel-4004-microprocessor", "官方馆藏"]
    ],
    exitQuestion: "当工具开始执行动作，机器开始执行程序，AI 开始生成判断，人类还只是工具的使用者吗？",
    exitText: "文明，就是外部器官的累积。"
  },
  {
    id: "02",
    slug: "agriculture",
    file: "02-agriculture.html",
    title: "定居的代价",
    subtitle: "农业、剩余与文明锁定",
    accent: "#b7791f",
    image: "assets/halls/02-agriculture.png",
    imageAlt: "谷物、石磨、粮仓模型、村落模型和测量绳组成的农业展厅主图",
    timeline: "农业让粮食可储存、土地可继承、人口可集中，也让人类进入难以退出的定居系统。",
    thesis: "农业创造文明发动机，同时把人类锁定在土地、粮仓和管理系统中。",
    intro: "第一厅讲人类如何通过工具放大身体；第二厅讲人类如何通过农业把自己固定在土地上，并由此打开文明，也打开枷锁。农业不是单纯的生产方式变化，而是人类从流动生态位进入定居系统的锁定。",
    units: [
      ["入口", "一粒种子、一具骨骼、一本账本：粮食可以被储存，权力就开始成形。", "入口把种子、骨骼和账本放在一起，是为了说明农业从来不只是田园图景。可储存的粮食带来安全感，也带来清点、分配和征收。现代社会的仓储、预算和供应链，都继承了这套剩余管理逻辑。"],
      ["驯化", "人类驯化植物，植物也驯化了人类；自由度下降，可预测性上升。", "驯化让植物更适合人类收割，也让人类的时间表被播种和收获支配。它提高了可预测性，却压缩了迁徙自由。今天我们仍被粮食系统、工作周期和基础供应牵引，只是田地换成了更复杂的系统。"],
      ["粮仓", "粮仓是文明的第一个服务器，支持祭司、工匠、战士和管理者。", "粮仓把收成从瞬间食物变成长期资源，允许一部分人脱离直接采集和耕作。工匠、祭司、战士与管理者都靠剩余支撑。现代城市也依赖看不见的仓库和物流，只是粮仓扩大成全球网络。"],
      ["村落", "定居不是房子变多，而是垃圾、邻里、继承和祖先空间成为问题。", "村落让人长期与同一批人、同一片土地和同一堆垃圾生活。亲属、边界、祖先和继承开始变得重要。今天的社区、房产、邻里冲突与地方身份，都是定居生活长期发酵出的社会形式。"],
      ["土地", "测量绳比刀剑更像国家开端；土地变成可划分、可征税资产。", "土地一旦被测量，就能被分割、登记、继承、买卖和征税。测量绳看似温和，却让权力落到地面上。现代房产证、地籍图、城市规划和税基，都来自这条把空间变成制度对象的道路。"],
      ["疾病与城市", "农业提高人口容量，也带来单一作物依赖、传染病和控制规模化。", "农业让人口变多，也让人畜密居、饮食单一和疾病传播更容易发生。城市既是创造力中心，也是脆弱性中心。现代公共卫生、粮食安全和城市治理，仍在处理农业定居留下的基本矛盾。"]
    ],
    nodes: ["驯化小麦/水稻", "石磨盘", "粮仓模型", "恰塔霍裕克", "良渚"],
    links: [
      ["UNESCO: Çatalhöyük", "https://whc.unesco.org/en/list/1405/", "世界遗产"],
      ["UNESCO: Archaeological Ruins of Liangzhu City", "https://whc.unesco.org/en/list/1592/", "世界遗产"],
      ["National Geographic: Agriculture", "https://education.nationalgeographic.org/resource/development-agriculture/", "教育资源"]
    ],
    exitQuestion: "农业让人类成为更强的物种，但它是否让早期个体过得更好？",
    exitText: "农业让人类获得文明发动机，同时失去一部分流动自由。"
  },
  {
    id: "03",
    slug: "state",
    file: "03-state.html",
    title: "看不见的笼子",
    subtitle: "文字、账本、法律与国家",
    accent: "#2563eb",
    image: "assets/halls/03-state.png",
    imageAlt: "泥板、印章、甲骨、石碑、度量工具和档案组成的国家展厅主图",
    timeline: "文字、印章、度量衡和法律把人、物、土地与义务变成可记录、可复制、可治理的对象。",
    thesis: "国家是在记录、计量、归档、征税、审判和身份识别中长出来的。",
    intro: "文明不是只有城市、神庙和艺术，而是靠记录、编号、计量、归档、法律和身份系统运行。国家不是先有疆域、军队、皇帝，然后顺手发明文书；国家是在一整套后台技术中形成的。",
    units: [
      ["记录", "没有记录，就没有国家；账本先于文学，文字的起源常常很冷酷。", "记录让粮食、劳动、土地和债务离开个人记忆，进入可追责的系统。文字当然会产生诗歌，但它首先也服务于账目和命令。今天的数据库、日志和电子表格，延续了这种治理后台。"],
      ["身份", "印章、契约、户籍和编号回答谁有权说“这是我的”。", "身份系统让个人从熟人社会进入档案社会：你是谁、属于哪里、拥有什么，都可以被证明和争辩。印章与契约像早期账号体系。现代身份证、账号、权限和实名制，是这条路径的数字化版本。"],
      ["神圣数据库", "甲骨文把占卜、祖先、战争、王权和记录结合起来。", "甲骨文说明早期记录并不只属于行政，也属于神圣秩序。战争、收成、祖先和王权被刻入材料，形成可以回看的权威记录。现代政治仍会借助仪式、档案和纪念日，把权力包装成连续传统。"],
      ["帝国语言", "罗塞塔石碑不是单纯翻译工具，也是一种统治工具。", "多语言石碑显示帝国必须把同一命令送达不同人群。翻译在这里不是文化友好，而是统治技术。今天的国际组织、跨国公司和平台规则，也需要在多语言环境中维持同一套秩序。"],
      ["法律公开化", "汉谟拉比法典、秦制、罗马法把秩序变成可复制格式。", "法律被刻写和公布后，权力不再只靠临场命令，而能以固定格式传播。公开化带来秩序，也可能固定等级。现代合同、法规网页和平台条款，都是把行为边界写成可复制文本。"],
      ["数据库国家", "现代护照、身份证、税表和服务器把个人接入治理后台。", "现代国家不只在边境、军队和议会中存在，也存在于表格、编号、服务器和接口中。一个人获得权利，也同时变得可识别、可征税、可统计。数字时代的问题是：谁能看见和修改这些记录？"]
    ],
    nodes: ["行政泥板", "圆筒印章", "甲骨文", "罗塞塔石碑", "汉谟拉比法典"],
    links: [
      ["British Museum: Rosetta Stone", "https://www.britishmuseum.org/collection/object/Y_EA24", "官方馆藏"],
      ["Louvre: Code of Hammurabi", "https://collections.louvre.fr/en/ark:/53355/cl010174436", "官方馆藏"],
      ["The Metropolitan Museum of Art: Cuneiform", "https://www.metmuseum.org/toah/hd/wrtg/hd_wrtg.htm", "馆方专题"]
    ],
    exitQuestion: "未来国家的核心问题，不是有没有记录，而是谁能访问记录、修改记录、删除记录，以及拒绝被记录。",
    exitText: "泥板是最早的数据库，服务器是最新的泥板。"
  },
  {
    id: "04",
    slug: "religion",
    file: "04-religion.html",
    title: "神圣秩序",
    subtitle: "死亡、权力、苦难、社群与宇宙",
    accent: "#6d5bd0",
    image: "assets/halls/04-religion.png",
    imageAlt: "木乃伊裹布、圣物盒、舍利塔、宇宙图和烛光组成的宗教展厅主图",
    timeline: "当定居、国家和战争扩大不确定性，宗教用仪式和叙事处理死亡、权力、苦难与共同体。",
    thesis: "宗教不是文明的装饰品，而是人类处理终极不确定性的意义基础设施。",
    intro: "这一厅不是世界宗教陈列柜，而是人类如何用神圣叙事管理死亡、权力、痛苦、共同体和宇宙。宗教在很长时间里承担了心理学、法学、政治哲学、宇宙学、伦理学、艺术和社会组织功能。",
    units: [
      ["五个问题", "我死后去哪里？谁有权统治我？为什么好人会受苦？我属于谁？宇宙有没有秩序？", "这个单元把宗教拆成五个文明问题，而不是按教派排队。死亡、权力、苦难、归属和宇宙秩序都需要答案。现代人即使不信神，也会通过心理学、国家仪式、纪念空间和社群身份寻找替代答案。"],
      ["死亡", "木乃伊、祖先牌位、舍利和墓葬说明死亡如何被重新接回秩序。", "死亡会打断日常关系，宗教和仪式则把逝者重新放回家庭、祖先、轮回或天堂的结构中。墓葬不是结束，而是关系继续。今天的纪念馆、数字遗产和清明祭扫，仍在处理同一件事。"],
      ["权力", "王座、祭祀和加冕把税收、服役和牺牲包装为宇宙秩序。", "许多政权需要说明统治为什么不只是强者命令，而是合乎天命、祖先或神圣秩序。宗教让服从获得意义，也让反抗变得更困难。现代政治仍借助宣誓、纪念碑和国家仪式制造合法性。"],
      ["苦难", "宗教不是消灭痛苦，而是防止痛苦摧毁意义。", "苦难最可怕之处不只是疼痛，而是让世界显得无意义。宗教通过因果、救赎、修行或共同承受，把痛苦放进可理解的框架。现代心理治疗、互助社群和公共哀悼也承担类似功能。"],
      ["社群", "圣物、朝圣、节日和共同节奏反复同步身体。", "共同唱诵、斋戒、节日、朝圣和礼拜会让分散的人进入同一节奏。社群不是只靠观点形成，也靠身体动作形成。今天的演唱会、体育赛事、纪念日和线上社群，仍在制造同步感。"],
      ["宇宙图", "曼荼罗、星盘、历法和天文图把世界变成可生活的模型。", "宇宙图把不可把握的世界转化为方向、层级、时间和秩序。它不只是知识图，也是一种安放人生的位置图。现代科学图像、地图应用和数据仪表盘，同样帮助人把复杂世界变成可行动模型。"]
    ],
    nodes: ["埃及木乃伊", "祖先牌位", "圣髑盒", "佛教舍利容器", "曼荼罗"],
    links: [
      ["British Museum: Egyptian mummies", "https://www.britishmuseum.org/collection/galleries/egyptian-death-and-afterlife-mummies", "馆方展厅"],
      ["Met: Mandalas", "https://www.metmuseum.org/toah/hd/mand/hd_mand.htm", "馆方专题"],
      ["Met: Relics and Reliquaries", "https://www.metmuseum.org/toah/hd/relc/hd_relc.htm", "馆方专题"]
    ],
    exitQuestion: "现代人不一定信神，但是否仍然需要身份仪式、死亡纪念、共同节日、英雄叙事和心理慰藉？",
    exitText: "现代社会不是去宗教化了，而是宗教功能碎片化了。"
  },
  {
    id: "05",
    slug: "war",
    file: "05-war.html",
    title: "可管理的暴力",
    subtitle: "战争、帝国与边疆",
    accent: "#b42318",
    image: "assets/halls/05-war.png",
    imageAlt: "创伤骨骼、青铜武器、兵马俑军吏、文书、火枪和无人机模型组成的战争展厅主图",
    timeline: "暴力从局部报复变成军队、帝国、后勤、工业和远程系统，杀伤力扩大，责任也更分散。",
    thesis: "文明不是消灭暴力，而是把暴力扩大、制度化、合法化、远程化。",
    intro: "这一厅不让观众爽看武器，而是让他们意识到：国家、帝国和现代技术都不只是压制暴力，也在组织暴力。战争史不是武器越来越强，而是暴力越来越可管理。",
    units: [
      ["入口", "一具受伤的人骨，而不是一把剑，让暴力先回到身体。", "入口先放创伤骨骼，是为了把战争从装备崇拜拉回身体经验。每一种武器、阵型和后勤系统最终都会落到人的伤口、恐惧和死亡上。现代战争越远程，越需要重新看见这层身体后果。"],
      ["局部化", "早期冲突暴露资源、领地、亲属和报复机制。", "早期暴力常围绕水源、猎场、亲属复仇和资源竞争展开，规模有限但并不温和。它说明人类社会从一开始就要处理冲突边界。今天的社区冲突、资源争夺和身份政治仍有类似逻辑。"],
      ["组织化", "城邦战争把公民、训练、队列和荣誉绑在一起。", "当战争需要训练、队形和纪律，个人勇敢就被纳入集体动作。城邦或早期国家通过军役塑造公民身份。现代组织中的制服、流程和团队纪律，也部分继承了这种把身体同步化的能力。"],
      ["行政化", "帝国军队需要军粮、户籍、道路、税收和法律。", "帝国不是只靠刀剑扩张，更靠粮食清单、道路、户籍和税收维持远方。暴力一旦行政化，就能跨越距离稳定执行。现代国家能力、供应链和军事后勤仍围绕这套后台系统运转。"],
      ["机械化", "火药让城墙、骑士、海战和国家财政一起改变。", "火药改变的不只是战场，也改变财政、堡垒、船舰和国家规模。昂贵武器要求更强的征税和制造能力。今天高技术武器同样把科研、产业链、财政和外交绑成一个系统。"],
      ["工业化与抽象化", "总体战、核武器、无人机和网络战把距离、责任和杀伤重新组织。", "现代战争把工厂、媒体、科学和普通民众都卷入战场，又通过核武器、无人机和网络攻击拉开距离。按钮和屏幕使暴力更抽象。核心问题变成：看不见受害者时，责任如何被保留？"]
    ],
    nodes: ["创伤人骨", "青铜武器", "兵马俑军吏俑", "军粮清单", "无人机"],
    links: [
      ["UNESCO: Mausoleum of the First Qin Emperor", "https://whc.unesco.org/en/list/441/", "世界遗产"],
      ["Imperial War Museums", "https://www.iwm.org.uk/collections", "官方馆藏"],
      ["National Archives: Military records", "https://www.archives.gov/research/military", "官方档案"]
    ],
    exitQuestion: "当暴力越来越远程、抽象、自动化，责任还会留在谁身上？",
    exitText: "现代战争的变化，不只是武器变强，而是距离越来越远、组织越来越细、责任越来越分散。"
  },
  {
    id: "06",
    slug: "trade",
    file: "06-trade.html",
    title: "连接世界",
    subtitle: "贸易、货币、海洋与全球化",
    accent: "#287a3e",
    image: "assets/halls/06-trade.png",
    imageAlt: "丝绸、瓷片、香料、银币、帆船、集装箱和光缆组成的贸易展厅主图",
    timeline: "草原、绿洲、季风、港口、白银、集装箱和光缆把遥远地区接入同一个依赖网络。",
    thesis: "贸易不是买卖东西，而是把不同文明接入同一个时间、价格、风险、欲望和依赖网络。",
    intro: "前五厅讲人类如何形成技术、农业、国家、宗教和帝国；第六厅讲这些能力如何越过边界，变成世界系统。人类越文明，越不自足；越强大，越依赖远方。",
    units: [
      ["草原网络", "移动性先于道路，草原不是边缘，而是欧亚中介。", "草原上的马、车、弓和游牧路线，让信息、物品和疾病在欧亚之间移动。它不是农耕文明之外的空白，而是连接器。现代物流同样依赖移动节点，边缘地区常常决定网络效率。"],
      ["丝绸之路", "不是一条路，而是绿洲、商人、信仰的接力系统。", "丝绸之路并非一条笔直大道，而是由绿洲、翻译者、商队、寺院和信用关系组成的接力网络。货物移动时，宗教和艺术也移动。今天的跨境电商和供应链也依赖多节点信任。"],
      ["印度洋", "季风就是基础设施，海洋把时间表写进贸易。", "印度洋贸易把季风当作航运时钟，商人必须等待风向、港口和信用关系。自然节律成为经济基础设施。现代航运虽然靠发动机，却仍受港口、保险、天气和燃料价格支配。"],
      ["地中海", "海把城市连成群体，港口成为网络节点。", "地中海让腓尼基、希腊、罗马和阿拉伯世界通过港口、钱币和法律彼此连接。海不是间隔，而是共享空间。今天的城市群、机场和港口仍在用节点密度重塑经济地理。"],
      ["大航海", "贸易变成武装公司、殖民帝国、白银和暴力。", "大航海让贸易和火炮、公司、殖民、奴役、白银流动紧密结合。全球化并不只是交换，也包含不平等和强制。现代跨国生产的低价商品背后，仍需要追问谁承担成本。"],
      ["工业与数字全球化", "蒸汽、铁路、电报、集装箱、海底光缆把世界压缩。", "蒸汽和铁路压缩空间，电报压缩时间，集装箱压缩运输成本，海底光缆压缩信息距离。现代人的衣服、手机、咖啡和云服务都来自远方。便利越高，依赖网络也越脆弱。"]
    ],
    nodes: ["Pazyryk 丝绸/地毯", "美洲白银铸币", "青花瓷", "集装箱", "海底光缆"],
    links: [
      ["UNESCO Silk Roads Programme", "https://en.unesco.org/silkroad/", "官方项目"],
      ["Digital Benin", "https://digitalbenin.org/", "数字馆藏"],
      ["The Met: Trade and the Silk Road", "https://www.metmuseum.org/toah/hd/silk/hd_silk.htm", "馆方专题"]
    ],
    exitQuestion: "当你的衣服、手机、咖啡和云服务都依赖远方，现代人还可能真正自足吗？",
    exitText: "马背连接欧亚，白银连接全球，集装箱和光缆连接现代生活。"
  },
  {
    id: "07",
    slug: "art",
    file: "07-art.html",
    title: "镜子、面具与自我",
    subtitle: "人类如何制造“我是谁”",
    accent: "#c2410c",
    image: "assets/halls/07-art.png",
    imageAlt: "史前小像、王像、浮雕、山水画、镜子、镜头和手机组成的艺术展厅主图",
    timeline: "图像让身体、权力、神圣、个体和平台身份变得可见，艺术也因此成为制造自我的技术。",
    thesis: "艺术不是美的陈列，而是人类制造身份、权力、身体、神圣和自我的形象技术史。",
    intro: "这一厅不是艺术史，而是身份技术史。传统美术馆问作品美不美、属于什么流派、谁创作；这个展厅问：人类为什么制造形象，谁有资格被表现，身体、权力、性别、神圣、个体、媒体和算法如何塑造“我是谁”。",
    units: [
      ["入口", "一面镜子与一块黑屏手机，把观看和被观看放在一起。", "入口把镜子和手机并置，是为了让观众意识到自己也在展览机制中。人类制造形象，也被形象制造。自拍、头像和证件照并不比古代王像更“自然”，它们同样遵循平台和社会的观看规则。"],
      ["身体符号", "从维纳斯小像到理想身体，身体被赋予意义。", "身体图像从来不只是身体本身，它会承载繁殖、力量、美德、性别和阶层。不同文明用不同比例和姿态定义理想。现代健身、滤镜和时尚产业仍在持续重写“好身体”的标准。"],
      ["权力形象", "法老、王、帝国和纪念碑让权力获得永恒面孔。", "权力需要一张可被记住的脸，也需要比普通生命更持久的材料。王像、浮雕和纪念碑把统治者从个人变成制度符号。今天的官方肖像、品牌创始人形象和政治海报仍使用类似机制。"],
      ["宇宙位置", "山水、宗教图像和宇宙图把人放进更大秩序。", "艺术不只表现自我，也表现人和宇宙的比例。山水画、宗教图像和宇宙图把人放进山川、神圣或秩序之中。现代环境影像和太空照片，也在重新安排人类的位置感。"],
      ["个体诞生", "肖像、自画像和摄影让内心、真实感与身份可保存。", "肖像让个人成为值得保存和观看的对象，摄影又把真实感机械复制出来。个体身份不再只靠名字和血缘，也靠图像存档。今天的社交账号就是持续更新的自画像和身份档案。"],
      ["平台时代", "电影、电视、手机和 AI 让每个人成为自己的展品，也被系统分类。", "平台时代的图像生产变得低成本、连续和可计算。每个人都能发布自己，也会被推荐系统、标签和模型理解。艺术的问题转向：当形象变成数据，身份是表达，还是被分类后的结果？"]
    ],
    nodes: ["维伦多夫维纳斯", "法老坐像", "亚述猎狮浮雕", "山水画", "手机"],
    links: [
      ["Naturhistorisches Museum Wien: Venus of Willendorf", "https://www.nhm-wien.ac.at/en/venus_of_willendorf", "官方馆藏"],
      ["Louvre: Mona Lisa", "https://www.louvre.fr/en/explore/the-palace/from-the-mona-lisa-to-the-wedding-feast-at-cana", "馆方资料"],
      ["The Met: Timeline of Art History", "https://www.metmuseum.org/toah/", "馆方专题"]
    ],
    exitQuestion: "当每个人都在制造、编辑、发布自己的形象，身份是表达，还是被平台分类的结果？",
    exitText: "你以为你在看展，其实你也正在被记录、分类、呈现。"
  },
  {
    id: "08",
    slug: "science",
    file: "08-science.html",
    title: "自然成为公式",
    subtitle: "科学革命与可计算世界",
    accent: "#0e7490",
    image: "assets/halls/08-science.png",
    imageAlt: "星盘、望远镜、显微镜、棱镜、笔记本、DNA 模型和电路板组成的科学展厅主图",
    timeline: "科学把天空、身体、热、生命和智能转化为可测量、可复现、可建模、可干预的对象。",
    thesis: "科学革命不是知识变多，而是世界变成可以被测量、复现、计算和改造的对象。",
    intro: "这一厅不只是科学技术展，而是讲人类如何把自然从神话、经验、工匠诀窍和权威，逐步变成可测量、可建模、可预测、可干预、可工程化的对象。",
    units: [
      ["天空数学化", "历法、天文和跨文明知识转译，让天空变成可计算秩序。", "天文仪器和历法把天空从神秘背景变成可预测系统。农业、航海、宗教节律和帝国行政都依赖天象计算。今天的卫星导航、气象模型和金融日历，仍继承了把时间计算化的传统。"],
      ["感官扩展", "望远镜和显微镜把不可见世界带入证据系统。", "望远镜让远方天体进入观察，显微镜让微小生命和组织显现。科学的关键不是眼睛更强，而是证据边界扩大。现代医学影像、传感器和遥感技术，都是感官扩展的后续。"],
      ["数学宇宙", "自然从权威解释转向公式、定律和模型。", "当自然现象被写成公式，解释权就从传统权威转向可检验模型。公式不是把世界变冷，而是让预测和工程成为可能。今天的气候模型、算法推荐和金融模型都在延续这种思维。"],
      ["实验室", "真理从权威转向可重复程序、记录本和纠错。", "实验室把知识生产变成可记录、可复现、可质疑的流程。结论不再只看谁说的，而看别人能否重复。现代质量控制、临床试验和软件测试，都是实验室精神进入日常系统的结果。"],
      ["热、功与机器", "自然规律转化为工业资本。", "热力学把火、蒸汽、功和效率连成理论，也让工厂和交通获得新的尺度。科学规律变成机器能力，机器能力变成资本增殖。现代能源政策和数据中心效率，仍围绕热与功展开。"],
      ["生命与智能", "达尔文、DNA、计算机和 AI 让生命与智能进入形式化系统。", "进化论重写人类位置，DNA 让生命可读写，计算机和 AI 又把智能推向形式化。人类不再是自然之外的观察者，而是能改写生命和认知的参与者。伦理与治理因此变得更急迫。"]
    ],
    nodes: ["星盘", "望远镜", "显微镜", "牛顿《原理》", "DNA 模型", "GPU/AI 服务器"],
    links: [
      ["Science Museum Group Collection", "https://collection.sciencemuseumgroup.org.uk/", "官方馆藏"],
      ["Royal Society: Collections", "https://royalsociety.org/collections/", "官方资料"],
      ["Wellcome Collection", "https://wellcomecollection.org/collections", "官方馆藏"]
    ],
    exitQuestion: "如果地球不在中心，人类不是生命中心，意识也不是智能唯一形式，人类还能如何理解自己的特殊性？",
    exitText: "科学不断削弱人类关于自身特殊性的幻觉，同时给了人类近乎神一样的改造能力。"
  },
  {
    id: "09",
    slug: "capital",
    file: "09-capital.html",
    title: "被调度的人",
    subtitle: "机器、资本与大众社会",
    accent: "#7c3aed",
    image: "assets/halls/09-capital.png",
    imageAlt: "打卡钟、铁路时刻表、股票凭证、电视、手机和服务器光组成的现代资本展厅主图",
    timeline: "工业机器、铁路时间、金融工具、国家表格、媒体和数据平台，把普通人接入可调度系统。",
    thesis: "现代性不是人类突然更自由，而是人类被接入更大、更快、更抽象的系统。",
    intro: "这一厅不是工业革命展，而是现代社会操作系统展。核心不是机器多厉害，而是机器、资本、国家、媒体、消费和数据如何把普通人的时间、身体、欲望、身份都接入一个可调度系统。",
    units: [
      ["入口", "工厂打卡钟、铁路时刻表、股票交易凭证、电视机、智能手机。", "入口把打卡钟、时刻表、金融凭证、电视和手机放在一起，说明现代生活不是单个发明塑造的，而是多个系统同时接管时间、信用、注意力和欲望。我们自由行动，也被基础设施安排。"],
      ["机器与劳动", "机器不是替代人，而是重新组织动作、空间和时间。", "机器让劳动不再只由工匠节奏决定，而被流水线、速度、维护和标准件组织。它创造产能，也改变身体姿势和工作纪律。今天的办公软件、仓储算法和外卖平台延续了这种重排。"],
      ["铁路与时钟", "铁路把空间变成时间表，现代生活变得可排程。", "铁路要求标准时间、票务系统和准点文化，把不同城市同步到同一张表上。现代人习惯用日历和提醒生活，根源不只在手机，也在铁路和工厂对时间的标准化。"],
      ["资本交易未来", "股票、债券、保险和期货把未来变成今天可以买卖的东西。", "金融工具让尚未发生的收益、风险和损失提前进入市场。未来因此被定价、分散和投机。现代房贷、养老金、保险和创业融资都说明：我们每天都在和未来签合同。"],
      ["国家与个人", "身份证、税表、普查和福利把权利与可管理性绑定。", "现代个人获得教育、医疗、福利和投票权，也要被登记、统计、征税和审查。权利与可管理性常常同时出现。数字政府让服务更方便，也让数据边界和隐私问题更尖锐。"],
      ["媒体、消费、数据", "公众、欲望、注意力和行为画像被持续制造与调度。", "报纸、电视、广告、社交平台和推荐算法不断塑造公众情绪和消费欲望。现代人不仅购买商品，也生产数据。问题不只是被监控，而是我们如何区分自己的欲望和被制造的需求。"]
    ],
    nodes: ["工厂打卡钟", "铁路时刻表", "股票证书", "电视机", "智能手机"],
    links: [
      ["Computer History Museum", "https://computerhistory.org/collections/", "官方馆藏"],
      ["Science Museum Group: Rail transport", "https://collection.sciencemuseumgroup.org.uk/search/categories/railway", "官方馆藏"],
      ["The National Archives", "https://www.nationalarchives.gov.uk/", "官方档案"]
    ],
    exitQuestion: "当自我表达越来越依赖购买、账号、信用、画像和推荐，人还能不能区分欲望和需求？",
    exitText: "现代文明最真实的博物馆，不在展柜里，而在便利店、机场、工厂、手机屏幕和你的日历里。"
  },
  {
    id: "10",
    slug: "future",
    file: "10-future.html",
    title: "边界之外",
    subtitle: "文明获得神力之后",
    accent: "#0f172a",
    image: "assets/halls/10-future.png",
    imageAlt: "地球、登月舱模型、金唱片、冰芯、基因编辑工具和 AI 芯片组成的未来展厅主图",
    timeline: "当人类能改变地球、生命、智能和宇宙叙事，文明问题从能不能做到变成能否承担后果。",
    thesis: "人类最大的问题不再是能不能做到，而是做到之后是否还能解释、限制和承担。",
    intro: "第十厅不是未来科技馆，而是整座文明博物馆的审判厅。前九厅讲人类如何获得能力，第十厅问这些能力是否已经超过我们的治理、伦理和意义系统。",
    units: [
      ["地球边界", "人类第一次从外部看见自己，地球成为一个整体对象。", "太空照片让地球从背景变成对象：一个有限、脆弱、共享的系统。人类第一次能把自己居住的星球整体观看。今天的气候政治、卫星监测和全球协定，都依赖这种整体视角。"],
      ["自毁边界", "核武器让文明拥有终结自身的能力。", "核武器改变了战争的尺度：文明第一次拥有短时间内摧毁自身的能力。它让胜利概念变得可疑，也迫使政治进入威慑逻辑。现代风险治理必须面对这种技术能力超过道德成熟度的状态。"],
      ["地质边界", "人类成为行星级力量，气候、塑料和地层留下痕迹。", "气候变化、塑料、矿业和物种灭绝说明人类已经不只是地球上的居民，而是地质力量。我们的消费、能源和城市会写进地层。现代生活的舒适度与行星代价必须被放在一起观看。"],
      ["生命边界", "DNA、测序和基因编辑让生命开始被读写。", "生命从神秘传承变成可测序、可编辑、可设计的系统。医学因此获得巨大能力，也带来优生、专利和不平等问题。未来的伦理焦点不是能否修改生命，而是谁有资格修改。"],
      ["智能边界", "AI 芯片和模型把认知外包给机器。", "AI 让语言、图像、判断和计划的一部分进入机器系统。它不是单独的工具，而是会反过来改写教育、劳动、创作和治理的认知基础设施。关键问题是透明、责任和人类判断的保留。"],
      ["宇宙边界", "人类第一次向非人类解释自己。", "Voyager 金唱片象征人类把自己当作一个整体向未知他者说明：我们是谁、来自哪里、如何听见世界。它不是廉价的星辰大海，而是文明自我描述的极限问题：我们值得被如何记住？"]
    ],
    nodes: ["蓝色弹珠照片", "核试验资料", "CRISPR", "AI 芯片", "Voyager 金唱片"],
    links: [
      ["NASA: Voyager Golden Record", "https://science.nasa.gov/mission/voyager/golden-record/", "官方资料"],
      ["Smithsonian: Apollo 11 Command Module", "https://airandspace.si.edu/collection-objects/command-module-apollo-11/nasm_A19700102000", "官方馆藏"],
      ["NASA Images", "https://images.nasa.gov/", "开放图像库"]
    ],
    exitQuestion: "如果我们已经能改变地球、生命、智能和未来，人类是否拥有足够成熟的制度和伦理来管理这些能力？",
    exitText: "Voyager 金唱片不是科技炫耀，而是人类第一次认真向未知他者解释“我们是谁”。"
  }
].map((hall) => ({
  ...hall,
  units: hall.units.map(([title, summary, body]) => ({ title, summary, body }))
}));

const oldNodes = [
  ["阿舍利手斧", "身体外包与标准化工具", "tools", "Smithsonian / British Museum", "official-link"],
  ["拉斯科洞穴壁画复制空间", "符号、记忆、仪式", "tools", "UNESCO", "open-image-pending"],
  ["维伦多夫维纳斯", "身体、繁殖、性别、审美", "art", "Naturhistorisches Museum Wien", "official-link"],
  ["哥贝克力石阵 T 形柱", "宗教建筑与定居模型争议", "religion", "UNESCO", "official-link"],
  ["驯化小麦/水稻与石磨盘", "农业锁定、剩余、税收", "agriculture", "Smithsonian / 考古机构", "pending"],
  ["楔形文字泥板", "行政、交易、文字", "state", "British Museum / Met", "official-link"],
  ["甲骨文", "占卜、王权、战争、文字", "state", "中国考古机构", "pending"],
  ["汉谟拉比法典石碑", "法律公开化与王权", "state", "Louvre", "official-link"],
  ["罗塞塔石碑", "破译、帝国行政、殖民争议", "state", "British Museum", "official-link"],
  ["秦始皇兵马俑军吏俑", "统一帝国与标准化生产", "war", "秦始皇帝陵博物院 / UNESCO", "official-link"],
  ["帕特农神庙雕塑", "古典审美、帝国收藏、归还争议", "art", "British Museum / Acropolis Museum", "disputed"],
  ["阿育王石柱/铭文", "帝国价值传播", "religion", "Indian Museum / UNESCO", "pending"],
  ["《金刚经》868 年印本", "印刷、宗教、知识复制", "religion", "British Library", "official-link"],
  ["古腾堡圣经", "活字印刷、宗教改革、现代性", "science", "Library of Congress / Gutenberg Museum", "official-link"],
  ["明清青花瓷与西班牙白银", "早期全球化", "trade", "Met / British Museum", "pending"],
  ["贝宁青铜器", "非洲王权艺术、殖民掠夺、归还", "trade", "Digital Benin", "disputed"],
  ["Boulton & Watt 蒸汽机", "能源转换与工业资本主义", "tools", "Science Museum Group", "official-link"],
  ["Stephenson’s Rocket", "铁路、标准时间、空间压缩", "capital", "Science Museum Group", "official-link"],
  ["集装箱", "标准化、供应链、全球分工", "trade", "海事博物馆 / 港口资料", "pending"],
  ["Apollo 11 指令舱 + AI 芯片", "离开地球与外包智能", "future", "Smithsonian / NASA", "official-link"]
];

const hallText = {
  tools: {
    title: "Body Outside the Body",
    subtitle: "Tools, fire, materials, machines, and outsourced intelligence",
    imageAlt: "A dark museum curator table with stone tools, fire, pottery, machine parts, and a microchip",
    timeline: "From stone tools to chips, humans first moved teeth, hands, muscles, memory, and judgment into external organs.",
    thesis: "Civilization begins when humans continually externalize bodily capacity.",
    intro: "Civilization begins when humans continually externalize bodily capacity. Hands are outsourced to stone tools, teeth to blades, stomachs to fire, skin to clothing, muscles to engines, memory to writing, calculation to chips, and judgment to AI. Technology is not an accessory to civilization. It is one of civilization's deepest organs.",
    exitQuestion: "When tools perform actions, machines execute programs, and AI generates judgments, are humans still only tool users?",
    exitText: "Civilization is the accumulation of external organs."
  },
  agriculture: {
    title: "The Cost of Settlement",
    subtitle: "Agriculture, surplus, and civilizational lock-in",
    imageAlt: "A dark museum table with grain, a grinding stone, a granary model, a village model, and measuring cord",
    timeline: "Agriculture made food storable, land inheritable, and populations dense, while locking humans into settlement.",
    thesis: "Agriculture created the engine of civilization while binding humans to land, granaries, and management systems.",
    intro: "The first hall shows how tools amplified the body. This hall asks how agriculture fixed people to land and opened both civilization and constraint. Agriculture was not only a change in production. It was a lock-in that moved humans from a mobile ecological niche into settled systems.",
    exitQuestion: "Agriculture made humans a stronger species, but did it make early individuals live better lives?",
    exitText: "Agriculture gave humans a civilizational engine while taking away part of their mobile freedom."
  },
  state: {
    title: "The Invisible Cage",
    subtitle: "Writing, ledgers, law, and the state",
    imageAlt: "A dark archive table with tablets, seals, oracle bone, steles, measuring tools, and files",
    timeline: "Writing, seals, standards, and law made people, objects, land, and obligations recordable and governable.",
    thesis: "The state grows out of recording, measuring, archiving, taxation, judgment, and identity systems.",
    intro: "Civilization is not only cities, temples, and art. It runs on records, numbers, measures, archives, law, and identity systems. The state did not first appear with territory, armies, and kings and then casually invent paperwork. It formed inside an entire set of background technologies.",
    exitQuestion: "The future state's central question is not whether records exist, but who may access, change, delete, or refuse them.",
    exitText: "Clay tablets were the earliest databases; servers are the newest clay tablets."
  },
  religion: {
    title: "Sacred Order",
    subtitle: "Death, power, suffering, community, and the cosmos",
    imageAlt: "A dark ritual table with mummy wrapping, reliquary boxes, a stupa, cosmic diagram, and candlelight",
    timeline: "As settlement, state power, and war enlarged uncertainty, religion answered death, power, suffering, and belonging.",
    thesis: "Religion is not decoration. It is meaning infrastructure for handling ultimate uncertainty.",
    intro: "This hall is not a cabinet of world religions. It asks how sacred narratives manage death, power, pain, community, and the cosmos. For much of history, religion carried functions now distributed across psychology, law, political philosophy, cosmology, ethics, art, and social organization.",
    exitQuestion: "Even if modern people do not believe in gods, do they still need identity rituals, memorials, shared festivals, heroic narratives, and consolation?",
    exitText: "Modern society has not simply left religion behind. Many religious functions have fragmented and migrated."
  },
  war: {
    title: "Manageable Violence",
    subtitle: "War, empire, and frontiers",
    imageAlt: "A dark table with trauma bone, bronze weapons, a terracotta officer, documents, a firearm, and a drone model",
    timeline: "Violence moved from local revenge into armies, empires, logistics, industry, and remote systems.",
    thesis: "Civilization does not eliminate violence. It enlarges, institutionalizes, legitimizes, and distances it.",
    intro: "This hall does not invite viewers to admire weapons. It makes visible that states, empires, and modern technology do not only suppress violence; they organize it. The history of war is not only stronger weapons. It is violence becoming more manageable.",
    exitQuestion: "When violence becomes distant, abstract, and automated, where does responsibility remain?",
    exitText: "Modern war changed not only because weapons became stronger, but because distance, organization, and responsibility were rearranged."
  },
  trade: {
    title: "Connecting the World",
    subtitle: "Trade, money, oceans, and globalization",
    imageAlt: "A dark trade table with silk, porcelain, spices, silver coins, a sailing ship, a container, and fiber optic cable",
    timeline: "Steppe routes, oases, monsoons, ports, silver, containers, and cables joined distant places into one dependency network.",
    thesis: "Trade is not simply buying and selling. It connects civilizations into shared time, price, risk, desire, and dependency.",
    intro: "The first five halls show how humans formed technology, agriculture, states, religion, and empires. This hall asks how those powers crossed borders and became a world system. The more civilized humans become, the less self-sufficient they are; the stronger they become, the more they depend on distance.",
    exitQuestion: "When your clothes, phone, coffee, and cloud services all depend on faraway places, can modern people ever be truly self-sufficient?",
    exitText: "Horseback connected Eurasia, silver connected the globe, and containers plus cables connect modern life."
  },
  art: {
    title: "Mirrors, Masks, and the Self",
    subtitle: "How humans manufacture 'who I am'",
    imageAlt: "A dark art table with a prehistoric figurine, royal bust, relief, landscape scroll, mirror, lens, and phone",
    timeline: "Images made bodies, power, the sacred, individuals, and platform identities visible.",
    thesis: "Art is not a display of beauty. It is a history of image technologies for making identity, power, bodies, the sacred, and the self.",
    intro: "This is not an art history hall. It is a history of identity technologies. Instead of asking whether a work is beautiful or which school it belongs to, the hall asks why humans make images, who is allowed to be represented, and how bodies, power, gender, the sacred, individuality, media, and algorithms shape 'who I am.'",
    exitQuestion: "When everyone manufactures, edits, and publishes their own image, is identity self-expression or the result of platform classification?",
    exitText: "You think you are looking at the exhibition, but you too are being recorded, classified, and presented."
  },
  science: {
    title: "Nature Becomes Formula",
    subtitle: "Scientific revolution and the computable world",
    imageAlt: "A dark science table with an astrolabe, telescope, microscope, prism, notebook, DNA model, and circuit board",
    timeline: "Science turned sky, body, heat, life, and intelligence into measurable, reproducible, modelable, and modifiable objects.",
    thesis: "The scientific revolution was not only more knowledge. It made the world measurable, reproducible, calculable, and transformable.",
    intro: "This hall is not just a science and technology display. It explains how humans moved nature from myth, experience, craft secrets, and authority into measurement, modeling, prediction, intervention, and engineering.",
    exitQuestion: "If Earth is not the center, humans are not the center of life, and consciousness is not the only form of intelligence, how can humans understand their specialness?",
    exitText: "Science weakens human illusions about specialness while giving humans almost godlike powers of transformation."
  },
  capital: {
    title: "Scheduled Humans",
    subtitle: "Machines, capital, and mass society",
    imageAlt: "A dark modern systems table with a punch clock, railway timetable, stock certificate, television, phone, and server lights",
    timeline: "Industrial machines, railway time, finance, state forms, media, and data platforms inserted ordinary people into schedulable systems.",
    thesis: "Modernity is not simply humans becoming freer. It is humans being connected to larger, faster, more abstract systems.",
    intro: "This is not an industrial revolution hall. It is a hall about the operating system of modern society. The core is not that machines are powerful, but that machines, capital, the state, media, consumption, and data connect ordinary people's time, bodies, desires, and identities into schedulable systems.",
    exitQuestion: "When self-expression depends on purchases, accounts, credit, profiles, and recommendations, can people still distinguish desire from need?",
    exitText: "The truest museum of modern civilization is not only in display cases, but in convenience stores, airports, factories, phone screens, and calendars."
  },
  future: {
    title: "Beyond the Boundary",
    subtitle: "After civilization gains godlike powers",
    imageAlt: "A dark future-history table with Earth, a command module model, a golden record, an ice core, gene-editing tools, and an AI chip",
    timeline: "When humans can alter Earth, life, intelligence, and cosmic self-description, the question shifts from capability to responsibility.",
    thesis: "Humanity's largest problem is no longer whether it can do something, but whether it can explain, limit, and bear what it does.",
    intro: "The tenth hall is not a future technology gallery. It is the tribunal of the whole civilization museum. The first nine halls ask how humans gained power. The tenth asks whether those powers have already exceeded our systems of governance, ethics, and meaning.",
    exitQuestion: "If we can alter Earth, life, intelligence, and the future, do we have institutions and ethics mature enough to manage those powers?",
    exitText: "The Voyager Golden Record is not technological bragging. It is humanity's first serious attempt to explain 'who we are' to unknown others."
  }
};

const unitTitles = {
  tools: ["Entrance", "Blades", "Fire", "Containers and Boats", "Materials and Machines", "Chips and AI"],
  agriculture: ["Entrance", "Domestication", "Granaries", "Villages", "Land", "Disease and Cities"],
  state: ["Records", "Identity", "Sacred Database", "Imperial Language", "Public Law", "Database State"],
  religion: ["Five Questions", "Death", "Power", "Suffering", "Community", "Cosmic Map"],
  war: ["Entrance", "Localized Violence", "Organized Violence", "Administrative Violence", "Mechanized Violence", "Industrialized and Abstracted Violence"],
  trade: ["Steppe Networks", "Silk Roads", "Indian Ocean", "Mediterranean", "Oceanic Expansion", "Industrial and Digital Globalization"],
  art: ["Entrance", "Body Symbols", "Images of Power", "Cosmic Position", "Birth of the Individual", "Platform Age"],
  science: ["Mathematized Sky", "Extended Senses", "Mathematical Universe", "Laboratory", "Heat, Work, and Machines", "Life and Intelligence"],
  capital: ["Entrance", "Machines and Labor", "Railways and Clocks", "Capital Trades the Future", "State and Individual", "Media, Consumption, Data"],
  future: ["Earth Boundary", "Self-Destruction Boundary", "Geological Boundary", "Life Boundary", "Intelligence Boundary", "Cosmic Boundary"]
};

const clueInfo = {
  "阿舍利手斧": ["Acheulean hand axe", "身体外包与标准化工具", "outsourced body capacity and standardized tools", "Smithsonian / British Museum", "official-link"],
  "陶罐/容器": ["Pottery vessel / container", "储存、计量、运输和延迟使用", "storage, measurement, transport, and delayed use", "museum collection pending", "pending"],
  "Boulton & Watt 蒸汽机": ["Boulton & Watt steam engine", "能源转换与工业资本主义", "energy conversion and industrial capitalism", "Science Museum Group", "official-link"],
  "Intel 4004": ["Intel 4004 microprocessor", "计算能力微型化与外部智能开端", "miniaturized computation and the beginning of outsourced intelligence", "Smithsonian", "official-link"],
  "AI 服务器": ["AI server", "模型计算、判断外包与数据中心能源", "model computation, outsourced judgment, and data-center energy", "technical source pending", "pending"],
  "驯化小麦/水稻": ["Domesticated wheat / rice", "农业锁定、剩余和季节性时间表", "agricultural lock-in, surplus, and seasonal timekeeping", "Smithsonian / archaeological source pending", "pending"],
  "石磨盘": ["Grinding stone", "谷物处理、劳动重复和定居日常", "grain processing, repeated labor, and settled daily life", "archaeological source pending", "pending"],
  "粮仓模型": ["Granary model", "剩余储存、分配和早期管理", "surplus storage, distribution, and early administration", "archaeological source pending", "pending"],
  "恰塔霍裕克": ["Çatalhöyük", "密集定居、家庭空间和村落社会", "dense settlement, household space, and village society", "UNESCO", "official-link"],
  "良渚": ["Liangzhu", "水利、玉器、等级和区域组织", "water systems, jade, hierarchy, and regional organization", "UNESCO", "official-link"],
  "行政泥板": ["Administrative clay tablet", "账目、义务和早期数据库", "accounts, obligations, and early databases", "British Museum / Met", "official-link"],
  "圆筒印章": ["Cylinder seal", "身份、授权和可复制的所有权标记", "identity, authorization, and repeatable ownership marks", "museum collection pending", "pending"],
  "甲骨文": ["Oracle bone inscription", "占卜、王权、战争和文字", "divination, kingship, war, and writing", "Chinese archaeological source pending", "pending"],
  "罗塞塔石碑": ["Rosetta Stone", "破译、帝国行政和殖民争议", "decipherment, imperial administration, and colonial controversy", "British Museum", "official-link"],
  "汉谟拉比法典": ["Code of Hammurabi stele", "法律公开化与王权", "public law and royal authority", "Louvre", "official-link"],
  "埃及木乃伊": ["Egyptian mummy", "死亡、身体保存和来世秩序", "death, bodily preservation, and afterlife order", "British Museum", "official-link"],
  "祖先牌位": ["Ancestor tablet", "家族记忆、祭祀和祖先秩序", "family memory, ritual, and ancestral order", "ritual source pending", "pending"],
  "圣髑盒": ["Reliquary", "圣物、身体碎片和共同体信任", "relics, bodily fragments, and communal trust", "Met", "official-link"],
  "佛教舍利容器": ["Buddhist reliquary container", "舍利、供养和神圣空间", "relics, devotion, and sacred space", "museum collection pending", "pending"],
  "曼荼罗": ["Mandala", "宇宙图、修行路径和精神秩序", "cosmic diagram, ritual path, and spiritual order", "Met", "official-link"],
  "创伤人骨": ["Trauma-marked human bone", "暴力回到身体和伤口证据", "violence returned to the body and evidence of injury", "archaeological source pending", "pending"],
  "青铜武器": ["Bronze weapon", "材料、身份和组织化冲突", "materials, status, and organized conflict", "museum collection pending", "pending"],
  "兵马俑军吏俑": ["Terracotta Army officer figure", "统一帝国与标准化生产", "unified empire and standardized production", "Mausoleum of the First Qin Emperor / UNESCO", "official-link"],
  "军粮清单": ["Military ration list", "后勤、文书和行政化暴力", "logistics, paperwork, and administrative violence", "archive source pending", "pending"],
  "无人机": ["Drone", "远程观察、远程打击和责任距离", "remote observation, remote force, and distance from responsibility", "technical source pending", "pending"],
  "Pazyryk 丝绸/地毯": ["Pazyryk silk / carpet", "草原网络、奢侈品和跨区域流动", "steppe networks, luxury goods, and long-distance movement", "Hermitage / museum source pending", "pending"],
  "美洲白银铸币": ["American silver coinage", "白银流动、殖民和全球价格", "silver flows, colonial extraction, and global prices", "museum collection pending", "pending"],
  "青花瓷": ["Blue-and-white porcelain", "工艺、贸易品味和早期全球化", "craft, traded taste, and early globalization", "Met / British Museum", "pending"],
  "集装箱": ["Shipping container", "标准化、供应链和全球分工", "standardization, supply chains, and global division of labor", "maritime / port source pending", "pending"],
  "海底光缆": ["Undersea cable", "信息距离压缩和数字全球化", "compressed information distance and digital globalization", "technical source pending", "pending"],
  "维伦多夫维纳斯": ["Venus of Willendorf", "身体、繁殖、性别和审美", "body, fertility, gender, and aesthetics", "Naturhistorisches Museum Wien", "official-link"],
  "法老坐像": ["Seated pharaoh statue", "权力肖像、永恒材料和统治面孔", "royal portraiture, durable material, and the face of rule", "museum collection pending", "pending"],
  "亚述猎狮浮雕": ["Assyrian lion-hunt relief", "帝国权力、狩猎图像和暴力表演", "imperial power, hunting imagery, and performed violence", "British Museum", "official-link"],
  "山水画": ["Landscape painting", "人和宇宙比例、精神空间和观看方式", "human scale, cosmic order, spiritual space, and ways of seeing", "museum collection pending", "pending"],
  "手机": ["Mobile phone", "自拍、平台身份和被观看的日常", "self-images, platform identity, and everyday visibility", "technology collection pending", "pending"],
  "星盘": ["Astrolabe", "天空计算、航海和时间秩序", "sky calculation, navigation, and ordered time", "Science Museum Group", "official-link"],
  "望远镜": ["Telescope", "远方天体进入证据系统", "distant bodies entering systems of evidence", "Science Museum Group", "official-link"],
  "显微镜": ["Microscope", "微小世界、医学证据和观察边界", "the microscopic world, medical evidence, and the boundary of observation", "Science Museum Group", "official-link"],
  "牛顿《原理》": ["Newton's Principia", "自然定律、数学宇宙和预测能力", "natural law, mathematical cosmos, and predictive power", "Royal Society / library source pending", "pending"],
  "DNA 模型": ["DNA model", "生命可读写和分子化解释", "life made readable and molecular explanation", "Wellcome / science source pending", "pending"],
  "GPU/AI 服务器": ["GPU / AI server", "并行计算、模型训练和智能基础设施", "parallel computation, model training, and intelligence infrastructure", "technical source pending", "pending"],
  "工厂打卡钟": ["Factory punch clock", "劳动时间、纪律和可计量工作", "labor time, discipline, and measurable work", "industrial collection pending", "pending"],
  "铁路时刻表": ["Railway timetable", "标准时间、排程和空间压缩", "standard time, scheduling, and compressed space", "Science Museum Group", "official-link"],
  "股票证书": ["Stock certificate", "资本所有权、风险和未来收益", "capital ownership, risk, and future returns", "archive source pending", "pending"],
  "电视机": ["Television set", "大众媒体、公众情绪和家庭观看", "mass media, public feeling, and domestic viewing", "media collection pending", "pending"],
  "智能手机": ["Smartphone", "平台生活、数据画像和注意力调度", "platform life, data profiling, and attention scheduling", "technology collection pending", "pending"],
  "蓝色弹珠照片": ["Blue Marble photograph", "地球整体视角和行星意识", "whole-Earth vision and planetary consciousness", "NASA", "official-link"],
  "核试验资料": ["Nuclear test record", "自毁能力、威慑和技术责任", "self-destruction capacity, deterrence, and technological responsibility", "archive source pending", "pending"],
  "CRISPR": ["CRISPR", "生命编辑、医学能力和伦理边界", "life editing, medical capacity, and ethical boundaries", "science source pending", "pending"],
  "AI 芯片": ["AI chip", "认知计算、模型推理和外包判断", "cognitive computation, model inference, and outsourced judgment", "technical source pending", "pending"],
  "Voyager 金唱片": ["Voyager Golden Record", "人类自我描述和宇宙边界", "human self-description and the cosmic boundary", "NASA", "official-link"]
};

const linkTypeEn = {
  官方教育资源: "official education resource",
  官方馆藏: "official collection",
  世界遗产: "World Heritage",
  教育资源: "education resource",
  馆方专题: "museum essay",
  馆方展厅: "museum gallery",
  官方项目: "official program",
  数字馆藏: "digital collection",
  官方资料: "official resource",
  官方档案: "official archive",
  开放图像库: "open image library"
};

const systemModules = [
  ["能量", "Energy", "火、农业、蒸汽、电力、数据中心", "fire, agriculture, steam, electricity, data centers"],
  ["信息", "Information", "泥板、文字、法律、印刷、数据库", "tablets, writing, law, printing, databases"],
  ["组织", "Organization", "村落、城市、国家、公司、平台", "villages, cities, states, companies, platforms"],
  ["信任", "Trust", "宗教、法律、货币、合同、信用", "religion, law, money, contracts, credit"],
  ["暴力", "Violence", "军队、帝国、总体战、核武器、网络战", "armies, empires, total war, nuclear weapons, cyberwar"],
  ["交换", "Exchange", "丝路、白银、集装箱、海底光缆", "Silk Roads, silver, containers, undersea cables"],
  ["身份", "Identity", "肖像、证件、媒体、手机、算法画像", "portraits, documents, media, phones, algorithmic profiles"],
  ["知识", "Knowledge", "实验、公式、模型、DNA、AI", "experiments, formulas, models, DNA, AI"],
  ["资本", "Capital", "工厂、铁路、股票、消费、平台", "factories, railways, stocks, consumption, platforms"],
  ["边界", "Boundary", "地球、生命、智能、宇宙", "Earth, life, intelligence, the cosmos"]
];

const sourceMarkdownPath = path.join(root, "chatgpt_share_pages", "extracted_conversations.md");
const sourceMarkdown = fs.existsSync(sourceMarkdownPath) ? fs.readFileSync(sourceMarkdownPath, "utf8") : "";
const sourceLines = sourceMarkdown.split(/\r?\n/);

function u(title, enTitle, marker, clues = []) {
  return { title, enTitle, marker, clues };
}

const sourceUnitPlan = {
  tools: [
    u("刀刃", "Blades", "第一单元：刀刃", ["阿舍利手斧"]),
    u("火", "Fire", "第二单元：火"),
    u("骨针、鱼钩、弓箭", "Bone Needles, Fishhooks, and Bows", "第三单元：骨针、鱼钩、弓箭"),
    u("容器", "Containers", "第四单元：容器", ["陶罐/容器"]),
    u("船", "Boats", "第五单元：船"),
    u("材料革命", "Material Revolutions", "第六单元：材料革命"),
    u("发动机", "Engines", "第七单元：发动机", ["Boulton & Watt 蒸汽机"]),
    u("电机与控制", "Electric Motors and Control", "第八单元：电机与控制"),
    u("芯片、机器人、AI服务器", "Chips, Robots, and AI Servers", "第九单元：芯片、机器人、AI服务器", ["Intel 4004", "AI 服务器"])
  ],
  agriculture: [
    u("从采集到驯化", "From Foraging to Domestication", "第一单元：从采集到驯化", ["驯化小麦/水稻", "石磨盘"]),
    u("剩余出现", "The Arrival of Surplus", "第二单元：剩余出现", ["粮仓模型"]),
    u("村落出现", "The Village Appears", "第三单元：村落出现", ["恰塔霍裕克"]),
    u("土地可管理化", "Land Becomes Manageable", "第四单元：土地可管理化", ["良渚"]),
    u("墓葬等级", "Burial Hierarchy", "第五单元：墓葬等级"),
    u("疾病与身体代价", "Disease and Bodily Cost", "第六单元：疾病与身体代价"),
    u("城市出现", "The City Appears", "第七单元：城市出现", ["良渚"])
  ],
  state: [
    u("账本先于文学", "Ledgers Before Literature", "第一单元：账本先于文学", ["行政泥板"]),
    u("印章与身份", "Seals and Identity", "第二单元：印章与身份", ["圆筒印章"]),
    u("向神提问，替王记录", "Questioning the Gods, Recording for the King", "第三单元：向神提问，替王记录", ["甲骨文"]),
    u("多语言帝国", "Multilingual Empire", "第四单元：多语言帝国", ["罗塞塔石碑"]),
    u("法律被刻在石头上", "Law Carved in Stone", "第五单元：法律被刻在石头上", ["汉谟拉比法典"]),
    u("秦制时刻", "The Qin Standardization Moment", "第六单元：秦制时刻"),
    u("法律穿越帝国", "Law Outlives Empire", "第七单元：法律穿越帝国"),
    u("人变成编号", "People Become Numbers", "第八单元：人变成编号")
  ],
  religion: [
    u("死后去哪里", "Where Do the Dead Go?", "死后去哪里：死亡不是终点", ["埃及木乃伊", "祖先牌位", "佛教舍利容器"]),
    u("谁有权统治", "Who Has the Right to Rule?", "谁有权统治：权力必须被神圣化"),
    u("苦难如何解释", "How Suffering Is Explained", "苦难如何解释：宗教是痛苦的解释机器"),
    u("社群如何凝聚", "How Communities Cohere", "社群如何凝聚：神圣物制造共同体", ["圣髑盒"]),
    u("宇宙如何被理解", "How the Cosmos Is Understood", "宇宙如何被理解：宗教是世界模型", ["曼荼罗"])
  ],
  war: [
    u("部落冲突", "Tribal Conflict", "第一单元：部落冲突", ["创伤人骨"]),
    u("城邦战争", "City-State War", "第二单元：城邦战争", ["青铜武器"]),
    u("帝国军队", "Imperial Armies", "第三单元：帝国军队", ["兵马俑军吏俑", "军粮清单"]),
    u("火药革命", "The Gunpowder Revolution", "第四单元：火药革命"),
    u("总体战", "Total War", "第五单元：总体战"),
    u("核武器", "Nuclear Weapons", "第六单元：核武器"),
    u("无人机与网络战", "Drones and Cyberwar", "第七单元：无人机与网络战", ["无人机"])
  ],
  trade: [
    u("草原网络", "Steppe Networks", "草原网络：移动性先于道路", ["Pazyryk 丝绸/地毯"]),
    u("丝绸之路", "Silk Roads", "丝绸之路：不是一条路"),
    u("印度洋网络", "Indian Ocean Networks", "印度洋网络：季风就是基础设施"),
    u("地中海网络", "Mediterranean Networks", "地中海网络：海把城市变成群聊"),
    u("大航海网络", "Oceanic Expansion Networks", "大航海网络：贸易变成武装公司", ["美洲白银铸币", "青花瓷"]),
    u("工业全球化", "Industrial Globalization", "工业全球化：蒸汽、铁路、电报、集装箱", ["集装箱"]),
    u("数字全球化", "Digital Globalization", "数字全球化：从货物流到数据流", ["海底光缆"])
  ],
  art: [
    u("身体成为符号", "The Body Becomes Symbol", "第一单元：身体成为符号", ["维伦多夫维纳斯"]),
    u("权力如何变成永恒形象", "How Power Becomes an Eternal Image", "第二单元：权力如何变成永恒形象", ["法老坐像", "亚述猎狮浮雕"]),
    u("理想身体如何被制造", "How the Ideal Body Is Made", "第三单元：理想身体如何被制造"),
    u("人如何把自己放进宇宙", "How Humans Place Themselves in the Cosmos", "第四单元：人如何把自己放进宇宙", ["山水画"]),
    u("个体的诞生", "The Birth of the Individual", "第五单元：个体的诞生"),
    u("真实感被机器复制", "Reality Is Mechanically Reproduced", "第六单元：真实感被机器复制"),
    u("大众想象的工业化", "The Industrialization of Mass Imagination", "第七单元：大众想象的工业化", ["电视机"]),
    u("每个人成为自己的策展人", "Everyone Becomes Their Own Curator", "第八单元：每个人成为自己的策展人", ["手机", "智能手机"]),
    u("AI之后，脸还属于你吗？", "After AI, Does Your Face Still Belong to You?", "第九单元：AI之后")
  ],
  science: [
    u("天空首先被数学化", "The Sky Is First Mathematized", "天空首先被数学化", ["星盘"]),
    u("感官被机器扩展", "The Senses Are Extended by Machines", "感官被机器扩展", ["望远镜", "显微镜"]),
    u("宇宙被改写", "The Universe Is Rewritten", "宇宙被改写", ["牛顿《原理》"]),
    u("自然被实验室化", "Nature Enters the Laboratory", "自然被实验室化"),
    u("热、功与机器", "Heat, Work, and Machines", "热、功与机器"),
    u("生命被历史化", "Life Becomes Historical", "生命被历史化"),
    u("生命被读写", "Life Becomes Readable and Writable", "生命被读写", ["DNA 模型"]),
    u("现实与智能被形式化", "Reality and Intelligence Are Formalized", "现实与智能被形式化", ["GPU/AI 服务器"])
  ],
  capital: [
    u("机器吞下手工劳动", "Machines Swallow Manual Labor", "第一单元：机器吞下手工劳动"),
    u("铁路、时钟与被同步的世界", "Railways, Clocks, and the Synchronized World", "第二单元：铁路、时钟与被同步的世界", ["铁路时刻表"]),
    u("资本如何交易未来", "How Capital Trades the Future", "第三单元：资本如何交易未来", ["股票证书"]),
    u("工人如何被纪律化", "How Workers Are Disciplined", "第四单元：工人如何被纪律化", ["工厂打卡钟"]),
    u("国家如何看见每个人", "How the State Sees Everyone", "第五单元：国家如何看见每个人"),
    u("大众舆论如何被制造", "How Public Opinion Is Manufactured", "第六单元：大众舆论如何被制造", ["电视机"]),
    u("消费社会如何制造“我想要”", "How Consumer Society Manufactures Desire", "第七单元：消费社会如何制造"),
    u("计算机与网络化个人", "Computers and the Networked Individual", "第八单元：计算机与网络化个人", ["智能手机"])
  ],
  future: [
    u("地球边界", "The Earth Boundary", "地球边界：我们第一次从外部看见自己", ["蓝色弹珠照片"]),
    u("自毁边界", "The Self-Destruction Boundary", "自毁边界：我们第一次拥有终结自身的能力", ["核试验资料"]),
    u("地质边界", "The Geological Boundary", "地质边界：人类成为行星级力量"),
    u("生命边界", "The Life Boundary", "生命边界：人类开始改写自身", ["CRISPR"]),
    u("智能边界", "The Intelligence Boundary", "智能边界：人类把认知外包给机器", ["AI 芯片"]),
    u("宇宙边界", "The Cosmic Boundary", "宇宙边界：人类第一次向非人类解释自己", ["Voyager 金唱片"])
  ]
};

function cleanSourceText(text) {
  return text
    .replace(/[^]*/g, "")
    .replace(/i[^]*/g, "")
    .replace(/^\s*---+\s*$/gm, "")
    .replace(/^\|[-:\s|]+\|$/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/第([一二三])层/g, "第$1点")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function extractSourceText(marker, fallback) {
  const start = sourceLines.findIndex((line) => line.includes(marker));
  if (start === -1) return fallback;
  const headingMatch = sourceLines[start].match(/^(#{1,6})\s+/);
  const headingLevel = headingMatch ? headingMatch[1].length : 1;
  let end = sourceLines.length;
  for (let index = start + 1; index < sourceLines.length; index += 1) {
    const match = sourceLines[index].match(/^(#{1,6})\s+/);
    if (match && match[1].length <= headingLevel) {
      end = index;
      break;
    }
  }
  return cleanSourceText(sourceLines.slice(start + 1, end).join("\n")) || fallback;
}

function compactText(text, maxLength) {
  const normalized = cleanSourceText(text)
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/\|/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (normalized.length <= maxLength) return normalized;
  const sliced = normalized.slice(0, maxLength);
  const boundary = Math.max(sliced.lastIndexOf("。"), sliced.lastIndexOf("；"), sliced.lastIndexOf("，"));
  return `${sliced.slice(0, boundary > 36 ? boundary + 1 : maxLength).trim()}…`;
}

function fallbackSourceText(hall, spec) {
  return `${spec.title} 是「${hall.title}」中的正式单元。这个页面保留原讨论的策展方向：用具体物件和制度场景说明文明机制，而不是把它压缩成一个关键词。`;
}

function t(value, en) {
  return { zh: value, en };
}

function makeUnitSummaryEn(hallEn, unitEn, index) {
  const beats = [
    `Places ${unitEn.toLowerCase()} at the entrance to ${hallEn}, turning an object or scene into evidence for a larger civilizational mechanism.`,
    `Reads ${unitEn.toLowerCase()} not as an isolated invention, but as a repeatable pattern that reorganized bodies, materials, institutions, and everyday life.`,
    `Follows ${unitEn.toLowerCase()} from historical objects into modern systems, showing how old mechanisms survive inside contemporary infrastructure.`,
    `Uses ${unitEn.toLowerCase()} to connect museum evidence with present-day questions about power, responsibility, dependency, and human self-understanding.`
  ];
  return beats[index % beats.length];
}

function makeUnitBodyEn(hallEn, unitEn, hallThesisEn) {
  return `This card treats ${unitEn.toLowerCase()} as a clue inside ${hallEn}. It asks what kind of capacity, constraint, or relationship becomes visible through the object. The point is not to admire a treasure in isolation, but to see how ${hallThesisEn.charAt(0).toLowerCase()}${hallThesisEn.slice(1)} In modern life, the same pattern often returns as infrastructure, data, logistics, institutions, screens, or everyday routines.`;
}

function slugify(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function clueIdForName(name) {
  return slugify(clueInfo[name]?.[0] || name);
}

function statusText(status) {
  const copy = {
    "official-link": ["官方链接", "official link"],
    pending: ["待补官方链接", "source pending"],
    "open-image-pending": ["开放图片待确认", "open image pending"],
    disputed: ["存在争议", "disputed"]
  };
  const value = copy[status] || copy.pending;
  return t(value[0], value[1]);
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hashText(value) {
  return [...value].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 2166136261);
}

function buildClues() {
  const names = [...new Set(oldHalls.flatMap((hall) => hall.nodes))];
  return names.map((name, index) => {
    const hall = oldHalls.find((item) => item.nodes.includes(name));
    const info = clueInfo[name] || [name, `${hall?.title || "世界博物馆"}线索`, `clue inside ${hallText[hall?.slug]?.title || "World Museum"}`, "source pending", "pending"];
    const id = clueIdForName(name);
    return {
      id,
      slug: id,
      file: `${id}.html`,
      number: String(index + 1).padStart(2, "0"),
      isKey: true,
      name: t(name, info[0]),
      mechanism: t(info[1], info[2]),
      hall: hall?.slug || "tools",
      source: t(info[3], info[3]),
      status: statusText(info[4]),
      license: t("图片许可待确认", "image license pending"),
      image: `assets/clues/${id}.svg`,
      imageAlt: t(`${name} 的文明线索图`, `Civilization clue image for ${info[0]}`),
      note: t(
        "第一版作为资料入口呈现；后续继续补充官方馆藏链接、开放图片许可和争议说明。",
        "Version one presents this as a source entry; official collection links, open image licenses, and dispute notes can be added next."
      )
    };
  });
}

function clueIdsForUnit(hall, unitIndex) {
  const nodes = hall.nodes || [];
  const picks = [nodes[unitIndex % nodes.length], nodes[(unitIndex + 1) % nodes.length], nodes[(unitIndex + 2) % nodes.length]].filter(Boolean);
  return [...new Set(picks)].map(clueIdForName);
}

function clueNames(clues, lang) {
  return clues.map((clue) => clue.name[lang] || clue.name.zh);
}

function detailZh(hall, unit, index, unitClues) {
  const objects = clueNames(unitClues, "zh");
  return {
    opening: unit.summary,
    coreIdea: unit.body,
    script: unit.sourceText,
    keyObjectLine: objects.length ? `本单元明确出现的物件：${objects.join("、")}。` : "",
    exitQuestion: hall.exitQuestion
  };
}

function detailEn(hallEn, unitEn, hall, unit, index, unitClues) {
  const objects = clueNames(unitClues, "en");
  const objectLine = objects.length ? `Key objects named for this page: ${objects.join(", ")}.` : "This page follows the objects and situations named in the original hall script.";
  const script = [
    `This page follows the original discussion for Hall ${hall.id}, where "${unitEn}" is a formal unit in the hall rather than a compressed keyword.`,
    unit.enBody,
    objectLine,
    `The script keeps the same curatorial move as the source: a concrete object, practice, or institution is used to expose a larger civilizational mechanism inside ${hallEn.title}.`
  ].join("\n\n");
  return {
    opening: unit.enSummary,
    coreIdea: unit.enBody,
    script,
    keyObjectLine: objectLine,
    exitQuestion: hallEn.exitQuestion
  };
}

function makeContent() {
  const clues = buildClues();
  const clueById = new Map(clues.map((clue) => [clue.id, clue]));
  const units = [];
  const halls = oldHalls.map((hall) => {
    const ht = hallText[hall.slug];
    const plannedUnits = sourceUnitPlan[hall.slug] || hall.units.map((unit, index) => ({
      ...unit,
      enTitle: unitTitles[hall.slug][index],
      marker: unit.title,
      clues: clueIdsForUnit(hall, index).map((id) => clues.find((clue) => clue.id === id)?.name.zh).filter(Boolean)
    }));
    const unitIds = plannedUnits.map((_, index) => `${hall.id}-${String(index + 1).padStart(2, "0")}`);
    plannedUnits.forEach((spec, index) => {
      const enTitle = spec.enTitle;
      const sourceText = extractSourceText(spec.marker, fallbackSourceText(hall, spec));
      const zhSummary = spec.summary || compactText(sourceText, 88);
      const zhBody = spec.body || compactText(sourceText, 190);
      const enSummary = spec.enSummary || `This unit follows the source discussion on ${enTitle.toLowerCase()} as a formal stop inside ${ht.title}.`;
      const enBody = spec.enBody || `It asks how ${enTitle.toLowerCase()} changes bodies, materials, institutions, memory, risk, or power inside the hall's larger argument: ${ht.thesis}`;
      const unit = {
        title: spec.title,
        summary: zhSummary,
        body: zhBody,
        sourceText,
        enSummary,
        enBody
      };
      const clueIds = [...new Set((spec.clues || []).map(clueIdForName))];
      const unitClues = clueIds.map((id) => clueById.get(id)).filter(Boolean);
      units.push({
        id: unitIds[index],
        hall: hall.slug,
        index: index + 1,
        file: `${String(index + 1).padStart(2, "0")}.html`,
        title: t(unit.title, enTitle),
        summary: t(unit.summary, unit.enSummary),
        body: t(unit.body, unit.enBody),
        clueIds,
        detail: {
          zh: detailZh(hall, unit, index, unitClues),
          en: detailEn(ht, enTitle, hall, unit, index, unitClues)
        }
      });
    });
    return {
      id: hall.id,
      slug: hall.slug,
      file: hall.file,
      accent: hall.accent,
      image: hall.image,
      title: t(hall.title, ht.title),
      subtitle: t(hall.subtitle, ht.subtitle),
      imageAlt: t(hall.imageAlt, ht.imageAlt),
      timeline: t(hall.timeline, ht.timeline),
      thesis: t(hall.thesis, ht.thesis),
      intro: t(hall.intro, ht.intro),
      unitIds,
      clueIds: hall.nodes.map(clueIdForName),
      links: hall.links.map((link) => ({
        title: link[0],
        url: link[1],
        type: t(link[2], linkTypeEn[link[2]] || "source")
      })),
      exitQuestion: t(hall.exitQuestion, ht.exitQuestion),
      exitText: t(hall.exitText, ht.exitText)
    };
  });

  return {
    uiData: {
      ui: {
      zh: {
        siteName: "世界博物馆",
        brandSubtitle: "From Fire To Starship",
        overview: "总览",
        home: "首页",
        timeline: "文明时间轴",
        clues: "文明线索",
        halls: "十个展厅",
        behind: "幕后",
        appendix: "来源与整理说明",
        distributedMuseum: "分布式世界博物馆",
        heroTitle: "从火种到星舰",
        heroSubtitle: "人类如何成为文明物种",
        heroCopy: "一张通往世界文明的地图：从石器、粮仓、泥板到芯片和星舰，每件物都指向真实资料，也指向一个更大的文明问题。",
        enterHalls: "进入十个展厅",
        browseTimeline: "浏览文明时间轴",
        openClues: "打开文明线索",
        statement: "人类文明不是伟大文物的集合，而是人类反复解决能量、信息、组织、信任、暴力、交换、身份、知识、资本和边界问题的历史。",
        hallsLead: "每个展厅都围绕一个文明机制展开，连接真实馆藏、机构资料和开放知识资源。",
        timelineLead: "先按年代和能力放大理解整座博物馆，再进入每个展厅看具体证据。",
        unitSection: "内容单元",
        enterDetail: "进入详情",
        representativeClues: "代表文明线索",
        cluePill: "线索",
        externalSources: "外部馆藏与资料",
        sourceLead: "",
        exitQuestion: "出口问题",
        previousHall: "上一厅",
        nextHall: "下一厅",
        backHome: "返回首页",
        continueTimeline: "继续",
        cluePageKicker: "文明线索",
        cluePageTitle: "把外部馆藏与知识资源整理成一张可追踪的文明线索网",
        cluePageIntro: "每条线索都代表一个文明机制。第一版先建立索引，后续逐项补充官方链接、开放图片许可、争议说明和替代线索。",
        routeTitle: "沿着人类能力放大的顺序穿过十个展厅",
        routeIntro: "这条时间轴先给第一次浏览的人一条清晰路径：工具、农业、国家、宗教、战争、贸易、艺术、科学、资本，最后抵达未来边界。",
        routeH2: "从工具到未来边界",
        operatingSystem: "文明机制模块",
        operatingSystemLead: "这个视角回答文明靠哪些模块运行。",
        unitKicker: "内容单元",
        backToHall: "返回展厅",
        backToClues: "返回文明线索",
        previousUnit: "上一单元",
        nextUnit: "下一单元",
        keyObject: "关键物件",
        keyObjectSection: "关键物件 / 文明线索",
        todayRelation: "当代参照",
        connections: "线索说明",
        relatedClues: "线索列表",
        relatedUnits: "相关内容单元",
        relatedHall: "所属展厅",
        clueDetail: "线索详情",
        openClue: "打开线索",
        clueSource: "资料来源",
        clueStatus: "校验状态",
        imageLicense: "图片许可",
        detailScript: "展厅脚本",
        coreIdea: "核心判断",
        sortLabel: "排序",
        filterHallLabel: "筛选展厅",
        filterKeyLabel: "筛选关键物件",
        sortNumber: "编号",
        sortHall: "展厅",
        sortName: "名称",
        allHalls: "全部展厅",
        allClues: "全部线索",
        keyOnly: "关键物件",
        nonKeyOnly: "非关键物件",
        emptyClues: "没有符合条件的线索。",
        footer: "所有展品均作为外部链接和知识线索呈现；图片只在许可明确时本地展示。",
        languageName: "中文"
      },
      en: {
        siteName: "World Museum",
        brandSubtitle: "From Fire to Starship",
        overview: "Overview",
        home: "Home",
        timeline: "Civilization Timeline",
        clues: "Civilization Clues",
        halls: "Ten Halls",
        behind: "Behind the Scenes",
        appendix: "Sources and Method",
        distributedMuseum: "Distributed World Museum",
        heroTitle: "From Fire to Starship",
        heroSubtitle: "How humans became a civilizational species",
        heroCopy: "A map into world civilization: from stone tools, granaries, and tablets to chips and starships, every object points to real sources and to a larger civilizational question.",
        enterHalls: "Enter the Ten Halls",
        browseTimeline: "Browse the Timeline",
        openClues: "Open Civilization Clues",
        statement: "Human civilization is not a collection of great objects. It is the history of repeatedly solving problems of energy, information, organization, trust, violence, exchange, identity, knowledge, capital, and boundaries.",
        hallsLead: "Each hall follows one civilizational mechanism and connects it to real collections, institutional resources, and open knowledge.",
        timelineLead: "First follow chronology and the amplification of human capacity, then enter each hall for the evidence.",
        unitSection: "Content Units",
        enterDetail: "Enter detail",
        representativeClues: "Representative Civilization Clues",
        cluePill: "Clue",
        externalSources: "External Collections and Resources",
        sourceLead: "",
        exitQuestion: "Exit Question",
        previousHall: "Previous Hall",
        nextHall: "Next Hall",
        backHome: "Back Home",
        continueTimeline: "Continue",
        cluePageKicker: "Civilization Clues",
        cluePageTitle: "A traceable clue network for external collections and knowledge resources",
        cluePageIntro: "Each clue represents a civilizational mechanism. Version one builds the index first; official links, image licenses, disputes, and alternatives can be added item by item.",
        routeTitle: "Move through the ten halls in the order of amplified human capacity",
        routeIntro: "This timeline gives first-time visitors a clear path: tools, agriculture, state, religion, war, trade, art, science, capital, and finally the future boundary.",
        routeH2: "From Tools to Future Boundaries",
        operatingSystem: "Civilizational Mechanisms",
        operatingSystemLead: "This view answers which modules make civilization run.",
        unitKicker: "Content Unit",
        backToHall: "Back to Hall",
        backToClues: "Back to Clues",
        previousUnit: "Previous Unit",
        nextUnit: "Next Unit",
        keyObject: "Key Object",
        keyObjectSection: "Key Objects / Civilization Clues",
        todayRelation: "Relation to Today",
        connections: "Connections",
        relatedClues: "Related Civilization Clues",
        relatedUnits: "Related Content Units",
        relatedHall: "Related Hall",
        clueDetail: "Clue Detail",
        openClue: "Open Clue",
        clueSource: "Source",
        clueStatus: "Verification Status",
        imageLicense: "Image License",
        detailScript: "Gallery Script",
        coreIdea: "Core Idea",
        sortLabel: "Sort",
        filterHallLabel: "Filter by Hall",
        filterKeyLabel: "Filter by Key Object",
        sortNumber: "Number",
        sortHall: "Hall",
        sortName: "Name",
        allHalls: "All Halls",
        allClues: "All Clues",
        keyOnly: "Key Objects",
        nonKeyOnly: "Non-key Clues",
        emptyClues: "No clues match these filters.",
        footer: "All objects are presented as external links and knowledge clues; images are displayed locally only when permissions are clear.",
        languageName: "English"
      }
      },
    homeImage: "assets/world-museum-hero.png",
    homeImageAlt: {
      zh: "文明物件构成的博物馆主视觉：石器、泥板、谷物、陶器、星盘、集装箱、芯片与航天器",
      en: "A museum hero image composed of civilization objects: stone tool, tablet, grain, pottery, astrolabe, container, chip, and spacecraft"
    },
    systemModules: systemModules.map(([zhTitle, enTitle, zhText, enText]) => ({
      title: t(zhTitle, enTitle),
      text: t(zhText, enText)
    })),
    appendix: {
      shareLinks: [
        ["世界博物馆镇馆之宝", "World Museum core objects", "https://chatgpt.com/share/6a34c681-d284-83ec-b3a9-c45ad34d8988"],
        ["第一厅：工具", "Hall 01: Tools", "https://chatgpt.com/share/6a34c6d5-3dd4-83ec-9117-631d24234344"],
        ["第二厅：农业", "Hall 02: Agriculture", "https://chatgpt.com/share/6a34c6e6-3d9c-83ec-9cc5-06666a962977"],
        ["第三厅：国家", "Hall 03: State", "https://chatgpt.com/share/6a34c6af-c4f0-83ec-baf0-1379ceab4f73"],
        ["第四厅：宗教", "Hall 04: Religion", "https://chatgpt.com/share/6a34c6f8-0a90-83ec-a14f-271eb4b7bbdb"],
        ["第五厅：战争", "Hall 05: War", "https://chatgpt.com/share/6a34c725-3c2c-83ec-a04a-ece8217c7327"],
        ["第六厅：贸易", "Hall 06: Trade", "https://chatgpt.com/share/6a34c714-eb50-83ec-a2d3-7105e1530eed"],
        ["第七厅：艺术", "Hall 07: Art", "https://chatgpt.com/share/6a34c704-f8f0-83ec-ade8-bfddb497f694"],
        ["第八厅：科学", "Hall 08: Science", "https://chatgpt.com/share/6a34c694-6c8c-83ec-ae01-9f51db7972dc"],
        ["第九厅：资本", "Hall 09: Capital", "https://chatgpt.com/share/6a34c6c5-43dc-83ec-8319-31e2ab7b2e6c"],
        ["第十厅：未来", "Hall 10: Future", "https://chatgpt.com/share/6a34c671-78c4-83ec-81da-3d52a49687f4"]
      ]
    }
    },
    halls,
    units,
    clues
  };
}

function shell({ title, page, depth = "", hall = "", unit = "", clue = "", subtitle = "" }) {
  const prefix = depth === "unit" ? "../../" : depth ? "../" : "";
  const dataDepth = depth ? ` data-depth="${depth}"` : "";
  const dataHall = hall ? ` data-hall="${hall}"` : "";
  const dataUnit = unit ? ` data-unit="${unit}"` : "";
  const dataClue = clue ? ` data-clue="${clue}"` : "";
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title} | 世界博物馆</title>
  <link rel="stylesheet" href="${prefix}assets/styles.css?v=${staticVersion}" />
</head>
<body data-page="${page}"${dataDepth}${dataHall}${dataUnit}${dataClue} data-title="${title}">
  <div class="site-shell">
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark">WM</div><div><h1 class="brand-title">世界博物馆</h1><p class="brand-subtitle">${subtitle || "From Fire To Starship"}</p></div></div>
      <nav id="siteNav" aria-label="站点导航"></nav>
    </aside>
    <main class="main">
      <div class="topbar"><div class="topbar-title" id="topbarTitle">${title}</div><div class="topbar-actions"><a class="icon-button" href="${prefix}index.html" title="首页" aria-label="首页">⌂</a></div></div>
      <div class="page" id="app"></div>
      ${page === "home" ? `<footer class="site-footer page" id="siteFooter"></footer>` : ""}
    </main>
  </div>
  <script src="${prefix}assets/data/ui.js?v=${staticVersion}"></script>
  <script src="${prefix}assets/data/halls.js?v=${staticVersion}"></script>
  <script src="${prefix}assets/data/units.js?v=${staticVersion}"></script>
  <script src="${prefix}assets/data/clues.js?v=${staticVersion}"></script>
  <script src="${prefix}assets/site.js?v=${staticVersion}"></script>
</body>
</html>
`;
}

function cleanHtmlFiles(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir)) {
    const file = path.join(dir, entry);
    if (fs.statSync(file).isFile() && entry.endsWith(".html")) fs.unlinkSync(file);
  }
}

function writeShells(content) {
  fs.writeFileSync(path.join(root, "index.html"), shell({ title: "世界博物馆", page: "home" }));
  fs.writeFileSync(path.join(root, "nodes.html"), shell({ title: "文明线索", page: "nodes", subtitle: "文明线索" }));
  fs.writeFileSync(path.join(root, "routes.html"), shell({ title: "文明时间轴", page: "routes", subtitle: "文明时间轴" }));
  fs.writeFileSync(path.join(root, "appendix.html"), shell({ title: "来源与整理说明", page: "appendix", subtitle: "资料附录" }));

  for (const hall of content.halls) {
    fs.writeFileSync(
      path.join(root, "halls", hall.file),
      shell({ title: `第${Number(hall.id)}厅：${hall.title.zh}`, page: "hall", depth: "hall", hall: hall.slug, subtitle: `第${Number(hall.id)}厅` })
    );
    const hallUnits = content.units.filter((unit) => unit.hall === hall.slug);
    const unitDir = path.join(root, "units", `${hall.id}-${hall.slug}`);
    fs.mkdirSync(unitDir, { recursive: true });
    cleanHtmlFiles(unitDir);
    hallUnits.forEach((unit, index) => {
      fs.writeFileSync(
        path.join(unitDir, unit.file),
        shell({
          title: `${hall.id}-${String(index + 1).padStart(2, "0")} ${unit.title.zh}`,
          page: "unit",
          depth: "unit",
          hall: hall.slug,
          unit: String(index + 1).padStart(2, "0"),
          subtitle: `${hall.id} ${hall.title.zh}`
        })
      );
    });
  }

  const clueDir = path.join(root, "clues");
  fs.mkdirSync(clueDir, { recursive: true });
  cleanHtmlFiles(clueDir);
  content.clues.forEach((clue) => {
    fs.writeFileSync(
      path.join(clueDir, clue.file),
      shell({ title: clue.name.zh, page: "clue", depth: "clue", clue: clue.slug, subtitle: "文明线索" })
    );
  });
}

function writeClueImages(content) {
  const dir = path.join(root, "assets", "clues");
  fs.mkdirSync(dir, { recursive: true });
  content.clues.forEach((clue) => {
    const hall = content.halls.find((item) => item.slug === clue.hall);
    const accent = hall?.accent || "#0f766e";
    const hash = hashText(clue.id);
    const hue = hash % 360;
    const rotate = (hash % 24) - 12;
    const x = 110 + (hash % 72);
    const y = 88 + ((hash >> 3) % 48);
    const r = 42 + (hash % 18);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="${escapeXml(clue.imageAlt.zh)}">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#17130f"/>
      <stop offset="0.56" stop-color="#3b3024"/>
      <stop offset="1" stop-color="#f2dfb8"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="42%" r="54%">
      <stop offset="0" stop-color="hsl(${hue} 78% 72%)" stop-opacity="0.7"/>
      <stop offset="0.55" stop-color="${accent}" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="16"/>
    </filter>
  </defs>
  <rect width="1200" height="800" fill="url(#bg)"/>
  <rect width="1200" height="800" fill="url(#glow)"/>
  <path d="M96 618 C280 528 456 672 635 586 C790 512 924 514 1104 602 L1104 732 L96 732 Z" fill="#16120e" opacity="0.72"/>
  <ellipse cx="600" cy="610" rx="410" ry="62" fill="#0d0b08" opacity="0.36" filter="url(#soft)"/>
  <g transform="translate(600 390) rotate(${rotate})">
    <path d="M-${x} ${y} C-${x + 54} ${y - 150}, -${r} -${y}, 0 -${y + 34} C${r} -${y}, ${x + 54} ${y - 150}, ${x} ${y} C${x - 72} ${y + 34}, -${x - 72} ${y + 34}, -${x} ${y} Z" fill="#e7d5ad" opacity="0.92"/>
    <path d="M0 -${y + 20} C-${r} -${y / 2}, -${r + 18} ${y / 2}, 0 ${y + 14} C${r + 18} ${y / 2}, ${r} -${y / 2}, 0 -${y + 20} Z" fill="${accent}" opacity="0.34"/>
    <circle cx="-${r + 48}" cy="${r}" r="${r / 2}" fill="#fff2cf" opacity="0.55"/>
    <circle cx="${r + 52}" cy="-${r / 2}" r="${r / 2.4}" fill="#1a1510" opacity="0.32"/>
  </g>
  <g opacity="0.38">
    <path d="M168 168 H1032" stroke="#f6e7c2" stroke-width="2"/>
    <path d="M168 632 H1032" stroke="#f6e7c2" stroke-width="2"/>
    <circle cx="168" cy="168" r="7" fill="#f6e7c2"/>
    <circle cx="1032" cy="632" r="7" fill="#f6e7c2"/>
  </g>
</svg>
`;
    fs.writeFileSync(path.join(dir, `${clue.slug}.svg`), svg);
  });
}

const content = makeContent();
const dataDir = path.join(root, "assets", "data");
fs.mkdirSync(dataDir, { recursive: true });
fs.writeFileSync(path.join(dataDir, "ui.js"), `window.WM_UI = ${JSON.stringify(content.uiData, null, 2)};\n`);
fs.writeFileSync(path.join(dataDir, "halls.js"), `window.WM_HALLS = ${JSON.stringify(content.halls, null, 2)};\n`);
fs.writeFileSync(path.join(dataDir, "units.js"), `window.WM_UNITS = ${JSON.stringify(content.units, null, 2)};\n`);
fs.writeFileSync(path.join(dataDir, "clues.js"), `window.WM_CLUES = ${JSON.stringify(content.clues, null, 2)};\n`);
writeClueImages(content);
writeShells(content);
console.log(`Generated ${content.halls.length} halls, ${content.units.length} unit pages, and ${content.clues.length} clue pages.`);
