/* ============================================================
   小鸟英语乐园 · 内容数据（字母故事 / 语法关卡 / 徽章）
   词库见 words-data.js（小学 1030 词，按年级分主题）
   ============================================================ */

/* 主题列表（供单词镇/游戏/首页使用），由词库按年级展开。
   ⚠️ 这里刻意不用 GRADES.flatMap()：flat/flatMap 要 Chromium 69 / Safari 12
   才支持，比本项目其余语法要求（对象展开 + async，Chromium 60 / Safari 11.1）都高。
   落后一档的老平板会在这里抛 TypeError —— 而 THEMES 一挂，data.js 后面
   所有 declare（POS_INFO / LETTERS / 语法关）全都不执行，整站数据层报废。
   用 reduce 手写，把门槛拉回统一的那一档。 */
const THEMES = GRADES.reduce((acc, g) =>
  acc.concat(g.themes.map(t => Object.assign({ grade: g.id, gradeName: g.name }, t))), []);
const TOTAL_WORDS = THEMES.reduce((s, t) => s + t.words.length, 0);


/* ---------- 词性（用孩子能看懂的方式解释） ---------- */
const POS_INFO = {
  n:      { zh: '名词',   kid: '东西的名字：cat、apple 都是名词', emoji: '📦' },
  v:      { zh: '动词',   kid: '动作王：run、eat 都在"做事情"', emoji: '🏃' },
  adj:    { zh: '形容词', kid: '描述样子的词：big、red 告诉你它什么样', emoji: '🎨' },
  adv:    { zh: '副词',   kid: '描述动作的小词：quickly 告诉你"怎样做"', emoji: '⏱️' },
  prep:   { zh: '介词',   kid: '位置小词：in、on、under 说明"在哪里"', emoji: '🧭' },
  pron:   { zh: '代词',   kid: '替身词：I、you 代替名字出场', emoji: '🎭' },
  num:    { zh: '数词',   kid: '数字词：one、two 数一数', emoji: '🔢' },
  conj:   { zh: '连词',   kid: '连接词：and 把词连起来', emoji: '🔗' },
  interj: { zh: '感叹词', kid: '打招呼、表达心情的词：hello！wow！', emoji: '💬' },
  phrase: { zh: '短语',   kid: '常用搭档，要一起记：good morning', emoji: '🤝' },
  be:     { zh: 'be动词', kid: '表示"是"的小词：am / is / are', emoji: '⭐' },
  qw:     { zh: '疑问词', kid: '提问小词：what、where、why', emoji: '❓' },
};
/* 个别词的词性覆盖（其余按主题默认） */
const POS_OVERRIDE = {
  am:'be', is:'be', are:'be',
  thank:'v', good:'adj', colour:'n', color:'n',
  raincoat:'n', umbrella:'n',
  /* 颜色词在词库里写的是 n（红色是名词感），但主题默认是 adj；
     两个口径会打架，钉死成 adj，免得它们变回名词混进「我看见一个红」。 */
  red:'adj', yellow:'adj', blue:'adj', green:'adj', white:'adj', black:'adj',
  orange:'adj', pink:'adj', purple:'adj', brown:'adj', grey:'adj',
  skate:'v', ski:'v', ride:'v', climb:'v', throw:'v', catch:'v', kick:'v', hike:'v',
  word:'n', sentence:'n', question:'n', answer:'n', mistake:'n', text:'n', notebook:'n', dictionary:'n',
  here:'adv', there:'adv', front:'n', back:'n', left:'n', right:'n', middle:'n',
  dry:'adj', wet:'adj',
  feel:'v', smile:'v', tear:'n',
  healthy:'adj', sick:'adj', ill:'adj', safe:'adj', exercise:'v', hurt:'v',
  travel:'v', visit:'v', pack:'v',
  buy:'v', sell:'v', pay:'v', cost:'v',
  paint:'v',
  /* 数字主题里的两个"假数词"：数数(v.)、数字(n.)，都不是数词 */
  count:'v', number:'n',
  /* 主题默认是名词，但实际不是名词的：不修就会出 "This is a cheap." 这种错句 */
  cheap:'adj', expensive:'adj', foreign:'adj', fresh:'adj', silent:'adj',
  now:'adv',
  celebrate:'v', invite:'v', prepare:'v',
  protect:'v', save:'v',
  study:'v', review:'v', believe:'v', fail:'v',
  reusable:'adj', sail:'v',
  sweet:'adj', round:'adj',
  everyone:'pron', anyone:'pron',
  and:'conj', or:'conj', but:'conj', so:'conj', because:'conj', if:'conj',
  although:'conj', however:'adv',
  see:'v', not:'adv', well:'adv', let:'v', thing:'n', way:'n', away:'adv', once:'adv', graduate:'v', twice:'adv',
  nothing:'pron', something:'pron', everything:'pron',
  everybody:'pron', nobody:'pron', somebody:'pron', anybody:'pron',
};
/* 给每个单词自动标注词性：覆盖表 > 多词短语 > 主题默认 > 名词 */
THEMES.forEach(t => t.words.forEach(w => {
  /* ★ 2026-11-11.7：原来直接按主题默认重算，把 words-data.js 里
     W() 第 5 个参数（逐词词性）整表覆盖掉了 —— learn / teach / say / call
     等 13 个动词因此在词卡上显示成「名词」。优先级改成：
     覆盖表 > 逐词显式 pos > 主题默认。 */
  w.pos = POS_OVERRIDE[w.w] || w.pos || (w.w.includes(' ') ? 'phrase' : (t.pos || 'n'));
}));
/* ---------------- 词族（同根派生）：23 组，人工核对过 ----------------
   只收"意思透明的真派生"：teach→teacher 是"教书的人"，sun→sunny 是"有太阳的"。
   规则自动扫能扫出 34 组，但 bus→busy、man→many、sweat→sweater、store→story
   这类是假朋友，硬凑会教错，所以这里用白名单，不用规则。 */
const WORD_FAMILY = {
  art:     { d: 'artist',    suf: 'ist', zh: '艺术 → 艺术家' },
  build:   { d: 'building',  suf: 'ing', zh: '建造 → 建筑物' },
  care:    { d: 'careful',   suf: 'ful', zh: '用心 → 仔细的', note: 'care 直接加 -ful（-ful 是辅音开头，e 不丢）' },
  cloud:   { d: 'cloudy',    suf: 'y',   zh: '云 → 多云的' },
  dance:   { d: 'dancer',    suf: 'r',   zh: '跳舞 → 舞者', note: 'dance 直接加 -r' },
  farm:    { d: 'farmer',    suf: 'er',  zh: '种田 → 农民' },
  foreign: { d: 'foreigner', suf: 'er',  zh: '外国的 → 外国人' },
  friend:  { d: 'friendly',  suf: 'ly',  zh: '朋友 → 友好的', note: 'ly 结尾但是形容词不是副词' },
  health:  { d: 'healthy',   suf: 'y',   zh: '健康 → 健康的' },
  help:    { d: 'helpful',   suf: 'ful', zh: '帮助 → 有帮助的' },
  rain:    { d: 'rainy',     suf: 'y',   zh: '雨 → 下雨的' },
  sail:    { d: 'sailor',    suf: 'or',  zh: '航行 → 水手' },
  sing:    { d: 'singer',    suf: 'er',  zh: '唱歌 → 歌手' },
  slow:    { d: 'slowly',    suf: 'ly',  zh: '慢的 → 慢慢地' },
  snow:    { d: 'snowy',     suf: 'y',   zh: '雪 → 下雪的' },
  sun:     { d: 'sunny',     suf: 'y',   zh: '太阳 → 晴朗的', note: 'n 要双写' },
  teach:   { d: 'teacher',   suf: 'er',  zh: '教 → 老师' },
  use:     { d: 'useful',    suf: 'ful', zh: '用 → 有用的', note: 'use 直接加 -ful（-ful 是辅音开头，e 不丢）' },
  wait:    { d: 'waiter',    suf: 'er',  zh: '等 → 服务员' },
  win:     { d: 'winner',    suf: 'er',  zh: '赢 → 获胜者', note: 'n 要双写' },
  wind:    { d: 'windy',     suf: 'y',   zh: '风 → 刮风的' },
  work:    { d: 'worker',    suf: 'er',  zh: '工作 → 工人' },
  write:   { d: 'writer',    suf: 'r',   zh: '写 → 作家', note: 'write 直接加 -r' },
};
/* ---------------- 合成词：36 个，两个现成的词拼起来 ----------------
   「拆词」是语言学事实，不受版权保护；这 36 个都核对过 a + b 能还原成整词。 */
const COMPOUNDS = [
  { w: "blackboard", a: "black", b: "board" },
  { w: "classroom", a: "class", b: "room" },
  { w: "schoolbag", a: "school", b: "bag" },
  { w: "watermelon", a: "water", b: "melon" },
  { w: "strawberry", a: "straw", b: "berry" },
  { w: "pineapple", a: "pine", b: "apple", note: "实际来自早期英语的松果一词，不是松树+苹果" },
  { w: "blueberry", a: "blue", b: "berry" },
  { w: "mooncake", a: "moon", b: "cake" },
  { w: "bedroom", a: "bed", b: "room" },
  { w: "raincoat", a: "rain", b: "coat" },
  { w: "eggplant", a: "egg", b: "plant", note: "因形状像蛋得名，不是蛋+植物" },
  { w: "notebook", a: "note", b: "book" },
  { w: "football", a: "foot", b: "ball" },
  { w: "airport", a: "air", b: "port" },
  { w: "weekend", a: "week", b: "end" },
  { w: "weekday", a: "week", b: "day" },
  { w: "birthday", a: "birth", b: "day" },
  { w: "policeman", a: "police", b: "man" },
  { w: "playground", a: "play", b: "ground" },
  { w: "homework", a: "home", b: "work" },
  { w: "classmate", a: "class", b: "mate" },
  { w: "toothbrush", a: "tooth", b: "brush", note: "brush 在这里是刷子不是画笔" },
  { w: "passport", a: "pass", b: "port" },
  { w: "gentleman", a: "gentle", b: "man" },
  { w: "goodbye", a: "good", b: "bye", note: "实际来自 God be with ye，拆成 good+bye 是帮记忆不是词源" },
  { w: "basketball", a: "basket", b: "ball" },
  { w: "supermarket", a: "super", b: "market" },
  { w: "grandpa", a: "grand", b: "pa" },
  { w: "grandma", a: "grand", b: "ma" },
  { w: "breakfast", a: "break", b: "fast", note: "fast 在这里是禁食（夜里不吃），break fast = 打破禁食 = 吃早餐" },
  { w: "sometimes", a: "some", b: "times" },
  { w: "everyone", a: "every", b: "one" },
  { w: "something", a: "some", b: "thing" },
  { w: "nothing", a: "no", b: "thing" },
  { w: "bathroom", a: "bath", b: "room" },
  { w: "living room", a: "living", b: "room" }
];

