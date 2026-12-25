(()=>{
'use strict';
const records=[{"stamp":"2025-11-01 17:00","id":0,"title":"从消费看韩国 · 体面与负债","g":0,"date":"2025-11-01","dur":"17:01","url":"https://www.douyin.com/video/7567616643786935552","like":"70.6万","num":706000,"secs":1021},{"stamp":"2026-03-13 18:00","id":1,"title":"委内瑞拉 · 资源的诅咒","g":0,"date":"2026-03-13","dur":"21:00","url":"https://www.douyin.com/video/7616573491575295270","like":"38.8万","num":388000,"secs":1260},{"stamp":"2026-08-13 17:00","id":2,"title":"泰国（上）· 金融危机与增长","g":0,"date":"2026-08-13","dur":"16:14","url":"https://www.douyin.com/video/7673313814082800911","like":"34.5万","num":345000,"secs":974},{"stamp":"2026-12-23 17:00","id":3,"title":"对话何一 · 财富与自由","g":4,"date":"2026-12-23","dur":"45:51","url":"https://www.douyin.com/video/7722183304123878666","like":"10.8万","num":108000,"secs":2751},{"stamp":"2026-12-10 17:00","id":4,"title":"堂吉诃德 · 折扣店里的秩序","g":1,"date":"2026-12-10","dur":"21:07","url":"https://www.douyin.com/video/7716783883307453737","like":"4.2万","num":42000,"secs":1267},{"stamp":"2026-12-03 17:01","id":5,"title":"法拉利 · 稀缺的价格","g":1,"date":"2026-12-03","dur":"21:20","url":"https://www.douyin.com/video/7714914849196690742","like":"2.3万","num":23000,"secs":1280},{"stamp":"2026-11-19 17:50","id":6,"title":"Anthropic · IPO 与 AI 估值","g":1,"date":"2026-11-19","dur":"18:35","url":"https://www.douyin.com/video/7709786364539161919","like":"7.4万","num":74000,"secs":1115},{"stamp":"2026-11-06 16:00","id":7,"title":"探访底特律 · 破产之后","g":0,"date":"2026-11-06","dur":"27:50","url":"https://www.douyin.com/video/7704891772551351587","like":"5.4万","num":54000,"secs":1670},{"stamp":"2026-10-23 17:00","id":8,"title":"越南制造 · 外资与本土","g":0,"date":"2026-10-23","dur":"24:22","url":"https://www.douyin.com/video/7699324021447445760","like":"3.0万","num":30000,"secs":1462},{"stamp":"2026-10-14 17:00","id":9,"title":"手机、社交与生育选择","g":3,"date":"2026-10-14","dur":"13:26","url":"https://www.douyin.com/video/7695259059573886235","like":"5.3万","num":53000,"secs":806},{"stamp":"2026-10-05 17:00","id":10,"title":"美国运通 · 黑卡的生意","g":1,"date":"2026-10-05","dur":"20:46","url":"https://www.douyin.com/video/7691407157182369033","like":"25.8万","num":258000,"secs":1246},{"stamp":"2026-09-24 17:00","id":11,"title":"上市推迟，谁拿走了收益？","g":3,"date":"2026-09-24","dur":"13:32","url":"https://www.douyin.com/video/7688378100454919424","like":"11.1万","num":111000,"secs":812},{"stamp":"2026-09-14 17:00","id":12,"title":"奶茶盲测 · 开店是门好生意吗？","g":2,"date":"2026-09-14","dur":"20:10","url":"https://www.douyin.com/video/7684900079689305371","like":"6.2万","num":62000,"secs":1210},{"stamp":"2026-09-02 17:00","id":13,"title":"阿根廷（下）· 经济崩盘","g":0,"date":"2026-09-02","dur":"16:14","url":"https://www.douyin.com/video/7680607417486429478","like":"2.6万","num":26000,"secs":974},{"stamp":"2026-08-27 17:00","id":14,"title":"阿根廷（上）· 百年困局","g":0,"date":"2026-08-27","dur":"19:08","url":"https://www.douyin.com/video/7678549406286646574","like":"6.5万","num":65000,"secs":1148},{"stamp":"2026-08-19 17:00","id":15,"title":"泰国（下）· 政变、债务与老龄化","g":0,"date":"2026-08-19","dur":"11:50","url":"https://www.douyin.com/video/7675195851236494638","like":"1.3万","num":13000,"secs":710},{"stamp":"2026-08-05 10:30","id":16,"title":"SpaceX · 估值里的预期","g":1,"date":"2026-08-05","dur":"20:35","url":"https://www.douyin.com/video/7670357444802907442","like":"2.2万","num":22000,"secs":1235},{"stamp":"2026-07-25 20:45","id":17,"title":"SpaceX · 工程与成本","g":1,"date":"2026-07-25","dur":"28:37","url":"https://www.douyin.com/video/7666408490222521663","like":"3.0万","num":30000,"secs":1717},{"stamp":"2026-07-10 17:00","id":18,"title":"能力与运气 · 认知偏差","g":3,"date":"2026-07-10","dur":"16:35","url":"https://www.douyin.com/video/7660175254639217946","like":"3.0万","num":30000,"secs":995},{"stamp":"2026-07-01 07:00","id":19,"title":"价格和价值的区别","g":3,"date":"2026-07-01","dur":"11:12","url":"https://www.douyin.com/video/7657213343454792995","like":"2.7万","num":27000,"secs":672},{"stamp":"2026-06-26 17:00","id":20,"title":"赵长鹏的选择","g":4,"date":"2026-06-26","dur":"23:39","url":"https://www.douyin.com/video/7654786846802611494","like":"5.6万","num":56000,"secs":1419},{"stamp":"2026-06-15 14:18","id":21,"title":"足球背后的权力分配","g":2,"date":"2026-06-15","dur":"23:16","url":"https://www.douyin.com/video/7651498868781206820","like":"4.3万","num":43000,"secs":1396},{"stamp":"2026-05-27 17:00","id":22,"title":"特斯拉 · 从造车到人工智能","g":1,"date":"2026-05-27","dur":"23:47","url":"https://www.douyin.com/video/7643319746082966822","like":"17.3万","num":173000,"secs":1427},{"stamp":"2026-05-10 17:00","id":23,"title":"澳大利亚的资源禀赋","g":0,"date":"2026-05-10","dur":"21:28","url":"https://www.douyin.com/video/7638136254495788338","like":"12.2万","num":122000,"secs":1288},{"stamp":"2026-04-24 17:00","id":24,"title":"石油美元如何运转","g":0,"date":"2026-04-24","dur":"20:38","url":"https://www.douyin.com/video/7632153064228588827","like":"5.3万","num":53000,"secs":1238},{"stamp":"2026-04-11 18:28","id":25,"title":"美国新镀金时代（下）","g":0,"date":"2026-04-11","dur":"14:47","url":"https://www.douyin.com/video/7627441310235954441","like":"5.2万","num":52000,"secs":887},{"stamp":"2026-04-11 18:26","id":26,"title":"美国新镀金时代（上）","g":0,"date":"2026-04-11","dur":"14:31","url":"https://www.douyin.com/video/7627440817883368750","like":"6.6万","num":66000,"secs":871},{"stamp":"2026-03-27 18:00","id":27,"title":"博茨瓦纳 · 钻石的另一面","g":0,"date":"2026-03-27","dur":"20:43","url":"https://www.douyin.com/video/7621280311246196018","like":"32.9万","num":329000,"secs":1243},{"stamp":"2026-02-27 18:00","id":28,"title":"阿联酋（下）· 繁荣的隐忧","g":0,"date":"2026-02-27","dur":"07:25","url":"https://www.douyin.com/video/7611414724898573611","like":"5.1万","num":51000,"secs":445},{"stamp":"2026-02-19 18:00","id":29,"title":"阿联酋（上）· 流量与资本","g":0,"date":"2026-02-19","dur":"15:46","url":"https://www.douyin.com/video/7606825014112865545","like":"24.7万","num":247000,"secs":946},{"stamp":"2026-02-04 18:00","id":30,"title":"新加坡 · 繁荣的代价","g":0,"date":"2026-02-04","dur":"24:25","url":"https://www.douyin.com/video/7602510229716094260","like":"5.9万","num":59000,"secs":1465},{"stamp":"2026-01-22 18:00","id":31,"title":"AI 时代的教育","g":3,"date":"2026-01-22","dur":"15:56","url":"https://www.douyin.com/video/7598063503135526159","like":"1.9万","num":19000,"secs":956},{"stamp":"2026-01-09 18:00","id":32,"title":"教育投入与就业错位","g":3,"date":"2026-01-09","dur":"18:27","url":"https://www.douyin.com/video/7593266821482958115","like":"6.4万","num":64000,"secs":1107},{"stamp":"2025-12-31 18:00","id":33,"title":"游戏股的 2025 年","g":2,"date":"2025-12-31","dur":"11:51","url":"https://www.douyin.com/video/7589879227646790950","like":"2.4万","num":24000,"secs":711},{"stamp":"2025-12-12 18:00","id":34,"title":"从消费看俄罗斯 · 幸与罚","g":0,"date":"2025-12-12","dur":"25:44","url":"https://www.douyin.com/video/7582648852327435560","like":"11.2万","num":112000,"secs":1544},{"stamp":"2025-11-14 18:00","id":35,"title":"从消费看印度 · 黄金与身份","g":0,"date":"2025-11-14","dur":"21:28","url":"https://www.douyin.com/video/7572387208393526568","like":"34.0万","num":340000,"secs":1288},{"stamp":"2025-10-16 19:00","id":36,"title":"从消费看美国 · 信用与消费","g":0,"date":"2025-10-16","dur":"18:02","url":"https://www.douyin.com/video/7561308962327383331","like":"13.0万","num":130000,"secs":1082},{"stamp":"2025-10-05 19:00","id":37,"title":"任天堂 · 理解玩家","g":1,"date":"2025-10-05","dur":"25:20","url":"https://www.douyin.com/video/7557230717307014415","like":"2.4万","num":24000,"secs":1520},{"stamp":"2025-09-04 20:00","id":38,"title":"爱马仕 · 稀缺与品牌","g":1,"date":"2025-09-04","dur":"17:44","url":"https://www.douyin.com/video/7545910121042365748","like":"1.3万","num":13000,"secs":1064},{"stamp":"2025-08-24 20:00","id":39,"title":"从消费看中国 · 需求变迁","g":0,"date":"2025-08-24","dur":"20:01","url":"https://www.douyin.com/video/7541915205014506787","like":"2.5万","num":25000,"secs":1201},{"stamp":"2025-08-18 21:05","id":40,"title":"Costco · 零售生意","g":1,"date":"2025-08-18","dur":"15:24","url":"https://www.douyin.com/video/7539911051991600399","like":"7057","num":7057,"secs":924},{"stamp":"2025-07-08 21:45","id":41,"title":"主动基金为何跑输大盘？","g":3,"date":"2025-07-08","dur":"16:24","url":"https://www.douyin.com/video/7524702951915392271","like":"3685","num":3685,"secs":984},{"stamp":"2025-06-23 23:32","id":42,"title":"K-pop · 造星的产业链","g":2,"date":"2025-06-23","dur":"12:36","url":"https://www.douyin.com/video/7519163868975779112","like":"8.3万","num":83000,"secs":756},{"stamp":"2025-06-09 21:48","id":43,"title":"NBA 的收入与估值","g":2,"date":"2025-06-09","dur":"11:47","url":"https://www.douyin.com/video/7513945169453010228","like":"2.3万","num":23000,"secs":707},{"stamp":"2025-04-29 01:26","id":44,"title":"泡泡玛特 · 盲盒背后的生意","g":1,"date":"2025-04-29","dur":"13:56","url":"https://www.douyin.com/video/7498416713580498235","like":"4.5万","num":45000,"secs":836}],images={"dc0":"media/dc0.jpg","dc1":"media/dc1.jpg","dc2":"media/dc2.jpg","dc3":"media/dc3.jpg","dc4":"media/dc4.jpg","dc5":"media/dc5.jpg","dc6":"media/dc6.jpg","dc7":"media/dc7.jpg","dc8":"media/dc8.jpg","dc9":"media/dc9.jpg","dc10":"media/dc10.jpg","dc11":"media/dc11.jpg","dc12":"media/dc12.jpg","dc13":"media/dc13.jpg","dc14":"media/dc14.jpg","dc15":"media/dc15.jpg","dc16":"media/dc16.jpg","dc17":"media/dc17.jpg","dc18":"media/dc18.jpg","dc19":"media/dc19.jpg","dc20":"media/dc20.jpg","dc21":"media/dc21.jpg","dc22":"media/dc22.jpg","dc23":"media/dc23.jpg","dc24":"media/dc24.jpg","dc25":"media/dc25.jpg","dc26":"media/dc26.jpg","dc27":"media/dc27.jpg","dc28":"media/dc28.jpg","dc29":"media/dc29.jpg","dc30":"media/dc30.jpg","dc31":"media/dc31.jpg","dc32":"media/dc32.jpg","dc33":"media/dc33.jpg","dc34":"media/dc34.jpg","dc35":"media/dc35.jpg","dc36":"media/dc36.jpg","dc37":"media/dc37.jpg","dc38":"media/dc38.jpg","dc39":"media/dc39.jpg","dc40":"media/dc40.jpg","dc41":"media/dc41.jpg","dc42":"media/dc42.jpg","dc43":"media/dc43.jpg","dc44":"media/dc44.jpg","studio":"media/studio.jpg","f7-0":"media/f7-0.jpg","f7-2":"media/f7-2.jpg","f7-3":"media/f7-3.jpg","f7-4":"media/f7-4.jpg","f7-5":"media/f7-5.jpg","f10-0":"media/f10-0.jpg","f10-1":"media/f10-1.jpg","f10-3":"media/f10-3.jpg","f10-4":"media/f10-4.jpg","f0-0":"media/f0-0.jpg","f0-2":"media/f0-2.jpg","f0-3":"media/f0-3.jpg","f0-4":"media/f0-4.jpg","loc3":"media/loc3.jpg","ax0":"media/ax0.jpg","evidence/take0_0":"media/take0_0.jpg","evidence/take0_5":"media/take0_5.jpg","evidence/take0_9":"media/take0_9.jpg","evidence/take0_12":"media/take0_12.jpg","evidence/take0_18":"media/take0_18.jpg","evidence/take0_23":"media/take0_23.jpg","evidence/take0_28":"media/take0_28.jpg","evidence/take0_198":"media/take0_198.jpg","evidence/take0_993":"media/take0_993.jpg","evidence/take1_0":"media/take1_0.jpg","evidence/take1_5":"media/take1_5.jpg","evidence/take1_8":"media/take1_8.jpg","evidence/take1_15":"media/take1_15.jpg","evidence/take1_21":"media/take1_21.jpg","evidence/take1_24":"media/take1_24.jpg","evidence/take1_29":"media/take1_29.jpg","evidence/take1_50":"media/take1_50.jpg","evidence/take1_1254":"media/take1_1254.jpg","evidence/take2_0":"media/take2_0.jpg","evidence/take2_3":"media/take2_3.jpg","evidence/take2_10":"media/take2_10.jpg","evidence/take2_13":"media/take2_13.jpg","evidence/take2_16":"media/take2_16.jpg","evidence/take2_22":"media/take2_22.jpg","evidence/take2_28":"media/take2_28.jpg","evidence/take2_300":"media/take2_300.jpg","evidence/take2_370":"media/take2_370.jpg","zy0":"media/zy0.webp","zy2":"media/zy2.webp","zy6":"media/zy6.webp","zy7":"media/zy7.webp","zy8":"media/zy8.webp"};
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>';
const links={dy:"https://www.douyin.com/user/MS4wLjABAAAAZkMaSSslmxps_02MBasEPF83BpQC9F_zzbm0Ew3MKvcyj6YUfV_CTT-ZJzcFdPSX",bi:"https://space.bilibili.com/3546832103803197/upload/video",yt:"https://www.youtube.com/@EvelynsLens",pod:"https://www.xiaoyuzhoufm.com/podcast/679f62fe6f71cd8df0ec1a77"};
const external=a=>{a.target='_blank';a.rel='noopener noreferrer';return a};
all('[data-src]').forEach(a=>a.href=links[a.dataset.src]);
all('a[href^="http"]').forEach(external);

const change=(img,key,alt)=>{if(!img.closest('#zhiyu')&&!img.hasAttribute('loading'))img.loading='lazy';img.alt=alt;img.classList.remove('switch');img.src=images[key];void img.offsetWidth;img.classList.add('switch')};
const closeReads = [
 {
  name:'韩国消费',title:'从消费看韩国 · 生存游戏',kind:'从外貌到负债',hook:'韩国，一个把面子刻进骨子里的社会。',
  reason:'封面写「生存游戏」，标题说要看消费，镜头却先给一张脸。直到第 23 秒，「债」字出现，观众才知道这三件事怎样连起来。接下来要解释的是，想过得体面，为什么会变成一家人的成本？',
  frames:[
    [0,'让「面子」有一张脸','针筒和剪刀悬在一张正脸上方。台词里的「面子」既指外貌，又指社会评价。一个词就把两层意思接上了。'],
    [5,'把个人选择放进人群','一张脸变成一群戴口罩的人。构图从特写拉到群像，提示观众接下来要讨论一种集体压力。'],
    [9,'换回真人，说出判断','上一秒画面失焦，随即切到暖色客厅。她开始摆出整容和美妆的例子，开头的象征画面有了日常参照。'],
    [12,'把一句比例拍成三张脸','街拍后并排出现三张头像，中间那张换成缠绷带的脸。观众只看画面，也知道她想强调三人中的一人。'],
    [18,'素材停下，让转折被听见','商店和货架连续出现后，画面回到她本人。接下来几个取样点都留在同一机位，等她把话题转到经济账。'],
    [23,'一个字改写前面的镜头','黑底上先露出旗纹，随后出现「债」。前面那些购物镜头忽然有了第二种读法，钱从哪里来？'],
    [28,'高亮一根柱，给眼睛留时间','柱状图从逐根升起到突出红柱、补上参照线。她把读图分成几步，先让观众找到韩国，再看它和其他经济体差在哪。']
  ],
  structure:[
    ['00:00','先写反差，再抛出问题','先讲外貌消费，再翻到负债。随后用人均收入曲线、消费占比饼图和储蓄对比，拆开「收入不低，钱却去哪了」这个疑问。'],
    ['02:04','倒回增长从哪里来','地图、工业旧影和历史人物依次出场。03:18 的「夹缝中生存」第一次出现，讲的是一个国家面对的处境。'],
    ['05:31','把国家处境缩到个人','从等级观念谈到体面。这里承接开场那张脸，也为下段转向好岗位的竞争预留了理由。'],
    ['06:37','把压力换算成家庭开支','07:28 看财阀吸纳就业的横条图，08:55 看家庭教育支出，10:09 切到年金机构。好岗位、教育和养老，依次回到同一本账。'],
    ['10:44','从钱花在哪，转到财富存在哪','11:50 的首都圈房价图与 13:03 的股市集中度图形成对照。她把住房放到家庭积累财富的选项里解释。'],
    ['14:37','让同一种竞争呈现两面','考场之后出现自动化设备和生产线。结尾同时摆出产业竞争力和个人承担的代价，再回到最初的生存压力。']
  ],
  logicTitle:'把国家的「生存」还给个人',
  logic:'开场的脸是现象，账单是疑问，岗位与家庭资产才是她给出的解释。她把观众的第一反应从「为什么这么爱美」带到「如果机会集中，我敢不敢少投入一点」。这一步让观众能把自己放进故事里。',
  pace:'00:09–00:17 连续换街头、头像、口播和货架。00:18–00:22 留在口播，00:23 才亮「债」。抢注意力的部分多换场，改变理解的那句话反而让画面停下来。',
  pair:[[198,'第一次，国家的处境'],[993,'再一次，人群的处境']],
  motif:'同一句话，换一次主语。03:18 的黑底字卡在 16:33 叠到人群上。紧接着，繁华商街与伏案学生并置，片名里的「生存游戏」终于落到了人身上。',
  lesson:'写消费题时，先挑一个人人认得的动作，接着翻一页账。想让人记住哪笔代价，就把那个词单独留在画面上。',
  marks:'vvvvvvvvvpvggppvvvpppppggggggg',tag:'用一个字切换话题'
 },
 {
  name:'资源诅咒',title:'恶魔降临 1.0 · 资源是诅咒？',kind:'把因果写成选择题',hook:'如果你想彻底搞垮一个国家，你会怎么做？',
  reason:'封面已经点出「资源诅咒」，她仍然有悬念可讲。让观众先想一个答案，再把「剥夺」和「赠予」放在同一道题里。观众想追下去的，是后一种看似慷慨的办法为什么可能更糟。',
  frames:[
    [0,'先把问题交给镜头前的人','从客厅中景起手，不到一秒推近到脸。问题里的主语是「你」，先请观众自己出个主意。'],
    [5,'给直觉一个熟悉的画面','问题刚落下，冲突场面与遮脸的人接连出现。观众很容易先联想到剥夺、破坏或动荡。'],
    [8,'先写下最容易选的答案','黑底白字把第一种办法定格。接着画面按资源、港口等词切换，让「失去一切」变成能看见的损失。'],
    [15,'回到沙发，给第一轮收尾','前一组素材结束，她摊开双手。到 00:17 再切近景，提出第二种办法。一次景别变化替代了小标题。'],
    [21,'相同字卡，意思翻转','沿用第一张卡的黑底白字，却把剥夺换成送金砖。版式不变，观众一眼就能看出两个动词的方向相反。'],
    [24,'照着前一组的节奏再走一次','油田、矿井、成堆钞票接连出现。第一轮每切一次都在拿走东西，这一轮每切一次都在增加财富。'],
    [29,'停在矛盾上，先不给解释','00:27 后回到口播，她说完「没然后了」，让观众等下一步。随后才转去讲点金术，给经济学概念找了一个可视化的故事。']
  ],
  structure:[
    ['00:00','让观众选，再讲一个寓言','两种办法摆完，00:35 引入米达斯。点什么都能变成金子，连原本需要的东西也失去了。约 00:59 才给出「丰饶悖论」这个名字。'],
    ['02:29','把神话换成历史样本','西班牙的白银、瑙鲁的矿产和委内瑞拉的石油接力出现。国家与年代在变，观众要找的是相同的困境。'],
    ['04:39','从列举转到解释','用委内瑞拉拆开钱从哪来、又流向哪里。先看资源收入和进口，再看出口结构、补贴与财政压力。图解开始承担因果说明。'],
    ['10:06','拿挪威检验前面的判断','同样有石油，结局却不同。她把镜头对准海外投资与基金管理，迫使观众重新考虑，资源多是不是就一定会出问题。'],
    ['14:35','把原因再往前推一步','追问发现资源之前已有怎样的制度和产业。18:02 又专门回应制裁这一解释，检查前面的叙述是否遗漏了别的条件。'],
    ['18:55','把结论放回开头那道题','多国散点图把个案放在一起。最后回到米达斯，观众已经能补出开头省略的条件，收到金砖以后，谁来决定怎么用它？']
  ],
  logicTitle:'挪威为什么要到第十分钟才来？',
  logic:'如果停在委内瑞拉，观众很容易把「资源多」直接当成原因。等赚钱和花钱的路径解释清楚，再放进同样产油的挪威，观众就能主动找差异。反例把问题从「有多少资源」改成「谁能管住这笔收入」。',
  pace:'00:08 和 00:21 各出一张黑底字卡，后面各接一组大约四秒的素材。口播、字卡、举例的顺序重复了两遍。节奏越相似，「拿走」和「送来」的矛盾越明显。',
  pair:[[50,'米达斯得到点金术之后'],[1254,'同一幅画回到片尾']],
  motif:'00:50，父女插画把神话里的代价具象化。20:54，再用同一幅画和一句短评收尾。中间讲过流程图、基金和制度，结尾只用一个观众已经认识的画面。',
  lesson:'给反常识选题写两个形式对称的选项。先解释为什么其中一个说得通，再安排一个会推翻简单答案的反例。',
  marks:'pppppvvpggvvvvpppppvvggvvvvppp',tag:'用两轮相同节奏做反转'
 },
 {
  name:'泰国上篇',title:'泰国 · 断裂的亚洲小龙梦（上）',kind:'让画面先说出反差',hook:'泰国，在微笑与松弛之下，藏着一道深深的伤疤。',
  reason:'标题已告诉观众要讲 1997 年，开场先给今天的游客印象。约第 3 秒，构图几乎没动，金色笑脸却闪成青黑色。观众先看见裂痕，随后才需要知道裂痕从何而来。',
  frames:[
    [0,'从一张观众认识的明信片开始','金色头饰、明亮背景、居中的人脸。字幕先给地名，人物慢慢露出微笑，给下一拍留下可对照的表情。'],
    [3,'保持构图，突然改变气氛','约 00:03 出现水平故障纹，暖色笑脸转成青黑冷脸。「伤疤」这个词和色调的突变一起出现。静音看也能读到转折。'],
    [10,'短镜头堆出游客记忆','从 00:06 的寺庙到海湾、笑脸、食物和价签，几乎每个名词都有一幅画面。先让观众认出自己熟悉的旅行体验。'],
    [13,'把转折交还给讲述者','00:12 回到客厅，镜头停在她身上。这里的短句强调游客看不到什么，为下一串相反的画面划开界线。'],
    [16,'让第二组画面回答第一组','城市分界线之后切到居住环境、等级礼仪和老人。素材从旅行者喜欢的东西，转到当地人长期面对的压力。'],
    [22,'把现在的问题倒推回过去','她再次出镜，短暂停一下，接着换成旧街景。前一段讲游客与居民看到的差别，下一段讲过去和今天的差别。'],
    [28,'把失去的可能性摆出来','街头、车流和城市天际线交替出现，字幕回顾高速增长时期。先让人知道泰国曾经离什么很近，1997 年的转折才有分量。']
  ],
  structure:[
    ['00:00','先立两组反差','游客的松弛对照居民的压力，过去的高速增长对照今天的停滞。00:32 发问，00:35 用收入曲线接住这个问题。'],
    ['00:47','给复杂事件找一个人物','先引出索罗斯，再插进采访影像。01:02 左右转黑，裂开的佛像和断香接上片名。人物让观众有了进入金融危机的入口。'],
    ['01:20','把危机拆成可跟随的动作','从 1997 年倒查外资、地产和固定汇率。03:47 用资金流向图交代关系，05:00 与 06:10 分两次把同一笔交易算完。'],
    ['07:32','换掉观众正在追的问题','多国复苏曲线出现。既然受到冲击的国家不止一个，为什么恢复速度不同？只解释危机如何发生，已经不足以回答。'],
    ['08:00','把时间拉长，再找对照','从历史上的调适策略、宗教与社会缓冲机制讲起，再引入韩国作比较。镜头由金融市场转向地图、历史照片和普通人的日常。'],
    ['14:52','用产业证据收住上集','教育比较、出口结构图和电子工厂，把讨论落到谁掌握产业能力。15:59 出现冲突画面，16:04 预告下一集，留下政治问题。']
  ],
  logicTitle:'在故事中途，换一道更难的题',
  logic:'前半段有一个具体年份和一个醒目人物，最容易被记住。但「危机为什么爆发」和「此后为什么恢复得慢」需要两组证据。07:32 的跨国曲线正好把这两个问题分开，让后半段谈历史与产业有了理由。',
  pace:'00:06–00:11 用短镜头列游客印象，00:12–00:14 回口播，00:15–00:21 再列社会压力。到交易算例，画面开始重复使用相同的版式，给观众留出对照数字的时间。',
  pair:[[300,'交易的前半步，先借入'],[370,'回到原图，补完后半步']],
  motif:'05:00 的算例先让人看清交易起点。约 70 秒后，06:10 回到同一版式，右侧补完购回与归还。两次出现之间穿插事件进展，观众仍能顺着原来的位置读下去。',
  lesson:'如果一个事件只能解释开端，就在中段加入同样经历过它的对照对象。用结果的差别，自然引出第二个问题。',
  marks:'vvvvvvvvvvvvpppvvvvvvvpvvvvvvv',tag:'让两段素材夹住一句转折'
 }
];

const topBox=$('#top3'),rankGroup=$('.ranks'),stepsBox=$('.filmsteps'),framesName=(idx,time)=>'evidence/take'+idx+'_'+time;
const padTwo=x=>String(x).padStart(2,'0'),clockText=sec=>padTwo(Math.floor(sec/60))+':'+padTwo(sec%60);
const rankSelects=[],lineSelects=[];
let chosenRank=0;
function focusRank(index){
 readRank(index);
 const target=rankSelects[index];target.focus({preventScroll:true});
 rankGroup.scrollIntoView({block:'start'});
}
closeReads.forEach((d,i)=>{
 const r=records[i],button=document.createElement('button'),line=document.createElement('button');
 button.innerHTML='<span class="rNo display">0'+(1+i)+'</span><img loading="lazy" src="'+images['dc'+i]+'" alt=""><span class="rankinfo"><b>'+d.name+'</b><small>'+r.like+' 赞</small></span><span class="rankmark"></span>';
 button.setAttribute('aria-label','第 '+(i+1)+' 名，'+d.name+'，'+r.like+' 赞');
 button.onclick=()=>readRank(i);rankSelects.push(button);rankGroup.append(button);
 const count=[...d.marks].filter(l=>l==='p').length;
 line.setAttribute('aria-label',d.name+'，30 个样本中本人出镜 '+count+' 次，回看开场');
 line.innerHTML='<b>'+d.name+' <small>↗</small></b><span class="track">'+[...d.marks].map((m,j)=>'<i class="k-'+m+'" title="'+clockText(j)+' '+({p:'本人出镜',v:'情境与资料画面',g:'字卡与图解'})[m]+'"></i>').join('')+'</span><span class="ct display">'+count+' <em>/ 30</em></span>';
 line.onclick=()=>focusRank(i);lineSelects.push(line);$('.comparecuts').append(line)
});
function readRank(index){
 chosenRank=index;const d=closeReads[index],r=records[index];
 rankSelects.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
 $('.cutmeta span').textContent=r.date.replaceAll('-','.')+'　/　'+r.dur;
 external($('.cutmeta a')).href=r.url;
 $('.readhook blockquote').textContent='「'+d.hook+'」';
 $('.readhook p').textContent=d.reason;
 $('.readerline b').textContent='0'+(index+1)+'　/　'+d.title;
 const changeView=(j)=>{
   const [t,lead,body]=d.frames[j];
   change($('.mainshot img'),framesName(index,t),d.name+' '+clockText(t)+' '+lead);
   $('.clue b').textContent=clockText(t);
   $('.clue strong').textContent=lead;
   $('.clue p').textContent=body;
   Array.from(stepsBox.children).forEach((b,k)=>b.setAttribute('aria-pressed',k===j))
 };
 stepsBox.replaceChildren();
 d.frames.forEach(([sec,lead],j)=>{
   const button=document.createElement('button');
   button.innerHTML='<img alt="" loading="lazy" src="'+images[framesName(index,sec)]+'"><span>'+clockText(sec)+'</span>';
   button.setAttribute('aria-label',clockText(sec)+' '+lead);button.onclick=()=>changeView(j);
   button.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    const n=d.frames.length,a=e.key==='Home'?0:e.key==='End'?n-1:(j+n+(e.key==='ArrowLeft'?-1:1))%n;
    stepsBox.children[a].focus({preventScroll:true});changeView(a);
   };
   stepsBox.append(button)
 });
 changeView(0);
 $('.acts ol').innerHTML=d.structure.map(([time,title,words])=>'<li><time class="display">'+time+'</time><div><h4>'+title+'</h4><p>'+words+'</p></div></li>').join('');
 $('.logic h4').textContent=d.logicTitle;
 $('.explanation').textContent=d.logic;
 $('.speed').textContent=d.pace;
 $('.match').innerHTML=d.pair.map(([t,alt])=>'<figure><img alt="'+alt+'" loading="lazy" src="'+images[framesName(index,t)]+'"><figcaption>'+clockText(t)+'　'+alt+'</figcaption></figure>').join('');
 $('.echo').textContent=d.motif;
 $('.ruleline p').textContent=d.lesson;
 if(index===0){
   const apply=document.createElement('a');apply.href='#zhiyu';apply.className='zyapply';
   apply.textContent='延伸练习 · 用知屿拆一笔补习费 ↓';
   $('.ruleline p').append(apply)
 }
 const n=(index+1)%3;
 $('.nextread').innerHTML='下一篇 · '+closeReads[n].name+arrow;
 $('.nextread').onclick=()=>focusRank(n);
}
$('.changer').onclick=()=>{rankSelects[chosenRank].focus({preventScroll:true});rankGroup.scrollIntoView({block:'start'})};
readRank(0);

const zyViews=[
 ['zy2','工作台','用每日精选和知识库推荐，找到今天想写的事。'],
 ['zy6','每日早报','先读摘要，再回到原始出处核对时间和细节。'],
 ['zy7','八问分析','从谁赚钱、谁承担成本等角度，找到故事里的人。'],
 ['zy8','同行动态','把同行的新作品和当天的热点放在一起，找出还没人追问的地方。']
];
const zyButtons=all('.zymodes button'),zyLens=$('#zyzoom'),zyLab=$('#zylab'),zyBig=$('#zyzoom img');
function chooseDemo(i){
 const [k,title,text]=zyViews[i];zyButtons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 change($('.monitor img'),k,'知屿 · '+title+'界面');
 zyBig.src=images[k];zyBig.alt='知屿 · '+title+'界面截图';
 $('#zoomtitle').textContent='知屿　/　'+title;
 $('.zydesc').textContent=text;
 $('.monitor').setAttribute('aria-label','放大查看知屿'+title+'界面')
}
zyButtons.forEach((b,i)=>b.onclick=()=>chooseDemo(i));chooseDemo(0);
$('#viewDemo').onclick=$('.monitor').onclick=()=>zyLens.showModal();
$('#tryIt').onclick=()=>zyLab.showModal();
const questions=[
 ['谁在赚钱','一笔补习费，最后分给了谁？','从一张真实收据开始。分别核对教师课酬、教室租金、平台抽成和招生支出，看看哪一项最容易被家长低估。'],
 ['谁承担成本','除了学费，谁还在为这节课付钱？','跟拍一次放学到回家的路，把接送、等候、减少的休息时间也记下来。再问家长，如果少上一节课，这段时间会留给谁。'],
 ['谁制定规则','补习班的下课时间，谁说了算？','选一座城市，先核对当地关于营业时间的具体规定，再去看一张课表。把明文规定与家长实际遇到的安排分开讲。'],
 ['谁有最终决定权','谁能替孩子按下退课键？','围绕一次续费，分别问孩子、家长和老师。三个人各有担心，最后谁出钱、谁决定、谁得去上课？'],
 ['为何这样设计','补习班为什么想让家长一次买一学期？','找两份不同的报名方案，对比单课价格、退费条件和名额保留规则。问机构怎样排班，也问家长为什么愿意提前付款。'],
 ['谁负责','承诺提分却没有进步，家长找谁？','从招生文案切到实际合同，把销售人员的说法、机构承诺和可以核实的成绩记录分开呈现。'],
 ['哪里反直觉','如果全班都补课，谁的排名会上升？','让两张成绩表同时出现。一张看个人分数，另一张看班级名次。用一个假设说明分数提高和排名变化是两个问题，再用真实访谈检验。'],
 ['普通人能学什么','续费之前，能不能先算一节课的真实成本？','拿一周课程表，记下学费、通勤、作业和休息时间，再和孩子一起列出能观察到的变化。让观众带走一张可以自己填的表。']
];
function showAngle(i){
 all('#zyoptions button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('#zyanswer h3').textContent=questions[i][1];$('#zyanswer p').textContent=questions[i][2]
}
questions.forEach(([title],i)=>{
 const b=document.createElement('button');b.innerHTML='<span>'+padTwo(i+1)+'</span>'+title;b.onclick=()=>showAngle(i);$('#zyoptions').append(b)
});showAngle(6);
const zySize=$('#zysize'),zyCanvas=$('.zycanvas');
function setZoom(isLarge){
 zySize.setAttribute('aria-pressed',isLarge);
 zySize.textContent=isLarge?'适合窗口':'放大';
 zyCanvas.classList.toggle('magnified',isLarge);
 zyCanvas.scrollTo(0,0)
}
zySize.onclick=()=>setZoom(zySize.getAttribute('aria-pressed')!=='true');
zyLens.addEventListener('close',()=>setZoom(false));

const format=n=>n<10000?n+'':(n/10000).toLocaleString('zh-CN',{maximumFractionDigits:2})+' 万';
const sets=[
 ['国家与宏观',0,'韩国的消费',27,'博茨瓦纳的钻石','从一个家庭怎么花钱，讲到一个国家怎样分配财富。五条「从消费看」的点赞中位数是 13 万。即便去掉三条置顶，剩余 17 条宏观作品的中位数也有 5.9 万赞。'],
 ['公司与生意',10,'美国运通的黑卡',5,'法拉利的稀缺','先找一个品牌最反常的规矩。黑卡要等邀请，法拉利有钱也未必买得到。黑卡篇拿到 25.8 万赞，在这组里排第一，在 B 站也以 57.7 万播放位居她的 20 条投稿之首。'],
 ['行业机制',42,'K-pop 的造星工厂',12,'一杯奶茶的成本','观众已经认识偶像，也买过奶茶。她把镜头从台前移向幕后，追问训练生由谁投资、一杯奶茶卖完后店主还能留下多少钱。'],
 ['投资与社会',18,'能力和运气',32,'教育投入的回报','常从个人选择切入，再追问环境给了多少机会。把成绩归功于能力时，运气占多少？个人不断追加教育投入，产业能提供对应的岗位吗？'],
 ['人物访谈与传记',3,'何一的选择',20,'赵长鹏的转折','一条访谈，一条人物传记。共同点是把财富故事还原成当事人的选择。一边是成名后失去的自由，另一边是结果揭晓前承担的风险。样本只有两条，尚难判断长期表现。']
];
const lookup=sets.map((s,g)=>records.filter(r=>r.g===g));
const topic=$('.topicMenu'),category=$('#category'),lib=$('#archive'),menu=$('#menu');
sets.forEach(([name],g)=>{
 const button=document.createElement('button');button.innerHTML=name+'<sup>'+lookup[g].length+'</sup>';button.setAttribute('aria-label',name+'，'+lookup[g].length+' 条');
 button.addEventListener('click',()=>choose(g));button.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&(e.movementX||e.movementY))choose(g)});button.addEventListener('focus',()=>choose(g));topic.append(button);
 category.add(new Option(name,g))
});
let chosen=-1;
function choose(g){
 if(g===chosen)return;chosen=g;
 const [name,a,first,b,second,copy]=sets[g];
 all('.topicMenu button').forEach((but,i)=>but.setAttribute('aria-pressed',i===g));
 for(const [selector,id,caption] of [['.s1',a,first],['.s2',b,second]]){
 const node=external($(selector));node.href=records[id].url;node.setAttribute('aria-label',caption+'，查看原作');node.querySelector('b').textContent=caption+' ↗';node.querySelector('span').textContent=records[id].like+' 赞 · '+records[id].dur;change(node.querySelector('img'),'dc'+id,caption+'篇封面')
 }
 const values=lookup[g].map(x=>x.num).sort((a,b)=>a-b),n=values.length;
 const median=(values[(n-1)>>1]+values[n>>1])/2;
 $('.focus span').textContent='占作品数 '+(n/45*100).toFixed(1)+'%　/　点赞中位数 '+format(median);
 $('.focus p').textContent=copy;const action=$('.focus button');action.dataset.open=g;action.innerHTML='查看这 '+n+' 条作品'+arrow;
}
choose(0);
const stories=[
 {id:0,name:'韩国消费',title:'面子，怎样写进家庭账本？',lines:[
 ['00:00','先说一种熟悉的压力','开场聊体面和外貌。观众还没碰到经济学术语，已经能想起自己为合群花过的钱。',0,'在客厅中面对镜头讲述消费压力'],
 ['06:37','从个人偏好转向经济结构','中段回看韩国的工业化和财阀经济。问题从人为什么在意面子，变成好工作和社会地位为什么如此集中。',2,'韩国城市的黑白历史影像'],
 ['10:44','用家庭资产检验前面的解释','讲到住房、财富结构和债务时，体面有了可以算的成本。一个抽象的社会观察，落到了每个月还能支配多少钱。',3,'韩国篇分析居民财富构成的口播画面'],
 ['14:37','回到竞争中的人','结尾把个人的努力与整体的拥挤放在一起。每个人都怕落后，当所有人同时增加投入，谁的处境真的改善了？',4,'学生在教室里低头答题']
 ]},
 {id:10,name:'美国运通',title:'一张黑卡，怎么讲满二十分钟？',lines:[
 ['00:00','把一个具体物件举到镜头前','有钱也不能直接申请，这张卡到底卖的是什么？黑卡给了观众一个记得住的物件，也留下了关于定价权的问题。',0,'爱武林手持卡片讲解申请条件'],
 ['02:08','从富豪的黑卡切到押运生意','时间突然退到淘金热。押送贵重物品与管理支付看起来毫无关联，中间那条线索是客户为什么敢把钱交给你。',1,'美国淘金热时期的历史插图'],
 ['12:47','把信任翻译成一笔交易','到这里才展开商业模式。把发卡、商户和持卡人的关系放在同一张图里，前面讲的信任就变成了收费能力。',3,'画面用三张卡区分支付品牌'],
 ['17:17','换个日常场景检验结论','讲到 Costco，镜头从少数人的身份象征转向多数人的日常消费。黑卡吸引了注意力，普通交易说明这门生意靠什么持续运转。',4,'爱武林讨论黑卡之外的业务']
 ]},
 {id:7,name:'底特律',title:'一座城市，为什么要到现场看？',lines:[
 ['00:00','先给观众看一处断裂','走进废弃厂区，镜头里还能辨认过去的工业规模。繁华如何走到破产，先成了一个看得见的疑问。',0,'爱武林走进底特律旧厂房'],
 ['09:37','用地图追踪人和钱的去向','画面从一条街拉远到城区和郊区。哪些人能够迁走、哪些人只能留下，决定了工业变化为什么会影响市政收入。',2,'底特律城市区域分布图'],
 ['14:01','让一栋房子带出一笔成本','一美元的房子有多便宜？站在旧宅前讲购房之后的处境，比只报一串房价更容易让人理解城市衰退。',3,'创作者站在一座老宅前'],
 ['19:30','用翻新的建筑修正第一印象','废墟之后再给观众看正在恢复的街区。城市里有衰退也有复苏，结尾才有空间追问技术进步让谁获益。',4,'底特律修复建筑的玻璃天顶']
 ]}
];
let activeStory=-1;
function story(index){
 const {id,name,title,lines}=stories[index],r=records[id];
 activeStory=index;
 all('[data-key]').forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
 $('.study h3').textContent=title;
 const chapterBox=$('.chapters');chapterBox.replaceChildren();
 const link=external($('.stillFoot a'));link.href=r.url;
 lines.forEach(([time,headline,copy],k)=>{
 let section=document.createElement('div');section.className='chapter';
 section.innerHTML='<button aria-controls="ch'+k+'"><span>'+time+'</span>'+headline+'</button><p id="ch'+k+'">'+copy+'</p>';
 section.firstChild.onclick=()=>pick(k);chapterBox.append(section)
 });
 function pick(n){
 all('.chapter').forEach((node,j)=>{node.firstChild.setAttribute('aria-expanded',n===j);node.lastChild.hidden=n!==j});
 const [time,,,key,alt]=lines[n];change($('.screen img'),'f'+id+'-'+key,alt);$('.stillFoot span').textContent=name+'　'+time+' / '+r.dur+'　·　'+r.like+' 赞'
 }
 pick(0)
}
story(0);
all('[data-key]').forEach(el=>el.onclick=()=>{if(+el.dataset.key!==activeStory)story(+el.dataset.key)});
all('[data-case]').forEach(el=>el.addEventListener('click',()=>story(+el.dataset.case)));
for(const [a,b,name] of [[2,15,'泰国'],[29,28,'阿联酋'],[14,13,'阿根廷'],[26,25,'美国镀金时代']]){
 let block=document.createElement('div');block.className='pairs';
 block.innerHTML='<span>'+name+'</span><div>'+[a,b].map((idx,k)=>'<a target="_blank" rel="noopener noreferrer" aria-label="'+name+(k?'下集':'上集')+'，'+records[idx].like+'赞" href="'+records[idx].url+'" style="--n:'+(records[idx].num/3450)+'%">'+records[idx].like+'</a>').join('')+'</div>';$('#pairs').append(block)
}
const early=records.slice().sort((a,b)=>a.stamp.localeCompare(b.stamp)).slice(0,12),barList=$('#startBars');
const barNames=['盲盒','NBA','K-pop','基金','零售','中国','爱马仕','任天堂','美国','韩国','印度','俄罗斯'];
function showEarly(i){
 const r=early[i],a=external($('.selectedWork'));a.href=r.url;a.querySelector('b').textContent=r.title;a.querySelector('span').textContent=r.like+' 赞';
 [...barList.children].forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
}
early.forEach((r,i)=>{
 let b=document.createElement('button');b.setAttribute('aria-label',r.date+' '+r.title+'，'+r.like+'赞');
 b.style.setProperty('--pct',String(r.num/7060)+'%');b.innerHTML='<span>'+r.like.replace('万','')+'</span><i></i><small>'+barNames[i]+'</small>';
 b.onclick=b.onfocus=()=>showEarly(i);b.onpointermove=e=>{if(e.pointerType==='mouse'&&(e.movementX||e.movementY)&&b.getAttribute('aria-pressed')!=='true')showEarly(i)};barList.append(b)
});
showEarly(9);
const cards=all('.events article'),covers=all('.sleeves img');
cards.forEach((a,i)=>{
 const btn=document.createElement('button');btn.setAttribute('aria-label','前往第 '+(i+1)+' 阶段');btn.onclick=()=>a.scrollIntoView({block:'center'});$('.steps').append(btn);
 const copy=covers[i].cloneNode();copy.className='mob-cover';a.prepend(copy)
});
let period=-1;
function swapPeriod(n){if(period===n)return;period=n;
 $('.book').style.background=['#eee0bb','#d6e1d3','#d7d3ee','#f3d6c3'][n];$('.year').textContent=n<2?'2025':'2026';
 $('.bookfoot span').textContent='0'+(n+1)+' / 04';
 cards.forEach((a,k)=>{covers[k].classList.toggle('active',k===n);covers[k].setAttribute('aria-hidden',k!==n);$('.steps').children[k].classList.toggle('active',k===n);$('.steps').children[k].setAttribute('aria-pressed',k===n)})
}
const search=$('#search'),sort=$('#sort'),panel=$('.archList');
const also={0:'面子 体面 生存游戏',1:'石油 恶魔降临',2:'1997 断裂的亚洲小龙梦 亚洲金融危机',3:'币安 访谈',7:'汽车 城市',10:'american express',12:'盲测',17:'太空',20:'cz 币安',27:'恶魔降临 非洲之钻',28:'迪拜',29:'迪拜',35:'黄金枷锁',37:'nintendo',38:'hermes',42:'韩国 韩流 kpop',44:'潮玩'};
function render(){
 const q=search.value.toLowerCase().trim().split(/\s+/);
 const result=records.filter(r=>(+category.value<0||r.g===+category.value)&&q.every(t=>(r.title+' '+r.date+' '+sets[r.g][0]+' '+(also[r.id]||'')).toLowerCase().includes(t)));
 const byDate=(a,b)=>b.stamp.localeCompare(a.stamp);
 result.sort({new:byDate,old:(a,b)=>byDate(b,a),likes:(a,b)=>b.num-a.num||byDate(a,b),time:(a,b)=>b.secs-a.secs||byDate(a,b)}[sort.value]);
 $('.results span').textContent='共 '+result.length+' 条';
 const fragment=document.createDocumentFragment();
 result.forEach(r=>{
 const a=external(document.createElement('a'));a.href=r.url;
 a.innerHTML='<img alt=""><div><strong>'+r.title+'</strong><small>'+r.date.replaceAll('-','.')+'　'+r.dur+'　'+sets[r.g][0]+'</small></div><span class="score">'+r.like+' 赞</span>'+arrow;
 a.querySelector('img').loading='lazy';a.querySelector('img').src=images['dc'+r.id];fragment.append(a)
 });
 panel.replaceChildren(fragment);if(!result.length){panel.innerHTML='<div class="none">没有匹配的作品<button>清除筛选</button></div>';panel.querySelector('button').onclick=()=>{category.value='-1';search.value='';render()}}
 panel.scrollTop=0
}
all('[data-open]').forEach(b=>b.onclick=()=>{search.value='';category.value=b.dataset.open;sort.value=category.value==='-1'?'new':'likes';render();lib.showModal()});
search.oninput=category.onchange=sort.onchange=render;
$('#menuButton').onclick=()=>menu.showModal();all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
all('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target!==d)return;const box=d.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)d.close()}));
all('#menu a').forEach(a=>a.onclick=()=>{menu.close();if(a.hash==='#sources')$('#methodology').open=true});
const media=matchMedia('(prefers-reduced-motion: reduce)'),root=document.documentElement;
let reduced=media.matches,requested=false;
const billboard=$('.billboard'),barFrame=$('#startBars');
function motion(){root.classList.toggle('still-mode',reduced);root.classList.toggle('user-motion',!reduced);$('#reduce').setAttribute('aria-pressed',reduced);queue()}
$('#reduce').onclick=()=>{reduced=!reduced;motion()};media.onchange=e=>{reduced=e.matches;motion()};
const entrance=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');entrance.unobserve(e.target)}}),{rootMargin:'0px 0px -4% 0px'});
all('.rise').forEach(n=>{if(n.getBoundingClientRect().top>innerHeight*.98)n.classList.add('waiting');entrance.observe(n)});
const floatButton=$('#toTop'),meter=$('#reading'),portrait=$('.portrait'),lettering=$('.lettering'),showcase=$('.showcase'),ticker=$('.ticker div'),photo=$('.photo'),hist=$('.history');
const limit=(t,a,b)=>Math.min(b,Math.max(a,t));
const zyLaunch=$('#zyLaunch'),zySection=$('#zhiyu');
let zyTimer,zyLift=0;
// Find a clear place to rest near the edge once the reader stops scrolling.
function clearLaunchArea(){
 if(zyLaunch.classList.contains('away')||$('dialog[open]'))return;
 const docked=zyLaunch.classList.contains('docked');
 const narrow=innerWidth<=760;
 const top=zyLaunch.offsetTop, height=zyLaunch.offsetHeight;
 const left=docked ? innerWidth-(narrow?52:Math.max(58,innerWidth*.014+44)) : zyLaunch.offsetLeft;
 const obstacles=[];
 const addRect=box=>{
  if(box.width && box.right>=left-5 && box.top<top+height+10 && box.bottom>top-310)obstacles.push(box);
 };
 for(const el of all('main a,main button,main summary,footer a,footer button,footer summary')){
  if(!el.closest('dialog'))addRect(el.getBoundingClientRect())
 }
 const findLift=()=>{
  let pos=top;
  for(const r of obstacles.sort((a,b)=>b.bottom-a.bottom)){
   if(r.bottom>pos-12 && r.top<pos+height+8)pos=r.top-height-9
  }
  return Math.max(0,Math.ceil(top-pos))
 };
 let lift=findLift();
 if(narrow&&docked){
  const range=document.createRange();
  for(const p of all('main p, main h3, main h4, footer p')){
   const r=p.getBoundingClientRect();
   if(r.right<left-4||r.top>top+height+10||r.bottom<top-170)continue;
   range.selectNodeContents(p);Array.from(range.getClientRects()).forEach(addRect)
  }
  const clearText=findLift();
  if(clearText<Math.min(innerHeight*.22,145))lift=clearText
 }
 if(lift>Math.min(top-16,285))lift=0;
 if(zyLift!==lift){zyLift=lift;zyLaunch.style.setProperty('--zy-lift',-lift+'px')}
}
function scheduleClear(){
 clearTimeout(zyTimer);zyTimer=setTimeout(clearLaunchArea,110)
}
zyLaunch.addEventListener('transitionend',e=>{if(e.propertyName==='bottom')clearLaunchArea()});
addEventListener('scrollend',clearLaunchArea);
document.fonts.ready.then(clearLaunchArea);
function placeLaunch(y,h){
 const rect=zySection.getBoundingClientRect();
 zyLaunch.classList.toggle('away',rect.top<h-12 && rect.bottom>0);
 zyLaunch.classList.toggle('docked',y>(innerWidth<=760?48:Math.min(160,h*.2)));
 scheduleClear()
}
zyLaunch.addEventListener('click',e=>{
 if(e.button!==0||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||reduced||!document.startViewTransition)return;
 e.preventDefault();
 if(root.classList.contains('zy-opening'))return;
 root.classList.add('zy-opening');
 const enter=()=>{
  root.classList.add('zy-landed');
  if(location.hash!=='#zhiyu')location.hash='zhiyu';
  zySection.scrollIntoView({behavior:'instant',block:'start'});
  zySection.focus({preventScroll:true});
  placeLaunch(scrollY,innerHeight)
 };
 const done=()=>root.classList.remove('zy-opening','zy-landed');
 try{const vt=document.startViewTransition(enter);vt.finished.then(done,done)}
 catch{enter();done()}
});

function tick(){
 requested=false;
 const h=innerHeight,w=innerWidth,y=scrollY,small=w<=760,hero=y<h*2.6&&y<w*1.8;
 const max=root.scrollHeight-h,hr=hist.getBoundingClientRect(),s=showcase.getBoundingClientRect(),wall=billboard.getBoundingClientRect(),barsRect=barFrame.getBoundingClientRect();
 if(period===-1||(!small&&hr.bottom>0&&hr.top<h)){
 let nearest=0,best=Infinity;cards.forEach((a,i)=>{const rect=a.getBoundingClientRect();const delta=Math.abs(rect.top+rect.height/2-h/2);if(delta<best){best=delta;nearest=i}});swapPeriod(nearest)
 }
 placeLaunch(y,h);
 meter.style.transform='scaleX('+limit(y/Math.max(1,max),0,1)+')';
 floatButton.classList.toggle('on',y>h*.85&&y<max-h*.3);
 if(reduced){billboard.style.removeProperty('--slide');barFrame.style.removeProperty('--grow');portrait.style.transform=lettering.style.transform=ticker.style.transform=photo.style.transform='';return}
 if(wall.bottom>0&&wall.top<h){
 const travel=limit((wall.top-h*.19)/(h*.8),0,1);
 billboard.style.setProperty('--slide',(travel*travel*10)+'vw')
 }
 if(barsRect.bottom>0&&barsRect.top<h){
 const grow=limit((h-barsRect.top)/Math.min(h*.43,barsRect.height*1.45),0,1);
 barFrame.style.setProperty('--grow',1-(1-grow)**3)
 }
 if(hero){
 const p=limit(y/(small?w*1.2:w*.62),0,1);
 portrait.style.transform='translate3d(0,'+(p*(small?-28:-52))+'px,0) scale('+(1+p*.072)+')';
 lettering.style.transform='translate3d(0,'+(p*-9)+'%,0)'
 }
 if(s.top<h+100&&s.bottom>-100){
 const p=limit((h-s.top)/(s.height+h),0,1);
 ticker.style.transform='translate3d('+(-p*22)+'vw,0,0)';
 photo.style.transform='scale('+(.87+.2*Math.sin(p*Math.PI))+')'
 }
}
function queue(){if(!requested){requested=true;requestAnimationFrame(tick)}}
motion();addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);addEventListener('load',queue);$('#methodology').ontoggle=queue;floatButton.onclick=()=>scrollTo({top:0,behavior:reduced?'instant':'smooth'});document.fonts.ready.then(queue)
})();
