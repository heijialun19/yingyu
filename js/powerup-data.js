/* ============================================================
   Power Up 教材系列 · 站点数据 v2.2（2026-11-28 L4-L6 官方目录对齐）
   由 _pu/build_spec_v2.py 生成，勿手改。
   · L1-L3：剑桥官方 Map of the book 第二版（spec_v1），保持不变
   · L4-L6：剑桥官方 Map of the book 逐列对齐（spec_v2）——
     L4/L5 用第二版官方 PDF（cambridgelatamcatalogue.org），
     L6 用官方第一版样章（oxico.sk power_up_6.pdf，两版单元名与语法一致）
   · words 全部来自站内 1029 词库（音频零缺口），按官方 Vocabulary 话题选取
   · 单元新增 vocab/spell/cc/lit/sel/m1/m2/exam 官方列，供页面与卡片使用
   ============================================================ */
'use strict';
const POWERUP_LEVELS = [
 {
  "id": "pu1",
  "name": "Power Up 1",
  "exam": "Pre A1 Starters",
  "emoji": "🐣",
  "tag": "剑桥",
  "units": [
   {
    "id": "pu1-u0",
    "mod": 0,
    "title": "Hello",
    "zh": "你好",
    "page": 4,
    "vocab": "人物名 · 数字 · 颜色 · 问候",
    "grammar": "自我介绍：What's your name? I'm … / How old are you? I'm …",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "hello",
      "zh": "你好",
      "e": "👋",
      "pos": "interj",
      "ipa": "/həˈloʊ/",
      "pu": 1
     },
     {
      "w": "hi",
      "zh": "嗨",
      "e": "🙋",
      "pos": "interj",
      "ipa": "/haɪ/",
      "pu": 1
     },
     {
      "w": "goodbye",
      "zh": "再见",
      "e": "🤚",
      "pos": "interj",
      "ipa": "/ɡʊdˈbaɪ/",
      "pu": 1
     },
     {
      "w": "bye",
      "zh": "拜拜",
      "e": "🖐️",
      "pos": "interj",
      "ipa": "/baɪ/",
      "pu": 1
     },
     {
      "w": "good",
      "zh": "好的",
      "e": "👍",
      "pos": "adj",
      "ipa": "/ɡʊd/",
      "pu": 1
     },
     {
      "w": "good morning",
      "zh": "早上好",
      "e": "🌅",
      "pos": "phrase",
      "dec": "morning 早上：morn 是「清晨」，good + morning 就是见面那句「早上好」。",
      "ipa": "/ɡʊd ˈmɔrnɪŋ/",
      "pu": 1
     },
     {
      "w": "good afternoon",
      "zh": "下午好",
      "e": "",
      "pos": "phrase",
      "dec": "afternoon 下午：after 在……之后 + noon 正午——过了中午就是下午。",
      "ipa": "/ɡʊd æftərˈnun/",
      "pu": 1
     },
     {
      "w": "good night",
      "zh": "晚安",
      "e": "",
      "pos": "phrase",
      "dec": "night 夜晚：night 和 knight 骑士同音，骑士的 k 不发音——记住「有个暗 k」。",
      "ipa": "/ɡʊd ˈnaɪt/",
      "pu": 1
     },
     {
      "w": "thank",
      "zh": "感谢",
      "e": "🙏",
      "pos": "v",
      "ipa": "/θæŋk/",
      "pu": 1
     },
     {
      "w": "thanks",
      "zh": "谢谢",
      "e": "🙇",
      "pos": "interj",
      "dec": "thanks 谢谢：thank 感谢 + s，谢意一串串。",
      "ipa": "/θæŋks/",
      "pu": 1
     },
     {
      "w": "please",
      "zh": "请",
      "e": "🤲",
      "pos": "interj",
      "ipa": "/pliz/",
      "pu": 1
     },
     {
      "w": "sorry",
      "zh": "对不起",
      "e": "😞",
      "pos": "adj",
      "ipa": "/ˈsɑri/",
      "pu": 1
     },
     {
      "w": "yes",
      "zh": "是的",
      "e": "✅",
      "pos": "interj",
      "ipa": "/jes/",
      "pu": 1
     },
     {
      "w": "no",
      "zh": "不",
      "e": "❌",
      "pos": "interj",
      "ipa": "/noʊ/",
      "pu": 1
     }
    ]
   },
   {
    "id": "pu1-u1",
    "mod": 1,
    "title": "Unit 1 · Our new school",
    "zh": "我们的新学校",
    "page": 6,
    "vocab": "教室物品与人物",
    "grammar": "Where …? 方位介词 in/on/under/next to；this/these 单复数",
    "spell": "p, b",
    "cc": "Be kind at school 对同学友善",
    "lit": "The first day（剧本）",
    "sel": "帮助他人",
    "m1": "Make our classroom English",
    "m2": "Make a classroom poster",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "bag",
      "zh": "包",
      "e": "🎒",
      "ipa": "/bæɡ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "book",
      "zh": "书",
      "e": "📖",
      "ipa": "/bʊk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "chair",
      "zh": "椅子",
      "e": "💺",
      "ipa": "/tʃer/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "classroom",
      "zh": "教室",
      "e": "",
      "ipa": "/ˈklæsrum/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "crayon",
      "zh": "蜡笔",
      "e": "🖍️",
      "ipa": "/ˈkreɪɑn/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "desk",
      "zh": "课桌",
      "e": "",
      "ipa": "/desk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "pen",
      "zh": "钢笔",
      "e": "🖊️",
      "ipa": "/pen/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "pencil",
      "zh": "铅笔",
      "e": "✏️",
      "ipa": "/ˈpensəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "pencil case",
      "zh": "铅笔盒",
      "e": "✏️",
      "ipa": "/ˈpensəl ˈkeɪs/",
      "pu": 1,
      "pos": "phrase",
      "dec": "pencil（铅笔）+ case（盒）：装铅笔的盒"
     },
     {
      "w": "rubber",
      "zh": "橡皮",
      "e": "🧽",
      "ipa": "/ˈrʌbər/",
      "pu": 1,
      "pos": "n",
      "dec": "rub 摩擦 + ber：能擦字的橡胶。"
     },
     {
      "w": "teacher",
      "zh": "老师",
      "e": "👩‍🏫",
      "ipa": "/ˈtitʃər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "board",
      "zh": "黑板；木板",
      "e": "🪧",
      "ipa": "/bɔrd/",
      "pu": 1,
      "pos": "n",
      "dec": "board 来自古英语 bord（木板）——黑板就是「一块板」"
     },
     {
      "w": "bookcase",
      "zh": "书柜",
      "e": "📚",
      "ipa": "/ˈbʊkˌkeɪs/",
      "pu": 1,
      "pos": "n",
      "dec": "book（书）+ case（柜）：装书的柜 = 书柜"
     },
     {
      "w": "cupboard",
      "zh": "橱柜",
      "e": "🗄️",
      "ipa": "/ˈkəbərd/",
      "pu": 1,
      "pos": "n",
      "dec": "cup（杯）+ board（板）：放杯子的板 = 橱柜"
     },
     {
      "w": "door",
      "zh": "门",
      "e": "🚪",
      "ipa": "/dɔr/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "paper",
      "zh": "纸",
      "e": "📄",
      "ipa": "/ˈpeɪpər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "playground",
      "zh": "操场",
      "e": "",
      "ipa": "/ˈpleɪɡraʊnd/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "ruler",
      "zh": "尺子",
      "e": "📏",
      "ipa": "/ˈrulər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "wall",
      "zh": "墙",
      "e": "🧱",
      "ipa": "/wɔl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "window",
      "zh": "窗户",
      "e": "🪟",
      "ipa": "/ˈwɪndoʊ/",
      "pu": 1,
      "pos": "n",
      "dec": "window 窗户：wind 风 + ow 看——挡风又能看外面的那一块。"
     }
    ]
   },
   {
    "id": "pu1-u2",
    "mod": 2,
    "title": "Unit 2 · All about us",
    "zh": "认识我们",
    "page": 18,
    "vocab": "家庭 · 身体部位",
    "grammar": "is/are；have/haven't got",
    "spell": "th, t",
    "cc": "Using our senses 五官与感官",
    "lit": "Mo's friends（真实故事）",
    "sel": "同理心",
    "m1": "Make an All about me book",
    "m2": "Make an All about me book",
    "lit1": "Sara's favourite game（真实故事）",
    "sel1": "关心他人",
    "words": [
     {
      "w": "mother",
      "zh": "母亲",
      "e": "👩",
      "ipa": "/ˈmʌðər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "mum",
      "zh": "妈妈",
      "e": "👩",
      "ipa": "/məm/",
      "pu": 1,
      "pos": "n",
      "dec": "mum 妈妈：英式说法，美式说 mom；mum 读 /mʌm/，两个 m 只发一个音"
     },
     {
      "w": "father",
      "zh": "父亲",
      "e": "👨",
      "ipa": "/ˈfɑðər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "dad",
      "zh": "爸爸",
      "e": "👨‍👦",
      "ipa": "/dæd/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sister",
      "zh": "姐妹",
      "e": "",
      "ipa": "/ˈsɪstər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "brother",
      "zh": "兄弟",
      "e": "",
      "ipa": "/ˈbrʌðər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "grandmother",
      "zh": "奶奶",
      "e": "👵",
      "ipa": "/ˈgrændˌməðər/",
      "pu": 1,
      "pos": "n",
      "dec": "grand（隔一代）+ mother（妈妈）：奶奶 = 隔一代的妈妈"
     },
     {
      "w": "grandma",
      "zh": "奶奶",
      "e": "👵",
      "ipa": "/ˈɡrændmɑ/",
      "pu": 1,
      "pos": "n",
      "dec": "grand 隔一代 + ma 妈：隔一代的妈妈 = 奶奶/外婆。"
     },
     {
      "w": "grandfather",
      "zh": "爷爷",
      "e": "👴",
      "ipa": "/ˈgrændˌfɑðər/",
      "pu": 1,
      "pos": "n",
      "dec": "grand（隔一代）+ father（爸爸）：爷爷 = 隔一代的爸爸"
     },
     {
      "w": "grandpa",
      "zh": "爷爷",
      "e": "👴",
      "ipa": "/ˈɡrændpɑ/",
      "pu": 1,
      "pos": "n",
      "dec": "grand 隔一代 + pa 爸：隔一代的爸爸 = 爷爷/外公。"
     },
     {
      "w": "arm",
      "zh": "手臂",
      "e": "",
      "ipa": "/ɑrm/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "eye",
      "zh": "眼睛",
      "e": "👁️",
      "ipa": "/aɪ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "face",
      "zh": "脸",
      "e": "😊",
      "ipa": "/feɪs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "foot",
      "zh": "脚",
      "e": "🦶",
      "ipa": "/fʊt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "hair",
      "zh": "头发",
      "e": "",
      "ipa": "/her/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "hand",
      "zh": "手",
      "e": "✋",
      "ipa": "/hænd/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "head",
      "zh": "头",
      "e": "",
      "ipa": "/hed/",
      "pu": 1,
      "pos": "n",
      "dec": "head 头：ea 在这里发 /e/；headache 头疼 = head + ache。"
     },
     {
      "w": "leg",
      "zh": "腿",
      "e": "🦵",
      "ipa": "/leɡ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "mouth",
      "zh": "嘴巴",
      "e": "👄",
      "ipa": "/maʊθ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "nose",
      "zh": "鼻子",
      "e": "👃",
      "ipa": "/noʊz/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "tail",
      "zh": "尾巴",
      "e": "🐾",
      "ipa": "/teɪl/",
      "pu": 1,
      "pos": "n",
      "dec": "tail 尾巴：ai 发 /eɪ/，和 rain、train 同一个韵；tail 和 tale（故事）同音，别混"
     },
     {
      "w": "body",
      "zh": "身体",
      "e": "",
      "ipa": "/ˈbɑdi/",
      "pu": 1,
      "pos": "n"
     }
    ]
   },
   {
    "id": "pu1-u3",
    "mod": 3,
    "title": "Unit 3 · Fun on the farm",
    "zh": "农场趣事",
    "page": 30,
    "vocab": "农场动物 · 形容词",
    "grammar": "is/are + 形容词；形容词 + 名词；has/hasn't got",
    "spell": "c, k, ck",
    "cc": "What do animals give us? 动物给我们什么",
    "lit": "Animal babies（网页）",
    "sel": "批判性思维",
    "m1": "Make a farm",
    "m2": "Make a farm",
    "lit1": "How cows got their spots（幻想故事）",
    "sel1": "体察他人情绪",
    "words": [
     {
      "w": "goat",
      "zh": "山羊",
      "e": "🐐",
      "ipa": "/ɡoʊt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "dog",
      "zh": "小狗",
      "e": "🐶",
      "ipa": "/dɔɡ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cat",
      "zh": "小猫",
      "e": "🐱",
      "ipa": "/kæt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "chicken",
      "zh": "鸡，小鸡",
      "e": "🍗",
      "ipa": "/ˈtʃɪkən/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "spider",
      "zh": "蜘蛛",
      "e": "🕷️",
      "ipa": "/ˈspaɪdər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "horse",
      "zh": "马",
      "e": "🐴",
      "ipa": "/hɔrs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "duck",
      "zh": "鸭子",
      "e": "🦆",
      "ipa": "/dʌk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sheep",
      "zh": "绵羊",
      "e": "🐑",
      "ipa": "/ʃip/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cow",
      "zh": "奶牛",
      "e": "🐮",
      "ipa": "/kaʊ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "donkey",
      "zh": "驴",
      "e": "🫏",
      "ipa": "/ˈdɔŋki/",
      "pu": 1,
      "pos": "n",
      "dec": "donkey 驴：和 monkey 猴子只差开头一个字母——d 是驴，m 是猴，两个都是动物。"
     },
     {
      "w": "nice",
      "zh": "好的",
      "e": "😊",
      "ipa": "/naɪs/",
      "pu": 1,
      "pos": "adj",
      "dec": "nice 好的：nice to meet you 见到你很高兴；nice 和 ice 只差一个字母"
     },
     {
      "w": "young",
      "zh": "年轻的",
      "e": "",
      "ipa": "/jʌŋ/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "big",
      "zh": "大的",
      "e": "",
      "ipa": "/bɪɡ/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "old",
      "zh": "老的",
      "e": "👴",
      "ipa": "/oʊld/",
      "pu": 1,
      "pos": "adj",
      "dec": "old 老：o 发 /oʊ/；比较级 older，最高级 oldest"
     },
     {
      "w": "funny",
      "zh": "滑稽的",
      "e": "🤡",
      "ipa": "/ˈfʌni/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "ugly",
      "zh": "丑的",
      "e": "👹",
      "ipa": "/ˈəgli/",
      "pu": 1,
      "pos": "adj",
      "dec": "ugly 来自古诺斯语 uggligr（可怕的）——ugly 原意是「吓人的」"
     },
     {
      "w": "angry",
      "zh": "生气的",
      "e": "😠",
      "ipa": "/ˈæŋɡri/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "sad",
      "zh": "难过的",
      "e": "😔",
      "ipa": "/sæd/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "beautiful",
      "zh": "美丽的",
      "e": "💐",
      "ipa": "/ˈbjutɪfəl/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "happy",
      "zh": "开心的",
      "e": "😄",
      "ipa": "/ˈhæpi/",
      "pu": 1,
      "pos": "adj"
     }
    ]
   },
   {
    "id": "pu1-u4",
    "mod": 4,
    "title": "Unit 4 · Food with friends",
    "zh": "和朋友吃东西",
    "page": 44,
    "vocab": "食物与饮料",
    "grammar": "like / don't like；请求与提供 Can I have …? Would you like …?",
    "spell": "a",
    "cc": "Making a recipe 食材与做法",
    "lit": "A picnic with friends（真实故事）",
    "sel": "协作",
    "m1": "Organise a picnic",
    "m2": "Organise a picnic",
    "lit1": "",
    "sel1": "分享",
    "words": [
     {
      "w": "banana",
      "zh": "香蕉",
      "e": "🍌",
      "ipa": "/bəˈnænə/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bread",
      "zh": "面包",
      "e": "🍞",
      "ipa": "/bred/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "burger",
      "zh": "汉堡",
      "e": "🍔",
      "ipa": "/ˈbərgər/",
      "pu": 1,
      "pos": "n",
      "dec": "burger 是 hamburger 的缩写（来自德国汉堡城）"
     },
     {
      "w": "cake",
      "zh": "蛋糕",
      "e": "🍰",
      "ipa": "/keɪk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "chicken",
      "zh": "鸡肉",
      "e": "🍗",
      "ipa": "/ˈtʃɪkən/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "chocolate",
      "zh": "巧克力",
      "e": "🍫",
      "ipa": "/ˈtʃɑklət/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "lemonade",
      "zh": "柠檬水",
      "e": "🍋",
      "ipa": "/ˈlɛməˈneɪd/",
      "pu": 1,
      "pos": "n",
      "dec": "lemon（柠檬）+ -ade（饮料）：柠檬水"
     },
     {
      "w": "mango",
      "zh": "芒果",
      "e": "🥭",
      "ipa": "/ˈmæŋɡoʊ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "salad",
      "zh": "沙拉",
      "e": "🥗",
      "ipa": "/ˈsæləd/",
      "pu": 1,
      "pos": "n",
      "dec": "salad 沙拉：a 发 /æ/；salad 和 salt（盐）同源"
     },
     {
      "w": "water",
      "zh": "水",
      "e": "💧",
      "ipa": "/ˈwɔtər/",
      "pu": 1,
      "pos": "n"
     }
    ]
   },
   {
    "id": "pu1-u5",
    "mod": 5,
    "title": "Unit 5 · Happy birthday!",
    "zh": "生日快乐",
    "page": 56,
    "vocab": "玩具",
    "grammar": "Whose …? 所有格 's；物主代词 my/your/his/her；want/wants",
    "spell": "h",
    "cc": "Shapes around us 身边的形状",
    "lit": "Nora and Flora can share（真实故事）",
    "sel": "情绪发展",
    "m1": "",
    "m2": "Make a birthday present from recycled materials",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "ball",
      "zh": "球",
      "e": "",
      "ipa": "/bɔl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bike",
      "zh": "自行车",
      "e": "🚲",
      "ipa": "/baɪk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "car",
      "zh": "小汽车",
      "e": "🚗",
      "ipa": "/kɑr/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "doll",
      "zh": "娃娃",
      "e": "",
      "ipa": "/dɑl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "house",
      "zh": "房子",
      "e": "🏡",
      "ipa": "/haʊs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "kite",
      "zh": "风筝",
      "e": "🪁",
      "ipa": "/kaɪt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "robot",
      "zh": "机器人",
      "e": "🤖",
      "ipa": "/ˈroʊbɑt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "plane",
      "zh": "飞机",
      "e": "✈️",
      "ipa": "/pleɪn/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "balloon",
      "zh": "气球",
      "e": "🎈",
      "ipa": "/bəˈlun/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "board game",
      "zh": "桌游",
      "e": "🎲",
      "ipa": "/ˈbɔrd ˈɡeɪm/",
      "pu": 1,
      "pos": "phrase",
      "dec": "board 板 + game 游戏：在板上玩的游戏就是棋盘游戏。"
     },
     {
      "w": "box",
      "zh": "盒子",
      "e": "📦",
      "ipa": "/bɑks/",
      "pu": 1,
      "pos": "n",
      "dec": "box 盒子：o 发 /ɑ/；复数 boxes 加 -es"
     },
     {
      "w": "computer",
      "zh": "电脑",
      "e": "💻",
      "ipa": "/kəmˈpjutər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "helicopter",
      "zh": "直升机",
      "e": "🚁",
      "ipa": "/ˈhelɪkɑptər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "keyboard",
      "zh": "键盘",
      "e": "⌨️",
      "ipa": "/ˈkiˌbɔrd/",
      "pu": 1,
      "pos": "n",
      "dec": "key 键 + board 板：键盘。"
     },
     {
      "w": "mouse",
      "zh": "老鼠",
      "e": "🐭",
      "ipa": "/maʊs/",
      "pu": 1,
      "pos": "n",
      "dec": "mouse 老鼠（复数 mice）；电脑上的“鼠标”也叫 mouse——拖着一条长尾巴。"
     },
     {
      "w": "radio",
      "zh": "收音机",
      "e": "📻",
      "ipa": "/ˈreɪdioʊ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "ship",
      "zh": "轮船",
      "e": "🚢",
      "ipa": "/ʃɪp/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "teddy",
      "zh": "泰迪熊",
      "e": "🧸",
      "ipa": "/ˈtedi/",
      "pu": 1,
      "pos": "n",
      "dec": "teddy 泰迪熊：来自美国总统“泰迪”罗斯福的昵称，玩具熊从此就叫 teddy。"
     }
    ]
   },
   {
    "id": "pu1-u6",
    "mod": 6,
    "title": "Unit 6 · A day out",
    "zh": "出去玩一天",
    "page": 68,
    "vocab": "交通工具与场所 · 动物园动物",
    "grammar": "there is/are；let's …",
    "spell": "ai, a-e",
    "cc": "Animals in the wild 野生动物的家",
    "lit": "When we go to the wildlife park（诗）",
    "sel": "换位思考",
    "m1": "",
    "m2": "Plan a wildlife tour",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "tree",
      "zh": "树",
      "e": "🌳",
      "ipa": "/tri/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "train",
      "zh": "火车",
      "e": "🚂",
      "ipa": "/treɪn/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "garden",
      "zh": "花园",
      "e": "🌷",
      "ipa": "/ˈɡɑrdən/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bus stop",
      "zh": "公交车站",
      "e": "🚏",
      "ipa": "/ˈbʌs ˈstɑp/",
      "pu": 1,
      "pos": "phrase",
      "dec": "bus 公交车 + stop 停：公交车停下来的地方就是公交车站。"
     },
     {
      "w": "motorbike",
      "zh": "摩托车",
      "e": "🏍️",
      "ipa": "/ˈmoʊtəˌrbaɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "motor 马达 + bike 自行车：装了马达的自行车就是摩托车。"
     },
     {
      "w": "park",
      "zh": "公园",
      "e": "",
      "ipa": "/pɑrk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "shop",
      "zh": "商店",
      "e": "🏪",
      "ipa": "/ʃɑp/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "lorry",
      "zh": "卡车",
      "e": "🚚",
      "ipa": "/ˈlɔri/",
      "pu": 1,
      "pos": "n",
      "dec": "lorry 卡车：英式叫法，美式叫 truck；就是拉货的大车。"
     },
     {
      "w": "flower",
      "zh": "花",
      "e": "🌸",
      "ipa": "/ˈflaʊər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "car",
      "zh": "小汽车",
      "e": "🚗",
      "ipa": "/kɑr/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bus",
      "zh": "公交车",
      "e": "🚌",
      "ipa": "/bʌs/",
      "pu": 1,
      "pos": "n"
     }
    ]
   },
   {
    "id": "pu1-u7",
    "mod": 7,
    "title": "Unit 7 · Let's play!",
    "zh": "一起玩",
    "page": 82,
    "vocab": "运动与爱好",
    "grammar": "现在进行时 What are you doing?；can 表示许可",
    "spell": "s",
    "cc": "Look after your body! 让身体更强壮",
    "lit": "A good friend（真实故事）",
    "sel": "社会责任",
    "m1": "",
    "m2": "Plan a sports day",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "hobby",
      "zh": "爱好",
      "e": "🎨",
      "ipa": "/ˈhɑbi/",
      "pu": 1,
      "pos": "n",
      "dec": "hobby 来自中古英语 hobyn（小马）——hobby 原是「骑小马玩」= 爱好"
     },
     {
      "w": "music",
      "zh": "音乐",
      "e": "🎵",
      "ipa": "/ˈmjuzɪk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sports",
      "zh": "运动",
      "e": "⚽",
      "ipa": "/spɔrts/",
      "pu": 1,
      "pos": "n",
      "dec": "sport 运动 + s：一项项运动合起来叫 sports；play sports 做运动。"
     },
     {
      "w": "play the guitar",
      "zh": "弹吉他",
      "e": "🎸",
      "ipa": "/ˈpleɪ ðə ɡɪˈtɑr/",
      "pu": 1,
      "pos": "phrase",
      "dec": "play the + 乐器：弹吉他。乐器前加 the，球类前不加。"
     },
     {
      "w": "play tennis",
      "zh": "打网球",
      "e": "🎾",
      "ipa": "/ˈpleɪ ˈtenɪs/",
      "pu": 1,
      "pos": "phrase",
      "dec": "play + 球类：打网球，tennis 前面不加 the。"
     },
     {
      "w": "play football",
      "zh": "踢足球",
      "e": "⚽",
      "ipa": "/ˈpleɪ ˈfʊtbɔl/",
      "pu": 1,
      "pos": "phrase",
      "dec": "foot 脚 + ball 球：用脚踢的球就是足球。"
     },
     {
      "w": "play the piano",
      "zh": "弹钢琴",
      "e": "🎹",
      "ipa": "/ˈpleɪ ðə piˈænoʊ/",
      "pu": 1,
      "pos": "phrase",
      "dec": "play（弹）+ the + piano（钢琴）：弹钢琴"
     },
     {
      "w": "watch television",
      "zh": "看电视",
      "e": "📺",
      "ipa": "/ˈwɑtʃ ˈtelɪˌvɪʒən/",
      "pu": 1,
      "pos": "phrase",
      "dec": "watch 看 + television 电视：television 缩写就是 TV。"
     },
     {
      "w": "ride a bike",
      "zh": "骑自行车",
      "e": "🚲",
      "ipa": "/ˈraɪd ə ˈbaɪk/",
      "pu": 1,
      "pos": "phrase",
      "dec": "ride 骑 + a bike 一辆自行车：骑自行车。"
     },
     {
      "w": "play basketball",
      "zh": "打篮球",
      "e": "🏀",
      "ipa": "/ˈpleɪ ˈbæskɪˌtbɔl/",
      "pu": 1,
      "pos": "phrase",
      "dec": "basket 篮子 + ball 球：往篮子里投的球就是篮球。"
     },
     {
      "w": "swim",
      "zh": "游泳",
      "e": "🏊",
      "ipa": "/swɪm/",
      "pu": 1,
      "pos": "v"
     }
    ]
   },
   {
    "id": "pu1-u8",
    "mod": 8,
    "title": "Unit 8 · At home",
    "zh": "在家里",
    "page": 94,
    "vocab": "房间与家中物品",
    "grammar": "can 表示能力；方位介词 in front of / between / behind",
    "spell": "i",
    "cc": "Houses around the world 世界各地的房子",
    "lit": "The clock on the wall（诗）",
    "sel": "自主性",
    "m1": "",
    "m2": "Invite a friend to your home",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "house",
      "zh": "房子",
      "e": "🏡",
      "ipa": "/haʊs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bed",
      "zh": "床",
      "e": "🛏️",
      "ipa": "/bed/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bedroom",
      "zh": "卧室",
      "e": "🛌",
      "ipa": "/ˈbedrum/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bath",
      "zh": "洗澡",
      "e": "🛁",
      "ipa": "/bæθ/",
      "pu": 1,
      "pos": "n",
      "dec": "bath 洗澡：have a bath 泡澡；bath + room 就是浴室。"
     },
     {
      "w": "bathroom",
      "zh": "浴室",
      "e": "🛁",
      "ipa": "/ˈbæθrum/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "kitchen",
      "zh": "厨房",
      "e": "🍳",
      "ipa": "/ˈkɪtʃən/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "living room",
      "zh": "客厅",
      "e": "",
      "ipa": "/ˈlɪvɪŋ rum/",
      "pu": 1,
      "pos": "phrase",
      "dec": "living 起居 + room 房间：一家人起居的房间 = 客厅。"
     },
     {
      "w": "dining room",
      "zh": "餐厅",
      "e": "🍽️",
      "ipa": "/ˈdaɪnɪŋ ˈrum/",
      "pu": 1,
      "pos": "phrase",
      "dec": "dining 吃饭 + room 房间：吃饭的房间 = 餐厅。"
     },
     {
      "w": "mirror",
      "zh": "镜子",
      "e": "🪞",
      "ipa": "/ˈmɪrər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "radio",
      "zh": "收音机",
      "e": "📻",
      "ipa": "/ˈreɪdioʊ/",
      "pu": 1,
      "pos": "n"
     }
    ]
   },
   {
    "id": "pu1-u9",
    "mod": 9,
    "title": "Unit 9 · Happy holidays",
    "zh": "快乐假期",
    "page": 106,
    "vocab": "衣服 · 在海边",
    "grammar": "祈使句；like/enjoy + 动名词（me too / so do I）",
    "spell": "j, h",
    "cc": "What can we see on holiday? 自然景观",
    "lit": "The monkey and the shark（传统故事）",
    "sel": "批判性思维",
    "m1": "",
    "m2": "Plan a holiday",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "fishing",
      "zh": "钓鱼",
      "e": "🎣",
      "ipa": "/ˈfɪʃɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "fish 鱼 + ing：钓鱼这件事叫 fishing。"
     },
     {
      "w": "jellyfish",
      "zh": "水母",
      "e": "🪼",
      "ipa": "/ˈdʒelɪfɪʃ/",
      "pu": 1,
      "pos": "n",
      "dec": "jelly 果冻 + fish 鱼：像果冻一样软软的鱼，就是水母。"
     },
     {
      "w": "sun",
      "zh": "太阳",
      "e": "☀️",
      "ipa": "/sʌn/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "fish",
      "zh": "鱼",
      "e": "🐟",
      "ipa": "/fɪʃ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sea",
      "zh": "大海",
      "e": "🌊",
      "ipa": "/si/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "boat",
      "zh": "小船",
      "e": "⛵",
      "ipa": "/boʊt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "at the beach",
      "zh": "在海滩",
      "e": "🏖️",
      "ipa": "/æt ðə ˈbitʃ/",
      "pu": 1,
      "pos": "phrase",
      "dec": "at 在 + the beach 沙滩：在海滩上。"
     },
     {
      "w": "build a sandcastle",
      "zh": "堆沙堡",
      "e": "🏖️",
      "ipa": "/ˈbɪld ə ˈsændkæsəl/",
      "pu": 1,
      "pos": "phrase",
      "dec": "build 建造 + sand 沙 + castle 城堡：堆沙堡。"
     },
     {
      "w": "sand",
      "zh": "沙子",
      "e": "",
      "ipa": "/sænd/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "shell",
      "zh": "贝壳",
      "e": "🐚",
      "ipa": "/ʃel/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "swimming trunks",
      "zh": "泳裤",
      "e": "🩳",
      "ipa": "/ˈswɪmɪŋ ˈtrʌŋks/",
      "pu": 1,
      "pos": "phrase",
      "dec": "swimming 游泳 + trunks 短裤：游泳穿的短裤。"
     },
     {
      "w": "inflatable mattress",
      "zh": "充气床垫",
      "e": "🛟",
      "ipa": "/ɪˈnfleɪtəbəl ˈmætrəs/",
      "pu": 1,
      "pos": "phrase",
      "dec": "inflate 充气 + able 能……的 + mattress 床垫：能充气的床垫。"
     },
     {
      "w": "inflatable ring",
      "zh": "游泳圈",
      "e": "🛟",
      "ipa": "/ɪˈnfleɪtəbəl ˈrɪŋ/",
      "pu": 1,
      "pos": "phrase",
      "dec": "inflate 充气 + able + ring 圈：充了气的圈就是游泳圈。"
     },
     {
      "w": "seagull",
      "zh": "海鸥",
      "e": "🕊️",
      "ipa": "/ˈsiɡʌl/",
      "pu": 1,
      "pos": "n",
      "dec": "sea 海 + gull 海鸥：海上的鸟，就是海鸥。"
     },
     {
      "w": "flip-flops",
      "zh": "人字拖",
      "e": "🩴",
      "ipa": "/ˈflɪˈpflɑps/",
      "pu": 1,
      "pos": "n",
      "dec": "flip 翻转 + flop 啪嗒：走路啪嗒响的拖鞋就是人字拖。"
     },
     {
      "w": "seaweed",
      "zh": "海草",
      "e": "",
      "ipa": "/ˈsiwid/",
      "pu": 1,
      "pos": "n",
      "dec": "sea 海 + weed 草：海里的草就是海草。"
     }
    ]
   },
   {
    "id": "pu1-r1",
    "mod": 0,
    "title": "Review 1-3",
    "zh": "复习 1-3 单元",
    "page": 42,
    "vocab": "",
    "grammar": "复习：方位介词、this/these、have got、like、农场动物",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": []
   },
   {
    "id": "pu1-r2",
    "mod": 0,
    "title": "Review 4-6",
    "zh": "复习 4-6 单元",
    "page": 80,
    "vocab": "",
    "grammar": "复习：like/请求与提供、所有格、there is/are",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": []
   },
   {
    "id": "pu1-r3",
    "mod": 0,
    "title": "Review 7-9",
    "zh": "复习 7-9 单元",
    "page": 118,
    "vocab": "",
    "grammar": "复习：现在进行时、can、祈使句、like+doing",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": []
   }
  ]
 },
 {
  "id": "pu2",
  "name": "Power Up 2",
  "exam": "A1 Movers",
  "emoji": "🐥",
  "tag": "剑桥",
  "units": [
   {
    "id": "pu2-u0",
    "mod": 0,
    "title": "Meet the family",
    "zh": "认识这一家人",
    "page": 4,
    "vocab": "人物名 · 描述人物",
    "grammar": "How old is she? She's five. / He's got long hair.",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "man",
      "zh": "男人",
      "e": "🧍‍♂️",
      "pos": "n",
      "ipa": "/mæn/",
      "pu": 1
     },
     {
      "w": "woman",
      "zh": "女人",
      "e": "🧍‍♀️",
      "pos": "n",
      "ipa": "/ˈwʊmən/",
      "pu": 1
     },
     {
      "w": "boy",
      "zh": "男孩",
      "e": "👦",
      "pos": "n",
      "ipa": "/bɔɪ/",
      "pu": 1
     },
     {
      "w": "girl",
      "zh": "女孩",
      "e": "👧",
      "pos": "n",
      "ipa": "/ɡɜrl/",
      "pu": 1
     },
     {
      "w": "child",
      "zh": "孩子",
      "e": "🧒",
      "pos": "n",
      "ipa": "/tʃaɪld/",
      "pu": 1
     },
     {
      "w": "children",
      "zh": "孩子们",
      "e": "🧒",
      "pos": "n",
      "ipa": "/ˈtʃɪldrən/",
      "pu": 1
     },
     {
      "w": "kid",
      "zh": "小孩",
      "e": "",
      "pos": "n",
      "ipa": "/kɪd/",
      "pu": 1
     },
     {
      "w": "lady",
      "zh": "女士",
      "e": "",
      "pos": "n",
      "ipa": "/ˈleɪdi/",
      "pu": 1
     },
     {
      "w": "Mr",
      "zh": "先生",
      "e": "",
      "pos": "n",
      "dec": "Mister 的缩写——先生，加在姓前面",
      "ipa": "/ˈmɪstər/",
      "pu": 1
     },
     {
      "w": "Miss",
      "zh": "小姐(未婚)",
      "e": "",
      "pos": "n",
      "dec": "Miss 是「老师/小姐」；它还有个反义兄弟 miss「错过」——miss the bus 没赶上公交",
      "ipa": "/mɪs/",
      "pu": 1
     },
     {
      "w": "twin",
      "zh": "双胞胎",
      "e": "",
      "pos": "n",
      "ipa": "/twɪn/",
      "pu": 1
     },
     {
      "w": "friend",
      "zh": "朋友",
      "e": "🤝",
      "pos": "n",
      "ipa": "/frend/",
      "pu": 1
     },
     {
      "w": "people",
      "zh": "人们",
      "e": "👥",
      "pos": "n",
      "ipa": "/ˈpipəl/",
      "pu": 1
     },
     {
      "w": "person",
      "zh": "人",
      "e": "🧍",
      "pos": "n",
      "ipa": "/ˈpɜrsən/",
      "pu": 1
     }
    ]
   },
   {
    "id": "pu2-u1",
    "mod": 1,
    "title": "Unit 1 · A day on the farm",
    "zh": "农场的一天",
    "page": 6,
    "vocab": "乡村 · 日常作息",
    "grammar": "现在进行时复习；一般现在时表习惯；o'clock 报时",
    "spell": "r",
    "cc": "Look after our planet 照顾我们的星球",
    "lit": "The race（诗 / 第二版漫画）",
    "sel": "社会责任",
    "m1": "Make a daily routine chart",
    "m2": "Make a daily routine poster",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "field",
      "zh": "田野",
      "e": "🌾",
      "ipa": "/fild/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "forest",
      "zh": "森林",
      "e": "🌲",
      "ipa": "/ˈfɔrəst/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "grass",
      "zh": "草",
      "e": "🌱",
      "ipa": "/ɡræs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "ground",
      "zh": "地，地面",
      "e": "🌍",
      "ipa": "/graʊnd/",
      "pu": 1,
      "pos": "n",
      "dec": "ground 地面：play + ground 就是「玩的那块地」= 操场。"
     },
     {
      "w": "lake",
      "zh": "湖",
      "e": "",
      "ipa": "/leɪk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "leaves",
      "zh": "树叶，叶片",
      "e": "🍃",
      "ipa": "/livz/",
      "pu": 1,
      "pos": "n",
      "dec": "leaf 叶子变复数：f 变成 ves，一片 leaf、两片 leaves。"
     },
     {
      "w": "mountain",
      "zh": "大山",
      "e": "⛰️",
      "ipa": "/ˈmaʊntən/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "river",
      "zh": "河",
      "e": "🏞️",
      "ipa": "/ˈrɪvər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "rock",
      "zh": "岩石",
      "e": "🪨",
      "ipa": "/rɑk/",
      "pu": 1,
      "pos": "n",
      "dec": "rock 岩石：ck 发 /k/；摇滚乐也叫 rock——像石头一样有劲的音乐。"
     },
     {
      "w": "tractor",
      "zh": "拖拉机，牵引机",
      "e": "🚜",
      "ipa": "/ˈtræktər/",
      "pu": 1,
      "pos": "n",
      "dec": "tract 拉 + or 机器：能拉着农具跑的车就是拖拉机。"
     },
     {
      "w": "get dressed",
      "zh": "穿衣服",
      "e": "👕",
      "ipa": "/ɡet ˈdrest/",
      "pu": 1,
      "pos": "phrase",
      "dec": "get（变）+ dressed（穿戴好的）：穿好衣服"
     },
     {
      "w": "get up",
      "zh": "起床",
      "e": "⏰",
      "ipa": "/ɡet ˈʌp/",
      "pu": 1,
      "pos": "phrase",
      "dec": "get（让）+ up（起来）——把身体从床上弄起来 = 起床"
     },
     {
      "w": "have a shower",
      "zh": "淋浴",
      "e": "🚿",
      "ipa": "/hæv ə ˈʃaʊər/",
      "pu": 1,
      "pos": "phrase",
      "dec": "have a shower 洗个淋浴：have a + 名词，表示「做一次」。"
     },
     {
      "w": "have breakfast",
      "zh": "吃早餐，吃早饭",
      "e": "🍳",
      "ipa": "/hæv ˈbrekfəst/",
      "pu": 1,
      "pos": "phrase",
      "dec": "have breakfast 吃早餐：三餐前面不加 a；have a sandwich 才加 a。"
     },
     {
      "w": "toothbrush",
      "zh": "牙刷",
      "e": "🪥",
      "ipa": "/ˈtuθbrʌʃ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "toothpaste",
      "zh": "牙膏",
      "e": "🪥",
      "ipa": "/ˈtuθˌpeɪst/",
      "pu": 1,
      "pos": "n",
      "dec": "tooth 牙齿 + paste 膏：挤在牙刷上的膏就是牙膏。"
     },
     {
      "w": "towel",
      "zh": "毛巾",
      "e": "",
      "ipa": "/ˈtaʊəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "wake up",
      "zh": "醒来，睡醒，起床",
      "e": "😴",
      "ipa": "/ˈweɪk ˈʌp/",
      "pu": 1,
      "pos": "phrase",
      "dec": "wake（醒）+ up（起来）：醒来"
     }
    ]
   },
   {
    "id": "pu2-u2",
    "mod": 2,
    "title": "Unit 2 · My week",
    "zh": "我的一周",
    "page": 18,
    "vocab": "星期 · 课余活动",
    "grammar": "How often …? 频率副词 always/often/sometimes/never；must/mustn't",
    "spell": "ay",
    "cc": "Let's be healthy! 运动安全",
    "lit": "Bad, bad Monday（叙事）",
    "sel": "考虑行为的后果",
    "m1": "Plan a fun activities timetable for two friends",
    "m2": "Make an activities timetable",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "Monday",
      "zh": "星期一",
      "e": "1️⃣",
      "ipa": "/ˈmʌndi/",
      "pu": 1,
      "pos": "n",
      "dec": "Monday 周一：Mon + day（月亮日）；on Monday 在周一"
     },
     {
      "w": "Tuesday",
      "zh": "星期二",
      "e": "2️⃣",
      "ipa": "/ˈtuzdi/",
      "pu": 1,
      "pos": "n",
      "dec": "北欧战神 Tiw 日——周二"
     },
     {
      "w": "Wednesday",
      "zh": "星期三",
      "e": "3️⃣",
      "ipa": "/ˈwenzdi/",
      "pu": 1,
      "pos": "n",
      "dec": "Wodin（主神）日——周三，wed-nes-day 分三段记"
     },
     {
      "w": "Thursday",
      "zh": "星期四",
      "e": "4️⃣",
      "ipa": "/ˈθɜrzdeɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "雷神 Thor 日——周四"
     },
     {
      "w": "Friday",
      "zh": "星期五",
      "e": "5️⃣",
      "ipa": "/ˈfraɪdi/",
      "pu": 1,
      "pos": "n",
      "dec": "爱神 Frigg 日——周五"
     },
     {
      "w": "Saturday",
      "zh": "星期六",
      "e": "6️⃣",
      "ipa": "/ˈsætərdi/",
      "pu": 1,
      "pos": "n",
      "dec": "土星 Saturn 日——周六"
     },
     {
      "w": "Sunday",
      "zh": "星期日",
      "e": "7️⃣",
      "ipa": "/ˈsʌndeɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "Sunday 周日：Sun + day（太阳日）；on Sunday 在周日"
     },
     {
      "w": "go shopping",
      "zh": "购物",
      "e": "🛒",
      "ipa": "/ˌɡoʊ ˈʃɑpɪŋ/",
      "pu": 1,
      "pos": "phrase",
      "dec": "go + 动词-ing：去做一项活动，go shopping 去购物。"
     },
     {
      "w": "go skating",
      "zh": "去滑冰，去溜冰",
      "e": "⛸️",
      "ipa": "/ˌɡoʊ ˈskeɪtɪŋ/",
      "pu": 1,
      "pos": "phrase",
      "dec": "go + 动词-ing：go skating 去滑冰。"
     },
     {
      "w": "listen to music",
      "zh": "听音乐",
      "e": "🎧",
      "ipa": "/ˈlɪsən tə ˈmjuzɪk/",
      "pu": 1,
      "pos": "phrase",
      "dec": "listen + to + music（音乐） = 听音乐。"
     },
     {
      "w": "read a comic",
      "zh": "看漫画",
      "e": "📖",
      "ipa": "/ˈrid ə ˈkɑmɪk/",
      "pu": 1,
      "pos": "phrase",
      "dec": "read + a + comic = 看漫画。"
     },
     {
      "w": "watch a DVD",
      "zh": "看 DVD",
      "e": "📀",
      "ipa": "/ˈwɑtʃ ə ˌdiˌviˈdi/",
      "pu": 1,
      "pos": "phrase",
      "dec": "watch 看 + a DVD 一张光盘：看 DVD，缩写 DVD。"
     },
     {
      "w": "watch a film",
      "zh": "看电影",
      "e": "🎬",
      "ipa": "/ˈwɑtʃ ə ˈfɪlm/",
      "pu": 1,
      "pos": "phrase",
      "dec": "watch + a + film = 看电影。"
     },
     {
      "w": "write an email",
      "zh": "写电子邮件",
      "e": "✉️",
      "ipa": "/ˈraɪt ən ˈimeɪl/",
      "pu": 1,
      "pos": "phrase",
      "dec": "write 写 + an email 一封电子邮件：email 以元音开头，用 an。"
     },
     {
      "w": "always",
      "zh": "总是",
      "e": "♾️",
      "ipa": "/ˈɔlweɪz/",
      "pu": 1,
      "pos": "adv"
     },
     {
      "w": "sometimes",
      "zh": "有时",
      "e": "🎲",
      "ipa": "/səmˈtaɪmz/",
      "pu": 1,
      "pos": "adv"
     },
     {
      "w": "never",
      "zh": "从不",
      "e": "🚫",
      "ipa": "/ˈnevər/",
      "pu": 1,
      "pos": "adv"
     },
     {
      "w": "often",
      "zh": "经常",
      "e": "",
      "ipa": "/ˈɔfən/",
      "pu": 1,
      "pos": "adv"
     },
     {
      "w": "free time",
      "zh": "空闲时间，自由时间，闲暇时间",
      "e": "⏳",
      "ipa": "/ˈfri ˈtaɪm/",
      "pu": 1,
      "pos": "phrase",
      "dec": "free 空闲的 + time 时间：空闲时间。"
     },
     {
      "w": "must",
      "zh": "必须",
      "e": "✅",
      "ipa": "/məst/",
      "pu": 1,
      "pos": "v",
      "dec": "must 必须——四个字母个个顶用，没得商量"
     },
     {
      "w": "timetable",
      "zh": "课程表",
      "e": "🗓️",
      "ipa": "/ˈtaɪmteɪbəl/",
      "pu": 1,
      "pos": "n",
      "dec": "time 时间 + table 表格：课程表——一周上什么课，看这张表。"
     },
     {
      "w": "favorite",
      "zh": "最受喜爱的，最中意的",
      "e": "⭐",
      "ipa": "/ˈfeɪvərɪt/",
      "pu": 1,
      "pos": "adj",
      "dec": "favorite 最受喜爱的：美式拼 favorite，英式拼 favourite（多一个 u）。"
     },
     {
      "w": "goggles",
      "zh": "护目镜，防护眼镜",
      "e": "🥽",
      "ipa": "/ˈgɑgəlz/",
      "pu": 1,
      "pos": "n",
      "dec": "goggle（瞪眼）+ s：护目镜（瞪大眼看）"
     },
     {
      "w": "helmet",
      "zh": "头盔，安全帽",
      "e": "🪖",
      "ipa": "/ˈhɛlmət/",
      "pu": 1,
      "pos": "n",
      "dec": "helmet 来自古英语 helm（盖住）——helm 就是「盖住头」的"
     },
     {
      "w": "exercise",
      "zh": "锻炼",
      "e": "",
      "ipa": "/ˈeksərsaɪz/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "muscle",
      "zh": "肌肉",
      "e": "💪",
      "ipa": "/ˈmʌsəl/",
      "pu": 1,
      "pos": "n",
      "dec": "muscle 肌肉：用力时绷起来的那块，就是 muscle。"
     },
     {
      "w": "elbow",
      "zh": "肘，肘部",
      "e": "🦾",
      "ipa": "/ˈelboʊ/",
      "pu": 1,
      "pos": "n",
      "dec": "elbow 胳膊肘：el + bow 弯——胳膊能弯的地方。"
     },
     {
      "w": "knee",
      "zh": "膝盖",
      "e": "",
      "ipa": "/ni/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "protect",
      "zh": "保护",
      "e": "🛡️",
      "ipa": "/prəˈtekt/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "health",
      "zh": "健康",
      "e": "💚",
      "ipa": "/helθ/",
      "pu": 1,
      "pos": "n"
     }
    ]
   },
   {
    "id": "pu2-u3",
    "mod": 3,
    "title": "Unit 3 · Party time!",
    "zh": "派对时间",
    "page": 30,
    "vocab": "职业与派对 · 外貌描述",
    "grammar": "一般现在时 vs 现在进行时；Why …? Because …",
    "spell": "/ɑː/",
    "cc": "People who help us 帮助我们的人",
    "lit": "The costume party（故事）",
    "sel": "求助与提供帮助",
    "m1": "Plan and act out a scene",
    "m2": "Plan a costume party",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "pop star",
      "zh": "流行歌星",
      "e": "🌟",
      "ipa": "/ˈpɑp ˈstɑr/",
      "pu": 1,
      "pos": "phrase",
      "dec": "pop 流行音乐 + star 明星：流行歌星。"
     },
     {
      "w": "film star",
      "zh": "电影明星，影星",
      "e": "🎬",
      "ipa": "/ˈfɪlm ˈstɑr/",
      "pu": 1,
      "pos": "phrase",
      "dec": "film 电影 + star 明星：电影明星。"
     },
     {
      "w": "farmer",
      "zh": "农民",
      "e": "👨‍🌾",
      "ipa": "/ˈfɑrmər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cook",
      "zh": "厨师",
      "e": "👩‍🍳",
      "ipa": "/kʊk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "dentist",
      "zh": "牙医",
      "e": "",
      "ipa": "/ˈdentɪst/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "nurse",
      "zh": "护士",
      "e": "👩‍⚕️",
      "ipa": "/nɜrs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "clown",
      "zh": "小丑",
      "e": "🤡",
      "ipa": "/klaʊn/",
      "pu": 1,
      "pos": "n",
      "dec": "clown 来自北欧语（农夫/笨人）——clown 原是「乡下人」，后来才指小丑"
     },
     {
      "w": "costume",
      "zh": "服装，装束",
      "e": "🎭",
      "ipa": "/kɑˈstum/",
      "pu": 1,
      "pos": "n",
      "dec": "costume 来自拉丁 consuetudo（习惯）——costume 就是「特定场合穿的习惯服饰」"
     },
     {
      "w": "pirate",
      "zh": "海盗，海上劫掠者",
      "e": "🏴‍☠️",
      "ipa": "/ˈpaɪrət/",
      "pu": 1,
      "pos": "n",
      "dec": "pirate 来自希腊语 peirates（攻击者）——pirate 就是「海上攻击的人」"
     },
     {
      "w": "doctor",
      "zh": "医生",
      "e": "👨‍⚕️",
      "ipa": "/ˈdɑktər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "present",
      "zh": "礼物",
      "e": "🎁",
      "ipa": "/ˈprezənt/",
      "pu": 1,
      "pos": "n",
      "dec": "present 礼物：pre 提前 + sent 送——提前送到的东西是礼物。"
     },
     {
      "w": "treasure",
      "zh": "金银财宝，珠宝，财富",
      "e": "💎",
      "ipa": "/ˈtrɛʒər/",
      "pu": 1,
      "pos": "n",
      "dec": "treasure 来自希腊语 thesauros（宝库）——treasure 就是「宝库里的东西」"
     },
     {
      "w": "thin",
      "zh": "薄的，细的",
      "e": "🥢",
      "ipa": "/θɪn/",
      "pu": 1,
      "pos": "adj",
      "dec": "thin 瘦：th 发 /θ/；比较级 thinner 双写 n"
     },
     {
      "w": "tall",
      "zh": "高的",
      "e": "",
      "ipa": "/tɔl/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "straight hair",
      "zh": "直发",
      "e": "👱",
      "ipa": "/ˈstreɪt ˈher/",
      "pu": 1,
      "pos": "phrase",
      "dec": "straight 直的 + hair 头发：直发。"
     },
     {
      "w": "blonde hair",
      "zh": "金色头发",
      "e": "👱‍♀️",
      "ipa": "/ˈblɑnd ˈher/",
      "pu": 1,
      "pos": "phrase",
      "dec": "blonde 金黄的 + hair 头发：金发。"
     },
     {
      "w": "short hair",
      "zh": "短发",
      "e": "💇",
      "ipa": "/ˈʃɔrt ˈher/",
      "pu": 1,
      "pos": "phrase",
      "dec": "short 短的 + hair 头发：短头发。"
     },
     {
      "w": "long hair",
      "zh": "长发",
      "e": "👩‍🦰",
      "ipa": "/ˈlɔŋ ˈher/",
      "pu": 1,
      "pos": "phrase",
      "dec": "long 长的 + hair 头发：长头发。"
     },
     {
      "w": "curly hair",
      "zh": "卷发",
      "e": "👩‍🦱",
      "ipa": "/ˈkɜli ˈher/",
      "pu": 1,
      "pos": "phrase",
      "dec": "curl 卷曲 + y + hair：卷发。"
     },
     {
      "w": "fair hair",
      "zh": "金发，淡黄色头发，浅色头发",
      "e": "👱‍♀️",
      "ipa": "/ˈfer ˈher/",
      "pu": 1,
      "pos": "phrase",
      "dec": "fair 浅色的 + hair 头发：浅色头发。"
     },
     {
      "w": "fat",
      "zh": "肥的，肥胖的",
      "e": "🐷",
      "ipa": "/fæt/",
      "pu": 1,
      "pos": "adj",
      "dec": "fat 胖：a 发 /æ/；比较级 fatter 双写 t"
     },
     {
      "w": "beard",
      "zh": "胡须，络腮胡子",
      "e": "🧔",
      "ipa": "/bɪrd/",
      "pu": 1,
      "pos": "n",
      "dec": "beard 络腮胡：长在下巴和脸颊上的胡子。"
     },
     {
      "w": "moustache",
      "zh": "髭，小胡子",
      "e": "👨",
      "ipa": "/məˈstæʃ/",
      "pu": 1,
      "pos": "n",
      "dec": "moustache 小胡子：mous 像 mouse 老鼠上唇，tache 像贴片——鼻子下面贴的毛。"
     },
     {
      "w": "ugly",
      "zh": "丑陋的，难看的",
      "e": "👹",
      "ipa": "/ˈəgli/",
      "pu": 1,
      "pos": "adj",
      "dec": "ugly 来自古诺斯语 uggligr（可怕的）——ugly 原意是「吓人的」"
     },
     {
      "w": "dirty",
      "zh": "脏的",
      "e": "",
      "ipa": "/ˈdɜrti/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "clothes",
      "zh": "衣服",
      "e": "🧺",
      "ipa": "/kloʊðz/",
      "pu": 1,
      "pos": "n"
     }
    ]
   },
   {
    "id": "pu2-u4",
    "mod": 4,
    "title": "Unit 4 · The family at home",
    "zh": "一家人在家",
    "page": 44,
    "vocab": "大家庭 · 家居",
    "grammar": "比较级 -er/-ier/better/worse；名词性物主代词 ours/theirs",
    "spell": "/ʌ/",
    "cc": "Machines in our homes 家里的机器",
    "lit": "Surprise!（故事）",
    "sel": "主动性与情绪管理",
    "m1": "Act out a visit to my cousins' new home",
    "m2": "Give a tour of your family's home",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "uncle",
      "zh": "叔叔",
      "e": "🧔",
      "ipa": "/ˈʌŋkəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "aunt",
      "zh": "阿姨",
      "e": "👩‍🦰",
      "ipa": "/ænt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cousin",
      "zh": "堂兄弟，堂姐妹",
      "e": "🧑‍🤝‍🧑",
      "ipa": "/ˈkəzən/",
      "pu": 1,
      "pos": "n",
      "dec": "cousin 堂/表兄弟姐妹：ou 发 /ʌ/；英语不分堂表，都叫 cousin"
     },
     {
      "w": "son",
      "zh": "儿子",
      "e": "👦",
      "ipa": "/sʌn/",
      "pu": 1,
      "pos": "n",
      "dec": "son 儿子：和 sun 太阳读音一样，写出来不同。"
     },
     {
      "w": "daughter",
      "zh": "女儿",
      "e": "👧",
      "ipa": "/ˈdɔtər/",
      "pu": 1,
      "pos": "n",
      "dec": "daughter 女儿：daugh 像「逗」、ter 像「她」——逗她笑的那个她。"
     },
     {
      "w": "grandson",
      "zh": "孙子",
      "e": "👶",
      "ipa": "/ˈɡrændsʌn/",
      "pu": 1,
      "pos": "n",
      "dec": "grand 隔一代 + son 儿子：孙子。"
     },
     {
      "w": "granddaughter",
      "zh": "孙女，外孙女",
      "e": "👧",
      "ipa": "/ˈɡrændɔtər/",
      "pu": 1,
      "pos": "n",
      "dec": "grand 隔一代 + daughter 女儿：孙女。"
     },
     {
      "w": "parents",
      "zh": "父母，双亲",
      "e": "👨‍👩‍👧",
      "ipa": "/ˈperənts/",
      "pu": 1,
      "pos": "n",
      "dec": "parent 父亲或母亲 + s：父母双亲。"
     },
     {
      "w": "grandparents",
      "zh": "祖父母",
      "e": "👴👵",
      "ipa": "/ˈɡrændperənts/",
      "pu": 1,
      "pos": "n",
      "dec": "grand 隔一代 + parents 父母：祖父母。"
     },
     {
      "w": "first floor",
      "zh": "一楼",
      "e": "🏢",
      "ipa": "/ˈfɜst ˈflɔr/",
      "pu": 1,
      "pos": "phrase",
      "dec": "first 第一 + floor 楼层：英式的一楼（美式要再往上数一层）。"
     },
     {
      "w": "second floor",
      "zh": "二楼，第二层",
      "e": "🏢",
      "ipa": "/ˈsekənd ˈflɔr/",
      "pu": 1,
      "pos": "phrase",
      "dec": "second 第二 + floor 楼层：英式的二楼。"
     },
     {
      "w": "third floor",
      "zh": "三楼",
      "e": "🏢",
      "ipa": "/ˈθɜd ˈflɔr/",
      "pu": 1,
      "pos": "phrase",
      "dec": "third 第三 + floor 楼层：英式的三楼。"
     },
     {
      "w": "lift",
      "zh": "电梯",
      "e": "🛗",
      "ipa": "/lɪft/",
      "pu": 1,
      "pos": "n",
      "dec": "lift 电梯（英式说法，美式说 elevator）：按按钮，门开了；lift 也作动词“举起”。"
     },
     {
      "w": "balcony",
      "zh": "露台，阳台",
      "e": "🏛️",
      "ipa": "/ˈbælkəni/",
      "pu": 1,
      "pos": "n",
      "dec": "balcony 阳台：能站出去晒太阳的小平台。"
     },
     {
      "w": "basement",
      "zh": "地下室，地库",
      "e": "🏚️",
      "ipa": "/ˈbeɪsmənt/",
      "pu": 1,
      "pos": "n",
      "dec": "base（底部）+ -ment（处所）：地下室"
     },
     {
      "w": "roof",
      "zh": "屋顶，车顶",
      "e": "🏠",
      "ipa": "/ruf/",
      "pu": 1,
      "pos": "n",
      "dec": "roof 屋顶：房子最上面盖着的那一层，复数 roofs。"
     },
     {
      "w": "stairs",
      "zh": "楼梯，一段阶梯",
      "e": "🪜",
      "ipa": "/stɛrz/",
      "pu": 1,
      "pos": "n",
      "dec": "stair（台阶）+ s 表复数"
     },
     {
      "w": "upstairs",
      "zh": "往楼上，在楼上",
      "e": "⬆️",
      "ipa": "/əpˈstɛrz/",
      "pu": 1,
      "pos": "adv",
      "dec": "up（上）+ stairs（楼梯）：楼上"
     },
     {
      "w": "downstairs",
      "zh": "顺楼梯而下，往楼下",
      "e": "⬇️",
      "ipa": "/ˈdaʊnˈstɛrz/",
      "pu": 1,
      "pos": "adv",
      "dec": "down（下）+ stairs（楼梯）：楼下"
     },
     {
      "w": "inside",
      "zh": "在里面",
      "e": "",
      "ipa": "/ɪnˈsaɪd/",
      "pu": 1,
      "pos": "prep"
     },
     {
      "w": "outside",
      "zh": "在外面",
      "e": "",
      "ipa": "/ˌaʊtˈsaɪd/",
      "pu": 1,
      "pos": "prep"
     }
    ]
   },
   {
    "id": "pu2-u5",
    "mod": 5,
    "title": "Unit 5 · Animal world",
    "zh": "动物世界",
    "page": 56,
    "vocab": "野生动物的家养动物 · 动作动词",
    "grammar": "最高级 the prettiest/the best；方位介词 above/below/near/opposite",
    "spell": "g",
    "cc": "The animal kingdom 动物与食物",
    "lit": "Why the kangaroo has a pouch（澳洲梦幻故事）",
    "sel": "帮助他人",
    "m1": "",
    "m2": "Make an animal fact file",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "bat",
      "zh": "蝙蝠",
      "e": "🦇",
      "ipa": "/bæt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bear",
      "zh": "熊",
      "e": "🐻",
      "ipa": "/ber/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cage",
      "zh": "笼子",
      "e": "🔒",
      "ipa": "/keɪdʒ/",
      "pu": 1,
      "pos": "n",
      "dec": "cage 笼子：把动物关起来的格子。"
     },
     {
      "w": "dolphin",
      "zh": "海豚",
      "e": "🐬",
      "ipa": "/ˈdɑlfən/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "kangaroo",
      "zh": "袋鼠",
      "e": "🦘",
      "ipa": "/kæŋɡəˈru/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "lion",
      "zh": "狮子",
      "e": "🦁",
      "ipa": "/ˈlaɪən/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "panda",
      "zh": "熊猫",
      "e": "🐼",
      "ipa": "/ˈpændə/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "parrot",
      "zh": "鹦鹉",
      "e": "🦜",
      "ipa": "/ˈperət/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "penguin",
      "zh": "企鹅",
      "e": "🐧",
      "ipa": "/ˈpeŋɡwɪn/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "rabbit",
      "zh": "兔子",
      "e": "🐰",
      "ipa": "/ˈræbɪt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "whale",
      "zh": "鲸鱼",
      "e": "🐳",
      "ipa": "/weɪl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "wildlife",
      "zh": "野生动植物",
      "e": "🦁",
      "ipa": "/ˈwaɪldlaɪf/",
      "pu": 1,
      "pos": "n",
      "dec": "wild 野生的 + life 生命：野生动物。"
     },
     {
      "w": "wild",
      "zh": "野性的",
      "e": "",
      "ipa": "/waɪld/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "fall",
      "zh": "跌落，摔倒",
      "e": "🍂",
      "ipa": "/fɔl/",
      "pu": 1,
      "pos": "v",
      "dec": "fall 落下、跌倒：fall down 摔倒；美式也说 fall 是秋天（英式是 autumn）。"
     },
     {
      "w": "move",
      "zh": "移动",
      "e": "",
      "ipa": "/muv/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "walk",
      "zh": "走路",
      "e": "🚶",
      "ipa": "/wɔk/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "run",
      "zh": "跑",
      "e": "🏃",
      "ipa": "/rʌn/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "hide",
      "zh": "把……藏起来，隐藏",
      "e": "🙈",
      "ipa": "/haɪd/",
      "pu": 1,
      "pos": "v",
      "dec": "hide 来自古英语 hydan（藏）"
     },
     {
      "w": "climb",
      "zh": "爬",
      "e": "🧗",
      "ipa": "/klaɪm/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "jump",
      "zh": "跳",
      "e": "🤸",
      "ipa": "/dʒʌmp/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "fly",
      "zh": "飞",
      "e": "🕊️",
      "ipa": "/flaɪ/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "lose",
      "zh": "丢失",
      "e": "😵",
      "ipa": "/luz/",
      "pu": 1,
      "pos": "v"
     }
    ]
   },
   {
    "id": "pu2-u6",
    "mod": 6,
    "title": "Unit 6 · Our weather",
    "zh": "我们的天气",
    "page": 68,
    "vocab": "天气 · 衣服",
    "grammar": "was/were；there was / there were",
    "spell": "ee and y",
    "cc": "What's the weather like today? 测量天气的工具",
    "lit": "Fun in all types of weather!（诗）",
    "sel": "积极心态",
    "m1": "",
    "m2": "Make a weather map for a country",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "sunny",
      "zh": "晴朗的",
      "e": "🔆",
      "ipa": "/ˈsʌni/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "hot",
      "zh": "热",
      "e": "🥵",
      "ipa": "/hɑt/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "cold",
      "zh": "冷",
      "e": "🥶",
      "ipa": "/koʊld/",
      "pu": 1,
      "pos": "adj",
      "dec": "cold 冷（和 gel- 冻同源）；感冒也说 a cold：I have a cold. 我感冒了。"
     },
     {
      "w": "rain",
      "zh": "雨",
      "e": "🌧️",
      "ipa": "/reɪn/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "snow",
      "zh": "雪",
      "e": "❄️",
      "ipa": "/snoʊ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "snowy",
      "zh": "下雪的",
      "e": "🌨️",
      "ipa": "/ˈsnoʊi/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "cloudy",
      "zh": "多云的",
      "e": "⛅",
      "ipa": "/ˈklaʊdi/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "windy",
      "zh": "刮风的",
      "e": "💨",
      "ipa": "/ˈwɪndi/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "rainbow",
      "zh": "彩虹",
      "e": "🌈",
      "ipa": "/ˈreɪnboʊ/",
      "pu": 1,
      "pos": "n",
      "dec": "rain 雨 + bow 弓：雨后天边挂起一张彩色的弓。"
     },
     {
      "w": "weather",
      "zh": "天气",
      "e": "🌤️",
      "ipa": "/ˈweðər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "T-shirt",
      "zh": "T恤",
      "e": "👕",
      "ipa": "/ˈti ʃɜrt/",
      "pu": 1,
      "pos": "n",
      "dec": "字母 T 形状的衣服——T 恤衫"
     },
     {
      "w": "shorts",
      "zh": "短裤",
      "e": "🩳",
      "ipa": "/ʃɔrts/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "scarf",
      "zh": "围巾",
      "e": "🧣",
      "ipa": "/skɑrf/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "boots",
      "zh": "靴子",
      "e": "🥾",
      "ipa": "/buts/",
      "pu": 1,
      "pos": "n",
      "dec": "boot（靴子）+ s 表复数"
     },
     {
      "w": "coat",
      "zh": "大衣",
      "e": "🧥",
      "ipa": "/koʊt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sweater",
      "zh": "毛衣",
      "e": "🧶",
      "ipa": "/ˈswetər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "gloves",
      "zh": "手套",
      "e": "🧤",
      "ipa": "/gləvz/",
      "pu": 1,
      "pos": "n",
      "dec": "glove（手套）+ s 表复数"
     },
     {
      "w": "spring",
      "zh": "春天",
      "e": "🌼",
      "ipa": "/sprɪŋ/",
      "pu": 1,
      "pos": "n"
     }
    ]
   },
   {
    "id": "pu2-u7",
    "mod": 7,
    "title": "Unit 7 · Let's cook!",
    "zh": "来做饭",
    "page": 82,
    "vocab": "食物 · 厨房动作",
    "grammar": "一般过去时：不规则动词；规则动词",
    "spell": "ch",
    "cc": "Plants are delicious! 植物与食物",
    "lit": "Sonny's dream（奇幻故事）",
    "sel": "坚持",
    "m1": "",
    "m2": "Make a class recipe book",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "cup",
      "zh": "杯子",
      "e": "☕",
      "ipa": "/kʌp/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "plate",
      "zh": "盘子",
      "e": "",
      "ipa": "/pleɪt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bowl",
      "zh": "碗",
      "e": "🥣",
      "ipa": "/boʊl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bottle",
      "zh": "瓶子",
      "e": "🍾",
      "ipa": "/ˈbɑtəl/",
      "pu": 1,
      "pos": "n",
      "dec": "bottle 来自古法语 boteille（小桶），再往前是拉丁 buttis「桶」——装水的小桶就是瓶子；a bottle of water = 一瓶水，动词 bottle = 装瓶"
     },
     {
      "w": "glass",
      "zh": "玻璃杯",
      "e": "🥛",
      "ipa": "/glæs/",
      "pu": 1,
      "pos": "n",
      "dec": "gl（玻璃光泽）+ ass——玻璃；一杯（的量）"
     },
     {
      "w": "sandwich",
      "zh": "三明治，夹心面包片",
      "e": "🥪",
      "ipa": "/ˈsændwɪtʃ/",
      "pu": 1,
      "pos": "n",
      "dec": "sandwich 三明治：来自英国三明治伯爵的名字，他爱把肉夹在面包里。"
     },
     {
      "w": "pasta",
      "zh": "意大利面食",
      "e": "🍝",
      "ipa": "/ˈpɑstə/",
      "pu": 1,
      "pos": "n",
      "dec": "pasta 来自意大利语（面团）——pasta 就是「面做的东西」"
     },
     {
      "w": "salad",
      "zh": "沙拉，色拉，沙律",
      "e": "🥗",
      "ipa": "/ˈsæləd/",
      "pu": 1,
      "pos": "n",
      "dec": "salad 沙拉：a 发 /æ/；salad 和 salt（盐）同源"
     },
     {
      "w": "vegetables",
      "zh": "蔬菜",
      "e": "🥦",
      "ipa": "/ˈvedʒɪtəbəlz/",
      "pu": 1,
      "pos": "n",
      "dec": "vegetable 蔬菜 + s。"
     },
     {
      "w": "cheese",
      "zh": "干酪，奶酪",
      "e": "🧀",
      "ipa": "/ʧiz/",
      "pu": 1,
      "pos": "n",
      "dec": "cheese 奶酪——来自拉丁 caseus"
     },
     {
      "w": "soup",
      "zh": "汤",
      "e": "",
      "ipa": "/sup/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "boil",
      "zh": "沸腾，煮沸，烧开",
      "e": "🫧",
      "ipa": "/bɔɪl/",
      "pu": 1,
      "pos": "v",
      "dec": "boil 煮：水咕嘟咕嘟。"
     },
     {
      "w": "carry",
      "zh": "搬运",
      "e": "",
      "ipa": "/ˈkæri/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "cook",
      "zh": "厨师",
      "e": "👩‍🍳",
      "ipa": "/kʊk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "wash",
      "zh": "洗",
      "e": "🚿",
      "ipa": "/wɑʃ/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "fry",
      "zh": "油煎，油炸",
      "e": "🍳",
      "ipa": "/fraɪ/",
      "pu": 1,
      "pos": "v",
      "dec": "fry 油煎：锅里滋滋响。"
     },
     {
      "w": "drop",
      "zh": "掉落，放下",
      "e": "💧",
      "ipa": "/drɑp/",
      "pu": 1,
      "pos": "v",
      "dec": "drop 来自古英语 dropian（滴落）"
     },
     {
      "w": "cut",
      "zh": "切，割，剪",
      "e": "✂️",
      "ipa": "/kət/",
      "pu": 1,
      "pos": "v",
      "dec": "cut 切：u 发 /ʌ/；cutting 双写 t"
     },
     {
      "w": "cry",
      "zh": "哭",
      "e": "😢",
      "ipa": "/kraɪ/",
      "pu": 1,
      "pos": "v"
     }
    ]
   },
   {
    "id": "pu2-u8",
    "mod": 8,
    "title": "Unit 8 · Around town",
    "zh": "城里转转",
    "page": 94,
    "vocab": "一日游 · 城镇场所",
    "grammar": "更多不规则过去式；have to / don't have to",
    "spell": "ow and oa",
    "cc": "Road safety 交通安全",
    "lit": "Tom's first day at the new school（幽默故事）",
    "sel": "乐观",
    "m1": "",
    "m2": "Write a trip review",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "city",
      "zh": "城市",
      "e": "🏙️",
      "ipa": "/ˈsɪti/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "city centre",
      "zh": "城市中心，市中心",
      "e": "🏙️",
      "ipa": "/ˈsɪti ˈsentər/",
      "pu": 1,
      "pos": "phrase",
      "dec": "city 城市 + centre 中心：城市中心。"
     },
     {
      "w": "car park",
      "zh": "停车场或车库，主要用于停放汽车",
      "e": "🅿️",
      "ipa": "/ˈkɑr ˈpɑrk/",
      "pu": 1,
      "pos": "phrase",
      "dec": "car park 停车场：park 在这里是「停放」，不是公园。"
     },
     {
      "w": "funfair",
      "zh": "游乐场，游艺集市",
      "e": "🎡",
      "ipa": "/ˈfʌnfer/",
      "pu": 1,
      "pos": "n",
      "dec": "fun 乐趣 + fair 集市：有旋转木马和小火车的地方就是游乐场。"
     },
     {
      "w": "map",
      "zh": "地图",
      "e": "🗺️",
      "ipa": "/mæp/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "ride",
      "zh": "骑",
      "e": "🚴",
      "ipa": "/raɪd/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "road",
      "zh": "马路",
      "e": "🛣️",
      "ipa": "/roʊd/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "station",
      "zh": "车站",
      "e": "🚉",
      "ipa": "/ˈsteɪʃən/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "ticket",
      "zh": "票",
      "e": "🎫",
      "ipa": "/ˈtɪkɪt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "square",
      "zh": "广场",
      "e": "🟥",
      "ipa": "/skwer/",
      "pu": 1,
      "pos": "n",
      "dec": "square = ex-（完全）+ quadr-（四）：四四方方 → 正方形；城市里的 square 是广场。"
     },
     {
      "w": "cafe",
      "zh": "咖啡馆，小餐馆",
      "e": "☕",
      "ipa": "/ˈkæfeɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "cafe 咖啡馆：来自法语的“咖啡”。"
     },
     {
      "w": "library",
      "zh": "图书馆",
      "e": "",
      "ipa": "/ˈlaɪbreri/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "market",
      "zh": "市场",
      "e": "",
      "ipa": "/ˈmɑrkət/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cinema",
      "zh": "电影院",
      "e": "🎦",
      "ipa": "/ˈsɪnəmə/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "shopping centre",
      "zh": "购物中心，商场",
      "e": "🏬",
      "ipa": "/ˈʃɑpɪŋ ˈsentər/",
      "pu": 1,
      "pos": "phrase",
      "dec": "shopping 购物 + centre 中心：购物中心。"
     },
     {
      "w": "bus station",
      "zh": "公交车站，公共汽车站，汽车站",
      "e": "🚏",
      "ipa": "/ˈbʌs ˈsteɪʃən/",
      "pu": 1,
      "pos": "phrase",
      "dec": "bus 公交车 + station 车站：公交车站。"
     },
     {
      "w": "swimming pool",
      "zh": "游泳池",
      "e": "🏊",
      "ipa": "/ˈswɪmɪŋ ˈpul/",
      "pu": 1,
      "pos": "phrase",
      "dec": "swimming（游泳）+ pool（池）：游泳池"
     },
     {
      "w": "sports centre",
      "zh": "体育中心，体育运动中心",
      "e": "🏟️",
      "ipa": "/ˈspɔrts ˈsentər/",
      "pu": 1,
      "pos": "phrase",
      "dec": "sports 运动 + centre 中心：体育中心。"
     },
     {
      "w": "hospital",
      "zh": "医院",
      "e": "🏥",
      "ipa": "/ˈhɑspɪtəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "supermarket",
      "zh": "超市",
      "e": "🛒",
      "ipa": "/ˈsupərmɑrkɪt/",
      "pu": 1,
      "pos": "n"
     }
    ]
   },
   {
    "id": "pu2-u9",
    "mod": 9,
    "title": "Unit 9 · A big change",
    "zh": "大变化",
    "page": 106,
    "vocab": "观点与情感形容词 · 新冒险",
    "grammar": "more 比较级；the most 最高级",
    "spell": "ing / in",
    "cc": "The wonders of the world 世界奇观",
    "lit": "（本单元以任务与复习为主）",
    "sel": "自豪",
    "m1": "",
    "m2": "Plan a holiday world tour",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "afraid",
      "zh": "害怕的",
      "e": "😨",
      "ipa": "/əˈfreɪd/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "boring",
      "zh": "令人无聊的（事/物）",
      "e": "",
      "ipa": "/ˈbɔrɪŋ/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "dangerous",
      "zh": "危险的",
      "e": "⚠️",
      "ipa": "/ˈdeɪndʒərəs/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "difficult",
      "zh": "困难的，费力的",
      "e": "🧩",
      "ipa": "/ˈdɪfɪkəlt/",
      "pu": 1,
      "pos": "adj",
      "dec": "difficult 困难的：路上有坎儿，不好走。"
     },
     {
      "w": "easy",
      "zh": "容易的",
      "e": "",
      "ipa": "/ˈizi/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "exciting",
      "zh": "令人兴奋的，令人激动的",
      "e": "🎉",
      "ipa": "/ɪkˈsaɪtɪŋ/",
      "pu": 1,
      "pos": "adj",
      "dec": "excite（使激动）+ ing——令人激动的（人感到激动用 excited）"
     },
     {
      "w": "frightened",
      "zh": "受惊的，害怕的",
      "e": "😨",
      "ipa": "/fraɪʔnd/",
      "pu": 1,
      "pos": "adj",
      "dec": "fright 惊吓 + ened：被吓到了。"
     },
     {
      "w": "hungry",
      "zh": "饿的",
      "e": "",
      "ipa": "/ˈhʌŋɡri/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "surprised",
      "zh": "惊讶的",
      "e": "😲",
      "ipa": "/sərˈpraɪzd/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "thirsty",
      "zh": "渴的",
      "e": "",
      "ipa": "/ˈθɜrsti/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "tired",
      "zh": "累的",
      "e": "😪",
      "ipa": "/ˈtaɪərd/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "travel",
      "zh": "旅行",
      "e": "",
      "ipa": "/ˈtrævəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "trip",
      "zh": "旅程",
      "e": "",
      "ipa": "/trɪp/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "journey",
      "zh": "旅途",
      "e": "",
      "ipa": "/ˈdʒɜrni/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "adventure",
      "zh": "冒险，奇遇",
      "e": "🧭",
      "ipa": "/əˈdventʃər/",
      "pu": 1,
      "pos": "n",
      "dec": "adventure 冒险：去一个未知的地方闯一闯。"
     },
     {
      "w": "world tour",
      "zh": "环球旅行",
      "e": "🌍",
      "ipa": "/ˈwɜld ˈtʊr/",
      "pu": 1,
      "pos": "phrase",
      "dec": "world 世界 + tour 旅行：环游世界。"
     },
     {
      "w": "around the world",
      "zh": "环游世界",
      "e": "🌐",
      "ipa": "/əˈraʊnd ðə ˈwɜld/",
      "pu": 1,
      "pos": "phrase",
      "dec": "around 围绕 + the world 世界：世界各地。"
     },
     {
      "w": "text",
      "zh": "课文",
      "e": "",
      "ipa": "/tekst/",
      "pu": 1,
      "pos": "n",
      "dec": "text 课文、正文；手机上的 text 是“发短信”：text me 给我发条短信。"
     },
     {
      "w": "email",
      "zh": "电子邮件",
      "e": "📧",
      "ipa": "/iˈmeɪl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "country",
      "zh": "国家",
      "e": "",
      "ipa": "/ˈkʌntri/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "video call",
      "zh": "视频通话，视频电话",
      "e": "📹",
      "ipa": "/ˈvɪdɪoʊ ˈkɔl/",
      "pu": 1,
      "pos": "phrase",
      "dec": "video 视频 + call 通话：视频通话。"
     },
     {
      "w": "natural",
      "zh": "天然的，非人为的",
      "e": "🌿",
      "ipa": "/ˈnætʃərəl/",
      "pu": 1,
      "pos": "adj",
      "dec": "nature 自然 + al：自然的。"
     },
     {
      "w": "manmade",
      "zh": "人造的，人工的，人为的",
      "e": "🏗️",
      "ipa": "/ˈmænmeɪd/",
      "pu": 1,
      "pos": "adj",
      "dec": "man 人 + made 做：人做出来的就是人造的。"
     },
     {
      "w": "coral",
      "zh": "珊瑚",
      "e": "🪸",
      "ipa": "/ˈkɔrəl/",
      "pu": 1,
      "pos": "n",
      "dec": "coral 珊瑚：海底像小树枝一样 colorful 的硬东西。"
     },
     {
      "w": "whale",
      "zh": "鲸鱼",
      "e": "🐳",
      "ipa": "/weɪl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "hide",
      "zh": "把……藏起来，隐藏",
      "e": "🙈",
      "ipa": "/haɪd/",
      "pu": 1,
      "pos": "v",
      "dec": "hide 来自古英语 hydan（藏）"
     },
     {
      "w": "plan",
      "zh": "计划",
      "e": "",
      "ipa": "/plæn/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "carefully",
      "zh": "小心地，仔细地",
      "e": "🐢",
      "ipa": "/ˈkerfəli/",
      "pu": 1,
      "pos": "adv",
      "dec": "care 小心 + ful + ly：小心地。"
     },
     {
      "w": "circus",
      "zh": "马戏团，马戏演员",
      "e": "🎪",
      "ipa": "/ˈsərkəs/",
      "pu": 1,
      "pos": "n",
      "dec": "circus 来自拉丁 circus（圆环）——马戏场是「圆形的」场地"
     }
    ]
   },
   {
    "id": "pu2-r1",
    "mod": 0,
    "title": "Review 1-3",
    "zh": "复习 1-3 单元",
    "page": 42,
    "vocab": "",
    "grammar": "复习：现在进行时、频率副词、Why/Because",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": []
   },
   {
    "id": "pu2-r2",
    "mod": 0,
    "title": "Review 4-6",
    "zh": "复习 4-6 单元",
    "page": 80,
    "vocab": "",
    "grammar": "复习：比较级、最高级、was/were",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": []
   },
   {
    "id": "pu2-r3",
    "mod": 0,
    "title": "Review 7-9",
    "zh": "复习 7-9 单元",
    "page": 118,
    "vocab": "",
    "grammar": "复习：过去时、have to、more/most",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": []
   }
  ]
 },
 {
  "id": "pu3",
  "name": "Power Up 3",
  "exam": "A1 Movers → A2 Flyers",
  "emoji": "🦉",
  "tag": "剑桥",
  "units": [
   {
    "id": "pu3-u0",
    "mod": 0,
    "title": "Welcome to Diversicus",
    "zh": "欢迎来到迪弗西库斯",
    "page": 4,
    "vocab": "人物名 · 问候 · 语言复习",
    "grammar": "疑问词复习 how/what/when/where/which/who/why；was/were + could",
    "spell": "numbers",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "hello",
      "zh": "你好",
      "e": "👋",
      "pos": "interj",
      "ipa": "/həˈloʊ/",
      "pu": 1
     },
     {
      "w": "hi",
      "zh": "嗨",
      "e": "🙋",
      "pos": "interj",
      "ipa": "/haɪ/",
      "pu": 1
     },
     {
      "w": "meet",
      "zh": "遇见",
      "e": "",
      "pos": "v",
      "ipa": "/mit/",
      "pu": 1
     },
     {
      "w": "introduce",
      "zh": "介绍",
      "e": "",
      "pos": "v",
      "ipa": "/ɪntrəˈdus/",
      "pu": 1
     },
     {
      "w": "greet",
      "zh": "问候",
      "e": "",
      "pos": "v",
      "ipa": "/ɡrit/",
      "pu": 1
     },
     {
      "w": "name",
      "zh": "名字",
      "e": "",
      "pos": "n",
      "ipa": "/neɪm/",
      "pu": 1
     },
     {
      "w": "how",
      "zh": "怎样",
      "e": "",
      "pos": "qw",
      "dec": "how 怎么：疑问词五兄弟 how / what / where / when / why 之一。",
      "ipa": "/haʊ/",
      "pu": 1
     },
     {
      "w": "what",
      "zh": "什么",
      "e": "",
      "pos": "qw",
      "dec": "what 什么：wh 开头问东西。",
      "ipa": "/wʌt/",
      "pu": 1
     },
     {
      "w": "when",
      "zh": "什么时候",
      "e": "",
      "pos": "qw",
      "dec": "when 什么时候：wh 开头问时间，when 引导时间从句。",
      "ipa": "/wen/",
      "pu": 1
     },
     {
      "w": "where",
      "zh": "哪里",
      "e": "",
      "pos": "qw",
      "dec": "where 哪里：wh 开头问地方。",
      "ipa": "/wer/",
      "pu": 1
     },
     {
      "w": "which",
      "zh": "哪一个",
      "e": "",
      "pos": "qw",
      "dec": "which 哪一个：wh 开头做选择，which one 选哪一个。",
      "ipa": "/wɪtʃ/",
      "pu": 1
     },
     {
      "w": "who",
      "zh": "谁",
      "e": "",
      "pos": "qw",
      "dec": "who 谁：wh 开头问人。",
      "ipa": "/hu/",
      "pu": 1
     },
     {
      "w": "why",
      "zh": "为什么",
      "e": "",
      "pos": "qw",
      "dec": "why 为什么：wh 开头问原因，回答常接 because。",
      "ipa": "/waɪ/",
      "pu": 1
     },
     {
      "w": "goodbye",
      "zh": "再见",
      "e": "🤚",
      "pos": "interj",
      "ipa": "/ɡʊdˈbaɪ/",
      "pu": 1
     }
    ]
   },
   {
    "id": "pu3-u1",
    "mod": 1,
    "title": "Unit 1 · Practice time",
    "zh": "练习时间",
    "page": 6,
    "vocab": "报时 · 动作动词",
    "grammar": "was/were + could；疑问词复习",
    "spell": "numbers",
    "cc": "Balancing act 平衡与协调",
    "lit": "The circus child（真实故事）",
    "sel": "坚持",
    "m1": "",
    "m2": "Plan a week in the life of a circus artist",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "midday",
      "zh": "中午，正午",
      "e": "🌞",
      "ipa": "/ˌmɪˈddeɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "mid 中间 + day 白天：正午。"
     },
     {
      "w": "midnight",
      "zh": "午夜",
      "e": "🌃",
      "ipa": "/ˈmɪdnaɪt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "circus",
      "zh": "马戏团，马戏演员",
      "e": "🎪",
      "ipa": "/ˈsərkəs/",
      "pu": 1,
      "pos": "n",
      "dec": "circus 来自拉丁 circus（圆环）——马戏场是「圆形的」场地"
     },
     {
      "w": "acrobat",
      "zh": "杂技演员",
      "e": "🤸",
      "ipa": "/ˈækrəˌbæt/",
      "pu": 1,
      "pos": "n",
      "dec": "acro-（高）+ bat（走）：「在高处走」的人 = 杂技演员"
     },
     {
      "w": "country",
      "zh": "国家",
      "e": "",
      "ipa": "/ˈkʌntri/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "exercise",
      "zh": "锻炼",
      "e": "",
      "ipa": "/ˈeksərsaɪz/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "practise",
      "zh": "练习，实践",
      "e": "📝",
      "ipa": "/ˈpræktɪs/",
      "pu": 1,
      "pos": "v",
      "dec": "practise 练习：practice 是名词，practise 是动词（英式）；美式都写 practice。"
     },
     {
      "w": "dangerous",
      "zh": "危险的",
      "e": "⚠️",
      "ipa": "/ˈdeɪndʒərəs/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "because",
      "zh": "因为",
      "e": "➡️",
      "ipa": "/bɪˈkɔz/",
      "pu": 1,
      "pos": "conj",
      "dec": "because 因为：be + cause 原因——「因为」后面接原因。"
     },
     {
      "w": "which",
      "zh": "哪一个",
      "e": "",
      "ipa": "/wɪtʃ/",
      "pu": 1,
      "pos": "qw",
      "dec": "which 哪一个：wh 开头做选择，which one 选哪一个。"
     },
     {
      "w": "costume",
      "zh": "服装，装束",
      "e": "🎭",
      "ipa": "/kɑˈstum/",
      "pu": 1,
      "pos": "n",
      "dec": "costume 来自拉丁 consuetudo（习惯）——costume 就是「特定场合穿的习惯服饰」"
     },
     {
      "w": "hop",
      "zh": "单脚跳行",
      "e": "🐇",
      "ipa": "/hɑp/",
      "pu": 1,
      "pos": "v",
      "dec": "hop 单脚跳：小兔子一蹦一蹦。"
     },
     {
      "w": "skip",
      "zh": "蹦蹦跳跳地走",
      "e": "⏭️",
      "ipa": "/skɪp/",
      "pu": 1,
      "pos": "v",
      "dec": "skip 蹦跳：skip 还有“跳过”的意思，想成跳绳时跳过绳子。"
     },
     {
      "w": "schedule",
      "zh": "计划，进度表",
      "e": "🗓️",
      "ipa": "/ˈskedʒul/",
      "pu": 1,
      "pos": "n",
      "dec": "schedule 日程表：读作 /ˈskedʒuːl/，sch 在这里读 /sk/。"
     },
     {
      "w": "organ",
      "zh": "器官",
      "e": "🎹",
      "ipa": "/ˈɔrɡən/",
      "pu": 1,
      "pos": "n",
      "dec": "organ 器官；也指管风琴——都是“成套的大部件”。"
     },
     {
      "w": "straight",
      "zh": "直的，笔直的",
      "e": "➡️",
      "ipa": "/streɪt/",
      "pu": 1,
      "pos": "adj",
      "dec": "straight 直的：st 开头像一条直直的路。"
     },
     {
      "w": "backwards",
      "zh": "向后",
      "e": "⬅️",
      "ipa": "/ˈbækwərdz/",
      "pu": 1,
      "pos": "adv",
      "dec": "back 后面 + wards 方向：向后。"
     },
     {
      "w": "gymnast",
      "zh": "体操运动员",
      "e": "🤸‍♀️",
      "ipa": "/ˈdʒɪmnæst/",
      "pu": 1,
      "pos": "n",
      "dec": "gym 体育馆 + nast：在体育馆里翻跟头的人就是体操运动员。"
     },
     {
      "w": "acrobatics",
      "zh": "杂技",
      "e": "🤹",
      "ipa": "/ˌækrəˈbætɪks/",
      "pu": 1,
      "pos": "n",
      "dec": "acrobat 杂技演员 + ics：杂技这门技艺。"
     }
    ]
   },
   {
    "id": "pu3-u2",
    "mod": 2,
    "title": "Unit 2 · What's for breakfast?",
    "zh": "早餐吃什么",
    "page": 18,
    "vocab": "食物与饮料 · 不规则过去式",
    "grammar": "定语从句 where/who/which；过去时 + with/when",
    "spell": "c 发 /s/ 与 /k/",
    "cc": "Food, glorious food 食物与营养",
    "lit": "The old man and the small fish（真实故事）",
    "sel": "尊重他人的选择",
    "m1": "Become a restaurant owner",
    "m2": "Make a flyer for your restaurant",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "soup",
      "zh": "汤",
      "e": "",
      "ipa": "/sup/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "yoghurt",
      "zh": "酸奶，酸乳酪",
      "e": "🥛",
      "ipa": "/ˈjoʊɡərt/",
      "pu": 1,
      "pos": "n",
      "dec": "yoghurt 酸奶：yogh 像“酸奶发酵”的声音，末尾 t 不重读。"
     },
     {
      "w": "strawberries",
      "zh": "草莓，士多啤梨",
      "e": "🍓",
      "ipa": "/ˈstrɔˌbɛriz/",
      "pu": 1,
      "pos": "n",
      "dec": "strawberry（草莓）→ y 变 ies 表复数"
     },
     {
      "w": "pancakes",
      "zh": "薄煎饼，薄烤饼，煎饼",
      "e": "🥞",
      "ipa": "/ˈpæŋkeɪks/",
      "pu": 1,
      "pos": "n",
      "dec": "pancake 薄煎饼：pan 平底锅 + cake 饼，在平底锅里摊的饼。"
     },
     {
      "w": "noodles",
      "zh": "面条，挂面",
      "e": "🍜",
      "ipa": "/ˈnudəlz/",
      "pu": 1,
      "pos": "n",
      "dec": "noodle（面条）+ s 表复数"
     },
     {
      "w": "glass",
      "zh": "玻璃杯",
      "e": "🥛",
      "ipa": "/glæs/",
      "pu": 1,
      "pos": "n",
      "dec": "gl（玻璃光泽）+ ass——玻璃；一杯（的量）"
     },
     {
      "w": "sauce",
      "zh": "酱，调味汁",
      "e": "🍯",
      "ipa": "/sɔs/",
      "pu": 1,
      "pos": "n",
      "dec": "sauce 酱汁：给菜加味道的汁。"
     },
     {
      "w": "coffee",
      "zh": "咖啡",
      "e": "☕",
      "ipa": "/ˈkɑfi/",
      "pu": 1,
      "pos": "n",
      "dec": "coffee 来自阿拉伯语 qahwa（咖啡）"
     },
     {
      "w": "tea",
      "zh": "茶",
      "e": "🍵",
      "ipa": "/ti/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cup",
      "zh": "杯子",
      "e": "☕",
      "ipa": "/kʌp/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cereal",
      "zh": "谷类食物",
      "e": "🥣",
      "ipa": "/ˈsɪriəl/",
      "pu": 1,
      "pos": "n",
      "dec": "cereal 来自罗马谷物女神 Ceres——cereal 就是「谷物女神的礼物」！"
     },
     {
      "w": "milkshake",
      "zh": "奶昔",
      "e": "🥤",
      "ipa": "/ˈmɪlkʃeɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "milk 牛奶 + shake 摇：摇一摇的奶昔。"
     },
     {
      "w": "build",
      "zh": "建造",
      "e": "🏗️",
      "ipa": "/bɪld/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "drive",
      "zh": "驾车送",
      "e": "🚗",
      "ipa": "/draɪv/",
      "pu": 1,
      "pos": "v",
      "dec": "drive 驾驶——driver（司机）就是「开车的人」"
     },
     {
      "w": "give",
      "zh": "给",
      "e": "",
      "ipa": "/ɡɪv/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "get dressed up",
      "zh": "盛装打扮",
      "e": "👗",
      "ipa": "/ɡet ˈdrest ˈʌp/",
      "pu": 1,
      "pos": "phrase",
      "dec": "dress 穿衣 + up：盛装打扮起来。"
     },
     {
      "w": "grow up",
      "zh": "长大成人，成长",
      "e": "🌱",
      "ipa": "/ˈɡroʊ ˈʌp/",
      "pu": 1,
      "pos": "phrase",
      "dec": "grow 生长 + up：长大成人。"
     },
     {
      "w": "have",
      "zh": "有",
      "e": "",
      "ipa": "/hæv/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "see",
      "zh": "看见",
      "e": "",
      "ipa": "/si/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "teach",
      "zh": "教",
      "e": "",
      "ipa": "/titʃ/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "take",
      "zh": "拿走",
      "e": "",
      "ipa": "/teɪk/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "write",
      "zh": "写",
      "e": "✍️",
      "ipa": "/raɪt/",
      "pu": 1,
      "pos": "v"
     }
    ]
   },
   {
    "id": "pu3-u3",
    "mod": 3,
    "title": "Unit 3 · A healthy body",
    "zh": "健康的身体",
    "page": 30,
    "vocab": "身体部位 · 健康问题",
    "grammar": "比较级最高级复习 as … as；want/need + 不定式",
    "spell": "kn 与 n",
    "cc": "Work your body 骨骼与关节",
    "lit": "Too-too-moo and the Komodo dragon（奇幻剧本）",
    "sel": "同理心",
    "m1": "Become a health expert",
    "m2": "Make a health plan",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "ill",
      "zh": "病的",
      "e": "",
      "ipa": "/ɪl/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "sick",
      "zh": "生病的",
      "e": "🤒",
      "ipa": "/sɪk/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "elbow",
      "zh": "肘，肘部",
      "e": "🦾",
      "ipa": "/ˈelboʊ/",
      "pu": 1,
      "pos": "n",
      "dec": "elbow 胳膊肘：el + bow 弯——胳膊能弯的地方。"
     },
     {
      "w": "cold",
      "zh": "感冒",
      "e": "🥶",
      "ipa": "/koʊld/",
      "pu": 1,
      "pos": "n",
      "dec": "cold 冷（和 gel- 冻同源）；感冒也说 a cold：I have a cold. 我感冒了。"
     },
     {
      "w": "stomach",
      "zh": "胃",
      "e": "🫃",
      "ipa": "/ˈstəmək/",
      "pu": 1,
      "pos": "n",
      "dec": "stomach 来自希腊语 stomachos（嘴/食道）——stomach 原是「食物的入口」"
     },
     {
      "w": "knee",
      "zh": "膝盖",
      "e": "",
      "ipa": "/ni/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "toothache",
      "zh": "牙痛，牙疼",
      "e": "🦷",
      "ipa": "/ˈtuːθeɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "tooth（牙）+ ache（痛）：牙痛"
     },
     {
      "w": "bandage",
      "zh": "绷带",
      "e": "🩹",
      "ipa": "/ˈbændɪdʒ/",
      "pu": 1,
      "pos": "n",
      "dec": "band 绑 + age：绷带。"
     },
     {
      "w": "temperature",
      "zh": "体温",
      "e": "",
      "ipa": "/ˈtemprətʃər/",
      "pu": 1,
      "pos": "n",
      "dec": "temperature 来自 temper（调和）——冷热调和出来的温度；量体温说 take your temperature。"
     },
     {
      "w": "toe",
      "zh": "脚趾，趾",
      "e": "🦶",
      "ipa": "/toʊ/",
      "pu": 1,
      "pos": "n",
      "dec": "toe 脚趾：和 top 顶部有点像——脚的最前端。"
     },
     {
      "w": "headache",
      "zh": "头疼",
      "e": "🤕",
      "ipa": "/ˈhedeɪk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "finger",
      "zh": "手指",
      "e": "👆",
      "ipa": "/ˈfɪŋɡər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cough",
      "zh": "咳嗽",
      "e": "😷",
      "ipa": "/kɑf/",
      "pu": 1,
      "pos": "n",
      "dec": "cough 咳嗽——ou 咳嗽声 + gh"
     },
     {
      "w": "hurt",
      "zh": "受伤",
      "e": "🩹",
      "ipa": "/hɜrt/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "backache",
      "zh": "背痛，腰痛",
      "e": "🩻",
      "ipa": "/ˈbækeɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "back 背 + ache 痛：背疼。"
     },
     {
      "w": "neck",
      "zh": "脖子",
      "e": "",
      "ipa": "/nek/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "stomach-ache",
      "zh": "胃痛，肚子疼，腹痛",
      "e": "🤢",
      "ipa": "/ˈstʌməˈkeɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "stomach 胃 + ache 痛：胃疼。"
     },
     {
      "w": "shoulder",
      "zh": "肩膀",
      "e": "",
      "ipa": "/ˈʃoʊldər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "back",
      "zh": "背部；后面",
      "e": "⏪",
      "ipa": "/bæk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sore throat",
      "zh": "喉咙痛，咽喉痛，嗓子疼",
      "e": "😷",
      "ipa": "/ˈsɔr ˈθroʊt/",
      "pu": 1,
      "pos": "phrase",
      "dec": "sore 疼的 + throat 喉咙：嗓子疼。"
     }
    ]
   },
   {
    "id": "pu3-u4",
    "mod": 4,
    "title": "Unit 4 · Fun in the jungle",
    "zh": "丛林探险",
    "page": 44,
    "vocab": "自然地貌 · 过去式动词",
    "grammar": "副词 well/badly/loudly…；比较副词 faster/better",
    "spell": "l, ll, le",
    "cc": "From the roots to the flower 植物怎么长",
    "lit": "The story of Rama and Sita（印度神话）",
    "sel": "帮助他人",
    "m1": "",
    "m2": "Create a jungle adventure park",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "island",
      "zh": "岛",
      "e": "🏝️",
      "ipa": "/ˈaɪlənd/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "jungle",
      "zh": "丛林",
      "e": "",
      "ipa": "/ˈdʒʌŋɡəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "moon",
      "zh": "月亮",
      "e": "🌙",
      "ipa": "/mun/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "plant",
      "zh": "植物",
      "e": "🪴",
      "ipa": "/plænt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sky",
      "zh": "天空",
      "e": "",
      "ipa": "/skaɪ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "star",
      "zh": "星星",
      "e": "⭐",
      "ipa": "/stɑr/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "waterfall",
      "zh": "瀑布",
      "e": "💦",
      "ipa": "/ˈwɔtərˌfɔl/",
      "pu": 1,
      "pos": "n",
      "dec": "water 水 + fall 落：水从高处落下来就是瀑布。"
     },
     {
      "w": "wave",
      "zh": "波浪",
      "e": "",
      "ipa": "/weɪv/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "world",
      "zh": "世界",
      "e": "🌍",
      "ipa": "/wɜrld/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bounce",
      "zh": "弹起，反弹",
      "e": "🏀",
      "ipa": "/baʊns/",
      "pu": 1,
      "pos": "v",
      "dec": "bounce 弹起：球碰到地面又跳起来。"
     },
     {
      "w": "catch",
      "zh": "接住",
      "e": "🥅",
      "ipa": "/kætʃ/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "fish",
      "zh": "鱼",
      "e": "🐟",
      "ipa": "/fɪʃ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "fly",
      "zh": "飞",
      "e": "🕊️",
      "ipa": "/flaɪ/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "hop",
      "zh": "单脚跳行",
      "e": "🐇",
      "ipa": "/hɑp/",
      "pu": 1,
      "pos": "v",
      "dec": "hop 单脚跳：小兔子一蹦一蹦。"
     },
     {
      "w": "kick",
      "zh": "踢",
      "e": "",
      "ipa": "/kɪk/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "learn",
      "zh": "学习",
      "e": "🧠",
      "ipa": "/lɜrn/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "drums",
      "zh": "鼓，鼓类乐器",
      "e": "🥁",
      "ipa": "/drʌmz/",
      "pu": 1,
      "pos": "n",
      "dec": "drum 鼓 + s：一组鼓。"
     },
     {
      "w": "violin",
      "zh": "小提琴",
      "e": "🎻",
      "ipa": "/vaɪəˈlɪn/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sound",
      "zh": "声音，声响",
      "e": "🔊",
      "ipa": "/saʊnd/",
      "pu": 1,
      "pos": "n",
      "dec": "sound 声音：sound 也能当“听起来”，The song sounds nice."
     },
     {
      "w": "throw",
      "zh": "扔",
      "e": "🤾",
      "ipa": "/θroʊ/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "leaves",
      "zh": "树叶，叶片",
      "e": "🍃",
      "ipa": "/livz/",
      "pu": 1,
      "pos": "n",
      "dec": "leaf 叶子变复数：f 变成 ves，一片 leaf、两片 leaves。"
     },
     {
      "w": "stem",
      "zh": "茎，干",
      "e": "🌿",
      "ipa": "/stɛm/",
      "pu": 1,
      "pos": "n",
      "dec": "stem 茎：e 发 /e/；stem 也是「词干」"
     },
     {
      "w": "roots",
      "zh": "植物的根，根须",
      "e": "🌱",
      "ipa": "/ruts/",
      "pu": 1,
      "pos": "n",
      "dec": "root 根 + s：植物扎在土里的根。"
     },
     {
      "w": "carnivorous",
      "zh": "食肉的，肉食性的",
      "e": "🦁",
      "ipa": "/kɑˈrnɪvərəs/",
      "pu": 1,
      "pos": "adj",
      "dec": "carni 肉 + vorous 吃：吃肉的。"
     },
     {
      "w": "herbivorous",
      "zh": "食草的，草食性的",
      "e": "🐄",
      "ipa": "/hɜˈbɪvərəs/",
      "pu": 1,
      "pos": "adj",
      "dec": "herb 草 + vorous 吃：吃草的。"
     },
     {
      "w": "trap",
      "zh": "陷阱，网，夹子",
      "e": "🪤",
      "ipa": "/træp/",
      "pu": 1,
      "pos": "n",
      "dec": "trap 陷阱：想成“travel 走到 stop 停下”——掉进陷阱了。"
     }
    ]
   },
   {
    "id": "pu3-u5",
    "mod": 5,
    "title": "Unit 5 · Behind the scenes",
    "zh": "幕后",
    "page": 56,
    "vocab": "描述服装 · 材料",
    "grammar": "be made of；shall / could / let's 表建议",
    "spell": "igh, i-e",
    "cc": "Materials and properties 材料的性质",
    "lit": "The myth of Icarus（希腊神话）",
    "sel": "批判性思维",
    "m1": "",
    "m2": "Plan a play",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "bright",
      "zh": "明亮的",
      "e": "💡",
      "ipa": "/braɪt/",
      "pu": 1,
      "pos": "adj",
      "dec": "bright 明亮的：bring 带来 + t，带来光就是明亮。"
     },
     {
      "w": "card",
      "zh": "卡片",
      "e": "🃏",
      "ipa": "/kɑrd/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "dark",
      "zh": "黑暗的，昏暗的",
      "e": "🌑",
      "ipa": "/dɑrk/",
      "pu": 1,
      "pos": "adj",
      "dec": "dark 黑暗的：和 bright 正好相反。"
     },
     {
      "w": "glass",
      "zh": "玻璃",
      "e": "🥛",
      "ipa": "/glæs/",
      "pu": 1,
      "pos": "n",
      "dec": "gl（玻璃光泽）+ ass——玻璃；一杯（的量）"
     },
     {
      "w": "gold",
      "zh": "金",
      "e": "🥇",
      "ipa": "/goʊld/",
      "pu": 1,
      "pos": "n",
      "dec": "gold 和 yellow 是同根兄弟（都出自「黄、发亮」那一支）——gold 就是「黄色的金属」，不是从 yellow 变来的"
     },
     {
      "w": "light",
      "zh": "轻的",
      "e": "🪶",
      "ipa": "/laɪt/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "metal",
      "zh": "金属",
      "e": "🔩",
      "ipa": "/ˈmɛtəl/",
      "pu": 1,
      "pos": "n",
      "dec": "metal 来自希腊语 metallon（矿/金属）"
     },
     {
      "w": "paper",
      "zh": "纸",
      "e": "📄",
      "ipa": "/ˈpeɪpər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "spotted",
      "zh": "有斑点的，有圆点装饰的",
      "e": "🐆",
      "ipa": "/ˈspɑtɪd/",
      "pu": 1,
      "pos": "adj",
      "dec": "spot 斑点 + ted：有斑点的。"
     },
     {
      "w": "plastic",
      "zh": "塑料",
      "e": "🧴",
      "ipa": "/ˈplæstɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "plastic 来自希腊语 plastos（可塑的）——plastic 就是「能塑形的」"
     },
     {
      "w": "rubber",
      "zh": "橡胶，合成橡胶",
      "e": "🧽",
      "ipa": "/ˈrʌbər/",
      "pu": 1,
      "pos": "n",
      "dec": "rub 摩擦 + ber：能擦字的橡胶。"
     },
     {
      "w": "silver",
      "zh": "银",
      "e": "🥈",
      "ipa": "/ˈsɪlvər/",
      "pu": 1,
      "pos": "n",
      "dec": "silver 来自古英语 seolfor（银）"
     },
     {
      "w": "spots",
      "zh": "点，斑点，污渍",
      "e": "⚪",
      "ipa": "/spɑts/",
      "pu": 1,
      "pos": "n",
      "dec": "spot（斑点）+ s 表复数"
     },
     {
      "w": "striped",
      "zh": "有条纹的，有斑纹的",
      "e": "🦓",
      "ipa": "/straɪpt/",
      "pu": 1,
      "pos": "adj",
      "dec": "stripe 条纹 + d：有条纹的。"
     },
     {
      "w": "stripes",
      "zh": "条子布",
      "e": "🦓",
      "ipa": "/straɪps/",
      "pu": 1,
      "pos": "n",
      "dec": "stripe 条纹 + s：一条条的花纹。"
     },
     {
      "w": "wings",
      "zh": "翅膀",
      "e": "🪽",
      "ipa": "/wɪŋz/",
      "pu": 1,
      "pos": "n",
      "dec": "wing（翅膀）+ s 表复数"
     },
     {
      "w": "wool",
      "zh": "羊毛，动物毛",
      "e": "🧶",
      "ipa": "/wʊl/",
      "pu": 1,
      "pos": "n",
      "dec": "wool 来自古英语 wull（羊毛）"
     },
     {
      "w": "wood",
      "zh": "木头",
      "e": "🪵",
      "ipa": "/wʊd/",
      "pu": 1,
      "pos": "n"
     }
    ]
   },
   {
    "id": "pu3-u6",
    "mod": 6,
    "title": "Unit 6 · Classroom stars",
    "zh": "教室之星",
    "page": 68,
    "vocab": "学科 · 学校词汇",
    "grammar": "should / shouldn't 给建议",
    "spell": "",
    "cc": "Where are we? 地图与符号",
    "lit": "The project（故事带歌）",
    "sel": "协作",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "art",
      "zh": "美术",
      "e": "",
      "ipa": "/ɑrt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "break",
      "zh": "课间休息",
      "e": "💔",
      "ipa": "/breɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "break 打破身体 → 休息：breakfast = break + fast；学校里 break 是课间休息。"
     },
     {
      "w": "geography",
      "zh": "地理，地理学",
      "e": "🗺️",
      "ipa": "/dʒɪˈɑɡrəfi/",
      "pu": 1,
      "pos": "n",
      "dec": "geo 地球 + graphy 写：把地球画出来就是地理。"
     },
     {
      "w": "history",
      "zh": "历史",
      "e": "📜",
      "ipa": "/ˈhɪstəri/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "IT",
      "zh": "信息技术",
      "e": "",
      "ipa": "/ɪt/",
      "pu": 1,
      "pos": "n",
      "dec": "IT 是 Information Technology 的缩写：信息技术（信息科技）。"
     },
     {
      "w": "language",
      "zh": "语言",
      "e": "🗣️",
      "ipa": "/ˈlæŋɡwədʒ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "maths",
      "zh": "数学",
      "e": "➗",
      "ipa": "/mæθs/",
      "pu": 1,
      "pos": "n",
      "dec": "math + s：英式说法带 s——数学（mathematics 的缩写）"
     },
     {
      "w": "music",
      "zh": "音乐",
      "e": "🎵",
      "ipa": "/ˈmjuzɪk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "science",
      "zh": "科学",
      "e": "",
      "ipa": "/ˈsaɪəns/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sport",
      "zh": "体育运动",
      "e": "🏅",
      "ipa": "/spɔrt/",
      "pu": 1,
      "pos": "n",
      "dec": "sport 运动：or 发 /ɔr/；do sports 做运动"
     },
     {
      "w": "timetable",
      "zh": "课程表",
      "e": "🗓️",
      "ipa": "/ˈtaɪmteɪbəl/",
      "pu": 1,
      "pos": "n",
      "dec": "time 时间 + table 表格：课程表——一周上什么课，看这张表。"
     },
     {
      "w": "app",
      "zh": "应用程序，应用软件",
      "e": "📱",
      "ipa": "/æp/",
      "pu": 1,
      "pos": "n",
      "dec": "application 的缩写——手机应用"
     },
     {
      "w": "bin",
      "zh": "垃圾桶",
      "e": "🗑️",
      "ipa": "/bɪn/",
      "pu": 1,
      "pos": "n",
      "dec": "bin 垃圾桶：英国人常说 bin，美国人说 trash can。"
     },
     {
      "w": "dictionary",
      "zh": "词典",
      "e": "📕",
      "ipa": "/ˈdɪkʃəneri/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "e-book",
      "zh": "电子书，电子图书",
      "e": "📖",
      "ipa": "/ˈiˈbʊk/",
      "pu": 1,
      "pos": "n",
      "dec": "e 电子 + book 书：电子书。"
     },
     {
      "w": "glue",
      "zh": "胶水",
      "e": "🧴",
      "ipa": "/ɡlu/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "laptop",
      "zh": "笔记本电脑",
      "e": "💻",
      "ipa": "/ˈlæptɑp/",
      "pu": 1,
      "pos": "n",
      "dec": "lap 膝盖 + top 上面：放在膝盖上的电脑 = 笔记本电脑。"
     },
     {
      "w": "rucksack",
      "zh": "帆布背包，背囊，背包",
      "e": "🎒",
      "ipa": "/ˈrʌksæk/",
      "pu": 1,
      "pos": "n",
      "dec": "rucksack 背包：ruck 被褥 + sack 袋子，装东西的袋子。"
     },
     {
      "w": "website",
      "zh": "网站",
      "e": "🌐",
      "ipa": "/ˈwebsaɪt/",
      "pu": 1,
      "pos": "n",
      "dec": "web 网 + site 地点：网站。"
     },
     {
      "w": "Internet",
      "zh": "互联网，因特网",
      "e": "🌐",
      "ipa": "/ˈɪntərˌnɛt/",
      "pu": 1,
      "pos": "n",
      "dec": "Inter 在……之间 + net 网：互联网。"
     },
     {
      "w": "scissors",
      "zh": "剪刀",
      "e": "✂️",
      "ipa": "/ˈsɪzərz/",
      "pu": 1,
      "pos": "n"
     }
    ]
   },
   {
    "id": "pu3-u7",
    "mod": 7,
    "title": "Unit 7 · When I grow up …",
    "zh": "长大后",
    "page": 82,
    "vocab": "职业 · 性格形容词",
    "grammar": "have to / must；because 说原因",
    "spell": "-er, -ar",
    "cc": "Time detectives 考古",
    "lit": "Don Quixote（冒险剧本）",
    "sel": "数字素养",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "actor",
      "zh": "演员",
      "e": "🎭",
      "ipa": "/ˈæktər/",
      "pu": 1,
      "pos": "n",
      "dec": "act 表演 + or 人：演员。"
     },
     {
      "w": "cook",
      "zh": "厨师",
      "e": "👩‍🍳",
      "ipa": "/kʊk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "designer",
      "zh": "设计师，设计者",
      "e": "✏️",
      "ipa": "/dɪˈzaɪnər/",
      "pu": 1,
      "pos": "n",
      "dec": "design 设计 + er 人：设计师。"
     },
     {
      "w": "journalist",
      "zh": "新闻工作者，新闻记者",
      "e": "📰",
      "ipa": "/ˈdʒɜnəˌlɪst/",
      "pu": 1,
      "pos": "n",
      "dec": "journal 日志 + ist 人：写日志的人就是记者。"
     },
     {
      "w": "waiter",
      "zh": "服务员",
      "e": "",
      "ipa": "/ˈweɪtər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "photographer",
      "zh": "摄影师",
      "e": "📷",
      "ipa": "/fəˈtɑgrəfər/",
      "pu": 1,
      "pos": "n",
      "dec": "photo（光）+ grapher（写的人）：用光写字的人 = 摄影师"
     },
     {
      "w": "address",
      "zh": "地址，住址",
      "e": "📮",
      "ipa": "/əˈdres/",
      "pu": 1,
      "pos": "n",
      "dec": "address 地址：a + dress 穿衣——寄信时给信“穿上”地址。"
     },
     {
      "w": "artist",
      "zh": "画家",
      "e": "",
      "ipa": "/ˈɑrtɪst/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "hour",
      "zh": "小时",
      "e": "⏰",
      "ipa": "/ˈaʊər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "driver",
      "zh": "司机",
      "e": "",
      "ipa": "/ˈdraɪvər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "singer",
      "zh": "歌手",
      "e": "",
      "ipa": "/ˈsɪŋər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "astronaut",
      "zh": "宇航员，太空人",
      "e": "👨‍🚀",
      "ipa": "/ˈæstrəˌnɑt/",
      "pu": 1,
      "pos": "n",
      "dec": "astro-（星）+ naut（航海者）：星球航海者 = 宇航员"
     },
     {
      "w": "nurse",
      "zh": "护士",
      "e": "👩‍⚕️",
      "ipa": "/nɜrs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "vet",
      "zh": "兽医",
      "e": "🐕",
      "ipa": "/vet/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "clever",
      "zh": "机灵的",
      "e": "",
      "ipa": "/ˈklevər/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "unfriendly",
      "zh": "不友好的，有敌意的",
      "e": "🙄",
      "ipa": "/ʌˈnfrendli/",
      "pu": 1,
      "pos": "adj",
      "dec": "un 不 + friend 朋友 + ly：不友好的。"
     },
     {
      "w": "lazy",
      "zh": "懒惰的",
      "e": "🦥",
      "ipa": "/ˈleɪzi/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "popular",
      "zh": "受大众喜爱的，受欢迎的",
      "e": "🌟",
      "ipa": "/ˈpɑpjələr/",
      "pu": 1,
      "pos": "adj",
      "dec": "popular 来自拉丁 populus（人民）——popular 就是「人民喜欢的」"
     },
     {
      "w": "brave",
      "zh": "勇敢的",
      "e": "",
      "ipa": "/breɪv/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "unkind",
      "zh": "不友善的，不亲切的",
      "e": "😒",
      "ipa": "/ʌˈŋkaɪnd/",
      "pu": 1,
      "pos": "adj",
      "dec": "un 不 + kind 善良：不友善的。"
     },
     {
      "w": "lovely",
      "zh": "可爱的，迷人的",
      "e": "🥰",
      "ipa": "/ˈləvli/",
      "pu": 1,
      "pos": "adj",
      "dec": "love（爱）+ ly——可爱的、美丽的"
     },
     {
      "w": "kind",
      "zh": "善良的",
      "e": "💞",
      "ipa": "/kaɪnd/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "friendly",
      "zh": "友好的",
      "e": "",
      "ipa": "/ˈfrendli/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "interesting",
      "zh": "有趣的",
      "e": "",
      "ipa": "/ˈɪntrəstɪŋ/",
      "pu": 1,
      "pos": "adj"
     }
    ]
   },
   {
    "id": "pu3-u8",
    "mod": 8,
    "title": "Unit 8 · City break",
    "zh": "城市短假",
    "page": 94,
    "vocab": "方向 · 城镇场所",
    "grammar": "be going to 表计划",
    "spell": "",
    "cc": "Home, sweet home 城市与乡村",
    "lit": "The road to Hope（诗）",
    "sel": "社会责任",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "bank",
      "zh": "银行",
      "e": "🏦",
      "ipa": "/bæŋk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "theatre",
      "zh": "剧场，戏院",
      "e": "🎭",
      "ipa": "/ˈθiətər/",
      "pu": 1,
      "pos": "n",
      "dec": "theatre 剧院：看话剧的地方，美式拼 theater。"
     },
     {
      "w": "west",
      "zh": "西方",
      "e": "",
      "ipa": "/west/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "south",
      "zh": "南方",
      "e": "⬇️",
      "ipa": "/saʊθ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "restaurant",
      "zh": "餐馆",
      "e": "",
      "ipa": "/ˈrestərɑnt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "money",
      "zh": "钱",
      "e": "💰",
      "ipa": "/ˈmʌni/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "stamp",
      "zh": "邮票",
      "e": "📮",
      "ipa": "/stæmp/",
      "pu": 1,
      "pos": "n",
      "dec": "stamp 邮票：贴（stamp）在信封上的小纸片。"
     },
     {
      "w": "building",
      "zh": "大楼",
      "e": "🏢",
      "ipa": "/ˈbɪldɪŋ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "right",
      "zh": "右边",
      "e": "➡️",
      "ipa": "/raɪt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "straight on",
      "zh": "直走",
      "e": "➡️",
      "ipa": "/ˈstreɪt ˈɔn/",
      "pu": 1,
      "pos": "phrase",
      "dec": "straight 直 + on：一直往前走。"
     },
     {
      "w": "east",
      "zh": "东方",
      "e": "",
      "ipa": "/ist/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "university",
      "zh": "大学，综合性大学",
      "e": "🏫",
      "ipa": "/ˌjunɪˈvɜsɪti/",
      "pu": 1,
      "pos": "n",
      "dec": "universe 宇宙 + ity：大学是探索大千世界的地方。"
     },
     {
      "w": "museum",
      "zh": "博物馆",
      "e": "🏛️",
      "ipa": "/mjuˈziəm/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "left",
      "zh": "左边",
      "e": "⬅️",
      "ipa": "/left/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "chemist's",
      "zh": "药店（英式）",
      "e": "💊",
      "ipa": "/ˈkemɪsts/",
      "pu": 1,
      "pos": "n",
      "dec": "chemist 化学家 + 's 店：英国人说的「药店」。"
     },
     {
      "w": "north",
      "zh": "北方",
      "e": "⬆️",
      "ipa": "/nɔrθ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "airport",
      "zh": "机场",
      "e": "🛫",
      "ipa": "/ˈerpɔrt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "post office",
      "zh": "邮局",
      "e": "📮",
      "ipa": "/poʊst ˈɔfɪs/",
      "pu": 1,
      "pos": "phrase",
      "dec": "post + office（办公室） = 邮局。"
     },
     {
      "w": "hotel",
      "zh": "旅馆",
      "e": "🏨",
      "ipa": "/hoʊˈtel/",
      "pu": 1,
      "pos": "n"
     }
    ]
   },
   {
    "id": "pu3-u9",
    "mod": 9,
    "title": "Unit 9 · Let's travel!",
    "zh": "去旅行",
    "page": 106,
    "vocab": "形容词 · 度假",
    "grammar": "before / after / when 从句",
    "spell": "",
    "cc": "North, south, east and west 徒步带什么",
    "lit": "The story of Popocatepetl and Iztaccihuatl（传说）",
    "sel": "情绪发展",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": [
     {
      "w": "alone",
      "zh": "独自的",
      "e": "🧍",
      "ipa": "/əˈloʊn/",
      "pu": 1,
      "pos": "adj",
      "dec": "alone 独自——all + one：全就一个"
     },
     {
      "w": "excellent",
      "zh": "极好的，卓越的",
      "e": "🌟",
      "ipa": "/ˈeksələnt/",
      "pu": 1,
      "pos": "adj",
      "dec": "excel 突出 + lent：极好的。"
     },
     {
      "w": "horrible",
      "zh": "可怕的，令人恐惧的",
      "e": "👻",
      "ipa": "/ˈhɔrɪbəl/",
      "pu": 1,
      "pos": "adj",
      "dec": "horror 恐怖 + ible：可怕的。"
     },
     {
      "w": "huge",
      "zh": "庞大的，极大的",
      "e": "🐋",
      "ipa": "/hjuʤ/",
      "pu": 1,
      "pos": "adj",
      "dec": "huge 来自古法语 ahuge（巨大的）"
     },
     {
      "w": "little",
      "zh": "小的",
      "e": "",
      "ipa": "/ˈlɪtəl/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "lucky",
      "zh": "幸运的，走运的",
      "e": "🍀",
      "ipa": "/ˈləki/",
      "pu": 1,
      "pos": "adj",
      "dec": "luck（运气）+ y——幸运的；lucky dog 幸运儿"
     },
     {
      "w": "noisy",
      "zh": "嗓门大的，聒噪的",
      "e": "📢",
      "ipa": "/ˈnɔɪzi/",
      "pu": 1,
      "pos": "adj",
      "dec": "noise（噪音）+ -y：吵的"
     },
     {
      "w": "special",
      "zh": "特别的",
      "e": "",
      "ipa": "/ˈspeʃəl/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "strange",
      "zh": "奇怪的，不寻常的",
      "e": "👽",
      "ipa": "/streɪndʒ/",
      "pu": 1,
      "pos": "adj",
      "dec": "strange 奇怪的：str 像“怪怪的拉伸”，不寻常。"
     },
     {
      "w": "pack",
      "zh": "打包",
      "e": "",
      "ipa": "/pæk/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "pyjamas",
      "zh": "睡衣裤",
      "e": "🛌",
      "ipa": "/pəˈdʒɑməz/",
      "pu": 1,
      "pos": "n",
      "dec": "pyjamas 睡衣：读 /dʒəˈmɑːz/，重音在 ja。"
     },
     {
      "w": "sandcastle",
      "zh": "沙堡",
      "e": "🏰",
      "ipa": "/ˈsændkæsəl/",
      "pu": 1,
      "pos": "n",
      "dec": "sand 沙 + castle 城堡：堆沙堡。"
     },
     {
      "w": "suitcase",
      "zh": "行李箱",
      "e": "🧳",
      "ipa": "/ˈsutkeɪs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "tent",
      "zh": "帐篷",
      "e": "⛺",
      "ipa": "/tɛnt/",
      "pu": 1,
      "pos": "n",
      "dec": "tent 来自拉丁 tendere（伸展）——tent 就是「撑开的」东西 = 帐篷"
     },
     {
      "w": "tour",
      "zh": "观光",
      "e": "",
      "ipa": "/tʊr/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "trainers",
      "zh": "运动鞋",
      "e": "👟",
      "ipa": "/ˈtreɪnərz/",
      "pu": 1,
      "pos": "n",
      "dec": "train 训练 + ers：训练时穿的鞋。"
     },
     {
      "w": "view",
      "zh": "风景，景色",
      "e": "🏞️",
      "ipa": "/vju/",
      "pu": 1,
      "pos": "n",
      "dec": "view 景色：ew 发 /uː/；re（再）+ view（看）= review 复习，pre（提前）+ view = preview 预览"
     }
    ]
   },
   {
    "id": "pu3-r1",
    "mod": 0,
    "title": "Review 1-3",
    "zh": "复习 1-3 单元",
    "page": 42,
    "vocab": "",
    "grammar": "复习：could、定语从句、as…as、should",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": []
   },
   {
    "id": "pu3-r2",
    "mod": 0,
    "title": "Review 4-6",
    "zh": "复习 4-6 单元",
    "page": 80,
    "vocab": "",
    "grammar": "复习：比较副词、be made of、should",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": []
   },
   {
    "id": "pu3-r3",
    "mod": 0,
    "title": "Review 7-9",
    "zh": "复习 7-9 单元",
    "page": 118,
    "vocab": "",
    "grammar": "复习：have to、be going to、时间从句",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "lit1": "",
    "sel1": "",
    "words": []
   }
  ]
 },
 {
  "id": "pu4",
  "name": "Power Up 4",
  "exam": "A2 Flyers → A2 Key",
  "title": "剑桥 Power Up 4（Flyers 备考收官 · 通往 A2 Key）",
  "units": [
   {
    "id": "pu4-u0",
    "mod": 0,
    "title": "Welcome to Diversicus",
    "zh": "欢迎来到迪维西城",
    "page": 4,
    "vocab": "主角人名 · 人物描写",
    "grammar": "复习 Level 3 全部语法",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "exam": "",
    "words": [
     {
      "w": "welcome",
      "zh": "欢迎",
      "e": "🎊",
      "pos": "v",
      "ipa": "/ˈwelkəm/",
      "pu": 1
     },
     {
      "w": "friend",
      "zh": "朋友",
      "e": "🤝",
      "pos": "n",
      "ipa": "/frend/",
      "pu": 1
     },
     {
      "w": "boy",
      "zh": "男孩",
      "e": "👦",
      "pos": "n",
      "ipa": "/bɔɪ/",
      "pu": 1
     },
     {
      "w": "girl",
      "zh": "女孩",
      "e": "👧",
      "pos": "n",
      "ipa": "/ɡɜrl/",
      "pu": 1
     },
     {
      "w": "name",
      "zh": "名字",
      "e": "",
      "pos": "n",
      "ipa": "/neɪm/",
      "pu": 1
     },
     {
      "w": "happy",
      "zh": "开心的",
      "e": "😄",
      "pos": "adj",
      "ipa": "/ˈhæpi/",
      "pu": 1
     },
     {
      "w": "twin",
      "zh": "双胞胎",
      "e": "",
      "pos": "n",
      "ipa": "/twɪn/",
      "pu": 1
     },
     {
      "w": "family",
      "zh": "家",
      "e": "👨‍👩‍👧‍👦",
      "pos": "n",
      "ipa": "/ˈfæməli/",
      "pu": 1
     }
    ]
   },
   {
    "id": "pu4-u1",
    "mod": 1,
    "title": "This year's trip",
    "zh": "今年的旅行",
    "page": 6,
    "vocab": "月份与序数词 · 旅程",
    "grammar": "might/may 表推测（It might be hot.）；不定代词 everywhere/somewhere/anywhere/nowhere、everyone/someone/anyone/no-one、everything/something/anything/nothing",
    "spell": "月份词的重音",
    "cc": "What's the climate like? 气候与气候带 · The Arabian Desert",
    "lit": "The lion of the Seas（儿童百科条目）",
    "sel": "文化意识",
    "m1": "",
    "m2": "Plan a trip with a friend",
    "exam": "A2 Reading and Writing",
    "words": [
     {
      "w": "January",
      "zh": "一月",
      "e": "1️⃣",
      "ipa": "/ˈdʒænjueri/",
      "pu": 1,
      "pos": "n",
      "dec": "门神 Janus 有两张脸，一张看旧年一张看新年——一月"
     },
     {
      "w": "February",
      "zh": "二月",
      "e": "2️⃣",
      "ipa": "/ˈfebruˌeri/",
      "pu": 1,
      "pos": "n",
      "dec": "February 二月——一年里最短的月份"
     },
     {
      "w": "March",
      "zh": "三月",
      "e": "3️⃣",
      "ipa": "/mɑrtʃ/",
      "pu": 1,
      "pos": "n",
      "dec": "战神 Mars 之月——三月，万物开战式生长"
     },
     {
      "w": "April",
      "zh": "四月",
      "e": "4️⃣",
      "ipa": "/ˈeɪprəl/",
      "pu": 1,
      "pos": "n",
      "dec": "April 四月——April showers 四月阵雨"
     },
     {
      "w": "May",
      "zh": "五月",
      "e": "5️⃣",
      "ipa": "/meɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "May 五月——五月花开（May Day 五一劳动节）"
     },
     {
      "w": "June",
      "zh": "六月",
      "e": "6️⃣",
      "ipa": "/dʒun/",
      "pu": 1,
      "pos": "n",
      "dec": "June 六月——Juno 神后之月，结婚月"
     },
     {
      "w": "July",
      "zh": "七月",
      "e": "7️⃣",
      "ipa": "/dʒuˈlaɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "July 七月——凯撒大帝（Julius Caesar）出生的月份"
     },
     {
      "w": "August",
      "zh": "八月",
      "e": "8️⃣",
      "ipa": "/ˈɑɡəst/",
      "pu": 1,
      "pos": "n",
      "dec": "August 八月——奥古斯都大帝（Augustus）的月份"
     },
     {
      "w": "September",
      "zh": "九月",
      "e": "9️⃣",
      "ipa": "/sepˈtembər/",
      "pu": 1,
      "pos": "n",
      "dec": "septem 是「七」——罗马旧历第七月，排到今天成了九月"
     },
     {
      "w": "October",
      "zh": "十月",
      "e": "🔟",
      "ipa": "/ɑkˈtoʊbər/",
      "pu": 1,
      "pos": "n",
      "dec": "octo 是「八」——旧历第八月，现在十月（octopus 八爪鱼也八条腿）"
     },
     {
      "w": "November",
      "zh": "十一月",
      "e": "",
      "ipa": "/noʊˈvembər/",
      "pu": 1,
      "pos": "n",
      "dec": "novem 是「九」——旧历第九月，现在十一月"
     },
     {
      "w": "December",
      "zh": "十二月",
      "e": "",
      "ipa": "/dɪˈsembər/",
      "pu": 1,
      "pos": "n",
      "dec": "decem 是「十」——古罗马历第十月，排到今天成了十二月"
     },
     {
      "w": "ambulance",
      "zh": "救护车",
      "e": "🚑",
      "ipa": "/ˈæmbjələns/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bicycle",
      "zh": "单车，自行车",
      "e": "🚲",
      "ipa": "/ˈbaɪsɪkəl/",
      "pu": 1,
      "pos": "n",
      "dec": "bi-（二）+ cycle（轮）：两个轮子 = 自行车。bi- = 二：bilingual 双语"
     },
     {
      "w": "motorway",
      "zh": "高速公路",
      "e": "🛣️",
      "ipa": "/ˈmoʊtəˌrweɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "motor 马达 + way 路：汽车跑的大路就是高速公路。"
     },
     {
      "w": "passenger",
      "zh": "乘客，旅客",
      "e": "🧑‍🦰",
      "ipa": "/ˈpæsɪndʒər/",
      "pu": 1,
      "pos": "n",
      "dec": "pass 经过 + enger：坐车“经过”一段路的人就是乘客。"
     },
     {
      "w": "platform",
      "zh": "平台",
      "e": "🚉",
      "ipa": "/ˈplætfɔrm/",
      "pu": 1,
      "pos": "n",
      "dec": "platform 站台：train 停靠、乘客上下车的那条平平的台。"
     },
     {
      "w": "railway",
      "zh": "铁路",
      "e": "🛤️",
      "ipa": "/ˈreɪlweɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "rail 铁轨 + way 路：铁路。"
     },
     {
      "w": "taxi",
      "zh": "出租车",
      "e": "🚕",
      "ipa": "/ˈtæksi/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "traffic",
      "zh": "交通",
      "e": "🚥",
      "ipa": "/ˈtræfɪk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "lorry",
      "zh": "卡车，货运汽车",
      "e": "🚚",
      "ipa": "/ˈlɔri/",
      "pu": 1,
      "pos": "n",
      "dec": "lorry 卡车：英式叫法，美式叫 truck；就是拉货的大车。"
     },
     {
      "w": "journey",
      "zh": "旅途",
      "e": "",
      "ipa": "/ˈdʒɜrni/",
      "pu": 1,
      "pos": "n"
     }
    ],
    "sentences": [
     {
      "en": "I like art best of all.",
      "zh": "所有学科里我最喜欢美术。"
     },
     {
      "en": "We have PE on Monday and Friday.",
      "zh": "周一和周五有体育课。"
     },
     {
      "en": "Science is interesting but hard.",
      "zh": "科学有趣但是难。"
     }
    ]
   },
   {
    "id": "pu4-u2",
    "mod": 2,
    "title": "Our beautiful planet",
    "zh": "我们美丽的星球",
    "page": 18,
    "vocab": "自然界 · 动物",
    "grammar": "一般过去时复习：规则与不规则动词 + ago（We got here three days ago.）；too 和 enough（There is too much pollution. / There is not enough ice.）",
    "spell": "silent e 不发音的 e",
    "cc": "Save our world 濒危动物 · Animals in Australia",
    "lit": "When Dad lost his glasses（诗歌）",
    "sel": "系统思维 · 欣赏相互依存",
    "m1": "",
    "m2": "Make an explorer's expedition diary",
    "exam": "A2 Listening",
    "words": [
     {
      "w": "stone",
      "zh": "石头",
      "e": "🪨",
      "ipa": "/stoʊn/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cave",
      "zh": "山洞",
      "e": "🕳️",
      "ipa": "/keɪv/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "desert",
      "zh": "沙漠",
      "e": "",
      "ipa": "/ˈdezərt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "environment",
      "zh": "环境",
      "e": "",
      "ipa": "/ɪnˈvaɪrənmənt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "fire",
      "zh": "火",
      "e": "🔥",
      "ipa": "/ˈfaɪər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "hill",
      "zh": "小山",
      "e": "",
      "ipa": "/hɪl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "land",
      "zh": "陆地",
      "e": "",
      "ipa": "/lænd/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "ocean",
      "zh": "海洋",
      "e": "🌊",
      "ipa": "/ˈoʊʃən/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "stream",
      "zh": "小河，小溪",
      "e": "🏞️",
      "ipa": "/strim/",
      "pu": 1,
      "pos": "n",
      "dec": "stream 小溪：水细细长长地“流”（stream）。"
     },
     {
      "w": "woods",
      "zh": "树林，森林",
      "e": "🌲",
      "ipa": "/wʊdz/",
      "pu": 1,
      "pos": "n",
      "dec": "wood 树林 + s：一片片的树林。"
     },
     {
      "w": "beetle",
      "zh": "甲虫",
      "e": "🪲",
      "ipa": "/ˈbitəl/",
      "pu": 1,
      "pos": "n",
      "dec": "beetle 甲虫：beet 像“甲壳硬硬的”，背上有硬壳的小虫。"
     },
     {
      "w": "butterfly",
      "zh": "蝴蝶",
      "e": "🦋",
      "ipa": "/ˈbʌtərflaɪ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "camel",
      "zh": "骆驼",
      "e": "🐫",
      "ipa": "/ˈkæməl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "creature",
      "zh": "生物，动物",
      "e": "🐾",
      "ipa": "/ˈkritʃər/",
      "pu": 1,
      "pos": "n",
      "dec": "creat 创造 + ure：被造出来的生命就是生物。"
     },
     {
      "w": "dinosaur",
      "zh": "恐龙",
      "e": "🦖",
      "ipa": "/ˈdaɪnəˌsɔr/",
      "pu": 1,
      "pos": "n",
      "dec": "dino（可怕）+ saur（蜥蜴）——可怕的蜥蜴 = 恐龙"
     },
     {
      "w": "eagle",
      "zh": "老鹰",
      "e": "🦅",
      "ipa": "/ˈiɡəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "extinct",
      "zh": "灭绝的",
      "e": "🦴",
      "ipa": "/ɪkˈstɪŋkt/",
      "pu": 1,
      "pos": "adj",
      "dec": "ex-（出）+ tinct（熄灭）：「熄灭了」= 灭绝的"
     },
     {
      "w": "octopus",
      "zh": "章鱼",
      "e": "🐙",
      "ipa": "/ˈɑktəpʊs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "swan",
      "zh": "天鹅",
      "e": "🦢",
      "ipa": "/swɑn/",
      "pu": 1,
      "pos": "n",
      "dec": "swan 天鹅：sw 开头像 swan 在水面上滑行的样子。"
     },
     {
      "w": "tortoise",
      "zh": "龟，龟",
      "e": "🐢",
      "ipa": "/ˈtɔrtəs/",
      "pu": 1,
      "pos": "n",
      "dec": "tortoise 陆龟：和 turtle 海龟是亲戚，一个住陆上一个住海里。"
     },
     {
      "w": "whale",
      "zh": "鲸鱼",
      "e": "🐳",
      "ipa": "/weɪl/",
      "pu": 1,
      "pos": "n"
     }
    ],
    "sentences": [
     {
      "en": "My birthday is in April.",
      "zh": "我的生日在四月。"
     },
     {
      "en": "It's half past three.",
      "zh": "现在三点半。"
     },
     {
      "en": "What's the date today?",
      "zh": "今天是几号？"
     }
    ]
   },
   {
    "id": "pu4-u3",
    "mod": 3,
    "title": "Let's celebrate!",
    "zh": "一起庆祝吧",
    "page": 30,
    "vocab": "比赛 · 音乐与节日",
    "grammar": "现在完成时表经历（Have you ever won a competition?）；现在完成时 + just/already/yet（I have already taken more than 100 photos. / I have not seen the pyramids yet.）",
    "spell": "b 和 v 的辨音",
    "cc": "Making music history 乐器的历史 · Brazilian carnival music",
    "lit": "The local football hero（真实故事）",
    "sel": "创意思维",
    "m1": "",
    "m2": "Have a quiz party",
    "exam": "A2 Listening",
    "words": [
     {
      "w": "team",
      "zh": "团队",
      "e": "",
      "ipa": "/tim/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "score",
      "zh": "得分，比分",
      "e": "🎯",
      "ipa": "/skɔr/",
      "pu": 1,
      "pos": "n",
      "dec": "score 得分：比赛时记在记分牌上的数。"
     },
     {
      "w": "match",
      "zh": "比赛，竞赛",
      "e": "🏆",
      "ipa": "/mætʃ/",
      "pu": 1,
      "pos": "n",
      "dec": "match 比赛：还有“火柴”“配对”的意思，看句子判断。"
     },
     {
      "w": "prize",
      "zh": "奖品，奖项",
      "e": "🏅",
      "ipa": "/praɪz/",
      "pu": 1,
      "pos": "n",
      "dec": "prize 奖品：赢了比赛才能拿到。"
     },
     {
      "w": "volleyball",
      "zh": "排球运动",
      "e": "🏐",
      "ipa": "/ˈvɑlɪˌbɔl/",
      "pu": 1,
      "pos": "n",
      "dec": "volley 截击 + ball 球：排球。"
     },
     {
      "w": "stadium",
      "zh": "体育场，运动场",
      "e": "🏟️",
      "ipa": "/ˈsteɪdiəm/",
      "pu": 1,
      "pos": "n",
      "dec": "stadium 来自希腊语 stadion（跑道）——体育场就是「跑道」"
     },
     {
      "w": "puzzle",
      "zh": "拼图",
      "e": "🧩",
      "ipa": "/ˈpʌzəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "quiz",
      "zh": "问答比赛，智力竞赛",
      "e": "❓",
      "ipa": "/kwɪz/",
      "pu": 1,
      "pos": "n",
      "dec": "quiz 小测验：一串问题等着你答。"
     },
     {
      "w": "chess",
      "zh": "国际象棋，西洋棋",
      "e": "♟️",
      "ipa": "/ʧɛs/",
      "pu": 1,
      "pos": "n",
      "dec": "chess 国际象棋：ch 发 /tʃ/；play chess 下棋（不加 the）"
     },
     {
      "w": "race",
      "zh": "比赛",
      "e": "🏁",
      "ipa": "/reɪs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "winner",
      "zh": "获胜者",
      "e": "🏅",
      "ipa": "/ˈwɪnər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "concert",
      "zh": "音乐会",
      "e": "",
      "ipa": "/ˈkɑnsərt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "drum",
      "zh": "鼓",
      "e": "🥁",
      "ipa": "/drʌm/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "festival",
      "zh": "节日",
      "e": "🎉",
      "ipa": "/ˈfestəvəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "flag",
      "zh": "旗帜",
      "e": "🚩",
      "ipa": "/flæɡ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "instruments",
      "zh": "乐器",
      "e": "🎻",
      "ipa": "/ˈɪnstrəmənts/",
      "pu": 1,
      "pos": "n",
      "dec": "instrument 乐器 + s；也可指“仪器”。"
     },
     {
      "w": "musician",
      "zh": "音乐家，乐师，作曲家",
      "e": "🎼",
      "ipa": "/mjuˈzɪʃən/",
      "pu": 1,
      "pos": "n",
      "dec": "music 音乐 + ian 人：搞音乐的人。"
     },
     {
      "w": "pop",
      "zh": "流行音乐的",
      "e": "🎵",
      "ipa": "/pɑp/",
      "pu": 1,
      "pos": "adj",
      "dec": "pop 是 popular 的缩写：流行"
     },
     {
      "w": "rock",
      "zh": "摇滚乐",
      "e": "🪨",
      "ipa": "/rɑk/",
      "pu": 1,
      "pos": "n",
      "dec": "rock 岩石：ck 发 /k/；摇滚乐也叫 rock——像石头一样有劲的音乐。"
     },
     {
      "w": "stage",
      "zh": "舞台",
      "e": "🎭",
      "ipa": "/steɪdʒ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "tune",
      "zh": "曲调，曲子",
      "e": "🎶",
      "ipa": "/tun/",
      "pu": 1,
      "pos": "n",
      "dec": "tune 曲调：和 tone 音调是一家。"
     },
     {
      "w": "violin",
      "zh": "小提琴",
      "e": "🎻",
      "ipa": "/vaɪəˈlɪn/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "whistle",
      "zh": "哨子",
      "e": "🫧",
      "ipa": "/ˈwɪsəl/",
      "pu": 1,
      "pos": "n",
      "dec": "whistle 哨子：吹起来“咻——”。"
     }
    ],
    "sentences": [
     {
      "en": "The whale is the largest animal in the sea.",
      "zh": "鲸是海里最大的动物。"
     },
     {
      "en": "Dolphins are very smart.",
      "zh": "海豚非常聪明。"
     },
     {
      "en": "Whales breathe air, not water!",
      "zh": "鲸呼吸的是空气，不是水！"
     }
    ]
   },
   {
    "id": "pu4-r1",
    "mod": 0,
    "title": "Review 1-3",
    "zh": "复习 1-3 单元",
    "page": 0,
    "vocab": "",
    "grammar": "复习：might/may、不定代词、ago、too/enough、现在完成时",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "exam": "",
    "words": [
     {
      "w": "English",
      "zh": "英语",
      "e": "🔠",
      "reuse": true,
      "pos": "n",
      "dec": "England（英国）人的语言——English 英语",
      "ipa": "/ˈɪŋɡlɪʃ/",
      "pu": 1
     },
     {
      "w": "math",
      "zh": "数学",
      "e": "➗",
      "reuse": true,
      "pos": "n",
      "ipa": "/mæθ/",
      "pu": 1
     },
     {
      "w": "science",
      "zh": "科学",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈsaɪəns/",
      "pu": 1
     },
     {
      "w": "homework",
      "zh": "作业",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈhoʊmwɜrk/",
      "pu": 1
     },
     {
      "w": "subject",
      "zh": "学科",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈsʌbdʒɪkt/",
      "pu": 1
     },
     {
      "w": "hour",
      "zh": "小时",
      "e": "⏰",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈaʊər/",
      "pu": 1
     },
     {
      "w": "minute",
      "zh": "分钟",
      "e": "⏲️",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈmɪnɪt/",
      "pu": 1
     },
     {
      "w": "quarter",
      "zh": "一刻钟",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈkwɔrtər/",
      "pu": 1
     },
     {
      "w": "whale",
      "zh": "鲸鱼",
      "e": "🐳",
      "reuse": true,
      "pos": "n",
      "pu": 1,
      "ipa": "/weɪl/"
     },
     {
      "w": "dolphin",
      "zh": "海豚",
      "e": "🐬",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈdɑlfən/",
      "pu": 1
     },
     {
      "w": "shark",
      "zh": "鲨鱼",
      "e": "🦈",
      "reuse": true,
      "pos": "n",
      "ipa": "/ʃɑrk/",
      "pu": 1
     },
     {
      "w": "octopus",
      "zh": "章鱼",
      "e": "🐙",
      "reuse": true,
      "pos": "n",
      "pu": 1,
      "ipa": "/ˈɑktəpʊs/"
     },
     {
      "w": "sea",
      "zh": "大海",
      "e": "🌊",
      "reuse": true,
      "pos": "n",
      "ipa": "/si/",
      "pu": 1
     },
     {
      "w": "island",
      "zh": "岛",
      "e": "🏝️",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈaɪlənd/",
      "pu": 1
     }
    ]
   },
   {
    "id": "pu4-u4",
    "mod": 4,
    "title": "Time of our lives",
    "zh": "我们的时光",
    "page": 44,
    "vocab": "提供/承诺/请求的动词 · 报时",
    "grammar": "过去进行时（We were waiting at the bus stop when it started to rain. / While we were getting on the bus, I was looking for my ticket.）；现在完成时 + since/for（I have worked in restaurants since I was a teenager.）",
    "spell": "ee 的多种拼法",
    "cc": "Time zones 时区 · New Year celebrations around the world",
    "lit": "The legend of Mother Mountain（传说）",
    "sel": "数字素养 · 欣赏相互依存",
    "m1": "",
    "m2": "Write a chain story",
    "exam": "A2 Listening",
    "words": [
     {
      "w": "fetch",
      "zh": "拿来，找来",
      "e": "🐕",
      "ipa": "/fetʃ/",
      "pu": 1,
      "pos": "v",
      "dec": "fetch 去拿来：小狗接飞盘，跑过去把东西叼回来。"
     },
     {
      "w": "tidy",
      "zh": "整洁的，有条理的",
      "e": "🧹",
      "ipa": "/ˈtaɪdi/",
      "pu": 1,
      "pos": "adj",
      "dec": "tidy 整洁：y 在词尾发 /i/；tidy up 收拾"
     },
     {
      "w": "repair",
      "zh": "修理，修补",
      "e": "🔧",
      "ipa": "/rɪˈper/",
      "pu": 1,
      "pos": "v",
      "dec": "repair 修理：re 再 + pair 配——把坏的东西再配好。"
     },
     {
      "w": "send",
      "zh": "邮寄，发送",
      "e": "📤",
      "ipa": "/sɛnd/",
      "pu": 1,
      "pos": "v",
      "dec": "send 发送——send 发到 end（终点）"
     },
     {
      "w": "look after",
      "zh": "照顾，照料",
      "e": "👶",
      "ipa": "/ˈlʊk ˈæftər/",
      "pu": 1,
      "pos": "phrase",
      "dec": "look 看 + after 在后面：在后面照看，就是照顾。"
     },
     {
      "w": "make sure",
      "zh": "确保，设法保证",
      "e": "✅",
      "ipa": "/ˌmeɪk ˈʃʊr/",
      "pu": 1,
      "pos": "phrase",
      "dec": "make 使得 + sure 确定：确保。"
     },
     {
      "w": "meet",
      "zh": "遇见",
      "e": "",
      "ipa": "/mit/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "prepare",
      "zh": "准备",
      "e": "",
      "ipa": "/priˈper/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "five past three",
      "zh": "三点零五分",
      "e": "🕒",
      "ipa": "/ˈfaɪv ˈpæst ˈθri/",
      "pu": 1,
      "pos": "phrase",
      "dec": "five 五 + past 过 + three 三：三点过五分。"
     },
     {
      "w": "ten past three",
      "zh": "三点十分",
      "e": "🕒",
      "ipa": "/ˈten ˈpæst ˈθri/",
      "pu": 1,
      "pos": "phrase",
      "dec": "ten 十 + past 过 + three 三：三点过十分。"
     },
     {
      "w": "quarter past three",
      "zh": "三点一刻",
      "e": "🕒",
      "ipa": "/ˈkwɔrtər ˈpæst ˈθri/",
      "pu": 1,
      "pos": "phrase",
      "dec": "quarter 一刻钟 + past 过：三点一刻。"
     },
     {
      "w": "quarter to three",
      "zh": "差一刻三点",
      "e": "🕒",
      "ipa": "/ˈkwɔrtər tə ˈθri/",
      "pu": 1,
      "pos": "phrase",
      "dec": "quarter 一刻钟 + to 差：差一刻三点。"
     }
    ],
    "sentences": [
     {
      "en": "It will be stormy tomorrow.",
      "zh": "明天会有暴风雨。"
     },
     {
      "en": "Take an umbrella with you.",
      "zh": "带上雨伞。"
     },
     {
      "en": "The temperature is 15 degrees.",
      "zh": "气温十五度。"
     }
    ]
   },
   {
    "id": "pu4-u5",
    "mod": 5,
    "title": "Let it snow!",
    "zh": "让雪下吧",
    "page": 56,
    "vocab": "季节与天气 · 冬季",
    "grammar": "will/won't（We will not go outside today. / You will stay at home.）；连词 so 和 because（We did not go skiing because it was foggy. / We could not see very well, so it was not safe to ski.）",
    "spell": "-er / -ar / -or 结尾复习",
    "cc": "Spring, summer, autumn, winter 四季成因 · Climate in Argentina",
    "lit": "Tomás and the snowman（真实故事）",
    "sel": "创意思维",
    "m1": "",
    "m2": "Prepare a TV weather report",
    "exam": "A2 Speaking",
    "words": [
     {
      "w": "spring",
      "zh": "春天",
      "e": "🌼",
      "ipa": "/sprɪŋ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "summer",
      "zh": "夏天",
      "e": "🌞",
      "ipa": "/ˈsʌmər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "autumn",
      "zh": "秋天",
      "e": "🍁",
      "ipa": "/ˈɔtəm/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "winter",
      "zh": "冬季，从冬至点到春分点的期间",
      "e": "⛄",
      "ipa": "/ˈwɪntər/",
      "pu": 1,
      "pos": "n",
      "dec": "winter 冬天：i 发 /ɪ/；winter 和 winner 差一个 t"
     },
     {
      "w": "fog",
      "zh": "雾",
      "e": "🌫️",
      "ipa": "/fɑɡ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "foggy",
      "zh": "有雾的，雾气茫茫的",
      "e": "🌫️",
      "ipa": "/ˈfɑɡi/",
      "pu": 1,
      "pos": "adj",
      "dec": "fog 雾 + gy：有雾的。"
     },
     {
      "w": "ice",
      "zh": "冰",
      "e": "🧊",
      "ipa": "/aɪs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "storm",
      "zh": "暴风雨",
      "e": "⛈️",
      "ipa": "/stɔrm/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "stormy",
      "zh": "有暴风雨的，风暴的",
      "e": "⛈️",
      "ipa": "/ˈstɔrmi/",
      "pu": 1,
      "pos": "adj",
      "dec": "storm 暴风雨 + y：有暴风雨的。"
     },
     {
      "w": "warm",
      "zh": "温暖",
      "e": "",
      "ipa": "/wɔrm/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "glove",
      "zh": "手套",
      "e": "🧤",
      "ipa": "/ɡlʌv/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "pocket",
      "zh": "衣袋，口袋",
      "e": "👖",
      "ipa": "/ˈpɑkɪt/",
      "pu": 1,
      "pos": "n",
      "dec": "pocket 口袋：衣服上装小东西的小袋子。"
     },
     {
      "w": "pond",
      "zh": "池塘",
      "e": "🪷",
      "ipa": "/pɑnd/",
      "pu": 1,
      "pos": "n",
      "dec": "pond 池塘：比 lake 湖小一点的水坑。"
     },
     {
      "w": "skiing",
      "zh": "滑雪运动，滑水运动",
      "e": "⛷️",
      "ipa": "/skiɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "ski（滑雪）+ -ing：滑雪（进行时）"
     },
     {
      "w": "sledge",
      "zh": "雪橇",
      "e": "🛷",
      "ipa": "/sledʒ/",
      "pu": 1,
      "pos": "n",
      "dec": "sledge 雪橇：在雪地上滑的车，没有轮子。"
     },
     {
      "w": "snowball",
      "zh": "雪球",
      "e": "⚪",
      "ipa": "/ˈsnoʊbɔl/",
      "pu": 1,
      "pos": "n",
      "dec": "snow 雪 + ball 球：捏成球的雪。"
     },
     {
      "w": "snowboard",
      "zh": "滑雪板，滑雪单板",
      "e": "🏂",
      "ipa": "/ˈsnoʊbɔrd/",
      "pu": 1,
      "pos": "n",
      "dec": "snow 雪 + board 板：单板滑雪的板。"
     },
     {
      "w": "snowboarding",
      "zh": "单板滑雪，滑板滑雪",
      "e": "🏂",
      "ipa": "/ˈsnoʊbɔrdɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "snowboard 单板 + ing：单板滑雪这项运动。"
     },
     {
      "w": "snowman",
      "zh": "雪人",
      "e": "⛄",
      "ipa": "/sˈnoʊˌmæn/",
      "pu": 1,
      "pos": "n",
      "dec": "snow 雪 + man 人：堆出来的雪人。"
     }
    ],
    "sentences": [
     {
      "en": "I have to wash the dishes.",
      "zh": "我得洗碗。"
     },
     {
      "en": "She makes the bed every morning.",
      "zh": "她每天早上整理床铺。"
     },
     {
      "en": "I always clean my room on Sunday.",
      "zh": "我周日总是打扫房间。"
     }
    ]
   },
   {
    "id": "pu4-u6",
    "mod": 6,
    "title": "Working together",
    "zh": "一起工作",
    "page": 68,
    "vocab": "职业 · 职场",
    "grammar": "反义疑问句（You are a mechanic, aren't you? / You cannot fix robots, can you?）；短问句（I have got a problem. — Have you? / I cannot find my mobile phone. — Can't you?）",
    "spell": "复合名词的重音",
    "cc": "Inventions and robotics 发明与机器人 · South Korean inventions",
    "lit": "Buddie has fun（科幻故事）",
    "sel": "情感发展 · 数字素养",
    "m1": "",
    "m2": "Prepare for a job interview",
    "exam": "A2 Reading and Writing",
    "words": [
     {
      "w": "engineer",
      "zh": "工程师，设计师",
      "e": "🛠️",
      "ipa": "/ˈɛnʤəˈnɪr/",
      "pu": 1,
      "pos": "n",
      "dec": "engine（引擎）+ -er（人）：造引擎的人 = 工程师"
     },
     {
      "w": "manager",
      "zh": "经理",
      "e": "👔",
      "ipa": "/ˈmænɪdʒər/",
      "pu": 1,
      "pos": "n",
      "dec": "manage 管理 + er 人：经理。"
     },
     {
      "w": "businessman",
      "zh": "商人，生意人",
      "e": "💼",
      "ipa": "/ˈbɪznəsmən/",
      "pu": 1,
      "pos": "n",
      "dec": "business 生意 + man 男人：商人。"
     },
     {
      "w": "businesswoman",
      "zh": "女商人，女实业家，女企业家",
      "e": "💼",
      "ipa": "/ˈbɪznəˌswʊmən/",
      "pu": 1,
      "pos": "n",
      "dec": "business 生意 + woman 女人：女商人。"
     },
     {
      "w": "mechanic",
      "zh": "机械工，机修工",
      "e": "🔩",
      "ipa": "/məˈkænɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "mechanic 来自希腊语 mēkhanē（机器）——mechanic 就是「管机器的人」"
     },
     {
      "w": "police officer",
      "zh": "警察，警官，警员",
      "e": "👮",
      "ipa": "/pəˈlis ˈɑfɪsər/",
      "pu": 1,
      "pos": "phrase",
      "dec": "police 警察 + officer 官员：警官。"
     },
     {
      "w": "firefighter",
      "zh": "消防队员",
      "e": "👨‍🚒",
      "ipa": "/ˈfaɪrˌfaɪtər/",
      "pu": 1,
      "pos": "n",
      "dec": "fire（火）+ fighter（战士）：灭火的战士 = 消防员"
     },
     {
      "w": "pilot",
      "zh": "飞行员",
      "e": "👨‍✈️",
      "ipa": "/ˈpaɪlət/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "uniform",
      "zh": "制服，校服",
      "e": "👕",
      "ipa": "/ˈjunəˌfɔrm/",
      "pu": 1,
      "pos": "n",
      "dec": "uni-（一）+ form（形）：一个形状 = 制服"
     },
     {
      "w": "factory",
      "zh": "工厂，制造厂",
      "e": "🏭",
      "ipa": "/ˈfæktəri/",
      "pu": 1,
      "pos": "n",
      "dec": "factory 来自拉丁 facere（做）——factory 就是「做的地方」"
     },
     {
      "w": "fire engine",
      "zh": "消防车，救火车",
      "e": "🚒",
      "ipa": "/ˈfaɪər ˈendʒɪn/",
      "pu": 1,
      "pos": "phrase",
      "dec": "fire 火 + engine 引擎车：消防车。"
     },
     {
      "w": "fire station",
      "zh": "消防站，消防局。",
      "e": "🚒",
      "ipa": "/ˈfaɪər ˈsteɪʃən/",
      "pu": 1,
      "pos": "phrase",
      "dec": "fire 火 + station 车站：消防站。"
     },
     {
      "w": "office",
      "zh": "办公室",
      "e": "🏢",
      "ipa": "/ˈɔfəs/",
      "pu": 1,
      "pos": "n",
      "dec": "office 来自拉丁 opus（工作）+ facere（做）：「做工作」的地方"
     },
     {
      "w": "meeting",
      "zh": "会议，集会",
      "e": "🤝",
      "ipa": "/ˈmitɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "meet 见面 + ing：大家见面开会。"
     },
     {
      "w": "news",
      "zh": "新闻",
      "e": "📰",
      "ipa": "/nuz/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "newspaper",
      "zh": "报纸，报",
      "e": "📰",
      "ipa": "/ˈnuzˌpeɪpər/",
      "pu": 1,
      "pos": "n",
      "dec": "news 新闻 + paper 纸：印新闻的纸。"
     },
     {
      "w": "police station",
      "zh": "警察局，派出所，公安局",
      "e": "🚓",
      "ipa": "/pəˈlis ˈsteɪʃən/",
      "pu": 1,
      "pos": "phrase",
      "dec": "police 警察 + station 站：警察局。"
     }
    ],
    "sentences": [
     {
      "en": "She is kind to everyone.",
      "zh": "她对每个人都友善。"
     },
     {
      "en": "He never gives up.",
      "zh": "他从不放弃。"
     },
     {
      "en": "A friend who is honest is a real friend.",
      "zh": "诚实的朋友才是真朋友。"
     }
    ]
   },
   {
    "id": "pu4-r2",
    "mod": 0,
    "title": "Review 4-6",
    "zh": "复习 4-6 单元",
    "page": 0,
    "vocab": "",
    "grammar": "复习：过去进行时、since/for、will/won't、so/because、反义疑问句",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "exam": "",
    "words": [
     {
      "w": "spring",
      "zh": "春天",
      "e": "🌼",
      "reuse": true,
      "pos": "n",
      "pu": 1,
      "ipa": "/sprɪŋ/"
     },
     {
      "w": "summer",
      "zh": "夏天",
      "e": "🌞",
      "reuse": true,
      "pos": "n",
      "pu": 1,
      "ipa": "/ˈsʌmər/"
     },
     {
      "w": "autumn",
      "zh": "秋天",
      "e": "🍁",
      "reuse": true,
      "pos": "n",
      "pu": 1,
      "ipa": "/ˈɔtəm/"
     },
     {
      "w": "season",
      "zh": "季节",
      "e": "🔄",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈsizən/",
      "pu": 1
     },
     {
      "w": "storm",
      "zh": "暴风雨",
      "e": "⛈️",
      "reuse": true,
      "pos": "n",
      "pu": 1,
      "ipa": "/stɔrm/"
     },
     {
      "w": "temperature",
      "zh": "温度",
      "e": "",
      "reuse": true,
      "pos": "n",
      "dec": "temperature 来自 temper（调和）——冷热调和出来的温度；量体温说 take your temperature。",
      "ipa": "/ˈtemprətʃər/",
      "pu": 1
     },
     {
      "w": "raincoat",
      "zh": "雨衣",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈreɪnkoʊt/",
      "pu": 1
     },
     {
      "w": "umbrella",
      "zh": "雨伞",
      "e": "☂️",
      "reuse": true,
      "pos": "n",
      "ipa": "/əmˈbrelə/",
      "pu": 1
     },
     {
      "w": "wash",
      "zh": "洗",
      "e": "🚿",
      "reuse": true,
      "pos": "v",
      "ipa": "/wɑʃ/",
      "pu": 1
     },
     {
      "w": "cook",
      "zh": "厨师",
      "e": "👩‍🍳",
      "reuse": true,
      "pos": "n",
      "ipa": "/kʊk/",
      "pu": 1
     },
     {
      "w": "kitchen",
      "zh": "厨房",
      "e": "🍳",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈkɪtʃən/",
      "pu": 1
     },
     {
      "w": "clock",
      "zh": "钟",
      "e": "🕰️",
      "reuse": true,
      "pos": "n",
      "ipa": "/klɑk/",
      "pu": 1
     },
     {
      "w": "kind",
      "zh": "善良的",
      "e": "💞",
      "reuse": true,
      "pos": "adj",
      "ipa": "/kaɪnd/",
      "pu": 1
     },
     {
      "w": "honest",
      "zh": "诚实的",
      "e": "🤞",
      "reuse": true,
      "pos": "adj",
      "ipa": "/ˈɑnəst/",
      "pu": 1
     }
    ]
   },
   {
    "id": "pu4-u7",
    "mod": 7,
    "title": "Then and now",
    "zh": "过去与现在",
    "page": 82,
    "vocab": "家中物品 · 描写物品的形容词",
    "grammar": "过去分词 seen/found/driven/ridden/taken/broken/gone/left/tried/forgotten/put/stood/fallen/cut；be used for/to（They were used to bury the Egyptian kings. / They are used for teaching people about the Ancient Egyptians.）",
    "spell": "j 的拼法",
    "cc": "Time machines 物品的演化 · The pyramids of Ancient Egypt",
    "lit": "The boy king（历史小说）",
    "sel": "社会责任",
    "m1": "",
    "m2": "Make a poster about a household object",
    "exam": "A2 Reading and Writing",
    "words": [
     {
      "w": "brush",
      "zh": "画笔",
      "e": "🖌️",
      "ipa": "/brʌʃ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "comb",
      "zh": "梳子",
      "e": "💇",
      "ipa": "/koʊm/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "fridge",
      "zh": "冰箱",
      "e": "",
      "ipa": "/frɪdʒ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "gate",
      "zh": "大门",
      "e": "🚪",
      "ipa": "/ɡeɪt/",
      "pu": 1,
      "pos": "n",
      "dec": "gate 大门；在机场里就是“登机口”。"
     },
     {
      "w": "key",
      "zh": "钥匙",
      "e": "🔑",
      "ipa": "/ki/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "oven",
      "zh": "烤炉，烤箱",
      "e": "🔥",
      "ipa": "/ˈəvən/",
      "pu": 1,
      "pos": "n",
      "dec": "oven 烤箱：bake 烘焙用的箱子。"
     },
     {
      "w": "shampoo",
      "zh": "洗发剂，香波",
      "e": "🧴",
      "ipa": "/ʃæˈmpu/",
      "pu": 1,
      "pos": "n",
      "dec": "shampoo 洗发水：sh 像“洗”的声音。"
     },
     {
      "w": "shelf",
      "zh": "搁板，架子",
      "e": "📚",
      "ipa": "/ʃɛlf/",
      "pu": 1,
      "pos": "n",
      "dec": "shelf 架子：复数 shelves，f 变 v；bookshelf 书架"
     },
     {
      "w": "soap",
      "zh": "香皂",
      "e": "🧼",
      "ipa": "/soʊp/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "telephone",
      "zh": "电话",
      "e": "☎️",
      "ipa": "/ˈtelɪˌfoʊn/",
      "pu": 1,
      "pos": "n",
      "dec": "tele 远 + phone 声音：让远处的声音传过来 = 电话。"
     },
     {
      "w": "toilet",
      "zh": "马桶；厕所",
      "e": "🚽",
      "ipa": "/ˈtɔɪlət/",
      "pu": 1,
      "pos": "n",
      "dec": "toilet 厕所——go to the toilet 去洗手间。"
     },
     {
      "w": "broken",
      "zh": "损坏的，破碎的",
      "e": "💔",
      "ipa": "/ˈbroʊkən/",
      "pu": 1,
      "pos": "adj",
      "dec": "break（打破）的过去分词——破损的：a broken lamp 坏灯"
     },
     {
      "w": "cheap",
      "zh": "便宜的",
      "e": "",
      "ipa": "/tʃip/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "empty",
      "zh": "空的",
      "e": "🫙",
      "ipa": "/ˈɛmpti/",
      "pu": 1,
      "pos": "adj",
      "dec": "empty 空的：和 full 满的正好相反。"
     },
     {
      "w": "expensive",
      "zh": "昂贵的",
      "e": "💎",
      "ipa": "/ɪkˈspensɪv/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "full",
      "zh": "饱的",
      "e": "",
      "ipa": "/fʊl/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "sink",
      "zh": "水槽",
      "e": "🚰",
      "ipa": "/sɪŋk/",
      "pu": 1,
      "pos": "n",
      "dec": "sink 水槽：厨房洗东西的水池；也指“下沉”。"
     },
     {
      "w": "ceiling",
      "zh": "天花板，吊顶",
      "e": "🏠",
      "ipa": "/ˈsilɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "ceiling 天花板：ceil 音近“顶”，头顶上面。"
     },
     {
      "w": "microwave",
      "zh": "微波炉",
      "e": "📡",
      "ipa": "/ˈmaɪkroʊˌweɪv/",
      "pu": 1,
      "pos": "n",
      "dec": "micro 微小 + wave 波：用微波加热的炉子。"
     },
     {
      "w": "towel",
      "zh": "毛巾",
      "e": "",
      "ipa": "/ˈtaʊəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "blanket",
      "zh": "毯子，毛毯",
      "e": "🛏️",
      "ipa": "/ˈblæŋkɪt/",
      "pu": 1,
      "pos": "n",
      "dec": "blanket 毯子：blank 空白 + et——一大块盖着的东西。"
     },
     {
      "w": "floor",
      "zh": "地板",
      "e": "",
      "ipa": "/flɔr/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "pillow",
      "zh": "枕头",
      "e": "🛌",
      "ipa": "/ˈpɪloʊ/",
      "pu": 1,
      "pos": "n",
      "dec": "pillow 枕头：睡觉时垫头的软软的东西。"
     },
     {
      "w": "toothbrush",
      "zh": "牙刷",
      "e": "🪥",
      "ipa": "/ˈtuθbrʌʃ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "toothpaste",
      "zh": "牙膏",
      "e": "🪥",
      "ipa": "/ˈtuθˌpeɪst/",
      "pu": 1,
      "pos": "n",
      "dec": "tooth 牙齿 + paste 膏：挤在牙刷上的膏就是牙膏。"
     },
     {
      "w": "mirror",
      "zh": "镜子",
      "e": "🪞",
      "ipa": "/ˈmɪrər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bedroom",
      "zh": "卧室",
      "e": "🛌",
      "ipa": "/ˈbedrum/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "roof",
      "zh": "屋顶，车顶",
      "e": "🏠",
      "ipa": "/ruf/",
      "pu": 1,
      "pos": "n",
      "dec": "roof 屋顶：房子最上面盖着的那一层，复数 roofs。"
     }
    ],
    "sentences": [
     {
      "en": "This T-shirt is too expensive.",
      "zh": "这件 T 恤太贵了。"
     },
     {
      "en": "How much is this hat?",
      "zh": "这顶帽子多少钱？"
     },
     {
      "en": "I pay with my pocket money.",
      "zh": "我用零花钱付。"
     }
    ]
   },
   {
    "id": "pu4-u8",
    "mod": 8,
    "title": "Space travel",
    "zh": "太空旅行",
    "page": 94,
    "vocab": "太空 · 冒险词汇",
    "grammar": "will 和 going to（We are going to have a special visitor. / Some people think we will live on Mars.）；过去时态总复习",
    "spell": "s + 辅音连缀",
    "cc": "Preparing for Mars 火星探索 · The International Space Station",
    "lit": "My space blog（博客）",
    "sel": "想象替代未来",
    "m1": "",
    "m2": "Write a space mission report",
    "exam": "A2 Reading and Writing",
    "words": [
     {
      "w": "spaceship",
      "zh": "宇宙飞船",
      "e": "🚀",
      "ipa": "/ˈspeɪsˌʃɪp/",
      "pu": 1,
      "pos": "n",
      "dec": "space（太空）+ ship（船）——太空里的船 = 宇宙飞船"
     },
     {
      "w": "telescope",
      "zh": "望远镜",
      "e": "🔭",
      "ipa": "/ˈtɛləˌskoʊp/",
      "pu": 1,
      "pos": "n",
      "dec": "tele（远）+ scope（看）——看远处的镜 = 望远镜"
     },
     {
      "w": "deep",
      "zh": "深的",
      "e": "",
      "ipa": "/dip/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "turn on",
      "zh": "打开",
      "e": "🔘",
      "ipa": "/ˈtɜn ˈɔn/",
      "pu": 1,
      "pos": "phrase",
      "dec": "turn 转 + on 开：转到开 = 打开。"
     },
     {
      "w": "rocket",
      "zh": "火箭",
      "e": "🚀",
      "ipa": "/ˈrɑkɪt/",
      "pu": 1,
      "pos": "n",
      "dec": "rocket 火箭：发射时“嗖”地往上冲。"
     },
     {
      "w": "enter",
      "zh": "进入",
      "e": "🚪",
      "ipa": "/ˈentər/",
      "pu": 1,
      "pos": "v",
      "dec": "enter 进入：entrance 入口就是 enter 加 ance。"
     },
     {
      "w": "engine",
      "zh": "发动机，引擎",
      "e": "⚙️",
      "ipa": "/ˈendʒɪn/",
      "pu": 1,
      "pos": "n",
      "dec": "engine 引擎：让机器动起来的心脏。"
     },
     {
      "w": "enormous",
      "zh": "巨大的，极大的",
      "e": "🐘",
      "ipa": "/ɪˈnɔrməs/",
      "pu": 1,
      "pos": "adj",
      "dec": "e + norm 标准 + ous：超出标准的大 = 巨大的。"
     },
     {
      "w": "planet",
      "zh": "行星",
      "e": "🪐",
      "ipa": "/ˈplænət/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "land",
      "zh": "陆地",
      "e": "",
      "ipa": "/lænd/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "follow",
      "zh": "跟随",
      "e": "",
      "ipa": "/ˈfɑloʊ/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "astronaut",
      "zh": "宇航员，太空人",
      "e": "👨‍🚀",
      "ipa": "/ˈæstrəˌnɑt/",
      "pu": 1,
      "pos": "n",
      "dec": "astro-（星）+ naut（航海者）：星球航海者 = 宇航员"
     },
     {
      "w": "space",
      "zh": "太空",
      "e": "🌌",
      "ipa": "/speɪs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "stay",
      "zh": "停留",
      "e": "⏸️",
      "ipa": "/steɪ/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "turn off",
      "zh": "关闭，关掉",
      "e": "⚫",
      "ipa": "/ˈtɜn ˈɔf/",
      "pu": 1,
      "pos": "phrase",
      "dec": "turn 转 + off 关：转到关 = 关掉。"
     },
     {
      "w": "touch",
      "zh": "触摸，碰",
      "e": "🖐️",
      "ipa": "/təʧ/",
      "pu": 1,
      "pos": "v",
      "dec": "touch 摸：ou 发 /ʌ/；keep in touch 保持联系"
     },
     {
      "w": "exit",
      "zh": "出口，通道，太平门",
      "e": "🚪",
      "ipa": "/ˈeɡzɪt/",
      "pu": 1,
      "pos": "n",
      "dec": "exit 出口：ex 出去 + it 走。"
     },
     {
      "w": "entrance",
      "zh": "入口，进口",
      "e": "🚪",
      "ipa": "/ˈentrəns/",
      "pu": 1,
      "pos": "n",
      "dec": "entr 进入 + ance：入口。"
     },
     {
      "w": "save",
      "zh": "拯救",
      "e": "🦸",
      "ipa": "/seɪv/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "frightening",
      "zh": "可怕的，骇人的",
      "e": "😱",
      "ipa": "/ˈfraɪʔnɪŋ/",
      "pu": 1,
      "pos": "adj",
      "dec": "frighten 吓唬 + ing：让人害怕的。"
     },
     {
      "w": "the Milky Way",
      "zh": "银河",
      "e": "🌌",
      "ipa": "/ðə ˈmɪlki ˈweɪ/",
      "pu": 1,
      "pos": "phrase",
      "dec": "the + Milky + Way = 银河。"
     }
    ],
    "sentences": [
     {
      "en": "We are going to the beach by car.",
      "zh": "我们打算开车去海滩。"
     },
     {
      "en": "Don't forget your suitcase!",
      "zh": "别忘了你的行李箱！"
     },
     {
      "en": "I can't wait to see the sea!",
      "zh": "我等不及要看大海了！"
     }
    ]
   },
   {
    "id": "pu4-u9",
    "mod": 9,
    "title": "Great bakers",
    "zh": "烘焙大师",
    "page": 106,
    "vocab": "三餐与零食 · 烹饪",
    "grammar": "It smells/tastes/looks/feels/sounds like …（It felt like dry grass. / It smelt like carrot cake.）；make somebody + adjective（The smell is making me hungry.）",
    "spell": "sh 的拼法",
    "cc": "How chocolate is made 巧克力生产 · Traditional food in the UK",
    "lit": "The gingerbread girl's adventure（童话改编）",
    "sel": "情感发展 · 欣赏文化多样性",
    "m1": "",
    "m2": "Invent a new recipe",
    "exam": "A2 Reading and Writing",
    "words": [
     {
      "w": "delicious",
      "zh": "美味的",
      "e": "😋",
      "ipa": "/dɪˈlɪʃəs/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "fork",
      "zh": "叉子",
      "e": "🍴",
      "ipa": "/fɔrk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "knife",
      "zh": "刀",
      "e": "🔪",
      "ipa": "/naɪf/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "olives",
      "zh": "橄榄",
      "e": "🫒",
      "ipa": "/ˈɑlɪvz/",
      "pu": 1,
      "pos": "n",
      "dec": "olive 橄榄 + s：一串橄榄。"
     },
     {
      "w": "pepper",
      "zh": "辣椒",
      "e": "🌶️",
      "ipa": "/ˈpepər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "piece",
      "zh": "块，张，片，段",
      "e": "🧩",
      "ipa": "/pis/",
      "pu": 1,
      "pos": "n",
      "dec": "piece 一块、一片：a piece of cake 一块蛋糕。"
     },
     {
      "w": "pizza",
      "zh": "比萨饼，披萨",
      "e": "🍕",
      "ipa": "/ˈpitsə/",
      "pu": 1,
      "pos": "n",
      "dec": "pizza 来自意大利语（派/饼）——这个词跟着意大利美食走遍世界"
     },
     {
      "w": "salt",
      "zh": "盐，食盐",
      "e": "🧂",
      "ipa": "/sɔlt/",
      "pu": 1,
      "pos": "n",
      "dec": "salt 盐：咸咸的白色颗粒。"
     },
     {
      "w": "snacks",
      "zh": "零食，小吃，零嘴",
      "e": "🍿",
      "ipa": "/snæks/",
      "pu": 1,
      "pos": "n",
      "dec": "snack 零食 + s：正餐之间吃的小东西。"
     },
     {
      "w": "spoon",
      "zh": "勺子",
      "e": "🥄",
      "ipa": "/spun/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "bake",
      "zh": "烘烤，烤",
      "e": "🍞",
      "ipa": "/beɪk/",
      "pu": 1,
      "pos": "v",
      "dec": "bake 烘烤：在烤箱里把面糊变成面包。"
     },
     {
      "w": "biscuit",
      "zh": "饼干",
      "e": "🍪",
      "ipa": "/ˈbɪskɪt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "butter",
      "zh": "黄油，牛油",
      "e": "🧈",
      "ipa": "/ˈbətər/",
      "pu": 1,
      "pos": "n",
      "dec": "butter 黄油——来自希腊语「牛酪」"
     },
     {
      "w": "cooker",
      "zh": "炊具，锅，厨灶",
      "e": "🍳",
      "ipa": "/ˈkʊkər/",
      "pu": 1,
      "pos": "n",
      "dec": "cook 做饭 + er 器具：做饭用的炉具（cook 是厨师，cooker 是厨具）。"
     },
     {
      "w": "egg",
      "zh": "鸡蛋",
      "e": "🥚",
      "ipa": "/eɡ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "flour",
      "zh": "面粉，粉",
      "e": "🌾",
      "ipa": "/flaʊr/",
      "pu": 1,
      "pos": "n",
      "dec": "flour 和 flower 是亲兄弟——flour（面粉）原是「花朵的精华」"
     },
     {
      "w": "honey",
      "zh": "蜂蜜",
      "e": "🍯",
      "ipa": "/ˈhəni/",
      "pu": 1,
      "pos": "n",
      "dec": "honey 来自古英语 hunig（蜂蜜）"
     },
     {
      "w": "jam",
      "zh": "果酱",
      "e": "🍓",
      "ipa": "/ʤæm/",
      "pu": 1,
      "pos": "n",
      "dec": "jam 果酱；也指交通堵塞——都“挤成一团”。"
     },
     {
      "w": "sugar",
      "zh": "食糖",
      "e": "🍬",
      "ipa": "/ˈʃʊgər/",
      "pu": 1,
      "pos": "n",
      "dec": "sugar 糖——来自梵语 śarkarā（糖块），经阿拉伯语、拉丁语传入英语"
     },
     {
      "w": "wash up",
      "zh": "洗碗，清洗餐具",
      "e": "🧼",
      "ipa": "/ˈwɑʃ ˈʌp/",
      "pu": 1,
      "pos": "phrase",
      "dec": "wash 洗 + up 完：饭后把碗洗一洗 = 洗碗。"
     }
    ],
    "sentences": [
     {
      "en": "There is a concert on TV tonight.",
      "zh": "今晚电视上有音乐会。"
     },
     {
      "en": "I painted a picture of my family.",
      "zh": "我画了一张全家福。"
     },
     {
      "en": "Music makes me happy.",
      "zh": "音乐让我开心。"
     }
    ]
   },
   {
    "id": "pu4-r3",
    "mod": 0,
    "title": "Review 7-9",
    "zh": "复习 7-9 单元",
    "page": 0,
    "vocab": "",
    "grammar": "复习：过去分词、be used for/to、will 和 going to、感官动词 like",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "exam": "",
    "words": [
     {
      "w": "money",
      "zh": "钱",
      "e": "💰",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈmʌni/",
      "pu": 1
     },
     {
      "w": "price",
      "zh": "价格",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/praɪs/",
      "pu": 1
     },
     {
      "w": "expensive",
      "zh": "昂贵的",
      "e": "💎",
      "reuse": true,
      "pos": "adj",
      "pu": 1,
      "ipa": "/ɪkˈspensɪv/"
     },
     {
      "w": "market",
      "zh": "市场",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈmɑrkət/",
      "pu": 1
     },
     {
      "w": "size",
      "zh": "尺码",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/saɪz/",
      "pu": 1
     },
     {
      "w": "travel",
      "zh": "旅行",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈtrævəl/",
      "pu": 1
     },
     {
      "w": "ticket",
      "zh": "票",
      "e": "🎫",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈtɪkɪt/",
      "pu": 1
     },
     {
      "w": "beach",
      "zh": "海滩",
      "e": "🏖️",
      "reuse": true,
      "pos": "n",
      "ipa": "/bitʃ/",
      "pu": 1
     },
     {
      "w": "photo",
      "zh": "照片",
      "e": "📷",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈfoʊtoʊ/",
      "pu": 1
     },
     {
      "w": "TV",
      "zh": "电视",
      "e": "📺",
      "reuse": true,
      "pos": "n",
      "dec": "television 的缩写——电视",
      "ipa": "/ˌtiˈvi/",
      "pu": 1
     },
     {
      "w": "phone",
      "zh": "电话",
      "e": "📱",
      "reuse": true,
      "pos": "n",
      "ipa": "/foʊn/",
      "pu": 1
     },
     {
      "w": "piano",
      "zh": "钢琴",
      "e": "🎹",
      "reuse": true,
      "pos": "n",
      "ipa": "/piˈænoʊ/",
      "pu": 1
     },
     {
      "w": "concert",
      "zh": "音乐会",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈkɑnsərt/",
      "pu": 1
     },
     {
      "w": "cartoon",
      "zh": "动画片",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/kɑrˈtun/",
      "pu": 1
     }
    ]
   }
  ]
 },
 {
  "id": "pu5",
  "name": "Power Up 5",
  "exam": "A2 Key for Schools",
  "title": "剑桥 Power Up 5（A2 Key for Schools 备考）",
  "units": [
   {
    "id": "pu5-u1",
    "mod": 1,
    "title": "In style",
    "zh": "时尚风格",
    "page": 4,
    "vocab": "衣服 · 衣服部件",
    "grammar": "比较级形容词、副词与 as … as（The blue jacket is more expensive than the grey jacket, but it fits better. / It is not as heavy as the grey jacket.）；一般现在时表将来（What time does the fashion show start tomorrow?）",
    "spell": "复数 s 的发音",
    "cc": "Clothes throughout history 服饰的过去、现在与未来",
    "lit": "King Canute's day on the beach（面对挫折的故事）",
    "sel": "情感发展 · 探索解决方案",
    "m1": "",
    "m2": "Plan a fashion show",
    "exam": "A2 Key for Schools: Reading and Writing Part 1 / Listening Part 1",
    "words": [
     {
      "w": "swimming costume",
      "zh": "泳衣",
      "e": "🩱",
      "ipa": "/ˈswɪmɪŋ ˈkɔstum/",
      "pu": 1,
      "pos": "phrase",
      "dec": "swimming + costume（服装，装束） = 泳衣。"
     },
     {
      "w": "jumper",
      "zh": "套头毛衣",
      "e": "🧥",
      "ipa": "/ˈdʒʌmpər/",
      "pu": 1,
      "pos": "n",
      "dec": "jumper 套头毛衣：英式英语；jumper 还有“跳跃者”的意思，看句子判断。"
     },
     {
      "w": "blouse",
      "zh": "女式衬衫",
      "e": "👚",
      "ipa": "/blaʊz/",
      "pu": 1,
      "pos": "n",
      "dec": "blouse 女式衬衫：blo 像衣服鼓鼓的样子。"
     },
     {
      "w": "jewellery",
      "zh": "珠宝，首饰",
      "e": "💍",
      "ipa": "/ˈdʒuəlri/",
      "pu": 1,
      "pos": "n",
      "dec": "jewel 宝石 + lery：宝石做的装饰品就是首饰。"
     },
     {
      "w": "raincoat",
      "zh": "雨衣",
      "e": "",
      "ipa": "/ˈreɪnkoʊt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "trainers",
      "zh": "运动鞋",
      "e": "👟",
      "ipa": "/ˈtreɪnərz/",
      "pu": 1,
      "pos": "n",
      "dec": "train 训练 + ers：训练时穿的鞋。"
     },
     {
      "w": "tracksuit",
      "zh": "运动服，运动套装",
      "e": "🥼",
      "ipa": "/ˈtræksut/",
      "pu": 1,
      "pos": "n",
      "dec": "track 跑道 + suit 套装：运动套装。"
     },
     {
      "w": "suit",
      "zh": "西装",
      "e": "�西装",
      "ipa": "/sut/",
      "pu": 1,
      "pos": "n",
      "dec": "suit 套装：suit 还有“适合”的意思，合身的衣服。"
     },
     {
      "w": "tie",
      "zh": "领带",
      "e": "👔",
      "ipa": "/taɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "tie 系、打结：系在脖子上的领带也叫 tie。"
     },
     {
      "w": "tights",
      "zh": "紧身裤袜",
      "e": "🦵",
      "ipa": "/taɪts/",
      "pu": 1,
      "pos": "n",
      "dec": "tight 紧的 + s：紧身裤袜。"
     },
     {
      "w": "handbag",
      "zh": "手提包",
      "e": "👜",
      "ipa": "/ˈhændbæɡ/",
      "pu": 1,
      "pos": "n",
      "dec": "hand 手 + bag 包：手里拎的小包。"
     },
     {
      "w": "earrings",
      "zh": "耳环，耳饰",
      "e": "👂",
      "ipa": "/ˈɪrɪŋz/",
      "pu": 1,
      "pos": "n",
      "dec": "ear 耳朵 + rings 环：耳环。"
     },
     {
      "w": "cotton",
      "zh": "棉，棉花",
      "e": "☁️",
      "ipa": "/ˈkɑtən/",
      "pu": 1,
      "pos": "n",
      "dec": "cotton 来自阿拉伯语 qutn（棉花）"
     },
     {
      "w": "leather",
      "zh": "皮，皮革",
      "e": "🧤",
      "ipa": "/ˈlɛðər/",
      "pu": 1,
      "pos": "n",
      "dec": "leather 来自古英语 leðer（皮革）"
     },
     {
      "w": "collar",
      "zh": "衣领，领口",
      "e": "👕",
      "ipa": "/ˈkɑlər/",
      "pu": 1,
      "pos": "n",
      "dec": "collar 衣领：和 colour 颜色长得像，别混。"
     },
     {
      "w": "silk",
      "zh": "丝绸，丝线",
      "e": "🧣",
      "ipa": "/sɪlk/",
      "pu": 1,
      "pos": "n",
      "dec": "silk 来自拉丁 sericum（丝）——丝绸是中国传出去的"
     },
     {
      "w": "buttons",
      "zh": "纽扣",
      "e": "🔘",
      "ipa": "/bʌʔnz/",
      "pu": 1,
      "pos": "n",
      "dec": "button 纽扣：衬衫上圆圆的小扣子；也指按钮。"
     },
     {
      "w": "pattern",
      "zh": "花纹",
      "e": "🧵",
      "ipa": "/ˈpætərn/",
      "pu": 1,
      "pos": "n",
      "dec": "pattern 图案：布料上一遍遍重复的花纹。"
     },
     {
      "w": "size",
      "zh": "尺码",
      "e": "",
      "ipa": "/saɪz/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sleeves",
      "zh": "袖子，衣袖",
      "e": "👕",
      "ipa": "/slivz/",
      "pu": 1,
      "pos": "n",
      "dec": "sleeve 袖子 + s：两只袖子。"
     },
     {
      "w": "label",
      "zh": "标签，标牌",
      "e": "🏷️",
      "ipa": "/ˈleɪbəl/",
      "pu": 1,
      "pos": "n",
      "dec": "label 标签：贴在衣服上写尺码和牌子的纸片。"
     },
     {
      "w": "chain",
      "zh": "链，链条",
      "e": "⛓️",
      "ipa": "/ʧeɪn/",
      "pu": 1,
      "pos": "n",
      "dec": "chain 来自拉丁 catena（链）"
     }
    ],
    "sentences": [
     {
      "en": "We must protect the earth.",
      "zh": "我们必须保护地球。"
     },
     {
      "en": "Don't throw rubbish in the sea.",
      "zh": "不要往海里扔垃圾。"
     },
     {
      "en": "Recycling saves energy.",
      "zh": "回收利用节约能源。"
     }
    ]
   },
   {
    "id": "pu5-u2",
    "mod": 2,
    "title": "Future technology",
    "zh": "未来科技",
    "page": 16,
    "vocab": "科技 · 使用电脑的动词",
    "grammar": "第一条件句（If something breaks, a robot will fix it.）；零条件句（If you press this button, it turns on.）",
    "spell": "双音节词的音节重音",
    "cc": "How to make an app 什么是应用、怎么做一个",
    "lit": "The Tech Times（关于嫉妒的报纸文章）",
    "sel": "创意思维 · 沟通",
    "m1": "",
    "m2": "Invent a piece of technology for a home of the future",
    "exam": "A2 Key for Schools: Speaking Part 1 / Reading and Writing Part 2",
    "words": [
     {
      "w": "hardware",
      "zh": "硬件",
      "e": "🔩",
      "ipa": "/ˈhɑrdwer/",
      "pu": 1,
      "pos": "n",
      "dec": "hard 硬 + ware 器具：电脑的硬件。"
     },
     {
      "w": "software",
      "zh": "软件",
      "e": "💾",
      "ipa": "/ˈsɔftwer/",
      "pu": 1,
      "pos": "n",
      "dec": "soft 软 + ware 器具：电脑的软件。"
     },
     {
      "w": "mouse",
      "zh": "鼠标",
      "e": "🐭",
      "ipa": "/maʊs/",
      "pu": 1,
      "pos": "n",
      "dec": "mouse 老鼠（复数 mice）；电脑上的“鼠标”也叫 mouse——拖着一条长尾巴。"
     },
     {
      "w": "keyboard",
      "zh": "键盘",
      "e": "⌨️",
      "ipa": "/ˈkiˌbɔrd/",
      "pu": 1,
      "pos": "n",
      "dec": "key 键 + board 板：键盘。"
     },
     {
      "w": "mobile phone",
      "zh": "移动电话，即手机",
      "e": "📱",
      "ipa": "/ˈmoʊbəl ˈfoʊn/",
      "pu": 1,
      "pos": "phrase",
      "dec": "mobile + phone（电话） = 移动电话，即手机。"
     },
     {
      "w": "program",
      "zh": "程序",
      "e": "🎙️",
      "ipa": "/ˈproʊɡræm/",
      "pu": 1,
      "pos": "n",
      "dec": "program = pro-（前）+ gram（写）——事先写好的一串指令：节目、程序（电脑软件）。"
     },
     {
      "w": "click",
      "zh": "点击",
      "e": "🖱️",
      "ipa": "/klɪk/",
      "pu": 1,
      "pos": "v",
      "dec": "click 点击：鼠标“咔哒”一声。"
     },
     {
      "w": "email",
      "zh": "电子邮件",
      "e": "📧",
      "ipa": "/iˈmeɪl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "download",
      "zh": "下载",
      "e": "⬇️",
      "ipa": "/ˈdaʊnˌloʊd/",
      "pu": 1,
      "pos": "v",
      "dec": "down（下）+ load（载）：下载"
     },
     {
      "w": "chat",
      "zh": "闲聊，聊天",
      "e": "💬",
      "ipa": "/tʃæt/",
      "pu": 1,
      "pos": "v",
      "dec": "chat 闲聊：chat show 是访谈节目。"
     },
     {
      "w": "text",
      "zh": "发短信",
      "e": "",
      "ipa": "/tekst/",
      "pu": 1,
      "pos": "v",
      "dec": "text 课文、正文；手机上的 text 是“发短信”：text me 给我发条短信。"
     },
     {
      "w": "upload",
      "zh": "上载，上传",
      "e": "⬆️",
      "ipa": "/ˈʌploʊd/",
      "pu": 1,
      "pos": "v",
      "dec": "up 上 + load 装载：把文件送上网。"
     },
     {
      "w": "install",
      "zh": "安装，设置",
      "e": "⚙️",
      "ipa": "/ɪˈnstɔl/",
      "pu": 1,
      "pos": "v",
      "dec": "install 安装：in 里 + stall 放——把程序放进电脑。"
     },
     {
      "w": "turn on",
      "zh": "打开",
      "e": "🔘",
      "ipa": "/ˈtɜn ˈɔn/",
      "pu": 1,
      "pos": "phrase",
      "dec": "turn 转 + on 开：转到开 = 打开。"
     },
     {
      "w": "turn off",
      "zh": "关闭，关掉",
      "e": "⚫",
      "ipa": "/ˈtɜn ˈɔf/",
      "pu": 1,
      "pos": "phrase",
      "dec": "turn 转 + off 关：转到关 = 关掉。"
     },
     {
      "w": "screen",
      "zh": "屏幕",
      "e": "🖥️",
      "ipa": "/skrin/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "laptop",
      "zh": "笔记本电脑",
      "e": "💻",
      "ipa": "/ˈlæptɑp/",
      "pu": 1,
      "pos": "n",
      "dec": "lap 膝盖 + top 上面：放在膝盖上的电脑 = 笔记本电脑。"
     },
     {
      "w": "printer",
      "zh": "打印机",
      "e": "🖨️",
      "ipa": "/ˈprɪntər/",
      "pu": 1,
      "pos": "n",
      "dec": "print（打印）+ -er（机器）：打印机"
     }
    ],
    "sentences": [
     {
      "en": "This box is heavy but small.",
      "zh": "这个盒子重但小。"
     },
     {
      "en": "It's made of wood.",
      "zh": "它是木头做的。"
     },
     {
      "en": "The bag is light and cheap.",
      "zh": "这个包又轻又便宜。"
     }
    ]
   },
   {
    "id": "pu5-u3",
    "mod": 3,
    "title": "Jim-nastics",
    "zh": "吉姆体操",
    "page": 28,
    "vocab": "运动 · 运动动作、人物与装备",
    "grammar": "一般现在时被动语态（The hosts are decided by the World Rugby Council.）；shall/could/should 提议（Shall we watch the wheelchair rugby? / I think we should ask Mum and Dad.）",
    "spell": "元音发音",
    "cc": "Practice makes perfect 运动员赛前怎么训练吃睡",
    "lit": "The Spartan Princess（关于坚持的漫画）",
    "sel": "创意思维",
    "m1": "",
    "m2": "Create a news report about a sporting event",
    "exam": "A2 Key for Schools: Listening Part 2 / Reading and Writing Part 5",
    "words": [
     {
      "w": "cricket",
      "zh": "板球",
      "e": "🦗",
      "ipa": "/ˈkrɪkɪt/",
      "pu": 1,
      "pos": "n",
      "dec": "cricket 来自法语 criquet（棍子）——板球就是「用棍子打的」"
     },
     {
      "w": "diving",
      "zh": "跳水，跳水运动",
      "e": "🤿",
      "ipa": "/ˈdaɪvɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "dive 跳水 + ing：跳水运动。"
     },
     {
      "w": "boxing",
      "zh": "拳击",
      "e": "🥊",
      "ipa": "/ˈbɑksɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "box（拳击）+ -ing：拳击运动"
     },
     {
      "w": "rugby",
      "zh": "英式橄榄球",
      "e": "🏉",
      "ipa": "/ˈrʌɡbi/",
      "pu": 1,
      "pos": "n",
      "dec": "rugby 橄榄球：来自英国 Rugby 学校。"
     },
     {
      "w": "athletics",
      "zh": "田径运动，田径",
      "e": "🏃",
      "ipa": "/æˈθletɪks/",
      "pu": 1,
      "pos": "n",
      "dec": "athlet 运动 + ics：田径运动。"
     },
     {
      "w": "cycling",
      "zh": "骑自行车",
      "e": "🚴",
      "ipa": "/ˈsaɪklɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "cycle（自行车）+ ing——骑自行车运动"
     },
     {
      "w": "golf",
      "zh": "高尔夫",
      "e": "⛳",
      "ipa": "/ɡɑlf/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "ice-hockey",
      "zh": "冰球，冰上曲棍球",
      "e": "🏒",
      "ipa": "/ˈaɪˈshɑki/",
      "pu": 1,
      "pos": "n",
      "dec": "ice 冰 + hockey 曲棍球：冰球。"
     },
     {
      "w": "water-skiing",
      "zh": "滑水运动",
      "e": "🚤",
      "ipa": "/ˈwɔtər-skiɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "water 水 + skiing 滑：滑水运动。"
     },
     {
      "w": "surfing",
      "zh": "冲浪运动",
      "e": "🏄",
      "ipa": "/ˈsərfɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "surf（冲浪）+ -ing：冲浪"
     },
     {
      "w": "gymnastics",
      "zh": "体操，体操训练",
      "e": "🤸",
      "ipa": "/dʒɪˈmnæstɪks/",
      "pu": 1,
      "pos": "n",
      "dec": "gymnast 体操运动员 + ics：体操。"
     },
     {
      "w": "coach",
      "zh": "教练",
      "e": "🥇",
      "ipa": "/koʊtʃ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "training",
      "zh": "训练，培训",
      "e": "🏋️",
      "ipa": "/ˈtreɪnɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "train 训练 + ing：训练。"
     },
     {
      "w": "court",
      "zh": "球场",
      "e": "🏟️",
      "ipa": "/kɔrt/",
      "pu": 1,
      "pos": "n",
      "dec": "court 球场：也指“法院”，看句子判断。"
     },
     {
      "w": "cyclist",
      "zh": "骑自行车的人",
      "e": "🚴",
      "ipa": "/ˈsaɪklɪst/",
      "pu": 1,
      "pos": "n",
      "dec": "cycl 骑 + ist 人：骑自行车的人。"
     },
     {
      "w": "helmet",
      "zh": "头盔，安全帽",
      "e": "🪖",
      "ipa": "/ˈhɛlmət/",
      "pu": 1,
      "pos": "n",
      "dec": "helmet 来自古英语 helm（盖住）——helm 就是「盖住头」的"
     },
     {
      "w": "surfboard",
      "zh": "冲浪板",
      "e": "🏄",
      "ipa": "/ˈsɜfbɔrd/",
      "pu": 1,
      "pos": "n",
      "dec": "surf 冲浪 + board 板：冲浪板。"
     },
     {
      "w": "goal",
      "zh": "球门；进球",
      "e": "",
      "ipa": "/ɡoʊl/",
      "pu": 1,
      "pos": "n",
      "dec": "goal 原是“终点线”：目标；球场上的 goal 是球门，score a goal 进一球。"
     },
     {
      "w": "hitting",
      "zh": "击中，击打或碰撞的动作",
      "e": "🏏",
      "ipa": "/ˈhɪtɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "hit 击打 + ting：击球这个动作。"
     },
     {
      "w": "net",
      "zh": "网，网状物",
      "e": "🥅",
      "ipa": "/nɛt/",
      "pu": 1,
      "pos": "n",
      "dec": "net 来自古英语 nett（网）"
     },
     {
      "w": "racket",
      "zh": "球拍",
      "e": "🎾",
      "ipa": "/ˈrækɪt/",
      "pu": 1,
      "pos": "n",
      "dec": "racket 球拍：打网球要用它。"
     },
     {
      "w": "track",
      "zh": "跑道",
      "e": "🏃",
      "ipa": "/træk/",
      "pu": 1,
      "pos": "n",
      "dec": "track 跑道：运动员绕着跑道跑。"
     }
    ],
    "sentences": [
     {
      "en": "How often do you exercise?",
      "zh": "你多久锻炼一次？"
     },
     {
      "en": "Stay healthy and strong.",
      "zh": "保持健康强壮。"
     },
     {
      "en": "Exercise makes your body strong.",
      "zh": "锻炼让身体强壮。"
     }
    ]
   },
   {
    "id": "pu5-r1",
    "mod": 0,
    "title": "Review 1-3",
    "zh": "复习 1-3 单元",
    "page": 0,
    "vocab": "",
    "grammar": "复习：as…as、一般现在时表将来、第一/零条件句、被动语态",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "exam": "",
    "words": [
     {
      "w": "earth",
      "zh": "地球",
      "e": "🌍",
      "reuse": true,
      "pos": "n",
      "ipa": "/ɜrθ/",
      "pu": 1
     },
     {
      "w": "space",
      "zh": "太空",
      "e": "🌌",
      "reuse": true,
      "pos": "n",
      "ipa": "/speɪs/",
      "pu": 1
     },
     {
      "w": "plant",
      "zh": "植物",
      "e": "🪴",
      "reuse": true,
      "pos": "n",
      "ipa": "/plænt/",
      "pu": 1
     },
     {
      "w": "air",
      "zh": "空气",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/er/",
      "pu": 1
     },
     {
      "w": "environment",
      "zh": "环境",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ɪnˈvaɪrənmənt/",
      "pu": 1
     },
     {
      "w": "pollution",
      "zh": "污染",
      "e": "🏭",
      "reuse": true,
      "pos": "n",
      "ipa": "/pəˈluʃən/",
      "pu": 1
     },
     {
      "w": "rubbish",
      "zh": "垃圾",
      "e": "🗑️",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈrʌbɪʃ/",
      "pu": 1
     },
     {
      "w": "recycle",
      "zh": "回收利用",
      "e": "♻️",
      "reuse": true,
      "pos": "v",
      "ipa": "/riˈsaɪkəl/",
      "pu": 1
     },
     {
      "w": "energy",
      "zh": "能源",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈenərdʒi/",
      "pu": 1
     },
     {
      "w": "shape",
      "zh": "形状",
      "e": "🔷",
      "reuse": true,
      "pos": "n",
      "ipa": "/ʃeɪp/",
      "pu": 1
     },
     {
      "w": "round",
      "zh": "圆的",
      "e": "",
      "reuse": true,
      "pos": "adj",
      "ipa": "/raʊnd/",
      "pu": 1
     },
     {
      "w": "heavy",
      "zh": "重的",
      "e": "🏋️",
      "reuse": true,
      "pos": "adj",
      "ipa": "/ˈhevi/",
      "pu": 1
     },
     {
      "w": "health",
      "zh": "健康",
      "e": "💚",
      "reuse": true,
      "pos": "n",
      "ipa": "/helθ/",
      "pu": 1
     },
     {
      "w": "exercise",
      "zh": "锻炼",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈeksərsaɪz/",
      "pu": 1
     }
    ]
   },
   {
    "id": "pu5-u4",
    "mod": 4,
    "title": "Stay well!",
    "zh": "保持健康",
    "page": 42,
    "vocab": "事故与疾病 · 健康与医药",
    "grammar": "现在完成时 + how long/for/since（How long has your arm been sore? / I have felt worried about it since yesterday.）；现在进行时表将来（I am seeing the doctor again.）",
    "spell": "句子重音",
    "cc": "Making lives better 科学如何改善生活",
    "lit": "The £20,000 adventure（关于情绪的故事）",
    "sel": "情感发展 · 学会学习",
    "m1": "",
    "m2": "Make a wellness diary",
    "exam": "A2 Key for Schools: Reading and Writing Part 4 / Listening Part 4",
    "words": [
     {
      "w": "patient",
      "zh": "耐心的",
      "e": "",
      "ipa": "/ˈpeɪʃənt/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "ankle",
      "zh": "脚踝，踝关节",
      "e": "🦶",
      "ipa": "/ˈæŋkəl/",
      "pu": 1,
      "pos": "n",
      "dec": "ankle 来自古英语 ancleow（踝）"
     },
     {
      "w": "heart",
      "zh": "心脏；心",
      "e": "💖",
      "ipa": "/hɑrt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "injury",
      "zh": "伤，损害",
      "e": "🩹",
      "ipa": "/ˈɪndʒəri/",
      "pu": 1,
      "pos": "n",
      "dec": "injure 伤害 + y：受伤。"
     },
     {
      "w": "painful",
      "zh": "疼痛的",
      "e": "😣",
      "ipa": "/ˈpeɪnfəl/",
      "pu": 1,
      "pos": "adj",
      "dec": "pain 疼痛 + ful：疼的。"
     },
     {
      "w": "appointment",
      "zh": "预约",
      "e": "📅",
      "ipa": "/əˈpɔɪntmənt/",
      "pu": 1,
      "pos": "n",
      "dec": "appoint 约定 + ment：预约。"
     },
     {
      "w": "bandage",
      "zh": "绷带",
      "e": "🩹",
      "ipa": "/ˈbændɪdʒ/",
      "pu": 1,
      "pos": "n",
      "dec": "band 绑 + age：绷带。"
     },
     {
      "w": "pills",
      "zh": "药丸",
      "e": "💊",
      "ipa": "/pɪlz/",
      "pu": 1,
      "pos": "n",
      "dec": "pill（药丸）+ s 表复数"
     },
     {
      "w": "prescription",
      "zh": "处方，药方",
      "e": "📋",
      "ipa": "/prɪˈskrɪpʃən/",
      "pu": 1,
      "pos": "n",
      "dec": "prescribe 开药方 + tion：处方。"
     },
     {
      "w": "operation",
      "zh": "手术",
      "e": "🏥",
      "ipa": "/ˌɑpəˈreɪʃən/",
      "pu": 1,
      "pos": "n",
      "dec": "operate 做手术 + ion：手术。"
     },
     {
      "w": "cough",
      "zh": "咳嗽",
      "e": "😷",
      "ipa": "/kɑf/",
      "pu": 1,
      "pos": "n",
      "dec": "cough 咳嗽——ou 咳嗽声 + gh"
     },
     {
      "w": "cold",
      "zh": "冷",
      "e": "🥶",
      "ipa": "/koʊld/",
      "pu": 1,
      "pos": "adj",
      "dec": "cold 冷（和 gel- 冻同源）；感冒也说 a cold：I have a cold. 我感冒了。"
     },
     {
      "w": "temperature",
      "zh": "温度",
      "e": "",
      "ipa": "/ˈtemprətʃər/",
      "pu": 1,
      "pos": "n",
      "dec": "temperature 来自 temper（调和）——冷热调和出来的温度；量体温说 take your temperature。"
     },
     {
      "w": "toothache",
      "zh": "牙痛，牙疼",
      "e": "🦷",
      "ipa": "/ˈtuːθeɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "tooth（牙）+ ache（痛）：牙痛"
     },
     {
      "w": "headache",
      "zh": "头疼",
      "e": "🤕",
      "ipa": "/ˈhedeɪk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "stomach-ache",
      "zh": "胃痛，肚子疼，腹痛",
      "e": "🤢",
      "ipa": "/ˈstʌməˈkeɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "stomach 胃 + ache 痛：胃疼。"
     },
     {
      "w": "sore throat",
      "zh": "喉咙痛，咽喉痛，嗓子疼",
      "e": "😷",
      "ipa": "/ˈsɔr ˈθroʊt/",
      "pu": 1,
      "pos": "phrase",
      "dec": "sore 疼的 + throat 喉咙：嗓子疼。"
     },
     {
      "w": "medicine",
      "zh": "药",
      "e": "💊",
      "ipa": "/ˈmedɪsɪn/",
      "pu": 1,
      "pos": "n"
     }
    ],
    "sentences": [
     {
      "en": "Go along this street, then turn right.",
      "zh": "沿这条街走，然后右转。"
     },
     {
      "en": "It's far from my home.",
      "zh": "离我家很远。"
     },
     {
      "en": "Is it near the park?",
      "zh": "在公园附近吗？"
     }
    ]
   },
   {
    "id": "pu5-u5",
    "mod": 5,
    "title": "Fun foods",
    "zh": "趣味食物",
    "page": 54,
    "vocab": "烹饪食材 · 烹饪动作与装备",
    "grammar": "prefer、would prefer 和 would rather（I prefer eating salad to potatoes! / I would rather have steak.）；一般过去时被动语态（Pizza was first made in southern Italy! / Chocolate-chip cookies were invented by Ruth Wakefield!）",
    "spell": "动词过去式结尾的发音",
    "cc": "Healthy eating 为什么有些食物对健康有益",
    "lit": "A very interesting week in the life of Juana Sánchez（关于情绪管理的日记）",
    "sel": "情感发展 · 系统思维",
    "m1": "",
    "m2": "Present a traditional food or dish",
    "exam": "A2 Key for Schools: Listening Part 5 / Reading and Writing Part 7",
    "words": [
     {
      "w": "broccoli",
      "zh": "花茎甘蓝，西兰花菜",
      "e": "🥦",
      "ipa": "/ˈbrɑkəli/",
      "pu": 1,
      "pos": "n",
      "dec": "broccoli 西兰花：长得像一棵小树。"
     },
     {
      "w": "oil",
      "zh": "油，食用油",
      "e": "🫒",
      "ipa": "/ɔɪl/",
      "pu": 1,
      "pos": "n",
      "dec": "oil 油：olive 橄榄能榨油；做饭用的食用油也是它。"
     },
     {
      "w": "garlic",
      "zh": "大蒜",
      "e": "🧄",
      "ipa": "/ˈɡɑrlɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "garlic 大蒜：一瓣一瓣的。"
     },
     {
      "w": "lamb",
      "zh": "羊肉",
      "e": "🐑",
      "ipa": "/læm/",
      "pu": 1,
      "pos": "n",
      "dec": "lamb 小羊羔（b 不发音）；餐桌上就是“羊肉”。"
     },
     {
      "w": "herbs",
      "zh": "香草，药草，草药",
      "e": "🌿",
      "ipa": "/ɜbz/",
      "pu": 1,
      "pos": "n",
      "dec": "herb 香草 + s：做菜放的香草。"
     },
     {
      "w": "steak",
      "zh": "肉排，牛排",
      "e": "🥩",
      "ipa": "/steɪk/",
      "pu": 1,
      "pos": "n",
      "dec": "steak 牛排：一块厚厚的肉。"
     },
     {
      "w": "fruit",
      "zh": "水果",
      "e": "🍏",
      "ipa": "/frut/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "vegetables",
      "zh": "蔬菜",
      "e": "🥦",
      "ipa": "/ˈvedʒɪtəbəlz/",
      "pu": 1,
      "pos": "n",
      "dec": "vegetable 蔬菜 + s。"
     },
     {
      "w": "sauce",
      "zh": "酱，调味汁",
      "e": "🍯",
      "ipa": "/sɔs/",
      "pu": 1,
      "pos": "n",
      "dec": "sauce 酱汁：给菜加味道的汁。"
     },
     {
      "w": "carrot",
      "zh": "胡萝卜",
      "e": "🥕",
      "ipa": "/ˈkærət/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "roast",
      "zh": "炙，烘",
      "e": "🍖",
      "ipa": "/roʊst/",
      "pu": 1,
      "pos": "v",
      "dec": "roast 烤：把肉放进烤箱。"
     },
     {
      "w": "boil",
      "zh": "沸腾，煮沸，烧开",
      "e": "🫧",
      "ipa": "/bɔɪl/",
      "pu": 1,
      "pos": "v",
      "dec": "boil 煮：水咕嘟咕嘟。"
     },
     {
      "w": "slice",
      "zh": "薄片，片",
      "e": "🍞",
      "ipa": "/slaɪs/",
      "pu": 1,
      "pos": "n",
      "dec": "slice 薄片：a slice of bread 一片面包。"
     },
     {
      "w": "melt",
      "zh": "熔化，融化",
      "e": "🧈",
      "ipa": "/mɛlt/",
      "pu": 1,
      "pos": "v",
      "dec": "melt 来自古英语 meltan（融化）"
     },
     {
      "w": "dessert",
      "zh": "甜点",
      "e": "🍰",
      "ipa": "/dɪˈzərt/",
      "pu": 1,
      "pos": "n",
      "dec": "dessert 来自法语 desservir（收拾桌子）——dessert 是「收拾完桌子后上的」甜点"
     },
     {
      "w": "calcium",
      "zh": "钙",
      "e": "🦴",
      "ipa": "/ˈkælsiəm/",
      "pu": 1,
      "pos": "n",
      "dec": "calcium 钙：牛奶里多多，骨头长得壮。"
     },
     {
      "w": "protein",
      "zh": "蛋白质，朊",
      "e": "🥚",
      "ipa": "/ˈproʊtin/",
      "pu": 1,
      "pos": "n",
      "dec": "protein 蛋白质：鸡蛋、肉里都有。"
     },
     {
      "w": "vitamin A",
      "zh": "维生素 A",
      "e": "🥕",
      "ipa": "/ˈvaɪtəmɪn ˈeɪ/",
      "pu": 1,
      "pos": "phrase",
      "dec": "vitamin 维生素 + A：胡萝卜里多，对眼睛好。"
     },
     {
      "w": "carbohydrates",
      "zh": "碳水化合物，糖类，碳水化物",
      "e": "🍚",
      "ipa": "/ˌkɑrboʊˈhaɪdreɪts/",
      "pu": 1,
      "pos": "n",
      "dec": "carbo 碳 + hydrate 水：米饭、面条里的碳水化合物。"
     },
     {
      "w": "fibre",
      "zh": "纤维素",
      "e": "🌾",
      "ipa": "/ˈfaɪbər/",
      "pu": 1,
      "pos": "n",
      "dec": "fibre 纤维素：蔬菜、粗粮里多，帮助消化。"
     }
    ],
    "sentences": [
     {
      "en": "She plays the violin in the school band.",
      "zh": "她在学校乐队拉小提琴。"
     },
     {
      "en": "Our band plays every Friday.",
      "zh": "我们乐队每周五演出。"
     },
     {
      "en": "Practice makes the music beautiful.",
      "zh": "练习让音乐变美。"
     }
    ]
   },
   {
    "id": "pu5-u6",
    "mod": 6,
    "title": "Environmentally friendly",
    "zh": "环保生活",
    "page": 66,
    "vocab": "家 · 环境",
    "grammar": "a few/a little/a lot of/lots of（There are a lot of old clothes in this box.）；反义疑问句（We could be more environmentally friendly, could we not? / We should not throw plastic into the wrong bin, should we?）",
    "spell": "schwa 弱央元音",
    "cc": "Ecosystems 城市里的动物家园",
    "lit": "The fall of a Mayan city（保护环境的故事）",
    "sel": "推动积极改变 · 系统思维",
    "m1": "",
    "m2": "Discover how schools could be more environmentally friendly",
    "exam": "A2 Key for Schools: Speaking Part 2 / Reading and Writing Part 6",
    "words": [
     {
      "w": "air conditioner",
      "zh": "空调",
      "e": "❄️",
      "ipa": "/ˈer kəˈndɪʃənər/",
      "pu": 1,
      "pos": "phrase",
      "dec": "air 空气 + conditioner 调节器：调节空气温度的机器。"
     },
     {
      "w": "light bulb",
      "zh": "灯泡，电灯泡",
      "e": "💡",
      "ipa": "/ˈlaɪt ˈbʌlb/",
      "pu": 1,
      "pos": "phrase",
      "dec": "light 是「光」不是「轻的」，bulb 是圆球——发光的圆球就是灯泡。"
     },
     {
      "w": "candle",
      "zh": "蜡烛",
      "e": "🕯️",
      "ipa": "/ˈkændəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "dishwasher",
      "zh": "洗碗机，洗碟机",
      "e": "🍽️",
      "ipa": "/ˈdɪʃwɑʃər/",
      "pu": 1,
      "pos": "n",
      "dec": "dish 盘子 + washer 清洗机：洗碗机。"
     },
     {
      "w": "dustbin",
      "zh": "垃圾箱",
      "e": "🗑️",
      "ipa": "/ˈdʌstbɪn/",
      "pu": 1,
      "pos": "n",
      "dec": "dust 灰尘 + bin 箱子：放垃圾的箱子。"
     },
     {
      "w": "electricity",
      "zh": "电，电流，电力",
      "e": "⚡",
      "ipa": "/ɪˌlɛkˈtrɪsəti/",
      "pu": 1,
      "pos": "n",
      "dec": "electric（电的）+ ity——电（不可数）"
     },
     {
      "w": "heating",
      "zh": "供暖，暖气供应",
      "e": "🔥",
      "ipa": "/ˈhitɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "heat 热 + ing：暖气。"
     },
     {
      "w": "plug",
      "zh": "插头",
      "e": "🔌",
      "ipa": "/plʌɡ/",
      "pu": 1,
      "pos": "n",
      "dec": "plug 插头：插进插座的小东西。"
     },
     {
      "w": "rubbish",
      "zh": "垃圾",
      "e": "🗑️",
      "ipa": "/ˈrʌbɪʃ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sink",
      "zh": "水槽",
      "e": "🚰",
      "ipa": "/sɪŋk/",
      "pu": 1,
      "pos": "n",
      "dec": "sink 水槽：厨房洗东西的水池；也指“下沉”。"
     },
     {
      "w": "tap",
      "zh": "水龙头",
      "e": "🚰",
      "ipa": "/tæp/",
      "pu": 1,
      "pos": "n",
      "dec": "tap 水龙头：轻轻一拧水就出来；也指“轻拍”。"
     },
     {
      "w": "curtain",
      "zh": "窗帘，门帘",
      "e": "🪟",
      "ipa": "/ˈkɜtən/",
      "pu": 1,
      "pos": "n",
      "dec": "curtain 窗帘：挂在窗边的布。"
     },
     {
      "w": "path",
      "zh": "小径，小道",
      "e": "🛤️",
      "ipa": "/pæθ/",
      "pu": 1,
      "pos": "n",
      "dec": "path 小路：公园里弯弯的小道。"
     },
     {
      "w": "area",
      "zh": "地区，区域",
      "e": "🗺️",
      "ipa": "/ˈɛriə/",
      "pu": 1,
      "pos": "n",
      "dec": "area 来自拉丁 area（空地）"
     },
     {
      "w": "litter",
      "zh": "垃圾，废弃物",
      "e": "🗑️",
      "ipa": "/ˈlɪtər/",
      "pu": 1,
      "pos": "n",
      "dec": "litter 垃圾：tt 只读一个 /t/；litter 作动词是「乱扔」"
     },
     {
      "w": "pollution",
      "zh": "污染",
      "e": "🏭",
      "ipa": "/pəˈluʃən/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "recycle",
      "zh": "回收利用",
      "e": "♻️",
      "ipa": "/riˈsaɪkəl/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "rainforest",
      "zh": "雨林",
      "e": "🌴",
      "ipa": "/ˈreɪˌnfɔrɪst/",
      "pu": 1,
      "pos": "n",
      "dec": "rain 雨 + forest 森林：雨很多的森林。"
     },
     {
      "w": "petrol",
      "zh": "汽油（英式）",
      "e": "⛽",
      "ipa": "/ˈpetrəl/",
      "pu": 1,
      "pos": "n",
      "dec": "petrol 汽油：英式说法，美式 gas。"
     },
     {
      "w": "traffic jam",
      "zh": "交通堵塞、塞车、交通阻塞",
      "e": "🚗",
      "ipa": "/ˈtræfɪk ˈdʒæm/",
      "pu": 1,
      "pos": "phrase",
      "dec": "traffic 交通 + jam 卡住：车全被卡住，动不了 = 堵车（jam 不是果酱）。"
     },
     {
      "w": "public transport",
      "zh": "公共交通",
      "e": "🚌",
      "ipa": "/ˈpʌblɪk ˈtrænspɔrt/",
      "pu": 1,
      "pos": "phrase",
      "dec": "public 公共的 + transport 交通：公共交通。"
     }
    ],
    "sentences": [
     {
      "en": "I sent you an email.",
      "zh": "我给你发了一封邮件。"
     },
     {
      "en": "Don't forget the subject line.",
      "zh": "别忘了写主题行。"
     },
     {
      "en": "Write back soon!",
      "zh": "记得回信！"
     }
    ]
   },
   {
    "id": "pu5-r2",
    "mod": 0,
    "title": "Review 4-6",
    "zh": "复习 4-6 单元",
    "page": 0,
    "vocab": "",
    "grammar": "复习：现在完成时 how long/for/since、prefer/would rather、a few/a little、反义疑问句",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "exam": "",
    "words": [
     {
      "w": "map",
      "zh": "地图",
      "e": "🗺️",
      "reuse": true,
      "pos": "n",
      "ipa": "/mæp/",
      "pu": 1
     },
     {
      "w": "south",
      "zh": "南方",
      "e": "⬇️",
      "reuse": true,
      "pos": "n",
      "ipa": "/saʊθ/",
      "pu": 1
     },
     {
      "w": "direction",
      "zh": "方向",
      "e": "🧭",
      "reuse": true,
      "pos": "n",
      "ipa": "/dəˈrekʃən/",
      "pu": 1
     },
     {
      "w": "left",
      "zh": "左边",
      "e": "⬅️",
      "reuse": true,
      "pos": "n",
      "ipa": "/left/",
      "pu": 1
     },
     {
      "w": "right",
      "zh": "右边",
      "e": "➡️",
      "reuse": true,
      "pos": "n",
      "ipa": "/raɪt/",
      "pu": 1
     },
     {
      "w": "piano",
      "zh": "钢琴",
      "e": "🎹",
      "reuse": true,
      "pos": "n",
      "ipa": "/piˈænoʊ/",
      "pu": 1
     },
     {
      "w": "guitar",
      "zh": "吉他",
      "e": "🎸",
      "reuse": true,
      "pos": "n",
      "ipa": "/ɡɪˈtɑr/",
      "pu": 1
     },
     {
      "w": "violin",
      "zh": "小提琴",
      "e": "🎻",
      "reuse": true,
      "pos": "n",
      "ipa": "/vaɪəˈlɪn/",
      "pu": 1
     },
     {
      "w": "song",
      "zh": "歌曲",
      "e": "🎶",
      "reuse": true,
      "pos": "n",
      "ipa": "/sɔŋ/",
      "pu": 1
     },
     {
      "w": "concert",
      "zh": "音乐会",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈkɑnsərt/",
      "pu": 1
     },
     {
      "w": "phone",
      "zh": "电话",
      "e": "📱",
      "reuse": true,
      "pos": "n",
      "ipa": "/foʊn/",
      "pu": 1
     },
     {
      "w": "email",
      "zh": "电子邮件",
      "e": "📧",
      "reuse": true,
      "pos": "n",
      "pu": 1,
      "ipa": "/iˈmeɪl/"
     },
     {
      "w": "video",
      "zh": "视频",
      "e": "📹",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈvɪdioʊ/",
      "pu": 1
     },
     {
      "w": "news",
      "zh": "新闻",
      "e": "📰",
      "reuse": true,
      "pos": "n",
      "ipa": "/nuz/",
      "pu": 1
     }
    ]
   },
   {
    "id": "pu5-u7",
    "mod": 7,
    "title": "Feeling it",
    "zh": "感受情绪",
    "page": 80,
    "vocab": "感受与情绪 · 身心健康",
    "grammar": "have to/don't have to/needn't/must/mustn't（I really must study for the history test tomorrow. / You need not worry — you have studied a lot.）；so … that / such … that（I felt so scared that I wanted to go home!）",
    "spell": "/b/ /v/ /w/ 辨音",
    "cc": "Emotional awareness 同理心与情绪表达",
    "lit": "The cowboy who cried wolf（诚实的故事）",
    "sel": "情感发展",
    "m1": "",
    "m2": "Make a feelings chart",
    "exam": "A2 Key for Schools: Reading and Writing Part 3 / Listening Part 3",
    "words": [
     {
      "w": "amazed",
      "zh": "惊奇的，惊讶的",
      "e": "😲",
      "ipa": "/əˈmeɪzd/",
      "pu": 1,
      "pos": "adj",
      "dec": "amaze（惊叹）+ -ed：惊叹的"
     },
     {
      "w": "bored",
      "zh": "感到无聊的（人）",
      "e": "",
      "ipa": "/bɔrd/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "stressed",
      "zh": "焦虑的，紧张的",
      "e": "😰",
      "ipa": "/strest/",
      "pu": 1,
      "pos": "adj",
      "dec": "stress 压力 + ed：有压力的。"
     },
     {
      "w": "interested",
      "zh": "感兴趣的，关心的",
      "e": "🤔",
      "ipa": "/ˈɪntrestɪd/",
      "pu": 1,
      "pos": "adj",
      "dec": "interest 兴趣 + ed：感兴趣的。"
     },
     {
      "w": "worried",
      "zh": "担心的",
      "e": "😟",
      "ipa": "/ˈwɜrid/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "embarrassed",
      "zh": "尴尬的，窘迫的",
      "e": "😳",
      "ipa": "/eˈmbærəst/",
      "pu": 1,
      "pos": "adj",
      "dec": "embarrass 使尴尬 + ed：尴尬的。"
     },
     {
      "w": "miserable",
      "zh": "痛苦的，使人难受的",
      "e": "😞",
      "ipa": "/ˈmɪzrəbəl/",
      "pu": 1,
      "pos": "adj",
      "dec": "mis 坏 + erable：难受的。"
     },
     {
      "w": "relaxed",
      "zh": "放松的，轻松的",
      "e": "😌",
      "ipa": "/rɪˈlækst/",
      "pu": 1,
      "pos": "adj",
      "dec": "relax 放松 + ed：放松的。"
     },
     {
      "w": "satisfied",
      "zh": "满意的，满足的",
      "e": "😊",
      "ipa": "/ˈsætɪˌsfaɪd/",
      "pu": 1,
      "pos": "adj",
      "dec": "satisfy 满足 + ed：满意的。"
     },
     {
      "w": "annoyed",
      "zh": "恼怒的，烦恼的",
      "e": "😠",
      "ipa": "/əˈnɔɪd/",
      "pu": 1,
      "pos": "adj",
      "dec": "annoy 惹恼 + ed：恼火的。"
     },
     {
      "w": "sad",
      "zh": "难过的",
      "e": "😔",
      "ipa": "/sæd/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "angry",
      "zh": "生气的",
      "e": "😠",
      "ipa": "/ˈæŋɡri/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "positive",
      "zh": "乐观的，有信心的",
      "e": "🙂",
      "ipa": "/ˈpɑzɪˌtɪv/",
      "pu": 1,
      "pos": "adj",
      "dec": "posit 放 + ive：往好的方向放，积极的。"
     },
     {
      "w": "negative",
      "zh": "有害的，负面的",
      "e": "🙁",
      "ipa": "/ˈneɡəˌtɪv/",
      "pu": 1,
      "pos": "adj",
      "dec": "neg 否定 + ative：消极的。"
     },
     {
      "w": "stressful",
      "zh": "紧张的，压力大的",
      "e": "😵",
      "ipa": "/ˈstresfəl/",
      "pu": 1,
      "pos": "adj",
      "dec": "stress 压力 + ful：压力大的。"
     },
     {
      "w": "diet",
      "zh": "规定饮食",
      "e": "🥗",
      "ipa": "/daɪət/",
      "pu": 1,
      "pos": "n",
      "dec": "diet 日常饮食——你天天吃什么就是你的 diet"
     },
     {
      "w": "relax",
      "zh": "休息，放松",
      "e": "🧘",
      "ipa": "/riˈlæks/",
      "pu": 1,
      "pos": "v",
      "dec": "re-（再）+ lax（松）：再松下来 = 放松。lax 松弛的同根"
     },
     {
      "w": "recover",
      "zh": "恢复",
      "e": "💪",
      "ipa": "/rɪˈkʌvər/",
      "pu": 1,
      "pos": "v",
      "dec": "re 再 + cover 覆盖：病好了、恢复了。"
     }
    ],
    "sentences": [
     {
      "en": "I want to be a scientist.",
      "zh": "我想成为科学家。"
     },
     {
      "en": "Study hard for your dream.",
      "zh": "为梦想努力学习。"
     },
     {
      "en": "Every job is important.",
      "zh": "每种工作都重要。"
     }
    ]
   },
   {
    "id": "pu5-u8",
    "mod": 8,
    "title": "Pretty cities",
    "zh": "美丽城市",
    "page": 92,
    "vocab": "城市游览 · 拜访新地方",
    "grammar": "间接疑问句（Could you tell us what that big building is, please?）；used to / didn't use to（People didn't use to have running water in their kitchens.）",
    "spell": "疑问句的语调",
    "cc": "Responsible tourism 假期如何爱护景点",
    "lit": "The case of the Butterfly Diamond（管理压力的故事）",
    "sel": "创意思维 · 社会责任",
    "m1": "",
    "m2": "Plan a city visit",
    "exam": "A2 Key for Schools: Reading and Writing Part 4 / B1 Preliminary for Schools: Reading Part 6",
    "words": [
     {
      "w": "roundabout",
      "zh": "环岛，环形交叉路口",
      "e": "🔄",
      "ipa": "/ˈraʊndəˌbaʊt/",
      "pu": 1,
      "pos": "n",
      "dec": "round 圆 + about 周围：绕圈子的路口。"
     },
     {
      "w": "booking office",
      "zh": "售票处，订票处",
      "e": "🎫",
      "ipa": "/ˈbʊkɪŋ ˈɑfɪs/",
      "pu": 1,
      "pos": "phrase",
      "dec": "booking + office（办公室） = 售票处，订票处。"
     },
     {
      "w": "signpost",
      "zh": "路标",
      "e": "🪧",
      "ipa": "/ˈsaɪnpoʊst/",
      "pu": 1,
      "pos": "n",
      "dec": "sign 标志 + post 柱子：立在路边的路标。"
     },
     {
      "w": "cash machine",
      "zh": "自动取款机，提款机",
      "e": "🏧",
      "ipa": "/ˈkæʃ məˈʃin/",
      "pu": 1,
      "pos": "phrase",
      "dec": "cash 现金 + machine 机器：取款机。"
     },
     {
      "w": "tourist information centre",
      "zh": "旅游信息中心",
      "e": "ℹ️",
      "ipa": "/ˈtʊrrɪst ˌɪnfəˈrmeɪʃən ˈsentər/",
      "pu": 1,
      "pos": "phrase",
      "dec": "tourist + information（消息，资料，情报） + centre = 旅游信息中心。"
     },
     {
      "w": "opening hours",
      "zh": "营业时间，开放时间。",
      "e": "🕘",
      "ipa": "/ˈoʊpənɪŋ ˈaʊərz/",
      "pu": 1,
      "pos": "phrase",
      "dec": "open 开门 + hours 时间：营业时间。"
     },
     {
      "w": "car park",
      "zh": "停车场或车库，主要用于停放汽车",
      "e": "🅿️",
      "ipa": "/ˈkɑr ˈpɑrk/",
      "pu": 1,
      "pos": "phrase",
      "dec": "car park 停车场：park 在这里是「停放」，不是公园。"
     },
     {
      "w": "pavement",
      "zh": "人行道（英式）",
      "e": "🚶",
      "ipa": "/ˈpeɪvmənt/",
      "pu": 1,
      "pos": "n",
      "dec": "pave 铺路 + ment：铺好的人行道。"
     },
     {
      "w": "underground",
      "zh": "地铁",
      "e": "🚇",
      "ipa": "/ˈəndərˌgraʊnd/",
      "pu": 1,
      "pos": "n",
      "dec": "under 在……下面 + ground 地面：地下铁。"
     },
     {
      "w": "notice",
      "zh": "告示",
      "e": "📌",
      "ipa": "/ˈnoʊtəs/",
      "pu": 1,
      "pos": "n",
      "dec": "not（让大家知道）+ ice——通知"
     },
     {
      "w": "gallery",
      "zh": "美术馆，画廊",
      "e": "🖼️",
      "ipa": "/ˈɡæləri/",
      "pu": 1,
      "pos": "n",
      "dec": "gallery 画廊：挂满画的长廊。"
     },
     {
      "w": "monument",
      "zh": "纪念碑，纪念馆，纪念物",
      "e": "🗿",
      "ipa": "/ˈmɑnjumənt/",
      "pu": 1,
      "pos": "n",
      "dec": "monu 纪念 + ment：纪念碑。"
     },
     {
      "w": "sculpture",
      "zh": "雕像，雕塑作品",
      "e": "🗿",
      "ipa": "/ˈskʌlptʃər/",
      "pu": 1,
      "pos": "n",
      "dec": "sculpt 雕刻 + ure：雕塑。"
     },
     {
      "w": "collection",
      "zh": "收藏品，收集物",
      "e": "🖼️",
      "ipa": "/kəˈlekʃən/",
      "pu": 1,
      "pos": "n",
      "dec": "collect 收集 + ion：收藏品。"
     },
     {
      "w": "festival",
      "zh": "节日",
      "e": "🎉",
      "ipa": "/ˈfestəvəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "department store",
      "zh": "百货商店，百货公司，百货商场",
      "e": "🏬",
      "ipa": "/dɪˈpɑrtmənt ˈstɔr/",
      "pu": 1,
      "pos": "phrase",
      "dec": "department 部门 + store 商店：啥都有的大商店 = 百货公司。"
     },
     {
      "w": "sightseeing",
      "zh": "观光，游览",
      "e": "📸",
      "ipa": "/ˈsaɪtsiɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "sight 景色 + seeing 看：观光。"
     }
    ],
    "sentences": [
     {
      "en": "Both festivals are about family.",
      "zh": "两个节日都关于家庭。"
     },
     {
      "en": "We celebrate with a big party.",
      "zh": "我们用聚会庆祝。"
     },
     {
      "en": "Christmas is a festival in the West.",
      "zh": "圣诞节是西方的节日。"
     }
    ]
   },
   {
    "id": "pu5-u9",
    "mod": 9,
    "title": "Lights, camera, action!",
    "zh": "灯光、摄影、开拍！",
    "page": 104,
    "vocab": "影视类型 · 电视",
    "grammar": "have / get something done（We are having the costumes made.）；第二条件句（If I had €250 million, I would give lots of it to charity.）",
    "spell": "单词重音",
    "cc": "Special effects 电影特效怎么做",
    "lit": "Lost in the Rainforest（环保电影脚本）",
    "sel": "创意思维",
    "m1": "",
    "m2": "Plan and record an interview with a celebrity",
    "exam": "A2 Key for Schools: Reading and Writing Part 7 / B1 Preliminary for Schools: Writing Part 1",
    "words": [
     {
      "w": "documentary",
      "zh": "纪实节目，纪录片",
      "e": "🎥",
      "ipa": "/ˌdɑkjuˈmentəri/",
      "pu": 1,
      "pos": "n",
      "dec": "document 文件 + ary：纪实片。"
     },
     {
      "w": "comedy",
      "zh": "喜剧，喜剧片",
      "e": "😂",
      "ipa": "/ˈkɑmədi/",
      "pu": 1,
      "pos": "n",
      "dec": "comedy 喜剧：和 comic 漫画是一家。"
     },
     {
      "w": "chat show",
      "zh": "脱口秀，访谈节目",
      "e": "🎤",
      "ipa": "/ˈtʃæt ˈʃoʊ/",
      "pu": 1,
      "pos": "phrase",
      "dec": "chat 聊天 + show 节目：大家一起聊天的节目 = 访谈节目/脱口秀。"
     },
     {
      "w": "action film",
      "zh": "动作片",
      "e": "💥",
      "ipa": "/ˈækʃən ˈfɪlm/",
      "pu": 1,
      "pos": "phrase",
      "dec": "action 动作 + film 电影：打打闹闹、追车冒险的电影 = 动作片。"
     },
     {
      "w": "horror film",
      "zh": "恐怖电影，恐怖片",
      "e": "👻",
      "ipa": "/ˈhɔrər ˈfɪlm/",
      "pu": 1,
      "pos": "phrase",
      "dec": "horror 恐怖 + film 电影：吓得你捂眼睛的电影 = 恐怖片。"
     },
     {
      "w": "cartoon",
      "zh": "动画片",
      "e": "",
      "ipa": "/kɑrˈtun/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "series",
      "zh": "连续剧",
      "e": "📺",
      "ipa": "/ˈsɪriz/",
      "pu": 1,
      "pos": "n",
      "dec": "series 系列：一连串的节目。"
     },
     {
      "w": "channel",
      "zh": "频道",
      "e": "📡",
      "ipa": "/ˈtʃænəl/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "programmes",
      "zh": "节目",
      "e": "📺",
      "ipa": "/ˈproʊɡræmz/",
      "pu": 1,
      "pos": "n",
      "dec": "programme 节目 + s：英式拼写，美式 program。"
     },
     {
      "w": "performance",
      "zh": "表演，演出",
      "e": "🎭",
      "ipa": "/pərˈfɔrməns/",
      "pu": 1,
      "pos": "n",
      "dec": "perform（表演）+ -ance：演出"
     },
     {
      "w": "celebrity",
      "zh": "名人",
      "e": "🌟",
      "ipa": "/səˈlebrɪti/",
      "pu": 1,
      "pos": "n",
      "dec": "celebrate 庆祝 → celebrity 名人：被大家“庆祝”的人。"
     },
     {
      "w": "adverts",
      "zh": "广告",
      "e": "📢",
      "ipa": "/ˈædvɜts/",
      "pu": 1,
      "pos": "n",
      "dec": "advert 广告 + s：advertisement 的简称。"
     },
     {
      "w": "news",
      "zh": "新闻",
      "e": "📰",
      "ipa": "/nuz/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "interviewer",
      "zh": "采访者，面试官，接见者",
      "e": "🎙️",
      "ipa": "/ˈɪntəˌrvjuər/",
      "pu": 1,
      "pos": "n",
      "dec": "interview 采访 + er 人：采访者。"
     },
     {
      "w": "audience",
      "zh": "观众，听众",
      "e": "👥",
      "ipa": "/ˈɔdiəns/",
      "pu": 1,
      "pos": "n",
      "dec": "audi 听 + ence：听的人就是观众。"
     },
     {
      "w": "costume",
      "zh": "服装，装束",
      "e": "🎭",
      "ipa": "/kɑˈstum/",
      "pu": 1,
      "pos": "n",
      "dec": "costume 来自拉丁 consuetudo（习惯）——costume 就是「特定场合穿的习惯服饰」"
     },
     {
      "w": "stage",
      "zh": "舞台",
      "e": "🎭",
      "ipa": "/steɪdʒ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "script",
      "zh": "剧本，讲稿",
      "e": "📜",
      "ipa": "/skrɪpt/",
      "pu": 1,
      "pos": "n",
      "dec": "script 剧本：写（scribe）下来的台词。"
     },
     {
      "w": "scene",
      "zh": "场景",
      "e": "🎬",
      "ipa": "/sin/",
      "pu": 1,
      "pos": "n",
      "dec": "scene 场景：电影里的一幕。"
     },
     {
      "w": "actor",
      "zh": "演员",
      "e": "🎭",
      "ipa": "/ˈæktər/",
      "pu": 1,
      "pos": "n",
      "dec": "act 表演 + or 人：演员。"
     }
    ],
    "sentences": [
     {
      "en": "People in France speak French.",
      "zh": "法国人说法语。"
     },
     {
      "en": "I'd love to travel abroad.",
      "zh": "我很想出国旅行。"
     },
     {
      "en": "Every country has its own flag.",
      "zh": "每个国家都有自己的国旗。"
     }
    ]
   },
   {
    "id": "pu5-r3",
    "mod": 0,
    "title": "Review 7-9",
    "zh": "复习 7-9 单元",
    "page": 0,
    "vocab": "",
    "grammar": "复习：have to/mustn't、so/such…that、间接疑问句、used to、第二条件句",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "exam": "",
    "words": [
     {
      "w": "job",
      "zh": "工作",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/dʒɑb/",
      "pu": 1
     },
     {
      "w": "dream",
      "zh": "梦想",
      "e": "💫",
      "reuse": true,
      "pos": "n",
      "dec": "dream 梦——dr（睡）+ eam：睡觉时放的电影",
      "ipa": "/drim/",
      "pu": 1
     },
     {
      "w": "goal",
      "zh": "目标",
      "e": "",
      "reuse": true,
      "pos": "n",
      "dec": "goal 原是“终点线”：目标；球场上的 goal 是球门，score a goal 进一球。",
      "pu": 1,
      "ipa": "/ɡoʊl/"
     },
     {
      "w": "success",
      "zh": "成功",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/səkˈses/",
      "pu": 1
     },
     {
      "w": "effort",
      "zh": "努力",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈefərt/",
      "pu": 1
     },
     {
      "w": "college",
      "zh": "大学",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈkɑlɪdʒ/",
      "pu": 1
     },
     {
      "w": "festival",
      "zh": "节日",
      "e": "🎉",
      "reuse": true,
      "pos": "n",
      "pu": 1,
      "ipa": "/ˈfestəvəl/"
     },
     {
      "w": "Christmas",
      "zh": "圣诞节",
      "e": "🎄",
      "reuse": true,
      "pos": "n",
      "dec": "Christ（基督）+ mas（弥撒）——圣诞节 Xmas 的 X 是希腊字母 Chi",
      "ipa": "/ˈkrɪsməs/",
      "pu": 1
     },
     {
      "w": "present",
      "zh": "礼物",
      "e": "🎁",
      "reuse": true,
      "pos": "n",
      "dec": "present 礼物：pre 提前 + sent 送——提前送到的东西是礼物。",
      "ipa": "/ˈprezənt/",
      "pu": 1
     },
     {
      "w": "celebrate",
      "zh": "庆祝",
      "e": "",
      "reuse": true,
      "pos": "v",
      "ipa": "/ˈseləbreɪt/",
      "pu": 1
     },
     {
      "w": "country",
      "zh": "国家",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈkʌntri/",
      "pu": 1
     },
     {
      "w": "language",
      "zh": "语言",
      "e": "🗣️",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈlæŋɡwədʒ/",
      "pu": 1
     },
     {
      "w": "flag",
      "zh": "旗帜",
      "e": "🚩",
      "reuse": true,
      "pos": "n",
      "ipa": "/flæɡ/",
      "pu": 1
     },
     {
      "w": "friendship",
      "zh": "友谊",
      "e": "🤝",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈfrendʃɪp/",
      "pu": 1
     }
    ]
   }
  ]
 },
 {
  "id": "pu6",
  "name": "Power Up 6",
  "exam": "B1 Preliminary for Schools",
  "title": "剑桥 Power Up 6（B1 Preliminary for Schools 备考）",
  "units": [
   {
    "id": "pu6-u1",
    "mod": 1,
    "title": "A song and a dance",
    "zh": "歌与舞",
    "page": 4,
    "vocab": "音乐 · 描写性格的形容词",
    "grammar": "形容词 + 介词（I am interested in all kinds of music. / It is perfect for people who are keen on music.）；so 和 nor 的短答（I had lots of fun! So did we! / I don't know. Nor do I.）",
    "spell": "辅音连缀的连读",
    "cc": "Eighteenth-century music 贝多芬与莫扎特",
    "lit": "The Concert（日记）",
    "sel": "社交情感技能：自信",
    "m1": "Write a concert review",
    "m2": "Write a concert review",
    "exam": "Preliminary for Schools: Reading Part 1 / Listening Part 1",
    "words": [
     {
      "w": "pounds",
      "zh": "英镑",
      "e": "💷",
      "ipa": "/paʊndz/",
      "pu": 1,
      "pos": "n",
      "dec": "pound 英镑；也指“磅”（重量）。"
     },
     {
      "w": "shop assistant",
      "zh": "店员",
      "e": "🛍️",
      "ipa": "/ˈʃɑp əˈsɪstənt/",
      "pu": 1,
      "pos": "phrase",
      "dec": "shop 商店 + assistant 助手：在店里帮你的那个人 = 店员。"
     },
     {
      "w": "euros",
      "zh": "欧元",
      "e": "💶",
      "ipa": "/ˈjʊrroʊz/",
      "pu": 1,
      "pos": "n",
      "dec": "euro 欧元 + s。"
     },
     {
      "w": "change",
      "zh": "零钱；改变",
      "e": "",
      "ipa": "/tʃeɪndʒ/",
      "pu": 1,
      "pos": "n",
      "dec": "change 来自拉丁 cambiare（交换）——改变；买东西找回的“零钱”也是它。"
     },
     {
      "w": "price",
      "zh": "价格",
      "e": "",
      "ipa": "/praɪs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cost",
      "zh": "花费",
      "e": "💸",
      "ipa": "/kɑst/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "return",
      "zh": "归还；返回",
      "e": "↩️",
      "ipa": "/riˈtərn/",
      "pu": 1,
      "pos": "v",
      "dec": "re（回）+ turn（转）——转回去 = 归还；返回"
     },
     {
      "w": "sell",
      "zh": "卖",
      "e": "🏷️",
      "ipa": "/sel/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "spend",
      "zh": "花费",
      "e": "",
      "ipa": "/spend/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "exchange",
      "zh": "交换，互换",
      "e": "🔄",
      "ipa": "/eˈkstʃeɪndʒ/",
      "pu": 1,
      "pos": "v",
      "dec": "ex 出 + change 换：交换。"
     },
     {
      "w": "sale",
      "zh": "出售，销售",
      "e": "🏷️",
      "ipa": "/seɪl/",
      "pu": 1,
      "pos": "n",
      "dec": "sale 出售：for sale 是「待售」。"
     },
     {
      "w": "for sale",
      "zh": "待售，出售",
      "e": "🏷️",
      "ipa": "/fɔr ˈseɪl/",
      "pu": 1,
      "pos": "phrase",
      "dec": "for 为了 + sale 出售：待售。"
     },
     {
      "w": "reduce",
      "zh": "减少，降低",
      "e": "📉",
      "ipa": "/rɪˈdus/",
      "pu": 1,
      "pos": "v",
      "dec": "re（往回）+ duce（引导）——往回收 = 减少"
     },
     {
      "w": "second-hand",
      "zh": "旧的，二手的",
      "e": "♻️",
      "ipa": "/ˈsekəˈndhænd/",
      "pu": 1,
      "pos": "adj",
      "dec": "second 第二 + hand 手：经过第二个人手的，二手的。"
     },
     {
      "w": "damage",
      "zh": "损坏，损失",
      "e": "💔",
      "ipa": "/ˈdæmɪdʒ/",
      "pu": 1,
      "pos": "v",
      "dec": "damage 损坏：dam 像“大坝”裂了。"
     },
     {
      "w": "reasonable",
      "zh": "有道理的，合情理的",
      "e": "⚖️",
      "ipa": "/ˈrizənəbəl/",
      "pu": 1,
      "pos": "adj",
      "dec": "reason 道理 + able：有道理的。"
     },
     {
      "w": "interested",
      "zh": "感兴趣的，关心的",
      "e": "🤔",
      "ipa": "/ˈɪntrestɪd/",
      "pu": 1,
      "pos": "adj",
      "dec": "interest 兴趣 + ed：感兴趣的。"
     },
     {
      "w": "afraid",
      "zh": "害怕的",
      "e": "😨",
      "ipa": "/əˈfreɪd/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "proud",
      "zh": "自豪的",
      "e": "😎",
      "ipa": "/praʊd/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "keen",
      "zh": "渴望的，热衷的",
      "e": "🔥",
      "ipa": "/kin/",
      "pu": 1,
      "pos": "adj",
      "dec": "keen 热衷的：keen on 热衷于。"
     },
     {
      "w": "famous",
      "zh": "著名的",
      "e": "🌟",
      "ipa": "/ˈfeɪməs/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "review",
      "zh": "复习",
      "e": "",
      "ipa": "/riˈvju/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "recording",
      "zh": "录音，录像",
      "e": "🎙️",
      "ipa": "/rɪˈkɔrdɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "record 录音 + ing：录音。"
     },
     {
      "w": "stage",
      "zh": "舞台",
      "e": "🎭",
      "ipa": "/steɪdʒ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "spectacular",
      "zh": "壮观的，令人惊叹的",
      "e": "✨",
      "ipa": "/speˈktækjʊlər/",
      "pu": 1,
      "pos": "adj",
      "dec": "spectacle 壮观景象 + ar：壮观的。"
     },
     {
      "w": "string",
      "zh": "线，细绳，带子",
      "e": "🧵",
      "ipa": "/strɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "string 细绳：一串串起来。"
     },
     {
      "w": "upset",
      "zh": "使心烦意乱，使生气",
      "e": "😢",
      "ipa": "/ʌˈpset/",
      "pu": 1,
      "pos": "adj",
      "dec": "up 上 + set 放：心情被“翻上来”了，心烦。"
     },
     {
      "w": "bossy",
      "zh": "好指挥人的，专横的",
      "e": "👑",
      "ipa": "/ˈbɔsi/",
      "pu": 1,
      "pos": "adj",
      "dec": "boss 老板 + y：老爱指挥别人，专横的。"
     },
     {
      "w": "reliable",
      "zh": "可靠的，可信赖的",
      "e": "🤝",
      "ipa": "/rɪˈlaɪəbəl/",
      "pu": 1,
      "pos": "adj",
      "dec": "rely 依靠 + able：可靠的。"
     }
    ],
    "sentences": [
     {
      "en": "Learning English takes practice.",
      "zh": "学英语需要练习。"
     },
     {
      "en": "I will review my notes tonight.",
      "zh": "今晚我要复习笔记。"
     },
     {
      "en": "Never forget to ask why.",
      "zh": "别忘了多问为什么。"
     }
    ]
   },
   {
    "id": "pu6-u2",
    "mod": 2,
    "title": "Big wide world",
    "zh": "广阔世界",
    "page": 16,
    "vocab": "大洲、语言与文化 · 我们周围的地方",
    "grammar": "关系从句（My cousins who live in Portugal speak Portuguese.）；more … than, fewer … than, less … than, the most, the fewest, the best, the worst（People can drink less water than camels.）",
    "spell": "比较结构的重音",
    "cc": "Coral reefs 珊瑚礁",
    "lit": "Festivals round the world（杂志文章）",
    "sel": "社交情感技能：拥抱其他文化",
    "m1": "Create a class encyclopaedia",
    "m2": "Create a class encyclopaedia",
    "exam": "Preliminary for Schools: Speaking Part 1 / Reading Part 4",
    "words": [
     {
      "w": "harbour",
      "zh": "港口",
      "e": "⚓",
      "ipa": "/ˈhɑrbər/",
      "pu": 1,
      "pos": "n",
      "dec": "harbour 港口：船停的地方。"
     },
     {
      "w": "hike",
      "zh": "徒步",
      "e": "🥾",
      "ipa": "/haɪk/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cliff",
      "zh": "悬崖，峭壁",
      "e": "🧗",
      "ipa": "/klɪf/",
      "pu": 1,
      "pos": "n",
      "dec": "cliff 悬崖：陡陡的山边。"
     },
     {
      "w": "fancy",
      "zh": "喜欢，想要（英式口语）",
      "e": "💭",
      "ipa": "/ˈfænsi/",
      "pu": 1,
      "pos": "v",
      "dec": "fancy 喜欢、想要：Do you fancy a game? 英式口语。"
     },
     {
      "w": "stalls",
      "zh": "摊位，货摊",
      "e": "🎪",
      "ipa": "/stɔlz/",
      "pu": 1,
      "pos": "n",
      "dec": "stall 摊位 + s：集市上的小摊。"
     },
     {
      "w": "narrow",
      "zh": "狭窄的，狭小的",
      "e": "↔️",
      "ipa": "/ˈnæroʊ/",
      "pu": 1,
      "pos": "adj",
      "dec": "narrow 窄的：和 wide 宽的相对。"
     },
     {
      "w": "however",
      "zh": "然而",
      "e": "🔀",
      "ipa": "/haʊˈevər/",
      "pu": 1,
      "pos": "adv",
      "dec": "however 然而：how + ever 连起来，话锋一转就是「然而」。"
     },
     {
      "w": "used to",
      "zh": "习惯于",
      "e": "⏳",
      "ipa": "/ˈjuzd tu/",
      "pu": 1,
      "pos": "phrase",
      "dec": "used to 过去常常：不是「习惯于」，是「以前经常、现在不」。"
     },
     {
      "w": "climate change",
      "zh": "气候变化，气候变迁",
      "e": "🌍",
      "ipa": "/ˈklaɪmət ˈtʃeɪndʒ/",
      "pu": 1,
      "pos": "phrase",
      "dec": "climate 气候 + change 变化：气候变化。"
     },
     {
      "w": "costumes",
      "zh": "服装",
      "e": "👗",
      "ipa": "/ˈkɔstumz/",
      "pu": 1,
      "pos": "n",
      "dec": "costume 服装 + s：戏服。"
     },
     {
      "w": "landscape",
      "zh": "风景，景色",
      "e": "🏞️",
      "ipa": "/ˈlændskeɪp/",
      "pu": 1,
      "pos": "n",
      "dec": "land 土地 + scope 看：看到的整片景色。"
     },
     {
      "w": "look after",
      "zh": "照顾，照料",
      "e": "👶",
      "ipa": "/ˈlʊk ˈæftər/",
      "pu": 1,
      "pos": "phrase",
      "dec": "look 看 + after 在后面：在后面照看，就是照顾。"
     },
     {
      "w": "bay",
      "zh": "湾",
      "e": "🌊",
      "ipa": "/beɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "bay 海湾：海岸凹进去的一块。"
     },
     {
      "w": "campsite",
      "zh": "露营地，营地",
      "e": "⛺",
      "ipa": "/ˈkæmpsaɪt/",
      "pu": 1,
      "pos": "n",
      "dec": "camp 露营 + site 地点：露营地。"
     },
     {
      "w": "canal boat",
      "zh": "运河船",
      "e": "🛶",
      "ipa": "/kəˈnæl ˈboʊt/",
      "pu": 1,
      "pos": "phrase",
      "dec": "canal 运河 + boat 船：运河船。"
     },
     {
      "w": "seaside",
      "zh": "海边",
      "e": "",
      "ipa": "/ˈsisaɪd/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "valley",
      "zh": "山谷，溪谷，谷地",
      "e": "🏔️",
      "ipa": "/ˈvæli/",
      "pu": 1,
      "pos": "n",
      "dec": "valley 山谷：两座山之间低低的地方。"
     },
     {
      "w": "scenery",
      "zh": "风景，景色",
      "e": "🏞️",
      "ipa": "/ˈsinəri/",
      "pu": 1,
      "pos": "n",
      "dec": "scene 景色 + ry：风景。"
     },
     {
      "w": "cheerful",
      "zh": "欢快的，高兴的",
      "e": "😄",
      "ipa": "/ˈtʃɪrfəl/",
      "pu": 1,
      "pos": "adj",
      "dec": "cheer 欢呼 + ful：欢快的。"
     },
     {
      "w": "classical music",
      "zh": "古典音乐",
      "e": "🎼",
      "ipa": "/ˈklæsɪkəl ˈmjuzɪk/",
      "pu": 1,
      "pos": "phrase",
      "dec": "classical 古典的 + music 音乐。"
     },
     {
      "w": "DJ",
      "zh": "流行音乐播音员，流行音乐节目主持人",
      "e": "🎧",
      "ipa": "/ˌdiˈdʒeɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "DJ = Disc Jockey：打碟的主持人。"
     },
     {
      "w": "disco",
      "zh": "迪斯科，的士高，迪斯科舞曲",
      "e": "🕺",
      "ipa": "/ˈdɪskoʊ/",
      "pu": 1,
      "pos": "n",
      "dec": "disco 迪斯科：disc 唱片 + o。"
     },
     {
      "w": "hip-hop",
      "zh": "嘻哈",
      "e": "🎤",
      "ipa": "/ˈhɪˈphɑp/",
      "pu": 1,
      "pos": "n",
      "dec": "hip-hop 嘻哈：hip 和 hop 一高一跳。"
     },
     {
      "w": "opera",
      "zh": "歌剧",
      "e": "🎼",
      "ipa": "/ˈɑprə/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "studio",
      "zh": "录音室，播音室，演播室",
      "e": "🎚️",
      "ipa": "/ˈstudɪˌoʊ/",
      "pu": 1,
      "pos": "n",
      "dec": "studio 录音室：录节目、画画的小房间。"
     },
     {
      "w": "folk music",
      "zh": "民间音乐",
      "e": "🪕",
      "ipa": "/ˈfoʊk ˈmjuzɪk/",
      "pu": 1,
      "pos": "phrase",
      "dec": "folk 民间的 + music 音乐：民间音乐。"
     }
    ],
    "sentences": [
     {
      "en": "Everyone must follow the rules.",
      "zh": "每个人都必须遵守规则。"
     },
     {
      "en": "Volunteers clean the park together.",
      "zh": "志愿者一起清扫公园。"
     },
     {
      "en": "Rules protect everyone.",
      "zh": "规则保护每个人。"
     }
    ]
   },
   {
    "id": "pu6-u3",
    "mod": 3,
    "title": "Shopping around",
    "zh": "购物攻略",
    "page": 28,
    "vocab": "购物词 · 购物场景",
    "grammar": "动词+动名词、动词+不定式（They need to sleep and play! / Do you fancy buying one?）；动名词作主语和宾语（Shopping is great! / She's keen on learning about tea.）",
    "spell": "gerunds 发音",
    "cc": "The history of money 货币的历史",
    "lit": "Where's Wanda?（故事）",
    "sel": "社交情感技能：珍惜收到的礼物",
    "m1": "Present tips on shopping",
    "m2": "Present tips on shopping",
    "exam": "Preliminary for Schools: Speaking Part 3 / Reading Part 6",
    "words": [
     {
      "w": "bargain",
      "zh": "便宜货，减价品",
      "e": "🏷️",
      "ipa": "/ˈbɑrɡɪn/",
      "pu": 1,
      "pos": "n",
      "dec": "bargain 便宜货：买到“ bargain ”就是捡便宜。"
     },
     {
      "w": "price",
      "zh": "价格",
      "e": "",
      "ipa": "/praɪs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cash",
      "zh": "现款，现金",
      "e": "💵",
      "ipa": "/kæʃ/",
      "pu": 1,
      "pos": "n",
      "dec": "cash 现金：cash machine 取款机。"
     },
     {
      "w": "dollars",
      "zh": "美元",
      "e": "💵",
      "ipa": "/ˈdɑlərz/",
      "pu": 1,
      "pos": "n",
      "dec": "dollar 美元 + s。"
     },
     {
      "w": "cents",
      "zh": "美分（cent 的复数）",
      "e": "🪙",
      "ipa": "/sents/",
      "pu": 1,
      "pos": "n",
      "dec": "cent 美分 + s：一百 cents 是一 dollar。"
     },
     {
      "w": "discount",
      "zh": "减价，折扣",
      "e": "🏷️",
      "ipa": "/ˈdɪskaʊnt/",
      "pu": 1,
      "pos": "n",
      "dec": "dis 去掉 + count 数：把价钱“数掉”一部分。"
     }
    ],
    "sentences": [
     {
      "en": "It was brave of him to speak first.",
      "zh": "他第一个发言很勇敢。"
     },
     {
      "en": "Patient people make good teachers.",
      "zh": "有耐心的人能成为好老师。"
     },
     {
      "en": "Helpful students are always welcome.",
      "zh": "乐于助人的学生总是受欢迎。"
     }
    ]
   },
   {
    "id": "pu6-r1",
    "mod": 0,
    "title": "Review 1-3",
    "zh": "复习 1-3 单元",
    "page": 0,
    "vocab": "",
    "grammar": "复习：形容词+介词、so/nor 短答、关系从句、比较结构、动词+动名词",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "exam": "",
    "words": [
     {
      "w": "learn",
      "zh": "学习",
      "e": "🧠",
      "reuse": true,
      "pos": "v",
      "ipa": "/lɜrn/",
      "pu": 1
     },
     {
      "w": "understand",
      "zh": "明白",
      "e": "",
      "reuse": true,
      "pos": "v",
      "ipa": "/ʌndərˈstænd/",
      "pu": 1
     },
     {
      "w": "remember",
      "zh": "记住",
      "e": "",
      "reuse": true,
      "pos": "v",
      "ipa": "/rɪˈmembər/",
      "pu": 1
     },
     {
      "w": "forget",
      "zh": "忘记",
      "e": "",
      "reuse": true,
      "pos": "v",
      "ipa": "/fərˈɡet/",
      "pu": 1
     },
     {
      "w": "spell",
      "zh": "拼写",
      "e": "",
      "reuse": true,
      "pos": "v",
      "ipa": "/spel/",
      "pu": 1
     },
     {
      "w": "question",
      "zh": "问题",
      "e": "❓",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈkwestʃən/",
      "pu": 1
     },
     {
      "w": "rule",
      "zh": "规则",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/rul/",
      "pu": 1
     },
     {
      "w": "protect",
      "zh": "保护",
      "e": "🛡️",
      "reuse": true,
      "pos": "v",
      "ipa": "/prəˈtekt/",
      "pu": 1
     },
     {
      "w": "team",
      "zh": "团队",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/tim/",
      "pu": 1
     },
     {
      "w": "volunteer",
      "zh": "志愿者",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/vɑlənˈtɪr/",
      "pu": 1
     },
     {
      "w": "kind",
      "zh": "善良的",
      "e": "💞",
      "reuse": true,
      "pos": "adj",
      "ipa": "/kaɪnd/",
      "pu": 1
     },
     {
      "w": "honest",
      "zh": "诚实的",
      "e": "🤞",
      "reuse": true,
      "pos": "adj",
      "ipa": "/ˈɑnəst/",
      "pu": 1
     },
     {
      "w": "patient",
      "zh": "耐心的",
      "e": "",
      "reuse": true,
      "pos": "adj",
      "ipa": "/ˈpeɪʃənt/",
      "pu": 1
     },
     {
      "w": "careful",
      "zh": "小心的",
      "e": "",
      "reuse": true,
      "pos": "adj",
      "ipa": "/ˈkerfəl/",
      "pu": 1
     }
    ]
   },
   {
    "id": "pu6-u4",
    "mod": 4,
    "title": "Getting about",
    "zh": "出行交通",
    "page": 42,
    "vocab": "乘飞机旅行 · 周边出行",
    "grammar": "被动语态复习（Singapore Airport was built to be fun. / It has been open since 2011.）；短语动词与宾语（He put on his swimming trunks. / He put them on.）",
    "spell": "弱读形式",
    "cc": "Women aviators 女飞行员 Amy Johnson",
    "lit": "How we got back from our holiday（科幻故事）",
    "sel": "社交情感技能：保持冷静",
    "m1": "Write a travel guide",
    "m2": "Write a travel guide",
    "exam": "Preliminary for Schools: Reading Part 2 / Listening Part 2",
    "words": [
     {
      "w": "airport",
      "zh": "机场",
      "e": "🛫",
      "ipa": "/ˈerpɔrt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "boarding pass",
      "zh": "登机牌",
      "e": "🎫",
      "ipa": "/ˈbɔrdɪŋ ˈpæs/",
      "pu": 1,
      "pos": "phrase",
      "dec": "boarding 登机 + pass 通行证：登机牌。"
     },
     {
      "w": "check-in",
      "zh": "办理登机、入住等手续，报到，登记",
      "e": "🛎️",
      "ipa": "/ˈtʃeˈkɪn/",
      "pu": 1,
      "pos": "n",
      "dec": "check 检查 + in 进入：办理登机、入住手续。"
     },
     {
      "w": "departures",
      "zh": "出发，离开，启程",
      "e": "🛫",
      "ipa": "/dɪˈpɑrtʃərz/",
      "pu": 1,
      "pos": "n",
      "dec": "depart 出发 + ures：航班出发。"
     },
     {
      "w": "arrivals",
      "zh": "到达，抵达",
      "e": "🛬",
      "ipa": "/əˈraɪvəlz/",
      "pu": 1,
      "pos": "n",
      "dec": "arrive 到达 + als：航班到达。"
     },
     {
      "w": "duty-free",
      "zh": "免税的，免关税的",
      "e": "🛃",
      "ipa": "/ˈdutiˈfri/",
      "pu": 1,
      "pos": "adj",
      "dec": "duty 税 + free 免：免税的。"
     },
     {
      "w": "gate",
      "zh": "登机口；大门",
      "e": "🚪",
      "ipa": "/ɡeɪt/",
      "pu": 1,
      "pos": "n",
      "dec": "gate 大门；在机场里就是“登机口”。"
     },
     {
      "w": "take off",
      "zh": "起飞；脱下",
      "e": "🛫",
      "ipa": "/ˈteɪk ˈɔf/",
      "pu": 1,
      "pos": "phrase",
      "dec": "take off 起飞：飞机「脱开」地面飞起来；脱衣服是另一个意思，看句子判断。"
     },
     {
      "w": "land",
      "zh": "降落；陆地",
      "e": "",
      "ipa": "/lænd/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "exchange rate",
      "zh": "汇率，兑换率，汇价",
      "e": "💱",
      "ipa": "/eˈkstʃeɪndʒ ˈreɪt/",
      "pu": 1,
      "pos": "phrase",
      "dec": "exchange 兑换 + rate 比率：汇率。"
     },
     {
      "w": "announcement",
      "zh": "广播通知；公告",
      "e": "📢",
      "ipa": "/əˈnaʊnsmənt/",
      "pu": 1,
      "pos": "n",
      "dec": "announce 宣布 + ment：广播通知。"
     },
     {
      "w": "security",
      "zh": "安检；安全",
      "e": "🛡️",
      "ipa": "/sɪˈkjʊrrɪti/",
      "pu": 1,
      "pos": "n",
      "dec": "secure 安全的 + ity：安检、安保。"
     },
     {
      "w": "hot air balloon",
      "zh": "热气球",
      "e": "🎈",
      "ipa": "/ˈhɑt ˈer bəˈlun/",
      "pu": 1,
      "pos": "phrase",
      "dec": "hot 热 + air 空气 + balloon 气球：热气球。"
     },
     {
      "w": "airship",
      "zh": "飞艇，飞船",
      "e": "🛰️",
      "ipa": "/ˈerʃɪp/",
      "pu": 1,
      "pos": "n",
      "dec": "air 空气 + ship 船：飞艇。"
     },
     {
      "w": "spaceport",
      "zh": "宇航中心，航天发射场",
      "e": "🚀",
      "ipa": "/ˈspeɪspɔrt/",
      "pu": 1,
      "pos": "n",
      "dec": "space 太空 + port 港口：航天发射场。"
     },
     {
      "w": "ferry",
      "zh": "渡船，摆渡",
      "e": "⛴️",
      "ipa": "/ˈferi/",
      "pu": 1,
      "pos": "n",
      "dec": "ferry 渡船：载人过河的船。"
     },
     {
      "w": "passport",
      "zh": "护照",
      "e": "🛂",
      "ipa": "/ˈpæspɔrt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "luggage",
      "zh": "行李",
      "e": "",
      "ipa": "/ˈlʌɡədʒ/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "tunnel",
      "zh": "隧道，地道",
      "e": "🚇",
      "ipa": "/ˈtənəl/",
      "pu": 1,
      "pos": "n",
      "dec": "tunnel 来自法语 tonnel（桶）——隧道就是「桶形的」通道"
     },
     {
      "w": "tram",
      "zh": "有轨电车（英式）",
      "e": "🚋",
      "ipa": "/træm/",
      "pu": 1,
      "pos": "n",
      "dec": "tram 有轨电车：track 轨道 + am。"
     },
     {
      "w": "tour guide",
      "zh": "导游",
      "e": "🧭",
      "ipa": "/ˈtʊr ˈɡaɪd/",
      "pu": 1,
      "pos": "phrase",
      "dec": "tour 旅行 + guide 向导：导游。"
     },
     {
      "w": "guide book",
      "zh": "指南书，旅行指南",
      "e": "📖",
      "ipa": "/ˈɡaɪd ˈbʊk/",
      "pu": 1,
      "pos": "phrase",
      "dec": "guide 引导 + book 书：旅行指南。"
     },
     {
      "w": "backpacker",
      "zh": "背包旅行者，背包客",
      "e": "🎒",
      "ipa": "/ˈbækpækər/",
      "pu": 1,
      "pos": "n",
      "dec": "back 背 + pack 包 + er 人：背包客。"
     },
     {
      "w": "waiting room",
      "zh": "等候室，候诊室",
      "e": "🪑",
      "ipa": "/ˈweɪtɪŋ ˈrum/",
      "pu": 1,
      "pos": "phrase",
      "dec": "wait 等待 + room 房间：候车室。"
     }
    ],
    "sentences": [
     {
      "en": "Phones are cheaper than before.",
      "zh": "手机比以前便宜了。"
     },
     {
      "en": "Screens are bigger this year.",
      "zh": "今年的屏幕更大了。"
     },
     {
      "en": "Don't spend too much time on screens.",
      "zh": "别在屏幕上花太多时间。"
     }
    ]
   },
   {
    "id": "pu6-u5",
    "mod": 5,
    "title": "Study smarter",
    "zh": "高效学习",
    "page": 54,
    "vocab": "教育 · 个人感受",
    "grammar": "一般过去时与现在完成时的时间短语（Ten days ago, I borrowed some books. / I have never felt so great!）；过去完成时（I thought that I could never get good marks. / There were two essay questions that I hadn't seen!）",
    "spell": "句子重音",
    "cc": "Education in the past 100 年前的学校",
    "lit": "My first camping trip（故事）",
    "sel": "社交情感技能：面对恐惧",
    "m1": "Do a quiz",
    "m2": "Do a quiz",
    "exam": "Preliminary for Schools: Reading Part 5 / Writing Part 2 (an article or a story)",
    "words": [
     {
      "w": "certificate",
      "zh": "证明，证书",
      "e": "📜",
      "ipa": "/səˈrtɪfɪkət/",
      "pu": 1,
      "pos": "n",
      "dec": "cert 确定 + ificate：证明你学会了的证书。"
     },
     {
      "w": "instructions",
      "zh": "用法说明，操作指南",
      "e": "📋",
      "ipa": "/ˌɪnˈstrəkʃənz/",
      "pu": 1,
      "pos": "n",
      "dec": "instruct（指导）+ -ion + s：指示"
     },
     {
      "w": "essay",
      "zh": "短文，论说文",
      "e": "✍️",
      "ipa": "/ˈeseɪ/",
      "pu": 1,
      "pos": "n",
      "dec": "essay 短文：考试里写的一篇文章。"
     },
     {
      "w": "information",
      "zh": "消息，资料，情报",
      "e": "ℹ️",
      "ipa": "/ˌɪnˌfɔrˈmeɪʃən/",
      "pu": 1,
      "pos": "n",
      "dec": "inform（告知）+ ation——告知你的东西 = 信息（不可数）"
     },
     {
      "w": "level",
      "zh": "水平",
      "e": "📊",
      "ipa": "/ˈlevəl/",
      "pu": 1,
      "pos": "n",
      "dec": "level 水平、等级：一层一层往上。"
     },
     {
      "w": "mark",
      "zh": "分数",
      "e": "✅",
      "ipa": "/mɑrk/",
      "pu": 1,
      "pos": "n",
      "dec": "mark 分数；也指“记号”，老师打在试卷上的记号就是分数。"
     },
     {
      "w": "project",
      "zh": "项目，计划",
      "e": "📐",
      "ipa": "/prɑˈʤɛkt/",
      "pu": 1,
      "pos": "n",
      "dec": "pro（向前）+ ject（投）——向前推进的事 = 项目"
     },
     {
      "w": "term",
      "zh": "学期",
      "e": "📅",
      "ipa": "/tɜrm/",
      "pu": 1,
      "pos": "n",
      "dec": "term 学期：一段时间。"
     },
     {
      "w": "test",
      "zh": "测验",
      "e": "",
      "ipa": "/test/",
      "pu": 1,
      "pos": "n"
     }
    ],
    "sentences": [
     {
      "en": "We recycle so that we protect the earth.",
      "zh": "我们回收利用以保护地球。"
     },
     {
      "en": "Fresh air matters to everyone.",
      "zh": "新鲜空气对每个人都重要。"
     },
     {
      "en": "Small actions make a big change.",
      "zh": "小行动带来大改变。"
     }
    ]
   },
   {
    "id": "pu6-u6",
    "mod": 6,
    "title": "Good job!",
    "zh": "好工作！",
    "page": 66,
    "vocab": "职业 · 工作",
    "grammar": "情态动词表推测（It must be an old printer. / I think it might be an old hairdryer. / It can't be an ice-cream maker.）；现在完成进行时（I have been working full-time for the last four years.）",
    "spell": "词群的连读",
    "cc": "Economic sectors 产业链与服务",
    "lit": "The daydreamer（故事）",
    "sel": "社交情感技能：主动进取",
    "m1": "Write about your dream job",
    "m2": "Write about your dream job",
    "exam": "Preliminary for Schools: Listening Part 4 / Reading Part 6",
    "words": [
     {
      "w": "architect",
      "zh": "建筑师",
      "e": "🏗️",
      "ipa": "/ˈɑrkəˌtɛkt/",
      "pu": 1,
      "pos": "n",
      "dec": "archi-（主要的）+ tect（建造者）：主要的建造者 = 建筑师"
     },
     {
      "w": "programmer",
      "zh": "程序员，程序设计员",
      "e": "💻",
      "ipa": "/ˈproʊɡræmər/",
      "pu": 1,
      "pos": "n",
      "dec": "program 程序 + er 人：程序员。"
     },
     {
      "w": "postal worker",
      "zh": "邮递员",
      "e": "📮",
      "ipa": "/ˈpoʊstəl ˈwɜkər/",
      "pu": 1,
      "pos": "phrase",
      "dec": "postal 邮政的 + worker 工作人员：邮递员。"
     },
     {
      "w": "hairdresser",
      "zh": "美发师，理发师",
      "e": "💇",
      "ipa": "/ˈherdresər/",
      "pu": 1,
      "pos": "n",
      "dec": "hair 头发 + dresser 整理的人：理发师。"
     },
     {
      "w": "actor",
      "zh": "演员",
      "e": "🎭",
      "ipa": "/ˈæktər/",
      "pu": 1,
      "pos": "n",
      "dec": "act 表演 + or 人：演员。"
     },
     {
      "w": "librarian",
      "zh": "图书馆馆长，图书馆管理员",
      "e": "📚",
      "ipa": "/laɪˈbreriən/",
      "pu": 1,
      "pos": "n",
      "dec": "library 图书馆 + an 人：图书管理员。"
     },
     {
      "w": "scientist",
      "zh": "科学家",
      "e": "🔬",
      "ipa": "/ˈsaɪəntɪst/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "sailor",
      "zh": "水手",
      "e": "⚓",
      "ipa": "/ˈseɪlər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "publisher",
      "zh": "出版者，出版商，出版社",
      "e": "📖",
      "ipa": "/ˈpʌblɪʃər/",
      "pu": 1,
      "pos": "n",
      "dec": "publish 出版 + er 人：出版商。"
     },
     {
      "w": "politician",
      "zh": "从政者，政治家",
      "e": "🏛️",
      "ipa": "/ˌpɑlɪˈtɪʃən/",
      "pu": 1,
      "pos": "n",
      "dec": "politics 政治 + ian 人：政治家。"
     },
     {
      "w": "full-time",
      "zh": "全职的，全日制的，专职的",
      "e": "🕘",
      "ipa": "/ˈfʊˈltaɪm/",
      "pu": 1,
      "pos": "adj",
      "dec": "full 满的 + time 时间：全职的。"
     },
     {
      "w": "part-time",
      "zh": "兼职的，非全日制的，部分时间的",
      "e": "⏱️",
      "ipa": "/ˈpɑˈrttaɪm/",
      "pu": 1,
      "pos": "adj",
      "dec": "part 部分 + time 时间：兼职的。"
     },
     {
      "w": "unemployed",
      "zh": "未被雇用的，失业的",
      "e": "🔍",
      "ipa": "/ʌneˈmplɔɪd/",
      "pu": 1,
      "pos": "adj",
      "dec": "un 不 + employ 雇用 + ed：失业的。"
     },
     {
      "w": "colleague",
      "zh": "同事，同僚",
      "e": "👥",
      "ipa": "/ˈkɑliɡ/",
      "pu": 1,
      "pos": "n",
      "dec": "col 一起 + league 联盟：同事。"
     },
     {
      "w": "earn",
      "zh": "赚得，挣钱",
      "e": "💰",
      "ipa": "/ɜn/",
      "pu": 1,
      "pos": "v",
      "dec": "earn 挣钱：earn money 赚钱。"
     },
     {
      "w": "quit",
      "zh": "停止，戒掉（美式口语）",
      "e": "🚪",
      "ipa": "/kwɪt/",
      "pu": 1,
      "pos": "v",
      "dec": "quit 停止、辞职：quiet 安静——quit 工作，安静离开。"
     },
     {
      "w": "career",
      "zh": "职业，事业",
      "e": "🚀",
      "ipa": "/kəˈrɪr/",
      "pu": 1,
      "pos": "n",
      "dec": "career 职业生涯：和 car 车没关系，是“一路跑过来的路”。"
     },
     {
      "w": "salary",
      "zh": "薪金，薪水",
      "e": "💴",
      "ipa": "/ˈsæləri/",
      "pu": 1,
      "pos": "n",
      "dec": "salary 薪水：古罗马用 salt 盐发工资，salary 和 salt 同源。"
     },
     {
      "w": "boss",
      "zh": "上司，领导，领班",
      "e": "👔",
      "ipa": "/bɔs/",
      "pu": 1,
      "pos": "n",
      "dec": "boss 老板：说话算数的人。"
     },
     {
      "w": "retire",
      "zh": "退职，退休",
      "e": "🛋️",
      "ipa": "/rɪˈtaɪər/",
      "pu": 1,
      "pos": "v",
      "dec": "re 回 + tire 疲倦：累了就退休。"
     },
     {
      "w": "staff",
      "zh": "全体员工，全体雇员",
      "e": "👨‍💼",
      "ipa": "/stæf/",
      "pu": 1,
      "pos": "n",
      "dec": "staff 全体员工：一根“杆”上站着的都是人。"
     }
    ],
    "sentences": [
     {
      "en": "I used to lose my keys.",
      "zh": "我以前总是丢钥匙。"
     },
     {
      "en": "The city has changed a lot.",
      "zh": "这座城市变了很多。"
     },
     {
      "en": "Change starts with a small step.",
      "zh": "改变从小小一步开始。"
     }
    ]
   },
   {
    "id": "pu6-r2",
    "mod": 0,
    "title": "Review 4-6",
    "zh": "复习 4-6 单元",
    "page": 0,
    "vocab": "",
    "grammar": "复习：被动语态、短语动词、过去完成时、情态推测、现在完成进行时",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "exam": "",
    "words": [
     {
      "w": "computer",
      "zh": "电脑",
      "e": "💻",
      "reuse": true,
      "pos": "n",
      "ipa": "/kəmˈpjutər/",
      "pu": 1
     },
     {
      "w": "screen",
      "zh": "屏幕",
      "e": "🖥️",
      "reuse": true,
      "pos": "n",
      "ipa": "/skrin/",
      "pu": 1
     },
     {
      "w": "video",
      "zh": "视频",
      "e": "📹",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈvɪdioʊ/",
      "pu": 1
     },
     {
      "w": "magazine",
      "zh": "杂志",
      "e": "📔",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈmæɡəzin/",
      "pu": 1
     },
     {
      "w": "environment",
      "zh": "环境",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ɪnˈvaɪrənmənt/",
      "pu": 1
     },
     {
      "w": "recycle",
      "zh": "回收利用",
      "e": "♻️",
      "reuse": true,
      "pos": "v",
      "ipa": "/riˈsaɪkəl/",
      "pu": 1
     },
     {
      "w": "energy",
      "zh": "能源",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈenərdʒi/",
      "pu": 1
     },
     {
      "w": "fresh",
      "zh": "新鲜的",
      "e": "",
      "reuse": true,
      "pos": "adj",
      "ipa": "/freʃ/",
      "pu": 1
     },
     {
      "w": "history",
      "zh": "历史",
      "e": "📜",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈhɪstəri/",
      "pu": 1
     },
     {
      "w": "future",
      "zh": "未来",
      "e": "🚀",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈfjutʃər/",
      "pu": 1
     },
     {
      "w": "continue",
      "zh": "继续",
      "e": "⏭️",
      "reuse": true,
      "pos": "v",
      "ipa": "/kənˈtɪnju/",
      "pu": 1
     },
     {
      "w": "change",
      "zh": "改变",
      "e": "",
      "reuse": true,
      "pos": "v",
      "dec": "change 来自拉丁 cambiare（交换）——改变；买东西找回的“零钱”也是它。",
      "pu": 1,
      "ipa": "/tʃeɪndʒ/"
     },
     {
      "w": "become",
      "zh": "变成",
      "e": "",
      "reuse": true,
      "pos": "v",
      "ipa": "/bɪˈkʌm/",
      "pu": 1
     },
     {
      "w": "grow",
      "zh": "生长",
      "e": "",
      "reuse": true,
      "pos": "v",
      "ipa": "/ɡroʊ/",
      "pu": 1
     }
    ]
   },
   {
    "id": "pu6-u7",
    "mod": 7,
    "title": "It's the law!",
    "zh": "这是法律！",
    "page": 80,
    "vocab": "新闻报道 · 转述动词",
    "grammar": "间接引语（He said she could walk in a circle or go to jail! / He said that the man had to do a bike ride for charity.）；间接引语的疑问句（Luis asked Clara why her hair was wet. / Luis asked Dan if he could tell him the answer.）",
    "spell": "对比重音",
    "cc": "Forensic science 指纹的发明",
    "lit": "The hours（报纸文章）",
    "sel": "社交情感技能：诚实",
    "m1": "Write a news report",
    "m2": "Write a news report",
    "exam": "Preliminary for Schools: Reading Part 3 / Listening Part 2",
    "words": [
     {
      "w": "cucumber",
      "zh": "黄瓜",
      "e": "🥒",
      "ipa": "/ˈkjukəmbər/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "pear",
      "zh": "梨",
      "e": "🍐",
      "ipa": "/per/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "spinach",
      "zh": "菠菜",
      "e": "🥬",
      "ipa": "/ˈspɪnɪtʃ/",
      "pu": 1,
      "pos": "n",
      "dec": "spinach 菠菜：绿叶菜，补铁。"
     },
     {
      "w": "rice",
      "zh": "米饭",
      "e": "🍚",
      "ipa": "/raɪs/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "cream",
      "zh": "奶油，乳脂",
      "e": "🥛",
      "ipa": "/krim/",
      "pu": 1,
      "pos": "n",
      "dec": "cream 来自古法语 cresme（油脂，源自晚期拉丁「涂的油」）——cream 就是「涂的」东西"
     },
     {
      "w": "interrupt",
      "zh": "打断，打扰",
      "e": "⛔",
      "ipa": "/ˈɪntəˌrʌpt/",
      "pu": 1,
      "pos": "v",
      "dec": "inter 在中间 + rupt 断：把话从中间打断。"
     },
     {
      "w": "starter",
      "zh": "开胃菜",
      "e": "🥗",
      "ipa": "/ˈstɑrtər/",
      "pu": 1,
      "pos": "n",
      "dec": "start 开始 + er：开胃菜，一顿饭的“开始”。"
     },
     {
      "w": "main course",
      "zh": "主菜",
      "e": "🍲",
      "ipa": "/ˈmeɪn ˈkɔrs/",
      "pu": 1,
      "pos": "phrase",
      "dec": "main 主要的 + course 一道菜：主菜。"
     },
     {
      "w": "tuna",
      "zh": "金枪鱼",
      "e": "🐟",
      "ipa": "/ˈtunə/",
      "pu": 1,
      "pos": "n",
      "dec": "tuna 金枪鱼：一种大海鱼。"
     },
     {
      "w": "claim",
      "zh": "声称，断言",
      "e": "📣",
      "ipa": "/kleɪm/",
      "pu": 1,
      "pos": "v",
      "dec": "claim 声称：大声说出来。"
     },
     {
      "w": "demand",
      "zh": "强烈要求",
      "e": "📢",
      "ipa": "/dɪˈmænd/",
      "pu": 1,
      "pos": "v",
      "dec": "demand 强烈要求：de + mand 命令。"
     },
     {
      "w": "dessert",
      "zh": "甜点",
      "e": "🍰",
      "ipa": "/dɪˈzərt/",
      "pu": 1,
      "pos": "n",
      "dec": "dessert 来自法语 desservir（收拾桌子）——dessert 是「收拾完桌子后上的」甜点"
     },
     {
      "w": "scream",
      "zh": "尖叫",
      "e": "😱",
      "ipa": "/skrim/",
      "pu": 1,
      "pos": "v",
      "dec": "scream 是拟声词（尖叫的声音）"
     },
     {
      "w": "complain",
      "zh": "诉说",
      "e": "😤",
      "ipa": "/kəˈmpleɪn/",
      "pu": 1,
      "pos": "v",
      "dec": "com + plain 抱怨：plain 有“诉说”的意思。"
     },
     {
      "w": "whisper",
      "zh": "耳语，低语，小声说",
      "e": "🤫",
      "ipa": "/hˈwɪspər/",
      "pu": 1,
      "pos": "v",
      "dec": "whisper 是拟声词（嘘嘘声）"
     },
     {
      "w": "suggest",
      "zh": "建议",
      "e": "",
      "ipa": "/səɡˈdʒest/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "curry",
      "zh": "咖喱菜肴",
      "e": "🍛",
      "ipa": "/ˈkɜri/",
      "pu": 1,
      "pos": "n",
      "dec": "curry 咖喱：印度风味的辣酱菜。"
     },
     {
      "w": "coconut",
      "zh": "椰子",
      "e": "🥥",
      "ipa": "/ˈkoʊkənʌt/",
      "pu": 1,
      "pos": "n"
     },
     {
      "w": "ask",
      "zh": "问",
      "e": "",
      "ipa": "/æsk/",
      "pu": 1,
      "pos": "v"
     },
     {
      "w": "reply",
      "zh": "回答，答复",
      "e": "↩️",
      "ipa": "/rɪˈplaɪ/",
      "pu": 1,
      "pos": "v",
      "dec": "re 回 + ply 折：把话“折回去”就是回答。"
     }
    ],
    "sentences": [
     {
      "en": "If it costs too much, I won't buy it.",
      "zh": "如果太贵，我就不买。"
     },
     {
      "en": "Make a list before you shop.",
      "zh": "购物前列张清单。"
     },
     {
      "en": "Needs come before wants.",
      "zh": "需要先于想要。"
     }
    ]
   },
   {
    "id": "pu6-u8",
    "mod": 8,
    "title": "Fantastic flavours",
    "zh": "美味佳肴",
    "page": 92,
    "vocab": "三道式套餐 · 描写食物",
    "grammar": "反身代词（We really enjoyed ourselves! / My mum makes them herself.）；too 和 enough（They are too messy to hold in your hands. / It is not sweet enough for me to want to drink.）",
    "spell": "语调",
    "cc": "Food labels 学会看食品标签",
    "lit": "The girl who turned blue（剧本）",
    "sel": "社交情感技能：努力带来成功",
    "m1": "Write a café review",
    "m2": "Write a café review",
    "exam": "Preliminary for Schools: Listening Part 3 / Speaking Part 4",
    "words": [
     {
      "w": "junk food",
      "zh": "垃圾食品",
      "e": "🍔",
      "ipa": "/ˈdʒʌŋk ˈfud/",
      "pu": 1,
      "pos": "phrase",
      "dec": "junk 垃圾 + food 食物：垃圾食品。"
     },
     {
      "w": "greasy",
      "zh": "沾油脂的，油污的",
      "e": "🫒",
      "ipa": "/ˈɡrizi/",
      "pu": 1,
      "pos": "adj",
      "dec": "grease 油脂 + y：油腻的。"
     },
     {
      "w": "treat myself",
      "zh": "犒劳自己",
      "e": "🎁",
      "ipa": "/ˈtrit maɪˈself/",
      "pu": 1,
      "pos": "phrase",
      "dec": "treat 款待 + myself 我自己：请自己吃顿好的。"
     },
     {
      "w": "convenient",
      "zh": "方便的，便利的",
      "e": "👍",
      "ipa": "/kəˈnvinɪənt/",
      "pu": 1,
      "pos": "adj",
      "dec": "con + ven 来 + ient：来得正好就是方便的。"
     },
     {
      "w": "chef",
      "zh": "厨师，主厨",
      "e": "👨‍🍳",
      "ipa": "/ʃɛf/",
      "pu": 1,
      "pos": "n",
      "dec": "chef 来自法语 chef（头儿）——chef 就是「厨房的头儿」。chief 首领同根"
     },
     {
      "w": "tasty",
      "zh": "美味的",
      "e": "😋",
      "ipa": "/ˈteɪsti/",
      "pu": 1,
      "pos": "adj",
      "dec": "taste 味道 + y：好吃的。"
     },
     {
      "w": "independent",
      "zh": "自治的，独立的",
      "e": "🦅",
      "ipa": "/ˌɪndɪˈpendənt/",
      "pu": 1,
      "pos": "adj",
      "dec": "in 不 + depend 依靠 + ent：独立的。"
     },
     {
      "w": "nutrition",
      "zh": "营养，滋养",
      "e": "🥗",
      "ipa": "/njuˈtrɪʃən/",
      "pu": 1,
      "pos": "n",
      "dec": "nutri 营养 + tion：营养。"
     },
     {
      "w": "table manners",
      "zh": "餐桌礼仪",
      "e": "🍽️",
      "ipa": "/ˈteɪbəl ˈmænərz/",
      "pu": 1,
      "pos": "phrase",
      "dec": "table 餐桌 + manners 礼貌：餐桌礼仪。"
     },
     {
      "w": "savoury",
      "zh": "咸味的，辛辣的",
      "e": "🧂",
      "ipa": "/ˈseɪvɜri/",
      "pu": 1,
      "pos": "adj",
      "dec": "savour 味道 + y：咸香的、可口的。"
     },
     {
      "w": "dessert",
      "zh": "甜点",
      "e": "🍰",
      "ipa": "/dɪˈzərt/",
      "pu": 1,
      "pos": "n",
      "dec": "dessert 来自法语 desservir（收拾桌子）——dessert 是「收拾完桌子后上的」甜点"
     },
     {
      "w": "main course",
      "zh": "主菜",
      "e": "🍲",
      "ipa": "/ˈmeɪn ˈkɔrs/",
      "pu": 1,
      "pos": "phrase",
      "dec": "main 主要的 + course 一道菜：主菜。"
     },
     {
      "w": "starter",
      "zh": "开胃菜",
      "e": "🥗",
      "ipa": "/ˈstɑrtər/",
      "pu": 1,
      "pos": "n",
      "dec": "start 开始 + er：开胃菜，一顿饭的“开始”。"
     },
     {
      "w": "creamy",
      "zh": "含奶油的，含油脂的",
      "e": "🥛",
      "ipa": "/ˈkrimi/",
      "pu": 1,
      "pos": "adj",
      "dec": "cream 奶油 + y：奶油般的。"
     },
     {
      "w": "cuisine",
      "zh": "烹饪，风味",
      "e": "👨‍🍳",
      "ipa": "/kwɪˈzin/",
      "pu": 1,
      "pos": "n",
      "dec": "cuisine 烹饪、菜系：法语借词，读 /kwɪˈziːn/。"
     },
     {
      "w": "ingredients",
      "zh": "原料，配料，成分",
      "e": "🧾",
      "ipa": "/ɪˈŋɡridiənts/",
      "pu": 1,
      "pos": "n",
      "dec": "ingred 进入 + ients：放进菜里的东西就是配料。"
     },
     {
      "w": "recipe",
      "zh": "烹饪法，食谱",
      "e": "📋",
      "ipa": "/ˈrɛsəpi/",
      "pu": 1,
      "pos": "n",
      "dec": "recipe 来自拉丁 recipere（拿）——recipe 就是「拿来做」的方子 = 食谱"
     }
    ],
    "sentences": [
     {
      "en": "Have you ever been abroad?",
      "zh": "你出过国吗？"
     },
     {
      "en": "Every culture has its own festivals.",
      "zh": "每种文化都有自己的节日。"
     },
     {
      "en": "Be curious, not judgemental.",
      "zh": "保持好奇，不要评判。"
     }
    ]
   },
   {
    "id": "pu6-u9",
    "mod": 9,
    "title": "Raining cats and dogs",
    "zh": "倾盆大雨",
    "page": 104,
    "vocab": "天气 · 天气形容词",
    "grammar": "第一/第二条件句复习（If it is sunny this weekend, I will play football and fly my kite. / I would be delighted if there was no more lightning!）；I wish …（I wish it was snowing today. / I wish I could talk to animals.）",
    "spell": "条件句的语调",
    "cc": "Wild weather 飓风的形成",
    "lit": "Lost in the hills（故事）",
    "sel": "社交情感技能：觉察决定对他人影响",
    "m1": "Present a weather forecast",
    "m2": "Present a weather forecast",
    "exam": "Preliminary for Schools: Reading Part 1 (an email) / Speaking Part 3",
    "words": [
     {
      "w": "freezing",
      "zh": "极冷的",
      "e": "🥶",
      "ipa": "/ˈfrizɪŋ/",
      "pu": 1,
      "pos": "adj",
      "dec": "freeze 冻 + ing：冻僵的。"
     },
     {
      "w": "snowy",
      "zh": "下雪的",
      "e": "🌨️",
      "ipa": "/ˈsnoʊi/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "icy",
      "zh": "冰冷的",
      "e": "🧊",
      "ipa": "/ˈaɪsi/",
      "pu": 1,
      "pos": "adj",
      "dec": "ice 冰 + y：冰冷的。"
     },
     {
      "w": "dry",
      "zh": "干的",
      "e": "🏜️",
      "ipa": "/draɪ/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "mild",
      "zh": "不严重的，轻微的",
      "e": "🌤️",
      "ipa": "/maɪld/",
      "pu": 1,
      "pos": "adj",
      "dec": "mild 温和的：天气不冷不热。"
     },
     {
      "w": "wet",
      "zh": "湿的",
      "e": "💦",
      "ipa": "/wet/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "humid",
      "zh": "潮湿的，湿热的",
      "e": "💧",
      "ipa": "/ˈhjumɪd/",
      "pu": 1,
      "pos": "adj",
      "dec": "humid 潮湿的：空气里水多。"
     },
     {
      "w": "cool",
      "zh": "凉爽",
      "e": "",
      "ipa": "/kul/",
      "pu": 1,
      "pos": "adj"
     },
     {
      "w": "typical",
      "zh": "典型的，有代表性的",
      "e": "✅",
      "ipa": "/ˈtɪpɪkəl/",
      "pu": 1,
      "pos": "adj",
      "dec": "type 类型 + ical：典型的。"
     },
     {
      "w": "weather forecast",
      "zh": "天气预报，天气预测",
      "e": "📺",
      "ipa": "/ˈweðər ˈfɔrkæst/",
      "pu": 1,
      "pos": "phrase",
      "dec": "weather 天气 + forecast 预报：天气预报。"
     },
     {
      "w": "thunderstorm",
      "zh": "雷雨，雷暴，雷雨交加",
      "e": "⛈️",
      "ipa": "/ˈθʌndəˌrstɔrm/",
      "pu": 1,
      "pos": "n",
      "dec": "thunder 雷 + storm 暴风雨：雷暴。"
     },
     {
      "w": "lightning",
      "zh": "闪电",
      "e": "⚡",
      "ipa": "/ˈlaɪtnɪŋ/",
      "pu": 1,
      "pos": "n",
      "dec": "light 光 + ning：天空中一道强光，就是闪电。"
     },
     {
      "w": "blizzard",
      "zh": "暴风雪",
      "e": "❄️",
      "ipa": "/ˈblɪzərd/",
      "pu": 1,
      "pos": "n",
      "dec": "blizzard 暴风雪：风雪极大。"
     },
     {
      "w": "drizzle",
      "zh": "下毛毛雨，下蒙蒙细雨",
      "e": "🌧️",
      "ipa": "/ˈdrɪzəl/",
      "pu": 1,
      "pos": "n",
      "dec": "drizzle 毛毛雨：细细的小雨。"
     },
     {
      "w": "breeze",
      "zh": "微风，和风",
      "e": "🍃",
      "ipa": "/briz/",
      "pu": 1,
      "pos": "n",
      "dec": "breeze 微风：轻轻吹的风。"
     }
    ],
    "sentences": [
     {
      "en": "My goal is to pass the B1 exam.",
      "zh": "我的目标是通过 B1 考试。"
     },
     {
      "en": "Practice makes perfect.",
      "zh": "熟能生巧。"
     },
     {
      "en": "Plan your work, then work your plan.",
      "zh": "计划你的学习，然后执行它。"
     }
    ]
   },
   {
    "id": "pu6-r3",
    "mod": 0,
    "title": "Review 7-9",
    "zh": "复习 7-9 单元",
    "page": 0,
    "vocab": "",
    "grammar": "复习：间接引语、反身代词、too/enough、第一/第二条件句、I wish",
    "spell": "",
    "cc": "",
    "lit": "",
    "sel": "",
    "m1": "",
    "m2": "",
    "exam": "",
    "words": [
     {
      "w": "money",
      "zh": "钱",
      "e": "💰",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈmʌni/",
      "pu": 1
     },
     {
      "w": "price",
      "zh": "价格",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/praɪs/",
      "pu": 1
     },
     {
      "w": "choice",
      "zh": "选择",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/tʃɔɪs/",
      "pu": 1
     },
     {
      "w": "chance",
      "zh": "机会",
      "e": "🎲",
      "reuse": true,
      "pos": "n",
      "ipa": "/tʃæns/",
      "pu": 1
     },
     {
      "w": "journey",
      "zh": "旅途",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈdʒɜrni/",
      "pu": 1
     },
     {
      "w": "culture",
      "zh": "文化",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈkʌltʃər/",
      "pu": 1
     },
     {
      "w": "language",
      "zh": "语言",
      "e": "🗣️",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈlæŋɡwədʒ/",
      "pu": 1
     },
     {
      "w": "foreign",
      "zh": "外国的",
      "e": "🌍",
      "reuse": true,
      "pos": "adj",
      "dec": "fore 前面 + ign：国外的。",
      "ipa": "/ˈfɔrən/",
      "pu": 1
     },
     {
      "w": "abroad",
      "zh": "国外",
      "e": "",
      "reuse": true,
      "pos": "adv",
      "ipa": "/əˈbrɔd/",
      "pu": 1
     },
     {
      "w": "explain",
      "zh": "解释",
      "e": "",
      "reuse": true,
      "pos": "v",
      "ipa": "/ɪkˈspleɪn/",
      "pu": 1
     },
     {
      "w": "success",
      "zh": "成功",
      "e": "",
      "reuse": true,
      "pos": "n",
      "ipa": "/səkˈses/",
      "pu": 1
     },
     {
      "w": "review",
      "zh": "复习",
      "e": "",
      "reuse": true,
      "pos": "n",
      "pu": 1,
      "ipa": "/riˈvju/"
     },
     {
      "w": "believe",
      "zh": "相信",
      "e": "🙏",
      "reuse": true,
      "pos": "v",
      "dec": "believe 相信：be + lieve（和 leave 同源），心里留下信任。",
      "ipa": "/bɪˈliv/",
      "pu": 1
     },
     {
      "w": "practice",
      "zh": "练习",
      "e": "🔁",
      "reuse": true,
      "pos": "n",
      "ipa": "/ˈpræktɪs/",
      "pu": 1
     }
    ]
   }
  ]
 }
];