/* 构词成分的中文：有些成分（board / berry / straw…）本身不是词库里的词条，
   但做"诱饵选项"时必须说得出意思，否则题目只能拿不相关的词凑数。 */
const PART_ZH = {
  board: '板', room: '房间', straw: '稻草', berry: '浆果', pine: '松树', note: '笔记',
  port: '港口', birth: '出生', ground: '场地', mate: '伙伴', pass: '通行',
  basket: '篮子', super: '超级', grand: '（外）祖', pa: '爸', ma: '妈',
  break: '打破', times: '次', bath: '洗澡', living: '生活',
  brush: '刷', fast: '禁食', egg: '蛋', plant: '植物', apple: '苹果',
};

const FAMILY_OF = (() => {
  const m = {};
  for (const b in WORD_FAMILY) { m[b] = b; m[WORD_FAMILY[b].d] = b; }
  return m;
})();
/* 给一个词，返回它所在的那一家（基础词 / 派生词 / 后缀 / 中文关系），没有就返回 null */
function familyOf(w) {
  const base = FAMILY_OF[w];
  if (!base) return null;
  const f = WORD_FAMILY[base];
  return { base, d: f.d, suf: f.suf, zh: f.zh, note: f.note || '' };
}

const posInfo = p => POS_INFO[p] || POS_INFO.n;

/* ---------- 26 个字母的象形故事 ----------
   v: 是否元音  shape: 象形物  short: 格子短名
   s: 自然拼读音（可朗读） szh: 中文注音  story/py/words 同前
   nameEn: 字母名的英文拼写（用于朗读字母名）
     ★ 有道对单字母的音质不稳定（E/I/J/O/P/R/T/U/X/Z 只有 56-64kbps，
     其他字母 128-320kbps），用字母名的英文单词请求能拿到更好的音源
     （如 Z→"zee" 从 56kbps 升到 224kbps）。只用正确的字母名拼写，
     不用 jai/kai 这种读音不对的近似词。
   words: 3个代表词，第一个总是以该字母开头 */
const LETTERS = [
  { L:'A', nameEn:'A', v:true, shape:'小鸟', emoji:'🐦', color:'#FF6B6B', s:'a', szh:'/æ/ 大嘴“哎”',
    story:'大写 A 像小鸟张开的两只翅膀。小鸟张大嘴巴“哎——”地唱歌，a 的读音 /æ/ 就藏在这里！',
    words:[ {w:'apple',zh:'苹果',e:'🍎',dec:'a 小鸟开头的词——小鸟最爱吃苹果！'},
            {w:'ant',zh:'蚂蚁',e:'🐜',dec:'小小的 a，小小的蚂蚁。'},
            {w:'cat',zh:'小猫',e:'🐱',dec:'c 小手抓 + a 唱歌 + t 说话 = 小猫抓老鼠喵喵叫！'} ]},
  { L:'B', nameEn:'B', v:false, shape:'小棒子', short:'棒子', emoji:'🏏', color:'#FF9F45', s:'buh', szh:'/b/ 波',
    story:'b 像一根小棒子（棒球棒），敲敲打打真有劲！联想小窍门：b 的东西常常是棒子和板子做的。',
    py:'拼音里也有 b（读"播"），英语 b 读 /b/，像轻轻的"布"。',
    words:[ {w:'ball',zh:'球',e:'⚽',dec:'用棒子打的球，b 开头！'},
            {w:'bat',zh:'球棒',e:'🏏',dec:'bat 就是棒子本棒！'},
            {w:'bed',zh:'床',e:'🛏️',dec:'b 和 d 像床的两头的挡板，e 在中间睡大觉。'} ]},
  { L:'C', nameEn:'C', v:false, shape:'小手抓', short:'小手', emoji:'🤏', color:'#FFD93D', s:'kuh', szh:'/k/ 克',
    story:'c 像一只弯弯的小手，看见东西就想抓——catch（抓住）！',
    words:[ {w:'cat',zh:'小猫',e:'🐱',dec:'c 小手抓——小猫是抓老鼠的小能手！'},
            {w:'car',zh:'小汽车',e:'🚗',dec:'小手 c 握住方向盘，嘀嘀！'},
            {w:'cake',zh:'蛋糕',e:'🎂',dec:'用手捧来的蛋糕，真香！'} ]},
  { L:'D', nameEn:'dee', v:false, shape:'往下', emoji:'⬇️', color:'#6BCB77', s:'duh', szh:'/d/ 得',
    story:'d 的圆肚子长在下面，总是往低处跑：down（向下）、dig（挖土）。',
    py:'拼音 d 读"得"，英语 d 读 /d/，像短短的"的"。 小秘密：C 遇到 e、i、y 有时会变软音 /s/，像 city（城市）。',
    words:[ {w:'down',zh:'向下',e:'⬇️',dec:'d 就是往下！'},
            {w:'dig',zh:'挖土',e:'⛏️',dec:'往低处挖呀挖。'},
            {w:'dog',zh:'小狗',e:'🐶',dec:'小狗爱低头闻来闻去。'} ]},
  { L:'E', nameEn:'ee', v:true, shape:'小眼睛', short:'眼睛', emoji:'👁️', color:'#4EC5F1', s:'eh', szh:'/e/ 小嘴“诶”',
    story:'小写 e 像一只亮晶晶的小眼睛，眨呀眨，什么新奇事都逃不过它。两只小手(p p)搭在眼睛(e e)上偷看，就是 peep（偷看）！',
    words:[ {w:'egg',zh:'鸡蛋',e:'🥚',dec:'e 小眼睛开头的词。'},
            {w:'elephant',zh:'大象',e:'🐘',dec:'e 开头的大象甩鼻子。'},
            {w:'red',zh:'红色',e:'🔴',dec:'r + e 唱歌 + d，红红的！'} ]},
  { L:'F', nameEn:'ef', v:false, shape:'小手', emoji:'🖐️', color:'#9B72FF', s:'fuh', szh:'/f/ 夫',
    story:'f 像一只举起的小手，五根手指头看得清清楚楚：finger（手指）、five（五）！',
    py:'拼音 f 读"佛"，英语 f 读 /f/，像轻轻吹气"呼"。',
    words:[ {w:'finger',zh:'手指',e:'👆',dec:'f 举起小手——finger 是手指。'},
            {w:'five',zh:'五',e:'🖐️',dec:'一只小手正好五根手指！'},
            {w:'fish',zh:'鱼',e:'🐟',dec:'伸出小手抓鱼咯！'} ]},
  { L:'G', nameEn:'gee', v:false, shape:'小鸽子', short:'鸽子', emoji:'🕊️', color:'#FF6B6B', s:'guh', szh:'/g/ 哥',
    story:'g 像一只小鸽子，"咕咕咕"叫个不停，g 的读音就像鸽子的"哥"。',
    py:'拼音 g 读"哥"，英语 g 读 /g/，和"哥"很像！ 小秘密：G 遇到 e、i、y 有时会变软音 /dʒ/，像 giraffe（长颈鹿）。',
    words:[ {w:'girl',zh:'女孩',e:'👧',dec:'小鸽子 g 开头。'},
            {w:'green',zh:'绿色',e:'🟢',dec:'绿绿的草地，鸽子来做客。'},
            {w:'goose',zh:'大鹅',e:'🦢',dec:'g 开头的嘎嘎大鹅！'} ]},
  { L:'H', nameEn:'aitch', v:false, shape:'高高的', short:'高高的', emoji:'🪜', color:'#FF9F45', s:'huh', szh:'/h/ 喝',
    story:'h 像一把高高的梯子，一直往上爬。联想小窍门：h 的词常常和"高"有关：high（高）、hat（高帽子）、head（头，身体最高的地方）。',
    py:'拼音 h 读"喝"，英语 h 读 /h/，像哈哈大笑的气音。',
    words:[ {w:'hat',zh:'帽子',e:'🎩',dec:'高高的帽子 h 开头！'},
            {w:'head',zh:'头',e:'🙂',dec:'头是身体最高的地方。'},
            {w:'hot',zh:'热',e:'🥵',dec:'热气都是往上飘的！'} ]},
  { L:'I', nameEn:'I', v:true, shape:'小人', emoji:'🧍', color:'#FFD93D', s:'ih', szh:'/ɪ/ 衣（短促）',
    story:'i 像一个站得直直的小人，头上的小圆点就是他的脑袋。大写 I 单独一个字母时，意思就是"我"！',
    words:[ {w:'in',zh:'在里面',e:'📥',dec:'i 短短的 /ɪ/，像「衣」被掐断。'},
            {w:'pig',zh:'小猪',e:'🐷',dec:'p + i 唱歌 + g，小猪噜噜。'},
            {w:'six',zh:'六',e:'6️⃣',dec:'s + i + x，短促的 /ɪ/，六个小伙伴。'} ]},
  { L:'J', nameEn:'J', v:false, shape:'小鱼钩', short:'鱼钩', emoji:'🎣', color:'#6BCB77', s:'juh', szh:'/dʒ/ 基',
    story:'j 像一只小鱼钩，下面弯弯的钩子，甩出去就能钓大鱼！',
    py:'拼音 j 读"鸡"，英语 j 读 /dʒ/，像"jeep 吉普"的 j。',
    words:[ {w:'jump',zh:'跳',e:'🤸',dec:'像鱼钩甩出去一样跳起来！'},
            {w:'juice',zh:'果汁',e:'🧃',dec:'j 开头的甜甜果汁。'},
            {w:'jeep',zh:'吉普车',e:'🚙',dec:'jeep 吉普车，发音和汉字"吉普"超像！'} ]},
  { L:'K', nameEn:'K', v:false, shape:'踢腿', emoji:'🦵', color:'#4EC5F1', s:'kuh', szh:'/k/ 克',
    story:'K 像一条用力踢出去的腿。踢！kick（踢）！这个单词的样子和意思一模一样。',
    py:'拼音 k 读"科"，英语 k 读 /k/，和 c 抓手是亲戚（读音一样）。',
    words:[ {w:'kick',zh:'踢',e:'⚽',dec:'K 踢腿踢球！'},
            {w:'kite',zh:'风筝',e:'🪁',dec:'踢腿放风筝，飞高高。'},
            {w:'key',zh:'钥匙',e:'🔑',dec:'k 踢腿 + ey：一踢，钥匙飞起来。'} ]},
  { L:'L', nameEn:'L', v:false, shape:'长腿', emoji:'🦵', color:'#9B72FF', s:'luh', szh:'/l/ 勒',
    story:'l 像一条又长又直的腿，也像一根长长的线。联想小窍门：l 的词常常和"长"有关：leg（腿）、line（线）。',
    py:'拼音 l 读"勒"，英语 l 读 /l/，像舌头顶着上牙说"了"。',
    words:[ {w:'leg',zh:'腿',e:'🦵',dec:'l 长腿本腿！'},
            {w:'line',zh:'线',e:'➖',dec:'l 就是长长的线。'},
            {w:'look',zh:'看',e:'👀',dec:'站起来看长长的一条线。'} ]},
  { L:'M', nameEn:'M', v:false, shape:'大山', emoji:'⛰️', color:'#FF6B6B', s:'muh', szh:'/m/ 摸',
    story:'M 像两座尖尖的大山！mountain（山）的开头就是 M。男人像山一样顶天立地，就是 man。',
    py:'拼音 m 读"摸"，英语 m 读 /m/，闭上嘴巴"姆"。',
    words:[ {w:'mountain',zh:'大山',e:'⛰️',dec:'M 大山本山！'},
            {w:'moon',zh:'月亮',e:'🌙',dec:'两座山上挂着圆圆的月亮。'},
            {w:'mom',zh:'妈妈',e:'👩',dec:'妈妈也像大山一样可靠。'} ]},
  { L:'N', nameEn:'en', v:false, shape:'摇头说不', short:'摇头', emoji:'🙅', color:'#FF9F45', s:'nuh', szh:'/n/ 讷',
    story:'n 像一个人在摇头：不、不、不！no（不）、not（不是）、never（从来不）都是 n 开头。',
    py:'拼音 n 读"讷"，英语 n 读 /n/，鼻子哼气"呢"。',
    words:[ {w:'no',zh:'不',e:'❌',dec:'n 摇头 = 不！'},
            {w:'nose',zh:'鼻子',e:'👃',dec:'摇摇头，鼻子也跟着动。'},
            {w:'nine',zh:'九',e:'9️⃣',dec:'数到九，摇摇头还不够十。'} ]},
  /* 2026-11-16.2：/ɑ/ 是「不圆唇」元音（英式那个短 o 才圆唇）。旧版把英音口型零件
     混进了美音口径：shape「圆嘴巴」、s:'aw'（美式 aw = /ɔ/，如 saw）、例词 orange
     （/ˈɔrəndʒ/）都不属于本站的 /ɑ/ 家族。汉字「袄」ǎo 是双元音 /ɑʊ/，
     照念会把 hot 读成「奥特」（站内 trap 明令禁止），所以不拿它注音。 */
  { L:'O', nameEn:'O', v:true, shape:'张大嘴', emoji:'😮', color:'#FFD93D', s:'ah', szh:'/ɑ/ 张嘴「啊」',
    story:'字母 O 长得圆圆的，像一张张开的嘴。可它的短音 /ɑ/ 不圆唇：下巴张大、嘴唇放松，短促地读一下，有点像「啊」，但嘴要张得更大、舌位更靠后。别读成「袄」或「喔」——「喔」是字母 O 的名字 /oʊ/，不是拼读音；「袄」还带着尾音，会把 hot 读成「奥特」。octopus、hot、box 都是这个短音。',
    words:[ {w:'octopus',zh:'章鱼',e:'🐙',dec:'o 张大嘴 /ɑ/，八爪章鱼。'},
            {w:'hot',zh:'热',e:'🥵',dec:'h + o + t，张大嘴短促读 /ɑ/。'},
            {w:'box',zh:'盒子',e:'📦',dec:'b + o + x，也是 /ɑ/。'} ]},
  { L:'P', nameEn:'pee', v:false, shape:'小手掌', short:'手掌', emoji:'🖐️', color:'#6BCB77', s:'puh', szh:'/p/ 泼',
    story:'p 像举起的小手掌，拍出一面小旗。联想小窍门：p 的东西常常薄薄的、平平的：paper（纸）、pen（笔尖薄薄）。',
    py:'拼音 p 读"坡"（有气流），英语 p 读 /p/，也是轻轻扑气。小心别和 q、b 混淆哦！',
    words:[ {w:'paper',zh:'纸',e:'📄',dec:'p = 薄薄的纸！'},
            {w:'pen',zh:'钢笔',e:'🖊️',dec:'笔尖薄薄的。'},
            {w:'pig',zh:'小猪',e:'🐷',dec:'小猪蹄印像小手掌 p。'} ]},
  { L:'Q', nameEn:'Q', v:false, shape:'小气球', short:'气球', emoji:'🎈', color:'#4EC5F1', s:'kwuh', szh:'/kw/ 阔（q 和 u 手拉手读 /kw/，像 queen）',
    story:'q 像一只圆圆的气球，下面拖着一条小尾巴，风一吹就飞上天。q 总是和 u 手拉手一起出现：qu！',
    py:'拼音 q 读"七"，英语 q 几乎都和 u 组合成 qu，读"克乌"。',
    words:[ {w:'queen',zh:'女王',e:'👑',dec:'qu 手拉手开头！'},
            {w:'quiet',zh:'安静',e:'🤫',dec:'嘘——q 开头轻一点。'},
            {w:'question',zh:'问题',e:'❓',dec:'提问也要 qu 开头。'} ]},
  { L:'R', nameEn:'ar', v:false, shape:'小草往上长', short:'小草', emoji:'🌱', color:'#9B72FF', s:'ruh', szh:'/r/ 若',
    story:'r 像一棵刚探出小脑袋的草，使劲使劲往上长。联想小窍门：r 的词常常和"长、跑、立"有关：run（跑）、rise（升起）。',
    py:'拼音 r 读"日"，英语 r 读 /r/，舌头卷起来说"若"。',
    words:[ {w:'run',zh:'跑',e:'🏃',dec:'像小草一样使劲往上冲！'},
            {w:'rain',zh:'雨',e:'🌧️',dec:'雨水浇得小草嗖嗖长。'},
            {w:'red',zh:'红色',e:'🔴',dec:'r 开头的红。'} ]},
  { L:'S', nameEn:'S', v:false, shape:'小蛇', emoji:'🐍', color:'#FF6B6B', s:'suh', szh:'/s/ 丝',
    story:'s 像一条弯弯扭扭的小蛇，"咝咝咝"。swim（游泳）就像小蛇一样扭来扭去！',
    py:'拼音 s 读"丝"，英语 s 读 /s/，也像小蛇咝咝。',
    words:[ {w:'sun',zh:'太阳',e:'☀️',dec:'s 小蛇晒太阳，暖和得咝咝叫。'},
            {w:'six',zh:'六',e:'6️⃣',dec:'s 开头的六。'},
            {w:'swim',zh:'游泳',e:'🏊',dec:'像小蛇一样扭着游！'} ]},
  { L:'T', nameEn:'tee', v:false, shape:'小话筒', short:'话筒', emoji:'🎤', color:'#FF9F45', s:'tuh', szh:'/t/ 特',
    story:'t 像一个小话筒，最爱说话。联想小窍门：t 的词常常和"说"有关：talk（说话）、teach（教）。',
    py:'拼音 t 读"特"，英语 t 读 /t/，像轻轻的"特"。',
    words:[ {w:'talk',zh:'说话',e:'💬',dec:'t 话筒说话！'},
            {w:'two',zh:'二',e:'✌️',dec:'t 开头的二。'},
            {w:'tiger',zh:'老虎',e:'🐯',dec:'嗷呜——t 开头的大老虎。'} ]},
  { L:'U', nameEn:'yoo', v:true, shape:'小杯子', short:'杯子', emoji:'🥤', color:'#FFD93D', s:'uh', szh:'/ʌ/ 厄',
    story:'u 像一只小杯子，肚子圆圆能装水。cup（杯子）的结尾就藏着 u！up（向上）也是 u 开头哦。',
    words:[ {w:'up',zh:'向上',e:'⬆️',dec:'u 开头——向上 up！'},
            {w:'umbrella',zh:'雨伞',e:'☂️',dec:'u 开头：圆圆的雨伞。'},
            {w:'cup',zh:'杯子',e:'🥤',dec:'结尾藏着 u 小杯子——帮你联想记住它。'} ]},
  { L:'V', nameEn:'vee', v:false, shape:'胜利手势', short:'胜利', emoji:'✌️', color:'#6BCB77', s:'vuh', szh:'/v/ 夫（咬下唇、出声）',
    story:'v 像张开的两根手指：胜利！耶！v 开头的词也不少：van（面包车）、violin（小提琴）；five（五）和 seven（七）里也藏着小 v。',
    py:'注意：拼音里没有 v，它是英语的新朋友，读 /v/，上牙咬下唇说"呜"。上面是 u，下面是 v。',
    words:[ {w:'van',zh:'面包车',e:'🚐',dec:'v 开头——v 胜利出发！'},
            {w:'violin',zh:'小提琴',e:'🎻',dec:'v 开头：拉起小提琴。'},
            {w:'five',zh:'五',e:'🖐️',dec:'fi-ve，五里藏着 v！'} ]},
  { L:'W', nameEn:'W', v:false, shape:'水波波', short:'水波波', emoji:'🌊', color:'#4EC5F1', s:'wuh', szh:'/w/ 窝',
    story:'W 像水面上一串波浪！一个大发现：w 开头的词常常和水有关——water（水）、wash（洗）、wave（波浪）。sweat（汗水）也是身上的水。',
    words:[ {w:'water',zh:'水',e:'💧',dec:'w 水波 + ater = 水！'},
            {w:'wash',zh:'洗',e:'🧼',dec:'用水 wash 洗手手。'},
            {w:'wave',zh:'波浪',e:'🌊',dec:'W 就是波浪本浪！'} ]},
  { L:'X', nameEn:'ex', v:false, shape:'剪刀交叉', short:'剪刀', emoji:'✂️', color:'#9B72FF', s:'eks', szh:'/ks/ 咔嚓',
    story:'x 像两把小剪刀交叉在一起，咔嚓咔嚓。x 很害羞，常常躲在单词的结尾：box（盒子）、fox（狐狸）、six（六）；开头的话最常见的是 X-ray（X光）。',
    py:'拼音 x 读"西"，英语 x 读 /ks/，像"咔嚓"——不一样哦！',
    tipSame:'x 的音藏在词的<b>结尾</b>——点 <b>fox</b> 🦊 听结尾那声「咔嚓」，和字母音 /ks/ 是同一个音（X-ray 读 /eks/，开头先有个「哎」）。',
    words:[ {w:'X-ray',zh:'X光',e:'🩻',dec:'x 开头：拍一张 X 光。'},
            {w:'fox',zh:'狐狸',e:'🦊',dec:'结尾咔嚓一个 x。'},
            {w:'box',zh:'盒子',e:'📦',dec:'box 盒子，结尾 x。'} ]},
  { L:'Y', nameEn:'wye', v:false, shape:'举手欢呼', short:'举手', emoji:'🙌', color:'#FF6B6B', s:'yuh', szh:'/j/ 耶',
    story:'y 像高高举起双手喊"耶——"的样子。yes（是的）就是举手说"好"！',
    py:'拼音 y 读"衣"（当声母），英语 y 开头读 /j/，像"耶"。',
    words:[ {w:'yes',zh:'是的',e:'✅',dec:'举手喊 yes！'},
            {w:'yellow',zh:'黄色',e:'💛',dec:'y 开头的黄。'},
            {w:'yo-yo',zh:'悠悠球',e:'🪀',dec:'y o y o，像球甩上甩下！'} ]},
  { L:'Z', nameEn:'zee', v:false, shape:'小闪电', short:'闪电', emoji:'⚡', color:'#FF9F45', s:'zuh', szh:'/z/ 滋',
    story:'z 像一道小闪电，嗖——地划过天空，弯弯折折跑得飞快！zoo（动物园）里的动物都跑不过小 z。',
    py:'拼音 z 读"资"，英语 z 读 /z/，像蜜蜂嗡嗡——zzzz，声带要振动。',
    words:[ {w:'zoo',zh:'动物园',e:'🦁',dec:'z 开头跑得快！'},
            {w:'zebra',zh:'斑马',e:'🦓',dec:'斑马条纹像闪电 z。'},
            {w:'zip',zh:'拉链',e:'🤐',dec:'拉链拉开像 z 的形状。'} ]},
];