const POWERUP_GRAMMAR = {
 "pu1-u0": "自我介绍：What's your name? I'm … / How old are you? I'm …",
 "pu1-u1": "Where …? 方位介词 in/on/under/next to；this/these 单复数",
 "pu1-u2": "is/are；have/haven't got",
 "pu1-u3": "is/are + 形容词；形容词 + 名词；has/hasn't got",
 "pu1-u4": "like / don't like；请求与提供 Can I have …? Would you like …?",
 "pu1-u5": "Whose …? 所有格 's；物主代词 my/your/his/her；want/wants",
 "pu1-u6": "there is/are；let's …",
 "pu1-u7": "现在进行时 What are you doing?；can 表示许可",
 "pu1-u8": "can 表示能力；方位介词 in front of / between / behind",
 "pu1-u9": "祈使句；like/enjoy + 动名词（me too / so do I）",
 "pu1-r1": "复习：方位介词、this/these、have got、like、农场动物",
 "pu1-r2": "复习：like/请求与提供、所有格、there is/are",
 "pu1-r3": "复习：现在进行时、can、祈使句、like+doing",
 "pu2-u0": "How old is she? She's five. / He's got long hair.",
 "pu2-u1": "现在进行时复习；一般现在时表习惯；o'clock 报时",
 "pu2-u2": "How often …? 频率副词 always/often/sometimes/never；must/mustn't",
 "pu2-u3": "一般现在时 vs 现在进行时；Why …? Because …",
 "pu2-u4": "比较级 -er/-ier/better/worse；名词性物主代词 ours/theirs",
 "pu2-u5": "最高级 the prettiest/the best；方位介词 above/below/near/opposite",
 "pu2-u6": "was/were；there was / there were",
 "pu2-u7": "一般过去时：不规则动词；规则动词",
 "pu2-u8": "更多不规则过去式；have to / don't have to",
 "pu2-u9": "more 比较级；the most 最高级",
 "pu2-r1": "复习：现在进行时、频率副词、Why/Because",
 "pu2-r2": "复习：比较级、最高级、was/were",
 "pu2-r3": "复习：过去时、have to、more/most",
 "pu3-u0": "疑问词复习 how/what/when/where/which/who/why；was/were + could",
 "pu3-u1": "was/were + could；疑问词复习",
 "pu3-u2": "定语从句 where/who/which；过去时 + with/when",
 "pu3-u3": "比较级最高级复习 as … as；want/need + 不定式",
 "pu3-u4": "副词 well/badly/loudly…；比较副词 faster/better",
 "pu3-u5": "be made of；shall / could / let's 表建议",
 "pu3-u6": "should / shouldn't 给建议",
 "pu3-u7": "have to / must；because 说原因",
 "pu3-u8": "be going to 表计划",
 "pu3-u9": "before / after / when 从句",
 "pu3-r1": "复习：could、定语从句、as…as、should",
 "pu3-r2": "复习：比较副词、be made of、should",
 "pu3-r3": "复习：have to、be going to、时间从句",
 "pu4-u0": "复习 Level 3 全部语法",
 "pu4-u1": "might/may 表推测（It might be hot.）；不定代词 everywhere/somewhere/anywhere/nowhere、everyone/someone/anyone/no-one、everything/something/anything/nothing",
 "pu4-u2": "一般过去时复习：规则与不规则动词 + ago（We got here three days ago.）；too 和 enough（There is too much pollution. / There is not enough ice.）",
 "pu4-u3": "现在完成时表经历（Have you ever won a competition?）；现在完成时 + just/already/yet（I have already taken more than 100 photos. / I have not seen the pyramids yet.）",
 "pu4-r1": "复习：might/may、不定代词、ago、too/enough、现在完成时",
 "pu4-u4": "过去进行时（We were waiting at the bus stop when it started to rain. / While we were getting on the bus, I was looking for my ticket.）；现在完成时 + since/for（I have worked in restaurants since I was a teenager.）",
 "pu4-u5": "will/won't（We will not go outside today. / You will stay at home.）；连词 so 和 because（We did not go skiing because it was foggy. / We could not see very well, so it was not safe to ski.）",
 "pu4-u6": "反义疑问句（You are a mechanic, aren't you? / You cannot fix robots, can you?）；短问句（I have got a problem. — Have you? / I cannot find my mobile phone. — Can't you?）",
 "pu4-r2": "复习：过去进行时、since/for、will/won't、so/because、反义疑问句",
 "pu4-u7": "过去分词 seen/found/driven/ridden/taken/broken/gone/left/tried/forgotten/put/stood/fallen/cut；be used for/to（They were used to bury the Egyptian kings. / They are used for teaching people about the Ancient Egyptians.）",
 "pu4-u8": "will 和 going to（We are going to have a special visitor. / Some people think we will live on Mars.）；过去时态总复习",
 "pu4-u9": "It smells/tastes/looks/feels/sounds like …（It felt like dry grass. / It smelt like carrot cake.）；make somebody + adjective（The smell is making me hungry.）",
 "pu4-r3": "复习：过去分词、be used for/to、will 和 going to、感官动词 like",
 "pu5-u1": "比较级形容词、副词与 as … as（The blue jacket is more expensive than the grey jacket, but it fits better. / It is not as heavy as the grey jacket.）；一般现在时表将来（What time does the fashion show start tomorrow?）",
 "pu5-u2": "第一条件句（If something breaks, a robot will fix it.）；零条件句（If you press this button, it turns on.）",
 "pu5-u3": "一般现在时被动语态（The hosts are decided by the World Rugby Council.）；shall/could/should 提议（Shall we watch the wheelchair rugby? / I think we should ask Mum and Dad.）",
 "pu5-r1": "复习：as…as、一般现在时表将来、第一/零条件句、被动语态",
 "pu5-u4": "现在完成时 + how long/for/since（How long has your arm been sore? / I have felt worried about it since yesterday.）；现在进行时表将来（I am seeing the doctor again.）",
 "pu5-u5": "prefer、would prefer 和 would rather（I prefer eating salad to potatoes! / I would rather have steak.）；一般过去时被动语态（Pizza was first made in southern Italy! / Chocolate-chip cookies were invented by Ruth Wakefield!）",
 "pu5-u6": "a few/a little/a lot of/lots of（There are a lot of old clothes in this box.）；反义疑问句（We could be more environmentally friendly, could we not? / We should not throw plastic into the wrong bin, should we?）",
 "pu5-r2": "复习：现在完成时 how long/for/since、prefer/would rather、a few/a little、反义疑问句",
 "pu5-u7": "have to/don't have to/needn't/must/mustn't（I really must study for the history test tomorrow. / You need not worry — you have studied a lot.）；so … that / such … that（I felt so scared that I wanted to go home!）",
 "pu5-u8": "间接疑问句（Could you tell us what that big building is, please?）；used to / didn't use to（People didn't use to have running water in their kitchens.）",
 "pu5-u9": "have / get something done（We are having the costumes made.）；第二条件句（If I had €250 million, I would give lots of it to charity.）",
 "pu5-r3": "复习：have to/mustn't、so/such…that、间接疑问句、used to、第二条件句",
 "pu6-u1": "形容词 + 介词（I am interested in all kinds of music. / It is perfect for people who are keen on music.）；so 和 nor 的短答（I had lots of fun! So did we! / I don't know. Nor do I.）",
 "pu6-u2": "关系从句（My cousins who live in Portugal speak Portuguese.）；more … than, fewer … than, less … than, the most, the fewest, the best, the worst（People can drink less water than camels.）",
 "pu6-u3": "动词+动名词、动词+不定式（They need to sleep and play! / Do you fancy buying one?）；动名词作主语和宾语（Shopping is great! / She's keen on learning about tea.）",
 "pu6-r1": "复习：形容词+介词、so/nor 短答、关系从句、比较结构、动词+动名词",
 "pu6-u4": "被动语态复习（Singapore Airport was built to be fun. / It has been open since 2011.）；短语动词与宾语（He put on his swimming trunks. / He put them on.）",
 "pu6-u5": "一般过去时与现在完成时的时间短语（Ten days ago, I borrowed some books. / I have never felt so great!）；过去完成时（I thought that I could never get good marks. / There were two essay questions that I hadn't seen!）",
 "pu6-u6": "情态动词表推测（It must be an old printer. / I think it might be an old hairdryer. / It can't be an ice-cream maker.）；现在完成进行时（I have been working full-time for the last four years.）",
 "pu6-r2": "复习：被动语态、短语动词、过去完成时、情态推测、现在完成进行时",
 "pu6-u7": "间接引语（He said she could walk in a circle or go to jail! / He said that the man had to do a bike ride for charity.）；间接引语的疑问句（Luis asked Clara why her hair was wet. / Luis asked Dan if he could tell him the answer.）",
 "pu6-u8": "反身代词（We really enjoyed ourselves! / My mum makes them herself.）；too 和 enough（They are too messy to hold in your hands. / It is not sweet enough for me to want to drink.）",
 "pu6-u9": "第一/第二条件句复习（If it is sunny this weekend, I will play football and fly my kite. / I would be delighted if there was no more lightning!）；I wish …（I wish it was snowing today. / I wish I could talk to animals.）",
 "pu6-r3": "复习：间接引语、反身代词、too/enough、第一/第二条件句、I wish"
};

window.POWERUP_LEVELS = POWERUP_LEVELS;
window.POWERUP_GRAMMAR = POWERUP_GRAMMAR;