/* 进行时安全动词（-ing 拼写规则简单） */
/* 自动题的主语固定是「小猫」——fly 放进来会出「小猫正在飞」，所以不在这里。
   小鸟飞由静态题单独教。 */
const ING_VERBS = ['eat','sing','jump','read','sleep','play','draw','cry','laugh','drink','dance'];
/* 现在分词要一个个写死，不能用 v+'ing' 拼——dance→danceing 就是这么错的。
   （出题引擎只认这张表，表里没有的动词不会出现在题目里） */
const ING_FORM = { eat:'eating', sing:'singing', jump:'jumping', read:'reading', sleep:'sleeping',
  play:'playing', fly:'flying', draw:'drawing', cry:'crying', laugh:'laughing', drink:'drinking', dance:'dancing' };
const ING_ZH = { eat:'吃东西', sing:'唱歌', jump:'跳', read:'读书', sleep:'睡觉', play:'玩耍', fly:'飞', draw:'画画', cry:'哭', laugh:'笑', drink:'喝水', dance:'跳舞' };

/* ---------- 句子工厂：万能公式 23 关 ----------
   stage: s1 基础公式 / s2 结合单词镇 / s3 进阶句型
   items: 静态题目（概念、口诀类）
   gen:  动态题目——开课时从单词镇词库实时生成造句题
         kinds: likeChoice|thisIs|canDo|seeBuild|havePlural|whereIs|isQuestion|thereBe|doing|buildFamily|buildHave|buildLike
         |posChoice|posFind|thirdPerson|thirdFind|transformNeg|transformQ|beTransform|canTransform */
/* ★ 2026-11-08：阶段名原来标着「一年级 / 二年级 / 三年级起」。
   用户指出这样会让别的年级孩子觉得「这不是我的」而不学 ——
   语法本来就不按年级走，只按难度走。现在只保留难度分组，不带任何年级字样，
   也不叫「第几阶段」（同样是分级暗示），直接说这一组练什么。 */
const GRAMMAR_STAGES = [
  { id:'s1', name:'句子公式', emoji:'🚂', tip:'先认识"句子小火车"，掌握五个万能公式' },
  { id:'s2', name:'用单词造句', emoji:'🏘️', tip:'题目从单词镇的词库生成，学过的单词都会来造句！' },
  { id:'s3', name:'进阶句型', emoji:'🚄', tip:'疑问句、There be、进行时、词性、三单、句型转换' },
];

const GRAMMAR_LEVELS = [
  /* ============ 第一阶段：基础公式（L1-L7） ============ */
  { id:'L1', stage:'s1', title:'火车出发：谁 + 干什么', emoji:'🚂', formula:'谁 + 干什么', stars:3,
    intro:'句子有万能公式！一个句子像一列小火车：车头是「谁」，车轮是「干什么」。车头接车轮，火车就跑起来啦！',
    chant:'小小句子像火车 🚂\n车头是「谁」别装错\n接上动作跑得欢\n谁 + 干什么！',
    items:[
      {type:'build', prompt:'把小火车拼好：我要表达「我跑步」', slots:[['I','You','He'],['run','red','cat']], answer:['I','run'], read:'I run.', zh:'我跑步。'},
      {type:'build', prompt:'「小鸟飞」', slots:[['Birds','Fish','Dogs'],['fly','swim','jump']], answer:['Birds','fly'], read:'Birds fly.', zh:'小鸟飞。'},
      {type:'build', prompt:'「我们唱歌」', slots:[['We','I','They'],['sing','song','sun']], answer:['We','sing'], read:'We sing.', zh:'我们唱歌。'},
      {type:'choice', prompt:'哪列小火车是完整的？', options:['run','I run','is run'], answer:1, zh:'I run. 我跑步。', explain:'要有车头（谁）+ 车轮（干什么）才是完整的句子！'},
      {type:'choice', prompt:'「鱼会游泳」怎么说？', options:['Fish swim.','Swim fish.','Fish swimming.'], answer:0, zh:'Fish swim. 鱼会游泳。', explain:'谁（Fish）在前，干什么（swim）在后。'} ]},
  { id:'L2', stage:'s1', title:'加上货物：谁 + 干什么 + 什么', emoji:'🚃', formula:'谁 + 干什么 + 什么', stars:3,
    intro:'火车后面还可以挂车厢装货物！公式变长：谁 + 干什么 + 什么。比如：I like cats. 我喜欢猫。',
    chant:'火车后面挂车厢 🚃\n装上货物喜洋洋\n谁 + 干什么 + 什么\n句子越说越长！',
    gen:{ n:2, kinds:['seeBuild'], themes:['animal1','fruit','toy'] },
    items:[
      {type:'build', prompt:'「我们喝牛奶」', slots:[['We','I','They'],['drink','eats','milk'],['milk','water','drink']], answer:['We','drink','milk'], read:'We drink milk.', zh:'我们喝牛奶。'},
      {type:'choice', prompt:'「这是一只狗」怎么说？', options:['This a dog is.','This is a dog.','Is this dog a.'], answer:1, zh:'This is a dog. 这是一只狗。', explain:'谁（This）+ 是（is）+ 什么（a dog）。'},
      {type:'choice', prompt:'哪个句子挂对了车厢？', options:['I eat apple an.','An apple I eat.','I eat an apple.'], answer:2, zh:'I eat an apple. 我吃一个苹果。', explain:'谁 + 干什么 + 什么，顺序不能乱！'} ]},
  { id:'L3', stage:'s1', title:'be 动词三兄弟', emoji:'👨‍👨‍👦', formula:'am / is / are', stars:3,
    intro:'is、am、are 是三胞胎兄弟，都表示「是」。他们分工明确，谁跟谁搭配是固定的！',
    chant:'我用 am 👶\n你用 are 🧒\nis 跟着他、她、它 👦👧🐱\n我们你们他们都用 are！',
    items:[
      {type:'choice', prompt:'I __ a boy.（我是一个男孩）', options:['am','is','are'], answer:0, zh:'I am a boy.', explain:'口诀第一句：我（I）用 am！'},
      {type:'choice', prompt:'She __ my mom.（她是我的妈妈）', options:['am','is','are'], answer:1, zh:'She is my mom.', explain:'is 跟着她（she）！'},
      {type:'choice', prompt:'It __ a cat.（它是一只猫）', options:['am','is','are'], answer:1, zh:'It is a cat.', explain:'is 跟着它（it）！'},
      {type:'choice', prompt:'You __ my friend.（你是我的朋友）', options:['am','is','are'], answer:2, zh:'You are my friend.', explain:'口诀第二句：你（you）用 are！'},
      {type:'choice', prompt:'They __ happy.（他们很开心）', options:['am','is','are'], answer:2, zh:'They are happy.', explain:'他们（they）也用 are！'},
      {type:'choice', prompt:'He __ my dad.（他是我的爸爸）', options:['am','is','are'], answer:1, zh:'He is my dad.', explain:'is 跟着他（he）！'} ]},
  { id:'L4', stage:'s1', title:'一个句子只有一个动作王', emoji:'👑', formula:'谁 + 动作王 + 什么', stars:3,
    intro:'重要规则：一句话只能有一个「动作王」（动词）！就像一列火车只有一个司机。找出句子里的动作王吧！',
    chant:'动作王，真威风 👑\n一句句子只一个\n车头货物都不是\n国王坐在正中间！',
    items:[
      {type:'choice', prompt:'「The cat runs.」里的动作王是谁？', options:['The cat','runs','没有动作王'], answer:1, zh:'runs（跑）是动作王！', explain:'谁（The cat）不是动作，runs 才是"干什么"。'},
      {type:'choice', prompt:'「I sing.」里的动作王是谁？', options:['I','sing','我是'], answer:1, zh:'sing（唱歌）是动作王！', explain:'I 是车头（谁），sing 是动作。'},
      {type:'choice', prompt:'「Birds fly.」里的动作王是谁？', options:['Birds','fly','两个都是'], answer:1, zh:'fly（飞）是动作王！', explain:'鸟儿是"谁"，飞才是动作。'},
      {type:'choice', prompt:'想一想：「I like cats.」里有几个动作王？', options:['1 个：like','2 个','0 个'], answer:0, zh:'只有 like 是动作王。', explain:'cats 是货物（什么），like 才是动作王。一句只有一个！'} ]},
  { id:'L5', stage:'s1', title:'小小 a 和 an', emoji:'🍎', formula:'听第一个音：辅音音用 a / 元音音用 an', stars:3,
    intro:'说「一个」什么东西，要用 a 或 an。秘密是<b>听单词的第一个音</b>：听起来是元音音就用 an，听起来是辅音音就用 a。多数时候看开头字母就猜得对（apple、egg 用 an；cat、dog 用 a），但有几个词一定要听声音：an hour（h 不发音）、a useful book（开头读「优」）。',
    chant:'一个苹果 an apple 🍎\n一只小猫 a cat 🐱\n先听第一个音：\n元音配 an，辅音配 a！',
    gen:{ n:2, kinds:['thisIs'], themes:['fruit','animal1','toy','food'] },
    items:[
      {type:'choice', prompt:'__ apple（一个苹果）', options:['a','an','am'], answer:1, zh:'an apple', explain:'apple 的第一个音是元音音，用 an！'},
      {type:'choice', prompt:'__ dog（一只狗）', options:['a','an','is'], answer:0, zh:'a dog', explain:'dog 的第一个音是辅音音，用 a！'},
      {type:'choice', prompt:'__ egg（一个鸡蛋）', options:['a','an','at'], answer:1, zh:'an egg', explain:'egg 的第一个音是元音音，用 an！'},
      {type:'choice', prompt:'__ pig（一头猪）', options:['a','an','and'], answer:0, zh:'a pig', explain:'pig 的第一个音是辅音音，用 a！'} ]},
  { id:'L6', stage:'s1', title:'一个变多个：+s', emoji:'👯', formula:'1 个 cat → 2 个 cats', stars:3,
    intro:'一个东西变多个，只要在单词尾巴上加上小尾巴 s！一只猫 one cat，两只猫 two cats。（有些单词会变身，以后再学！）',
    chant:'一个 cat 喵喵喵 🐱\n两个 cats 追着跑 🐱🐱\n变多怎么办？\n尾巴加个 s！',
    gen:{ n:2, kinds:['havePlural'], themes:['animal1','fruit','food'] },
    items:[
      {type:'choice', prompt:'两只猫 two __', options:['cat','cats','cates'], answer:1, zh:'two cats', explain:'变多了，加尾巴 s！'},
      {type:'choice', prompt:'五只鸟 five __', options:['bird','birds','birdes'], answer:1, zh:'five birds', explain:'加尾巴 s！'},
      {type:'choice', prompt:'一只狗 one __（注意数量哦！）', options:['dogs','dog','doges'], answer:1, zh:'one dog', explain:'只有一个，不加 s！'} ]},
  { id:'L7', stage:'s1', title:'戴帽子、穿鞋子', emoji:'🎩', formula:'开头大写 + 结尾句号', stars:3,
    intro:'句子出门前要打扮好：开头字母「戴帽子」（大写），结尾「穿鞋子」（句号 .）。看看哪个句子打扮好了！',
    chant:'句子出门要打扮 🎩\n开头字母戴帽子（大写）\n句子说完穿鞋子\n小小句号别忘记！',
    items:[
      {type:'choice', prompt:'哪个句子穿戴整齐？', options:['i like cats.','I like cats.','i like cats'], answer:1, zh:'I like cats.', explain:'开头 I 戴帽子（大写），结尾穿句号鞋子。'},
      {type:'choice', prompt:'哪个句子穿戴整齐？', options:['This is a dog','this is a Dog.','This is a dog.'], answer:2, zh:'This is a dog.', explain:'开头大写 + 句号，一个都不能少。'},
      {type:'choice', prompt:'「we sing」穿戴整齐后是？', options:['We sing.','we Sing.','WE SING'], answer:0, zh:'We sing.', explain:'只给开头字母戴帽子就好啦。'},
      {type:'choice', prompt:'哪个句子的句号鞋子穿好了？', options:['Birds fly','Birds fly?','Birds fly.'], answer:2, zh:'Birds fly.', explain:'陈述事情用句号 .；问问题才用问号 ?。'} ]},

  /* ============ 第二阶段：用单词镇造句（L8-L12） ============ */
  { id:'L8', stage:'s2', title:'我喜欢：I like __', emoji:'❤️', formula:'I like + 单词', stars:3,
    intro:'说出你的喜欢！公式：谁 + like + 什么。题目全部来自单词镇——水果、食物、小动物都会来和你造句！',
    chant:'我喜欢，I like 🖐️\n喜欢什么跟在后\nI like apples 甜又甜\n你也来说一说！',
    gen:{ n:4, kinds:['likeChoice','buildLike'], themes:['fruit','food','animal1'] },
    items:[
      {type:'choice', prompt:'「我喜欢香蕉」哪个说法对？', options:['I like bananas.','I like banana.','Like I bananas.'], answer:0, zh:'I like bananas. 我喜欢香蕉。', explain:'喜欢很多东西时，单词加 s（bananas）。'} ]},
  { id:'L9', stage:'s2', title:'这是我的家人', emoji:'👨‍👩‍👧', formula:'This is my + 家人', stars:3,
    intro:'向朋友介绍家人！公式：This is my + 谁。my 的意思是"我的"。',
    chant:'伸出手指介绍忙 👉\nThis is my dad\nThis is my mom\n这是我的爸爸妈妈！',
    gen:{ n:4, kinds:['buildFamily','thisIs'], themes:['family','animal1'] },
    items:[
      {type:'choice', prompt:'介绍家人时怎么说？', options:['This is my mom.','This is mom my.','My mom this is.'], answer:0, zh:'This is my mom. 这是我的妈妈。', explain:'This is my + 家人，顺序固定哦。'} ]},
  { id:'L10', stage:'s2', title:'我会做：I can __', emoji:'💪', formula:'I can + 动作', stars:3,
    intro:'说说你的本领！公式：谁 + can + 动作。can 后面的动词要用"原形"（不加 s、不加 ing）。',
    chant:'can 是"会"本领大 💪\nI can swim 我会游\ncan 后动词用原形\n不加 s 不变样！',
    gen:{ n:4, kinds:['canDo','canTransform'], themes:['action1','sport'] },
    items:[
      {type:'choice', prompt:'「我会游泳」哪个说法对？', options:['I can swim.','I can swims.','I can swimming.'], answer:0, zh:'I can swim. 我会游泳。', explain:'can 后面的动词用原形 swim！'} ]},
  { id:'L11', stage:'s2', title:'它在哪里：on / in / under', emoji:'🧭', formula:'The __ is on/in/under the __', stars:3,
    intro:'说位置！公式：谁 + is + 位置词 + the + 地点。小猫在床上、球在椅子下……单词镇的家和玩具都来帮忙！',
    chant:'on 在上面 🆙\nin 在里面 📥\nunder 在下面 ⬇️\nThe cat is on the bed!',
    gen:{ n:4, kinds:['whereIs'], themes:['animal1','toy'], places:['table','bed','chair','sofa','floor'] },
    items:[
      {type:'choice', prompt:'想说「小猫在床上」，哪句英语对？', options:['The cat is on the bed.','The cat on is the bed.','The cat is on bed.'], answer:0, zh:'The cat is on the bed.', explain:'谁 + is + on + the + 地点，一个都不能少。'} ]},
  { id:'L12', stage:'s2', title:'我有：I have __', emoji:'🎒', formula:'I have + 数字 + 复数', stars:3,
    intro:'数数你有什么！公式：谁 + have + 数字 + 东西（复数加 s）。two cats、three birds……',
    chant:'我有两只小猫咪 🐱🐱\nI have two cats\n数字后面加 s\n东西变多笑哈哈！',
    gen:{ n:4, kinds:['buildHave','havePlural'], themes:['animal1','fruit'] },
    items:[
      {type:'choice', prompt:'「我有两只猫」哪个说法对？', options:['I have two cats.','I have two cat.','I has two cats.'], answer:0, zh:'I have two cats. 我有两只猫。', explain:'两只猫要加 s；我用 have 不用 has。'} ]},

  /* ============ 第三阶段：进阶句型（L13-L16） ============ */
  { id:'L13', stage:'s3', title:'问一问：Is this __?', emoji:'❓', formula:'Is this a/an __?', stars:3,
    intro:'想问问题？把 is 搬到句子最前面，句号变问号！Is this an apple? 这是一个苹果吗？',
    chant:'is 搬到最前头 🏃\n句号变成问号 ?\nIs this, Is this\n回答 Yes 或 No！',
    gen:{ n:3, kinds:['isQuestion','beTransform'], themes:['animal1','fruit','toy'] },
    items:[
      {type:'choice', prompt:'「这是一只狗吗？」怎么说？', options:['Is this a dog?','This is a dog?','Is this a dog.'], answer:0, zh:'Is this a dog?', explain:'is 提前 + 问号，才是真正的问句！'},
      {type:'choice', prompt:'「这是一个橙子吗？」怎么说？', options:['Is it an orange?','It is an orange?','Is it a orange?'], answer:0, zh:'Is it an orange?', explain:'orange 的第一个音是元音音，用 an；is 提前变问句。'} ]},
  { id:'L14', stage:'s3', title:'有什么', emoji:'📦', formula:'There is + 一个 / There are + 多个', stars:3,
    intro:'说"某地有某物"！一个东西用 There is，多个东西用 There are。',
    chant:'有一个，There is 📦\n有许多，There are 📦📦\nis 是单数 are 是复\n数一数量再开口！',
    gen:{ n:3, kinds:['thereBe'], themes:['animal1','school','fruit'] },
    items:[
      {type:'choice', prompt:'「桌上有一本书」哪个说法对？', options:['There is a book on the desk.','There are a book on the desk.','There is book on desk.'], answer:0, zh:'There is a book on the desk.', explain:'一本书是单数，用 There is；还要记得 a 和 the。'},
      {type:'choice', prompt:'「包里有两支铅笔」哪个说法对？', options:['There is two pencils in the bag.','There are two pencils in the bag.','There are two pencil in bag.'], answer:1, zh:'There are two pencils in the bag.', explain:'两支是复数：There are + pencils。'} ]},
  { id:'L15', stage:'s3', title:'正在做', emoji:'🏃', formula:'谁 + is + doing', stars:3,
    intro:'说"正在做"的事！公式：谁 + be动词 + 动词ing。The cat is eating. 小猫正在吃东西。',
    chant:'正在做，看现在 ⏱️\nis 加动词 ing\neat 变 eating 好神奇\n小猫 eating 喵喵喵！',
    gen:{ n:3, kinds:['doing'], themes:['animal1'] },
    items:[
      {type:'choice', prompt:'「小鸟正在飞」哪个说法对？', options:['The bird is flying.','The bird are flying.','The bird is fly.'], answer:0, zh:'The bird is flying.', explain:'它（the bird）用 is；正在做加 ing。'},
      {type:'choice', prompt:'「我正在读书」哪个说法对？', options:['I am reading.','I is reading.','I am read.'], answer:0, zh:'I am reading.', explain:'我用 am；正在做加 ing。'},
      {type:'choice', prompt:'「她正在唱歌」哪个说法对？', options:['She is singing.','She are singing.','She is sing.'], answer:0, say:'She is singing.', zh:'She is singing. 她正在唱歌。', explain:'她（she）用 is；唱歌 sing 要变成 singing。'},
      {type:'choice', prompt:'「我们正在吃饭」哪个说法对？', options:['We are eating.','We is eating.','We are eat.'], answer:0, say:'We are eating.', zh:'We are eating. 我们正在吃饭。', explain:'我们（we）是复数，用 are；eat 变 eating。'},
      {type:'choice', prompt:'「他正在读一本书」哪个说法对？', options:['He is reading a book.','He are reading a book.','He is read a book.'], answer:0, say:'He is reading a book.', zh:'He is reading a book. 他正在读一本书。', explain:'他（he）用 is；read 变 reading。'},
      {type:'build', prompt:'把「我正在写字」拼出来', slots:[['I','He','They'],['am','is','are'],['writing','write','writes']], answer:['I','am','writing'], read:'I am writing.', zh:'我正在写字。'},
      {type:'build', prompt:'把「他们正在跳舞」拼出来', slots:[['They','He','I'],['are','is','am'],['dancing','dance','dances']], answer:['They','are','dancing'], read:'They are dancing.', zh:'他们正在跳舞。'},
      {type:'choice', prompt:'「她没有在睡觉」哪个说法对？', options:['She is not sleeping.','She not is sleeping.','She is not sleep.'], answer:0, say:'She is not sleeping.', zh:'She is not sleeping. 她没有在睡觉。', explain:'否定句在 be 动词后面加 not：is not；动词照样加 ing。'},
      {type:'choice', prompt:'「你正在跳舞吗？」哪个说法对？', options:['Are you dancing?','You are dancing?','Do you dancing?'], answer:0, say:'Are you dancing?', zh:'Are you dancing? 你正在跳舞吗？', explain:'有 be 动词的疑问句，把 be 提到句首：You are → Are you…?'} ]},
  { id:'L16', stage:'s3', title:'综合大闯关', emoji:'🏆', formula:'全部公式', stars:5,
    intro:'所有公式都用上！静态题 + 单词镇生成题，全部答对就是真正的句子小工程师！',
    chant:'公式记心间 🏆\n谁+干什么+什么\nbe 三兄弟不吵架\n动作王，只一个\na 和 an 分得清\nI like / I can / There be\n大写句号别忘啦！',
    gen:{ n:4, kinds:['likeChoice','thisIs','canDo','thereBe','transformNeg'], themes:['fruit','animal1','food','school'] },
    items:[
      {type:'build', prompt:'「我是一个女孩」', slots:[['I','You','He'],['am','is','are'],['a','an','two'],['girl','boy','cat']], answer:['I','am','a','girl'], read:'I am a girl.', zh:'我是一个女孩。'},
      {type:'choice', prompt:'「两只猫跑」', options:['Two cat run.','Two cats runs.','Two cats run.'], answer:2, zh:'Two cats run.', explain:'两只猫 cats 加 s；动作王 run 一个就好。'},
      {type:'choice', prompt:'找出穿戴整齐的句子', options:['i see a bird','I see a bird.','I See A Bird.'], answer:1, zh:'I see a bird.', explain:'开头大写，结尾句号，中间乖乖小写。'},
      {type:'choice', prompt:'「他们是我的朋友」', options:['They is my friends.','They am my friends.','They are my friends.'], answer:2, say:'They are my friends.', zh:'They are my friends.', explain:'他们（they）用 are！'} ]},

  /* ============ 第四阶段：词的身份证与句子变脸（L17-L19） ============ */
  { id:'L17', stage:'s3', title:'词的身份证：词性', emoji:'🪪', formula:'名词 / 动词 / 形容词 / 数词', stars:3,
    intro:'每个词都有自己的"身份证"——词性。知道它是名词还是动词，才知道它能站在句子的哪个位置。这也是造句不写成中式英语的第一步。',
    chant:'名词是人和东西 🧸\n动词专管做动作 🏃\n形容词说啥样子 🌈\n数词一二三四五 🔢',
    gen:{ n:5, kinds:['posChoice','posFind'], themes:['action1','verb2','adj1','num1','animal1'] },
    items:[
      {type:'choice', prompt:'「跑」= run，它是什么词？', options:['名词','动词','形容词'], answer:1, say:'run',
        zh:'run 是动词。', explain:'run 表示动作，所以是动词。动词是句子里的"动作王"。'},
      {type:'choice', prompt:'「苹果」= apple，它是什么词？', options:['动词','名词','数词'], answer:1, say:'apple',
        zh:'apple 是名词。', explain:'apple 是一个东西，所以是名词。名词前面可以加 a / the。'},
      {type:'choice', prompt:'「大的」= big，它是什么词？', options:['形容词','名词','动词'], answer:0, say:'big',
        zh:'big 是形容词。', explain:'big 表示"什么样的"，是形容词，可以放在 be 后面：It is big.'} ]},

  { id:'L18', stage:'s3', title:'他 / 她 / 它：动词要加 s', emoji:'🏃', formula:'He runs. / She likes cats.', stars:3,
    intro:'主语是「他、她、它」，或者一个人、一样东西时，动词要穿上小尾巴 s。这就是「第三人称单数」，四年级最常考的一条。',
    chant:'他她它，一个人 👦\n动词尾巴加个 s\nhe runs, she likes\n一加上 s 就对啦！',
    gen:{ n:5, kinds:['thirdPerson','thirdFind'], themes:['action1','sport'] },
    items:[
      {type:'choice', prompt:'「他跑步」哪个说法对？', options:['He runs.','He run.','He running.'], answer:0, say:'He runs.',
        zh:'He runs. 他跑步。', explain:'主语是 he（第三人称单数），run 要加 s → runs。'},
      {type:'choice', prompt:'「她喜欢猫」哪个说法对？', options:['She like cats.','She likes cats.','She liking cats.'], answer:1, say:'She likes cats.',
        zh:'She likes cats. 她喜欢猫。', explain:'she 是第三人称单数，like → likes。'},
      {type:'choice', prompt:'「他有一个球」哪个说法对？', options:['He haves a ball.','He have a ball.','He has a ball.'], answer:2, say:'He has a ball.',
        zh:'He has a ball. 他有一个球。', explain:'have 的三单是 has，不是 haves。'},
      {type:'choice', prompt:'「小鸟飞」哪个说法对？', options:['The bird flies.','The bird flys.','The bird fly.'], answer:0, say:'The bird flies.',
        zh:'The bird flies. 小鸟飞。', explain:'辅音字母 + y 结尾，要把 y 变 i 再加 es：fly → flies。'},
      {type:'choice', prompt:'「他每天看电视」哪个说法对？', options:['He watch TV every day.','He watches TV every day.','He watching TV every day.'], answer:1, say:'He watches TV every day.',
        zh:'He watches TV every day. 他每天看电视。', explain:'ch 结尾要加 es：watch → watches。'} ]},

  { id:'L19', stage:'s3', title:'句子变脸：否定句和疑问句', emoji:'🎭', formula:'陈述 ⇄ 否定 ⇄ 疑问', stars:5,
    intro:'同一句话有三张脸：说事实（陈述）、说"不"（否定）、问问题（疑问）。学会变脸，一句话能当三句用。',
    chant:'说"不"找助动词 🚫\ndon\'t / doesn\'t 先站好\n问句把它搬最前 ❓\n句号立刻变问号！',
    gen:{ n:5, kinds:['transformNeg','transformQ','beTransform','canTransform'], themes:['animal1','fruit','food'] },
    items:[
      {type:'choice', prompt:'「I like apples.」的否定句是哪一句？', options:["I don't like apples.","I not like apples.","I doesn't like apples."], answer:0, say:"I don't like apples.",
        zh:"I don't like apples. 我不喜欢苹果。",
        explain:"主语是 I（不是三单），否定用 don't，后面跟动词原形 like。"},
      {type:'choice', prompt:'「He likes apples.」的否定句是哪一句？', options:["He don't like apples.","He doesn't likes apples.","He doesn't like apples."], answer:2, say:"He doesn't like apples.",
        zh:"He doesn't like apples. 他不喜欢苹果。",
        explain:"三单的否定用 doesn't；doesn't 已经带走了 s，后面动词回原形 like。"},
      {type:'choice', prompt:'「You like apples.」的疑问句是哪一句？', options:['Do you like apples?','You like apples?','Does you like apples?'], answer:0, say:'Do you like apples?',
        zh:'Do you like apples? 你喜欢苹果吗？',
        explain:'主语是 you，助动词用 Do，并搬到句子最前面。'},
      {type:'choice', prompt:'「She runs.」的疑问句是哪一句？', options:['Does she runs?','Does she run?','She does run?'], answer:1, say:'Does she run?',
        zh:'Does she run? 她跑步吗？',
        explain:'Does 提到最前面，后面的动词回原形 run。'},
      {type:'choice', prompt:'「Is she happy?」的肯定回答是哪一句？', options:['Yes, she is.','Yes, she does.','Yes, she are.'], answer:0, say:'Yes, she is.',
        zh:'Yes, she is. 是的，她开心。',
        explain:'用 be 动词问，就用 be 动词答；问 is she，答 she is。'} ]},

  /* ============ 课本同步：六年级下册的四个核心语法（2026-11-11.11 / B3） ============ */
  { id:'L20', stage:'s3', title:'昨天的事：一般过去时', emoji:'⏰', formula:'be 动词用 was/were，实义动词加 -ed', stars:3,
    intro:'说"昨天、刚才、上个星期"发生的事，动词要换成过去式。be 动词变成 was / were；其他动词大多直接加 -ed。中文说"了"，英文常常就是过去式。',
    chant:'昨天的事用过去 ⏰\nI am 变 I was\nare 变 were 别忘记\n动词加 ed 就过去！',
    items:[
      {type:'choice', prompt:'「昨天我很开心」哪个说法对？', options:['I am happy yesterday.','I was happy yesterday.','I were happy yesterday.'], answer:1, say:'I was happy yesterday.',
        zh:'I was happy yesterday. 昨天我很开心。', explain:'yesterday 是过去，am 要变成 was；I 后面用 was，不用 were。'},
      {type:'choice', prompt:'「他们昨天在学校」哪个说法对？', options:['They was at school yesterday.','They are at school yesterday.','They were at school yesterday.'], answer:2, say:'They were at school yesterday.',
        zh:'They were at school yesterday. 他们昨天在学校。', explain:'they 是复数，be 动词用 were（was 只跟 I / he / she / it）。'},
      {type:'choice', prompt:'「我昨天踢足球」哪个说法对？', options:['I play football yesterday.','I played football yesterday.','I playing football yesterday.'], answer:1, say:'I played football yesterday.',
        zh:'I played football yesterday. 我昨天踢足球。', explain:'规则动词加 -ed 就是过去式：play → played。'},
      {type:'choice', prompt:'「她昨天看电视了」哪个说法对？', options:['She watch TV yesterday.','She watched TV yesterday.','She watches TV yesterday.'], answer:1, say:'She watched TV yesterday.',
        zh:'She watched TV yesterday. 她昨天看电视了。', explain:'以 -ch 结尾直接加 -ed：watch → watched。过去式不分人称，she 后面也不用再加 s。'},
      {type:'choice', prompt:'「我昨天不在家」哪个说法对？', options:["I didn't was at home yesterday.","I not was at home yesterday.","I wasn't at home yesterday."], answer:2, say:"I wasn't at home yesterday.",
        zh:"I wasn't at home yesterday. 我昨天不在家。", explain:'be 动词的否定直接在后面加 not：was → wasn\'t。didn\'t 只跟普通动词，不能跟 was 一起用。'},
      {type:'choice', prompt:'「你昨天在学校吗？」哪个说法对？', options:['Were you at school yesterday?','Did you were at school yesterday?','Was you at school yesterday?'], answer:0, say:'Were you at school yesterday?',
        zh:'Were you at school yesterday? 你昨天在学校吗？', explain:'be 动词的疑问句把它搬到句首：You were → Were you…?'} ]},

  { id:'L21', stage:'s3', title:'问过去：Where did you go?', emoji:'🗺️', formula:'疑问词 + did + 谁 + 动词原形', stars:3,
    intro:'问过去做了什么，请 did 来帮忙。did 一出现，后面的动词立刻变回原形 —— 这是最容易丢分的一条。',
    chant:'问过去，请 did 来 ❓\ndid 后面跟原形\nWhere did you go 去了哪\nWhat did you see 看见啥！',
    items:[
      {type:'choice', prompt:'「你昨天去哪儿了？」哪个说法对？', options:['Where did you go yesterday?','Where did you went yesterday?','Where you did go yesterday?'], answer:0, say:'Where did you go yesterday?',
        zh:'Where did you go yesterday? 你昨天去哪儿了？', explain:'did 已经表示过去，go 保持原形，不能再写 went。'},
      {type:'choice', prompt:'「你看见了什么？」哪个说法对？', options:['What did you saw?','What did you see?','What you saw?'], answer:1, say:'What did you see?',
        zh:'What did you see? 你看见了什么？', explain:'did 后面用原形 see；saw 是 see 的过去式，不能和 did 同时出现。'},
      {type:'choice', prompt:'「你去动物园了吗？」哪个说法对？', options:['Did you went to the zoo?','Do you went to the zoo?','Did you go to the zoo?'], answer:2, say:'Did you go to the zoo?',
        zh:'Did you go to the zoo? 你去动物园了吗？', explain:'问过去用 Did，不用 Do；后面跟原形 go。'},
      {type:'choice', prompt:'「你几点起床的？」哪个说法对？', options:['When did you get up?','When did you got up?','When you got up?'], answer:0, say:'When did you get up?',
        zh:'When did you get up? 你几点起床的？', explain:'疑问词放最前面，接着 did + 主语 + 原形。'},
      {type:'choice', prompt:'「我去年去了北京」哪个说法对？', options:['I go to Beijing last year.','I went to Beijing last year.','I did go to Beijing last year.'], answer:1, say:'I went to Beijing last year.',
        zh:'I went to Beijing last year. 我去年去了北京。', explain:'这是陈述句，不用 did；直接把 go 变成过去式 went。'},
      {type:'choice', prompt:'「你上周末做了什么？」哪个说法对？', options:['What did you did last weekend?','What do you did last weekend?','What did you do last weekend?'], answer:2, say:'What did you do last weekend?',
        zh:'What did you do last weekend? 你上周末做了什么？', explain:'do 在这里是实义动词"做"，所以是 did + you + do（原形）。'} ]},

  { id:'L22', stage:'s3', title:'比一比：比较级与最高级', emoji:'📏', formula:'-er than / the -est', stars:3,
    intro:'两个人比高低用比较级（taller），三个人以上比出第一名用最高级（the tallest）。短词加 -er / -est，长词前面加 more / most。',
    chant:'两个比，加 er 📏\n三个以上 the est\nbig 变 bigger 双写字母\n长的词前加 more！',
    items:[
      {type:'choice', prompt:'「我比你高」哪个说法对？', options:['I am tall than you.','I am taller than you.','I am the tallest than you.'], answer:1, say:'I am taller than you.',
        zh:'I am taller than you. 我比你高。', explain:'两个人比，用比较级 taller，后面跟 than。'},
      {type:'choice', prompt:'「他是我们班最高的」哪个说法对？', options:['He is taller in our class.','He is the tallest in our class.','He is the taller in our class.'], answer:1, say:'He is the tallest in our class.',
        zh:'He is the tallest in our class. 他是我们班最高的。', explain:'全班比出第一名用最高级，前面必须加 the：the tallest。'},
      {type:'choice', prompt:'「这头大象比那头大」哪个说法对？', options:['This elephant is bigger than that one.','This elephant is more big than that one.','This elephant is biger than that one.'], answer:0, say:'This elephant is bigger than that one.',
        zh:'This elephant is bigger than that one. 这头大象比那头大。', explain:'big 是「辅音 + 元音 + 辅音」结尾，要双写最后一个字母再加 -er：big → bigger。'},
      {type:'choice', prompt:'「这本书比那本贵」哪个说法对？', options:['This book is expensiver than that one.','This book is most expensive than that one.','This book is more expensive than that one.'], answer:2, say:'This book is more expensive than that one.',
        zh:'This book is more expensive than that one. 这本书比那本贵。', explain:'expensive 是长词（三个音节以上），比较级在前面加 more，不加 -er。'},
      {type:'choice', prompt:'「今天比昨天热」哪个说法对？', options:['It is hotter today than yesterday.','It is more hot today than yesterday.','It is hoter today than yesterday.'], answer:0, say:'It is hotter today than yesterday.',
        zh:'It is hotter today than yesterday. 今天比昨天热。', explain:'hot 同样双写 t 再加 -er：hot → hotter。'},
      {type:'choice', prompt:'「她是三个女孩里最高的」哪个说法对？', options:['She is taller of the three.','She is the tallest of the three.','She is the most tall of the three.'], answer:1, say:'She is the tallest of the three.',
        zh:'She is the tallest of the three. 她是三个女孩里最高的。', explain:'三者以上比第一名：the + 最高级 tallest；范围用 of the three。'} ]},

  { id:'L23', stage:'s3', title:'打算做：be going to', emoji:'🎯', formula:'am / is / are + going to + 动词原形', stars:3,
    intro:'说"打算做、将要做"的事，就用 be going to + 动词原形。be 动词跟着主语走：I am、he is、they are。',
    chant:'打算做，going to 🎯\nbe 动词先站好\nI am going to swim\n明天的事今天说！',
    items:[
      {type:'choice', prompt:'「我明天打算游泳」哪个说法对？', options:['I am going to swim tomorrow.','I going to swim tomorrow.','I am going to swimming tomorrow.'], answer:0, say:'I am going to swim tomorrow.',
        zh:'I am going to swim tomorrow. 我明天打算游泳。', explain:'I 后面要有 am；going to 后面跟动词原形 swim。'},
      {type:'choice', prompt:'「她打算买一本书」哪个说法对？', options:['She are going to buy a book.','She is going to buy a book.','She is going to buys a book.'], answer:1, say:'She is going to buy a book.',
        zh:'She is going to buy a book. 她打算买一本书。', explain:'she 用 is；going to 后面用原形 buy。'},
      {type:'choice', prompt:'「我们打算去公园」哪个说法对？', options:['We is going to go to the park.','We are going to going to the park.','We are going to go to the park.'], answer:2, say:'We are going to go to the park.',
        zh:'We are going to go to the park. 我们打算去公园。', explain:'we 是复数，用 are；后面 go 用原形。'},
      {type:'choice', prompt:'「他不打算踢足球」哪个说法对？', options:["He isn't going to play football.","He don't going to play football.","He isn't going to plays football."], answer:0, say:"He isn't going to play football.",
        zh:"He isn't going to play football. 他不打算踢足球。", explain:'否定把 not 加在 be 后面：is not → isn\'t，其余不变。'},
      {type:'choice', prompt:'「你打算去看奶奶吗？」哪个说法对？', options:['Do you going to visit your grandma?','Are you going to visit your grandma?','Are you going to visiting your grandma?'], answer:1, say:'Are you going to visit your grandma?',
        zh:'Are you going to visit your grandma? 你打算去看奶奶吗？', explain:'有 be 动词的句子，疑问句把 be 提到句首：You are → Are you…?'} ]},
  /* ============ 2026-12-10 新增：人称代词辨析 ============
     用户要求「I we she 等等的辨析」。这是中国孩子最常错的一组：
     分不清 he/she、单复数配错 be 动词（he are / we is）。
     单列一关，先认清七个代词，再练 be 动词搭配，最后整句。 */
  { id:'L24', stage:'s3', title:'谁是谁：I / we / he / she', emoji:'👨‍👩‍👧', formula:'I 我 · we 我们 · you 你/你们 · he 他 · she 她 · it 它 · they 他们',
    stars:3,
    intro:'英语里说「谁」有很多词：I（我）、we（我们）、you（你/你们）、he（他）、she（她）、it（它）、they（他们）。一个人用 he/she/it，两个以上用 we/you/they。be 动词也要跟着变：I am、he/she/it is、we/you/they are。',
    chant:'我是 I，你是 you 👨‍👩‍👧\n他 he、她 she、它 it\n我们 we，他们 they\nI 配 am，he 配 is！',
    items:[
      {type:'choice', prompt:'「我是一名学生」哪个说法对？', options:['I am a student.','I is a student.','Me am a student.'], answer:0, say:'I am a student.', zh:'I am a student. 我是一名学生。', explain:'「我」永远写 I（大写），后面跟 am。'},
      {type:'choice', prompt:'「她是我的姐姐」哪个说法对？', options:['She is my sister.','He is my sister.','It is my sister.'], answer:0, say:'She is my sister.', zh:'She is my sister. 她是我的姐姐。', explain:'姐姐是女生，用 she；一个人用 is。'},
      {type:'choice', prompt:'「他是我的哥哥」哪个说法对？', options:['He is my brother.','She is my brother.','He are my brother.'], answer:0, say:'He is my brother.', zh:'He is my brother. 他是我的哥哥。', explain:'哥哥是男生，用 he；一个人用 is。'},
      {type:'choice', prompt:'「他们是我的朋友」哪个说法对？', options:['They are my friends.','They is my friends.','Them are my friends.'], answer:0, say:'They are my friends.', zh:'They are my friends. 他们是我的朋友。', explain:'「他们」是 they，两个人以上用 are。'},
      {type:'choice', prompt:'「我们是好朋友」哪个说法对？', options:['We are good friends.','We is good friends.','Us are good friends.'], answer:0, say:'We are good friends.', zh:'We are good friends. 我们是好朋友。', explain:'「我们」是 we，复数用 are。'},
      {type:'build', prompt:'把「她是我的妈妈」拼出来', slots:[['She','He','We'],['is','are','am'],['my','I','me'],['mother','father','brother']], answer:['She','is','my','mother'], read:'She is my mother.', zh:'她是我的妈妈。'},
      {type:'build', prompt:'把「你是我的老师」拼出来', slots:[['You','I','He'],['are','is','am'],['my','me','mine'],['teacher','student','sister']], answer:['You','are','my','teacher'], read:'You are my teacher.', zh:'你是我的老师。'},
      {type:'choice', prompt:'下面哪一对「谁 + be」配错了？', options:['she → is','we → are','he → are'], answer:2, zh:'he 要配 is，不是 are。', explain:'单数 he/she/it 一律配 is；只有复数 we/you/they 配 are。'} ]},
  /* ============ 2026-12-13 新增三关（参考《7天背完小学英语所有语法》总表，逐条复核后重写） ============ */
  { id:'L25', stage:'s3', title:'问一问：what / where / who', emoji:'❓',
    formula:'what 什么 · who 谁 · where 哪里 · when 什么时候 · how 怎么样 · why 为什么 · whose 谁的 · which 哪一个',
    stars:3,
    intro:'想问问题，就把「疑问词」放在句子最前面。问东西用 what，问人用 who，问地方用 where，问时间用 when，问方式用 how，问原因用 why。疑问词后面照样跟「谁 + 干什么」的老公式。',
    chant:'问「什么」what 🔍\n问「谁」who\n问「哪里」where，问「时间」when\n问「怎么」how，问「为什么」why',
    items:[
      {type:'choice', prompt:'「这是什么？」哪个说法对？', options:['What is this?','Where is this?','Who is this?'], answer:0, say:'What is this?', zh:'What is this? 这是什么？', explain:'问「什么」用 what，放句首。'},
      {type:'choice', prompt:'「你在哪里？」哪个说法对？', options:['Where are you?','What are you?','When are you?'], answer:0, say:'Where are you?', zh:'Where are you? 你在哪里？', explain:'问「哪里」用 where。'},
      {type:'choice', prompt:'「他是谁？」哪个说法对？', options:['Who is he?','What is he?','Whose is he?'], answer:0, say:'Who is he?', zh:'Who is he? 他是谁？', explain:'问「谁」用 who。'},
      {type:'choice', prompt:'「你什么时候去上学？」哪个说法对？', options:['When do you go to school?','Where do you go to school?','Who do you go to school?'], answer:0, say:'When do you go to school?', zh:'When do you go to school? 你什么时候去上学？', explain:'问「什么时候」用 when；有实义动词的疑问句要借 do。'},
      {type:'choice', prompt:'「你怎么去上学？」哪个说法对？', options:['How do you go to school?','What do you go to school?','Why do you go to school?'], answer:0, say:'How do you go to school?', zh:'How do you go to school? 你怎么去上学？', explain:'问「怎么样、用什么方式」用 how。'},
      {type:'choice', prompt:'「这是谁的包？」哪个说法对？', options:['Whose bag is this?','Who bag is this?','Which bag is this?'], answer:0, say:'Whose bag is this?', zh:'Whose bag is this? 这是谁的包？', explain:'问「谁的」用 whose，后面直接跟东西。'},
      {type:'choice', prompt:'「你喜欢哪一个？」哪个说法对？', options:['Which do you like?','Whose do you like?','Where do you like?'], answer:0, say:'Which do you like?', zh:'Which do you like? 你喜欢哪一个？', explain:'从几个里面挑一个，用 which。'},
      {type:'build', prompt:'把「你叫什么名字？」拼出来', slots:[['What','Where','Who'],['is','are','am'],['your','you','my'],['name','bag','book']], answer:['What','is','your','name'], read:'What is your name?', zh:'你叫什么名字？'} ]},
  { id:'L26', stage:'s3', title:'我的、你的、他的', emoji:'🎒',
    formula:'my 我的 · your 你的 · his 他的 · her 她的 · our 我们的 · their 他们的',
    stars:3,
    intro:'说「谁的东西」要用物主代词：my 我的、your 你的、his 他的、her 她的、our 我们的、their 他们的。它们后面一定要跟一个东西（my book / her bag），不能单独站着。',
    chant:'我的 my，你的 your 🎒\n他的 his，她的 her\n我们的 our，他们的 their\n后面一定跟名词！',
    items:[
      {type:'choice', prompt:'「这是我的书」哪个说法对？', options:['This is my book.','This is me book.','This is I book.'], answer:0, say:'This is my book.', zh:'This is my book. 这是我的书。', explain:'「我的」用 my（不能写 me 或 I）。'},
      {type:'choice', prompt:'「那是她的书包」哪个说法对？', options:['That is her bag.','That is she bag.','That is his bag.'], answer:0, say:'That is her bag.', zh:'That is her bag. 那是她的书包。', explain:'她是女生，用 her。'},
      {type:'choice', prompt:'「这些是我们的书」哪个说法对？', options:['These are our books.','These are we books.','These is our books.'], answer:0, say:'These are our books.', zh:'These are our books. 这些是我们的书。', explain:'「我们的」用 our；these 是复数，配 are。'},
      {type:'choice', prompt:'「那些是他们的书」哪个说法对？', options:['Those are their books.','Those are they books.','Those is their books.'], answer:0, say:'Those are their books.', zh:'Those are their books. 那些是他们的书。', explain:'「他们的」用 their；those 是复数，配 are。'},
      {type:'choice', prompt:'「请帮帮我」哪个说法对？', options:['Please help me.','Please help I.','Please help my.'], answer:0, say:'Please help me.', zh:'Please help me. 请帮帮我。', explain:'放在动作后面当「被帮的人」，要用 me（不是 I）。'},
      {type:'choice', prompt:'「我喜欢她」哪个说法对？', options:['I like her.','I like she.','I like hers.'], answer:0, say:'I like her.', zh:'I like her. 我喜欢她。', explain:'动作后面用 her（宾格），不能用 she。'},
      {type:'build', prompt:'把「他是我的爸爸」拼出来', slots:[['He','She','They'],['is','are','am'],['my','me','I'],['father','mother','brother']], answer:['He','is','my','father'], read:'He is my father.', zh:'他是我的爸爸。'},
      {type:'choice', prompt:'哪一句的「我的」用错了？', options:['This is me book.','This is my book.','This is my bag.'], answer:0, zh:'「我的」永远是 my，不是 me。', explain:'my 放在东西前面；me 只能放在动作后面（help me）。'} ]},
  { id:'L27', stage:'s3', title:'缩写小撇号：I\'m / it\'s / don\'t', emoji:'✂️',
    formula:"I'm = I am · it's = it is · he's = he is · don't = do not · can't = cannot · isn't = is not",
    stars:3,
    intro:'英语里有两个词常常「粘」在一起，中间用一个小撇号代替省掉的字母：I am 变成 I\'m，it is 变成 it\'s，do not 变成 don\'t。写的时候千万不能漏掉那个小撇号。',
    chant:"缩写有个小撇号 ✂️\nI am 变 I'm\nit is 变 it's\ndon't 就是 do not",
    items:[
      {type:'choice', prompt:'「I am」的缩写是哪个？', options:["I'm",'Im','I-am'], answer:0, zh:"I'm = I am", explain:'省掉 a，用撇号补位：I\'m。'},
      {type:'choice', prompt:'「it is」的缩写是哪个？', options:["it's",'its','it is'], answer:0, zh:"it's = it is", explain:'注意：it\'s（它是）和 its（它的）是两个不同的词。'},
      {type:'choice', prompt:'「do not」的缩写是哪个？', options:["don't",'dont','do not'], answer:0, zh:"don't = do not", explain:'省掉 o，写成 don\'t。'},
      {type:'choice', prompt:'「cannot」的缩写是哪个？', options:["can't",'cannott','can not'], answer:0, zh:"can't = cannot", explain:'cannot 缩成 can\'t（只留一个 n）。'},
      {type:'choice', prompt:'「is not」的缩写是哪个？', options:["isn't",'isnt','is not'], answer:0, zh:"isn't = is not", explain:'省掉 o，写成 isn\'t。'},
      {type:'choice', prompt:'「let us」的缩写是哪个？', options:["let's",'lets','let us'], answer:0, zh:"let's = let us", explain:'let\'s 是 let us；lets 是另一个词（让……），别混。'},
      {type:'choice', prompt:'哪个句子写得对？', options:["I'm a girl.",'Im a girl.',"I'm a girl"], answer:0, zh:"I'm a girl. 我是一个女孩。", explain:'要有小撇号，句末还要有句号。'},
      {type:'build', prompt:'把「他是我的哥哥」用缩写拼出来', slots:[['He\'s','He','His'],['my','me','I'],['brother','sister','father']], answer:["He's",'my','brother'], read:"He's my brother.", zh:'他是我的哥哥。'} ]},
];
/* ---------- 徽章 ---------- */
const BADGES = [
  {id:'letter10',  emoji:'🌟', name:'字母新星',   desc:'学会 10 个字母'},
  {id:'letter26',  emoji:'👑', name:'ABC 大满贯', desc:'学会全部 26 个字母'},
  {id:'word20',    emoji:'🥇', name:'单词小勇士', desc:'掌握 20 个单词'},
  {id:'word100',   emoji:'📚', name:'百词小达人', desc:'掌握 100 个单词'},
  {id:'word500',   emoji:'💪', name:'五百词超人', desc:'掌握 500 个单词'},
  {id:'word1000',  emoji:'🧠', name:'千词小博士', desc:'掌握词库全部单词'},
  {id:'grammar1',  emoji:'🔧', name:'句子小工程师', desc:'通过句子工厂全部 23 关'},
  {id:'grammar8',  emoji:'🚃', name:'公式小达人', desc:'通过第一阶段全部关卡'},
  {id:'streak3',   emoji:'🔥', name:'坚持之星',   desc:'连续学习 3 天'},
  {id:'streak7',   emoji:'🌈', name:'七日学霸',   desc:'连续学习 7 天'},
  {id:'star100',   emoji:'✨', name:'百星少年',   desc:'收集 100 颗星星'},
];

/* 艾宾浩斯复习间隔（天） */
const REVIEW_INTERVALS = [1, 2, 4, 7, 15];
