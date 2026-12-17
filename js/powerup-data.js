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
      "e": "👋"
     },
     {
      "w": "hi",
      "zh": "嗨",
      "e": "🙋"
     },
     {
      "w": "goodbye",
      "zh": "再见",
      "e": "🤚"
     },
     {
      "w": "bye",
      "zh": "拜拜",
      "e": "🖐️"
     },
     {
      "w": "good",
      "zh": "好的",
      "e": "👍"
     },
     {
      "w": "good morning",
      "zh": "早上好",
      "e": "🌅"
     },
     {
      "w": "good afternoon",
      "zh": "下午好",
      "e": ""
     },
     {
      "w": "good night",
      "zh": "晚安",
      "e": ""
     },
     {
      "w": "thank",
      "zh": "感谢",
      "e": "🙏"
     },
     {
      "w": "thanks",
      "zh": "谢谢",
      "e": "🙇"
     },
     {
      "w": "please",
      "zh": "请",
      "e": "🤲"
     },
     {
      "w": "sorry",
      "zh": "对不起",
      "e": "😞"
     },
     {
      "w": "yes",
      "zh": "是的",
      "e": "✅"
     },
     {
      "w": "no",
      "zh": "不",
      "e": "❌"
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
      "ipa": "/bæg/",
      "pu": 1
     },
     {
      "w": "book",
      "zh": "书",
      "e": "📖",
      "ipa": "/bʊk/",
      "pu": 1
     },
     {
      "w": "chair",
      "zh": "椅子",
      "e": "💺",
      "ipa": "/ʧɛr/",
      "pu": 1
     },
     {
      "w": "classroom",
      "zh": "教室",
      "e": "",
      "ipa": "/ˈklæsˌrum/",
      "pu": 1
     },
     {
      "w": "crayon",
      "zh": "蜡笔",
      "e": "🖍️",
      "ipa": "/kreɪɑn/",
      "pu": 1
     },
     {
      "w": "desk",
      "zh": "课桌",
      "e": "",
      "ipa": "/dɛsk/",
      "pu": 1
     },
     {
      "w": "pen",
      "zh": "钢笔",
      "e": "🖊️",
      "ipa": "/pɛn/",
      "pu": 1
     },
     {
      "w": "pencil",
      "zh": "铅笔",
      "e": "✏️",
      "ipa": "/ˈpɛnsəl/",
      "pu": 1
     },
     {
      "w": "pencil case",
      "zh": "铅笔盒",
      "e": "✏️",
      "ipa": "/ˈpɛnsəl keɪs/",
      "pu": 1
     },
     {
      "w": "rubber",
      "zh": "橡皮",
      "e": "🧽",
      "ipa": "/ˈrəbər/",
      "pu": 1
     },
     {
      "w": "teacher",
      "zh": "老师",
      "e": "👩‍🏫",
      "ipa": "/ˈtiʧər/",
      "pu": 1
     },
     {
      "w": "board",
      "zh": "木板",
      "e": "🪧",
      "ipa": "/bɔrd/",
      "pu": 1
     },
     {
      "w": "bookcase",
      "zh": "书柜",
      "e": "📚",
      "ipa": "/ˈbʊkˌkeɪs/",
      "pu": 1
     },
     {
      "w": "cupboard",
      "zh": "橱柜",
      "e": "🗄️",
      "ipa": "/ˈkəbərd/",
      "pu": 1
     },
     {
      "w": "door",
      "zh": "门",
      "e": "🚪",
      "ipa": "/dɔr/",
      "pu": 1
     },
     {
      "w": "paper",
      "zh": "纸",
      "e": "📄",
      "ipa": "/ˈpeɪpər/",
      "pu": 1
     },
     {
      "w": "playground",
      "zh": "操场",
      "e": "",
      "ipa": "/ˈpleɪˌgraʊn/",
      "pu": 1
     },
     {
      "w": "ruler",
      "zh": "尺子",
      "e": "📏",
      "ipa": "/ˈrulər/",
      "pu": 1
     },
     {
      "w": "wall",
      "zh": "墙",
      "e": "🧱",
      "ipa": "/wɔl/",
      "pu": 1
     },
     {
      "w": "window",
      "zh": "窗户",
      "e": "🪟",
      "ipa": "/ˈwɪndoʊ/",
      "pu": 1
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
      "ipa": "/ˈməðər/",
      "pu": 1
     },
     {
      "w": "mum",
      "zh": "妈妈",
      "e": "👩",
      "ipa": "/məm/",
      "pu": 1
     },
     {
      "w": "father",
      "zh": "父亲",
      "e": "👨",
      "ipa": "/ˈfɑðər/",
      "pu": 1
     },
     {
      "w": "dad",
      "zh": "爸爸",
      "e": "👨‍👦",
      "ipa": "/dæd/",
      "pu": 1
     },
     {
      "w": "sister",
      "zh": "姐妹",
      "e": "",
      "ipa": "/ˈsɪstər/",
      "pu": 1
     },
     {
      "w": "brother",
      "zh": "兄弟",
      "e": "",
      "ipa": "/ˈbrəðər/",
      "pu": 1
     },
     {
      "w": "grandmother",
      "zh": "奶奶",
      "e": "👵",
      "ipa": "/ˈgrændˌməðər/",
      "pu": 1
     },
     {
      "w": "grandma",
      "zh": "奶奶",
      "e": "👵",
      "ipa": "/ˈgrændmɑ/",
      "pu": 1
     },
     {
      "w": "grandfather",
      "zh": "爷爷",
      "e": "👴",
      "ipa": "/ˈgrændˌfɑðər/",
      "pu": 1
     },
     {
      "w": "grandpa",
      "zh": "爷爷",
      "e": "👴",
      "ipa": "/ˈgrændˌpɑ/",
      "pu": 1
     },
     {
      "w": "arm",
      "zh": "手臂",
      "e": "",
      "ipa": "/ɑrm/",
      "pu": 1
     },
     {
      "w": "eye",
      "zh": "眼睛",
      "e": "👁️",
      "ipa": "/aɪ/",
      "pu": 1
     },
     {
      "w": "face",
      "zh": "脸",
      "e": "😊",
      "ipa": "/feɪs/",
      "pu": 1
     },
     {
      "w": "foot",
      "zh": "脚",
      "e": "🦶",
      "ipa": "/fʊt/",
      "pu": 1
     },
     {
      "w": "hair",
      "zh": "头发",
      "e": "",
      "ipa": "/hɛr/",
      "pu": 1
     },
     {
      "w": "hand",
      "zh": "手",
      "e": "✋",
      "ipa": "/hænd/",
      "pu": 1
     },
     {
      "w": "head",
      "zh": "头",
      "e": "",
      "ipa": "/hɛd/",
      "pu": 1
     },
     {
      "w": "leg",
      "zh": "腿",
      "e": "🦵",
      "ipa": "/lɛg/",
      "pu": 1
     },
     {
      "w": "mouth",
      "zh": "嘴巴",
      "e": "👄",
      "ipa": "/maʊθ/",
      "pu": 1
     },
     {
      "w": "nose",
      "zh": "鼻子",
      "e": "👃",
      "ipa": "/noʊz/",
      "pu": 1
     },
     {
      "w": "tail",
      "zh": "尾巴",
      "e": "🐾",
      "ipa": "/teɪl/",
      "pu": 1
     },
     {
      "w": "body",
      "zh": "身体",
      "e": "",
      "ipa": "/ˈbɑdi/",
      "pu": 1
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
      "ipa": "/goʊt/",
      "pu": 1
     },
     {
      "w": "dog",
      "zh": "小狗",
      "e": "🐶",
      "ipa": "/dɔg/",
      "pu": 1
     },
     {
      "w": "cat",
      "zh": "小猫",
      "e": "🐱",
      "ipa": "/kæt/",
      "pu": 1
     },
     {
      "w": "chicken",
      "zh": "鸡肉",
      "e": "🍗",
      "ipa": "/ˈʧɪkən/",
      "pu": 1
     },
     {
      "w": "spider",
      "zh": "蜘蛛",
      "e": "🕷️",
      "ipa": "/ˈspaɪdər/",
      "pu": 1
     },
     {
      "w": "horse",
      "zh": "马",
      "e": "🐴",
      "ipa": "/hɔrs/",
      "pu": 1
     },
     {
      "w": "duck",
      "zh": "鸭子",
      "e": "🦆",
      "ipa": "/dək/",
      "pu": 1
     },
     {
      "w": "sheep",
      "zh": "绵羊",
      "e": "🐑",
      "ipa": "/ʃip/",
      "pu": 1
     },
     {
      "w": "cow",
      "zh": "奶牛",
      "e": "🐮",
      "ipa": "/kaʊ/",
      "pu": 1
     },
     {
      "w": "donkey",
      "zh": "驴",
      "e": "🫏",
      "ipa": "/ˈdɑŋki/",
      "pu": 1
     },
     {
      "w": "nice",
      "zh": "好的",
      "e": "😊",
      "ipa": "/naɪs/",
      "pu": 1
     },
     {
      "w": "young",
      "zh": "年轻的",
      "e": "",
      "ipa": "/jəŋ/",
      "pu": 1
     },
     {
      "w": "big",
      "zh": "大的",
      "e": "",
      "ipa": "/bɪg/",
      "pu": 1
     },
     {
      "w": "old",
      "zh": "老的",
      "e": "👴",
      "ipa": "/oʊld/",
      "pu": 1
     },
     {
      "w": "funny",
      "zh": "滑稽的",
      "e": "🤡",
      "ipa": "/ˈfəni/",
      "pu": 1
     },
     {
      "w": "ugly",
      "zh": "丑的",
      "e": "😖",
      "ipa": "/ˈəgli/",
      "pu": 1
     },
     {
      "w": "angry",
      "zh": "生气的",
      "e": "😠",
      "ipa": "/ˈæŋgri/",
      "pu": 1
     },
     {
      "w": "sad",
      "zh": "难过的",
      "e": "😔",
      "ipa": "/sæd/",
      "pu": 1
     },
     {
      "w": "beautiful",
      "zh": "美丽的",
      "e": "💐",
      "ipa": "/ˈbjutəfəl/",
      "pu": 1
     },
     {
      "w": "happy",
      "zh": "开心的",
      "e": "😄",
      "ipa": "/ˈhæpi/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "bread",
      "zh": "面包",
      "e": "🍞",
      "ipa": "/brɛd/",
      "pu": 1
     },
     {
      "w": "burger",
      "zh": "汉堡",
      "e": "🍔",
      "ipa": "/ˈbərgər/",
      "pu": 1
     },
     {
      "w": "cake",
      "zh": "蛋糕",
      "e": "🍰",
      "ipa": "/keɪk/",
      "pu": 1
     },
     {
      "w": "chicken",
      "zh": "鸡肉",
      "e": "🍗",
      "ipa": "/ˈʧɪkən/",
      "pu": 1
     },
     {
      "w": "chocolate",
      "zh": "巧克力",
      "e": "🍫",
      "ipa": "/ˈʧɔklət/",
      "pu": 1
     },
     {
      "w": "lemonade",
      "zh": "柠檬水",
      "e": "🍋",
      "ipa": "/ˈlɛməˈneɪd/",
      "pu": 1
     },
     {
      "w": "mango",
      "zh": "芒果",
      "e": "🥭",
      "ipa": "/ˈmæŋgoʊ/",
      "pu": 1
     },
     {
      "w": "salad",
      "zh": "沙拉",
      "e": "🥗",
      "ipa": "/ˈsæləd/",
      "pu": 1
     },
     {
      "w": "water",
      "zh": "水",
      "e": "💧",
      "ipa": "/ˈwɔtər/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "bike",
      "zh": "自行车",
      "e": "🚲",
      "ipa": "/baɪk/",
      "pu": 1
     },
     {
      "w": "car",
      "zh": "小汽车",
      "e": "🚗",
      "ipa": "/kɑr/",
      "pu": 1
     },
     {
      "w": "doll",
      "zh": "娃娃",
      "e": "",
      "ipa": "/dɑl/",
      "pu": 1
     },
     {
      "w": "house",
      "zh": "房子",
      "e": "🏡",
      "ipa": "/haʊs/",
      "pu": 1
     },
     {
      "w": "kite",
      "zh": "风筝",
      "e": "🪁",
      "ipa": "/kaɪt/",
      "pu": 1
     },
     {
      "w": "robot",
      "zh": "机器人",
      "e": "🤖",
      "ipa": "/ˈroʊˌbɑt/",
      "pu": 1
     },
     {
      "w": "plane",
      "zh": "飞机",
      "e": "✈️",
      "ipa": "/pleɪn/",
      "pu": 1
     },
     {
      "w": "balloon",
      "zh": "气球",
      "e": "🎈",
      "ipa": "/bəˈlun/",
      "pu": 1
     },
     {
      "w": "board game",
      "zh": "桌游",
      "e": "🎲",
      "ipa": "/bɔrd geɪm/",
      "pu": 1
     },
     {
      "w": "box",
      "zh": "盒子",
      "e": "📦",
      "ipa": "/bɑks/",
      "pu": 1
     },
     {
      "w": "computer",
      "zh": "电脑",
      "e": "💻",
      "ipa": "/kəmˈpjutər/",
      "pu": 1
     },
     {
      "w": "helicopter",
      "zh": "直升机",
      "e": "🚁",
      "ipa": "/ˈhɛlɪˌkɑptər/",
      "pu": 1
     },
     {
      "w": "keyboard",
      "zh": "键盘",
      "e": "⌨️",
      "ipa": "/ˈkiˌbɔrd/",
      "pu": 1
     },
     {
      "w": "mouse",
      "zh": "老鼠",
      "e": "🐭",
      "ipa": "/maʊs/",
      "pu": 1
     },
     {
      "w": "radio",
      "zh": "收音机",
      "e": "📻",
      "ipa": "/ˈreɪdiˌoʊ/",
      "pu": 1
     },
     {
      "w": "ship",
      "zh": "轮船",
      "e": "🚢",
      "ipa": "/ʃɪp/",
      "pu": 1
     },
     {
      "w": "teddy",
      "zh": "泰迪熊",
      "e": "🧸",
      "ipa": "/ˈtɛdi/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "train",
      "zh": "火车",
      "e": "🚂",
      "ipa": "/treɪn/",
      "pu": 1
     },
     {
      "w": "garden",
      "zh": "花园",
      "e": "🌷",
      "ipa": "/ˈgɑrdən/",
      "pu": 1
     },
     {
      "w": "bus stop",
      "zh": "公交车站",
      "e": "🚏",
      "ipa": "/bəs stɑp/",
      "pu": 1
     },
     {
      "w": "motorbike",
      "zh": "摩托车",
      "e": "🏍️",
      "ipa": "/ˈmoʊtərˌbaɪk/",
      "pu": 1
     },
     {
      "w": "park",
      "zh": "公园",
      "e": "",
      "ipa": "/pɑrk/",
      "pu": 1
     },
     {
      "w": "shop",
      "zh": "商店",
      "e": "🏪",
      "ipa": "/ʃɑp/",
      "pu": 1
     },
     {
      "w": "lorry",
      "zh": "卡车",
      "e": "🚚",
      "ipa": "/ˈlɔri/",
      "pu": 1
     },
     {
      "w": "flower",
      "zh": "花",
      "e": "🌸",
      "ipa": "/flaʊər/",
      "pu": 1
     },
     {
      "w": "car",
      "zh": "小汽车",
      "e": "🚗",
      "ipa": "/kɑr/",
      "pu": 1
     },
     {
      "w": "bus",
      "zh": "公交车",
      "e": "🚌",
      "ipa": "/bəs/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "music",
      "zh": "音乐",
      "e": "🎵",
      "ipa": "/mˈjuzɪk/",
      "pu": 1
     },
     {
      "w": "sports",
      "zh": "运动",
      "e": "⚽",
      "ipa": "/spɔrts/",
      "pu": 1
     },
     {
      "w": "play the guitar",
      "zh": "弹吉他",
      "e": "🎸",
      "ipa": "/pleɪ ði gɪˈtɑr/",
      "pu": 1
     },
     {
      "w": "play tennis",
      "zh": "打网球",
      "e": "🎾",
      "ipa": "/pleɪ ˈtɛnəs/",
      "pu": 1
     },
     {
      "w": "play football",
      "zh": "踢足球",
      "e": "⚽",
      "ipa": "/pleɪ ˈfʊtˌbɔl/",
      "pu": 1
     },
     {
      "w": "play the piano",
      "zh": "弹钢琴",
      "e": "🎹",
      "ipa": "/pleɪ ði piˈænoʊ/",
      "pu": 1
     },
     {
      "w": "watch television",
      "zh": "看电视",
      "e": "📺",
      "ipa": "/wɑʧ ˈtɛləˌvɪʒən/",
      "pu": 1
     },
     {
      "w": "ride a bike",
      "zh": "骑自行车",
      "e": "🚲",
      "ipa": "/raɪd eɪ baɪk/",
      "pu": 1
     },
     {
      "w": "play basketball",
      "zh": "打篮球",
      "e": "🏀",
      "ipa": "/pleɪ ˈbæskətˌbɔl/",
      "pu": 1
     },
     {
      "w": "swim",
      "zh": "游泳",
      "e": "🏊",
      "ipa": "/swɪm/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "bed",
      "zh": "床",
      "e": "🛏️",
      "ipa": "/bɛd/",
      "pu": 1
     },
     {
      "w": "bedroom",
      "zh": "卧室",
      "e": "🛌",
      "ipa": "/ˈbɛˌdrum/",
      "pu": 1
     },
     {
      "w": "bath",
      "zh": "洗澡",
      "e": "🛁",
      "ipa": "/bæθ/",
      "pu": 1
     },
     {
      "w": "bathroom",
      "zh": "浴室",
      "e": "🛁",
      "ipa": "/ˈbæθˌrum/",
      "pu": 1
     },
     {
      "w": "kitchen",
      "zh": "厨房",
      "e": "🍳",
      "ipa": "/ˈkɪʧən/",
      "pu": 1
     },
     {
      "w": "living room",
      "zh": "客厅",
      "e": "",
      "ipa": "/ˈlɪvɪŋ rum/",
      "pu": 1
     },
     {
      "w": "dining room",
      "zh": "餐厅",
      "e": "🍽️",
      "ipa": "/ˈdaɪnɪŋ rum/",
      "pu": 1
     },
     {
      "w": "mirror",
      "zh": "镜子",
      "e": "🪞",
      "ipa": "/ˈmɪrər/",
      "pu": 1
     },
     {
      "w": "radio",
      "zh": "收音机",
      "e": "📻",
      "ipa": "/ˈreɪdiˌoʊ/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "jellyfish",
      "zh": "水母",
      "e": "🪼",
      "ipa": "/ˈʤɛliˌfɪʃ/",
      "pu": 1
     },
     {
      "w": "sun",
      "zh": "太阳",
      "e": "☀️",
      "ipa": "/sən/",
      "pu": 1
     },
     {
      "w": "fish",
      "zh": "鱼",
      "e": "🐟",
      "ipa": "/fɪʃ/",
      "pu": 1
     },
     {
      "w": "sea",
      "zh": "大海",
      "e": "🌊",
      "ipa": "/si/",
      "pu": 1
     },
     {
      "w": "boat",
      "zh": "小船",
      "e": "⛵",
      "ipa": "/boʊt/",
      "pu": 1
     },
     {
      "w": "at the beach",
      "zh": "在海滩",
      "e": "🏖️",
      "ipa": "/æt ði biʧ/",
      "pu": 1
     },
     {
      "w": "build a sandcastle",
      "zh": "堆沙堡",
      "e": "🏖️",
      "ipa": "/bɪld ə ˈsændkæsəl/",
      "pu": 1
     },
     {
      "w": "sand",
      "zh": "沙子",
      "e": "",
      "ipa": "/sænd/",
      "pu": 1
     },
     {
      "w": "shell",
      "zh": "贝壳",
      "e": "🐚",
      "ipa": "/ʃɛl/",
      "pu": 1
     },
     {
      "w": "swimming trunks",
      "zh": "泳裤",
      "e": "🩳",
      "ipa": "/sˈwɪmɪŋ trəŋks/",
      "pu": 1
     },
     {
      "w": "inflatable mattress",
      "zh": "充气床垫",
      "e": "🛟",
      "ipa": "/ɪnˈfleɪtəbəl ˈmætrəs/",
      "pu": 1
     },
     {
      "w": "inflatable ring",
      "zh": "游泳圈",
      "e": "🛟",
      "ipa": "/ɪnˈfleɪtəbəl rɪŋ/",
      "pu": 1
     },
     {
      "w": "seagull",
      "zh": "海鸥",
      "e": "🕊️",
      "ipa": "/ˈsiˌgəl/",
      "pu": 1
     },
     {
      "w": "flip-flops",
      "zh": "人字拖",
      "e": "🩴",
      "ipa": "/ˈflɪpflɑːps/",
      "pu": 1
     },
     {
      "w": "seaweed",
      "zh": "海草",
      "e": "",
      "ipa": "/ˈsiˌwid/",
      "pu": 1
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
      "e": "🧍‍♂️"
     },
     {
      "w": "woman",
      "zh": "女人",
      "e": "🧍‍♀️"
     },
     {
      "w": "boy",
      "zh": "男孩",
      "e": "👦"
     },
     {
      "w": "girl",
      "zh": "女孩",
      "e": "👧"
     },
     {
      "w": "child",
      "zh": "孩子",
      "e": "🧒"
     },
     {
      "w": "children",
      "zh": "孩子们",
      "e": "🧒"
     },
     {
      "w": "kid",
      "zh": "小孩",
      "e": ""
     },
     {
      "w": "lady",
      "zh": "女士",
      "e": ""
     },
     {
      "w": "Mr",
      "zh": "先生",
      "e": ""
     },
     {
      "w": "Miss",
      "zh": "小姐(未婚)",
      "e": ""
     },
     {
      "w": "twin",
      "zh": "双胞胎",
      "e": ""
     },
     {
      "w": "friend",
      "zh": "朋友",
      "e": "🤝"
     },
     {
      "w": "people",
      "zh": "人们",
      "e": "👥"
     },
     {
      "w": "person",
      "zh": "人",
      "e": "🧍"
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
      "pu": 1
     },
     {
      "w": "forest",
      "zh": "森林",
      "e": "🌲",
      "ipa": "/ˈfɔrəst/",
      "pu": 1
     },
     {
      "w": "grass",
      "zh": "草",
      "e": "🌱",
      "ipa": "/græs/",
      "pu": 1
     },
     {
      "w": "ground",
      "zh": "地，地面",
      "e": "",
      "ipa": "/graʊnd/",
      "pu": 1
     },
     {
      "w": "lake",
      "zh": "湖",
      "e": "",
      "ipa": "/leɪk/",
      "pu": 1
     },
     {
      "w": "leaves",
      "zh": "树叶，叶片",
      "e": "",
      "ipa": "/livz/",
      "pu": 1
     },
     {
      "w": "mountain",
      "zh": "大山",
      "e": "⛰️",
      "ipa": "/ˈmaʊntən/",
      "pu": 1
     },
     {
      "w": "river",
      "zh": "河",
      "e": "🏞️",
      "ipa": "/ˈrɪvər/",
      "pu": 1
     },
     {
      "w": "rock",
      "zh": "岩石",
      "e": "🪨",
      "ipa": "/rɑk/",
      "pu": 1
     },
     {
      "w": "tractor",
      "zh": "拖拉机，牵引机",
      "e": "",
      "ipa": "/ˈtræktər/",
      "pu": 1
     },
     {
      "w": "get dressed",
      "zh": "穿衣服",
      "e": "",
      "ipa": "/gɛt drɛst/",
      "pu": 1
     },
     {
      "w": "get up",
      "zh": "起立，站起身来",
      "e": "",
      "ipa": "/gɛt əp/",
      "pu": 1
     },
     {
      "w": "have a shower",
      "zh": "淋浴",
      "e": "",
      "ipa": "/hæv eɪ ʃaʊər/",
      "pu": 1
     },
     {
      "w": "have breakfast",
      "zh": "吃早餐，吃早饭",
      "e": "",
      "ipa": "/hæv ˈbrɛkfəst/",
      "pu": 1
     },
     {
      "w": "toothbrush",
      "zh": "牙刷",
      "e": "🪥",
      "ipa": "/ˈtuθbrəʃ/",
      "pu": 1
     },
     {
      "w": "toothpaste",
      "zh": "牙膏",
      "e": "",
      "ipa": "/ˈtuθˌpeɪst/",
      "pu": 1
     },
     {
      "w": "towel",
      "zh": "毛巾",
      "e": "",
      "ipa": "/taʊl/",
      "pu": 1
     },
     {
      "w": "wake up",
      "zh": "醒来，睡醒，起床",
      "e": "",
      "ipa": "/weɪk əp/",
      "pu": 1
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
      "ipa": "/ˈməndi/",
      "pu": 1
     },
     {
      "w": "Tuesday",
      "zh": "星期二",
      "e": "2️⃣",
      "ipa": "/ˈtjuzˌdeɪ/",
      "pu": 1
     },
     {
      "w": "Wednesday",
      "zh": "星期三",
      "e": "3️⃣",
      "ipa": "/ˈwɛnzdi/",
      "pu": 1
     },
     {
      "w": "Thursday",
      "zh": "星期四",
      "e": "4️⃣",
      "ipa": "/ˈθərzdi/",
      "pu": 1
     },
     {
      "w": "Friday",
      "zh": "星期五",
      "e": "5️⃣",
      "ipa": "/ˈfraɪdi/",
      "pu": 1
     },
     {
      "w": "Saturday",
      "zh": "星期六",
      "e": "6️⃣",
      "ipa": "/ˈsætərdi/",
      "pu": 1
     },
     {
      "w": "Sunday",
      "zh": "星期日",
      "e": "7️⃣",
      "ipa": "/ˈsənˌdeɪ/",
      "pu": 1
     },
     {
      "w": "go shopping",
      "zh": "购物",
      "e": "",
      "ipa": "/goʊ ˈʃɑpɪŋ/",
      "pu": 1
     },
     {
      "w": "go skating",
      "zh": "去滑冰，去溜冰",
      "e": "",
      "ipa": "/goʊ ˈskeɪtɪŋ/",
      "pu": 1
     },
     {
      "w": "listen to music",
      "zh": "听音乐",
      "e": "",
      "ipa": "/ˈlɪsən tu mˈjuzɪk/",
      "pu": 1
     },
     {
      "w": "read a comic",
      "zh": "看漫画",
      "e": "",
      "ipa": "/rid eɪ ˈkɑmɪk/",
      "pu": 1
     },
     {
      "w": "watch a DVD",
      "zh": "看 DVD",
      "e": "",
      "ipa": "/wɑʧ eɪ ˌdiˌviˈdi/",
      "pu": 1
     },
     {
      "w": "watch a film",
      "zh": "看电影",
      "e": "",
      "ipa": "/wɑʧ eɪ fɪlm/",
      "pu": 1
     },
     {
      "w": "write an email",
      "zh": "写电子邮件",
      "e": "",
      "ipa": "/raɪt æn iˈmeɪl/",
      "pu": 1
     },
     {
      "w": "always",
      "zh": "总是",
      "e": "♾️",
      "ipa": "/ˈɔlwiz/",
      "pu": 1
     },
     {
      "w": "sometimes",
      "zh": "有时",
      "e": "🎲",
      "ipa": "/səmˈtaɪmz/",
      "pu": 1
     },
     {
      "w": "never",
      "zh": "从不",
      "e": "🚫",
      "ipa": "/ˈnɛvər/",
      "pu": 1
     },
     {
      "w": "often",
      "zh": "经常",
      "e": "",
      "ipa": "/ˈɔftən/",
      "pu": 1
     },
     {
      "w": "free time",
      "zh": "空闲时间，自由时间，闲暇时间",
      "e": "",
      "ipa": "/fri taɪm/",
      "pu": 1
     },
     {
      "w": "must",
      "zh": "必须",
      "e": "",
      "ipa": "/məst/",
      "pu": 1
     },
     {
      "w": "timetable",
      "zh": "时刻表",
      "e": "",
      "ipa": "/ˈtaɪmˌteɪbəl/",
      "pu": 1
     },
     {
      "w": "favorite",
      "zh": "最受喜爱的，最中意的",
      "e": "",
      "ipa": "/ˈfeɪvrət/",
      "pu": 1
     },
     {
      "w": "goggles",
      "zh": "护目镜，防护眼镜",
      "e": "",
      "ipa": "/ˈgɑgəlz/",
      "pu": 1
     },
     {
      "w": "helmet",
      "zh": "头盔，安全帽",
      "e": "",
      "ipa": "/ˈhɛlmət/",
      "pu": 1
     },
     {
      "w": "exercise",
      "zh": "锻炼",
      "e": "",
      "ipa": "/ˈɛksərˌsaɪz/",
      "pu": 1
     },
     {
      "w": "muscle",
      "zh": "肌肉",
      "e": "",
      "ipa": "/ˈməsəl/",
      "pu": 1
     },
     {
      "w": "elbow",
      "zh": "肘，肘部",
      "e": "",
      "ipa": "/ˈɛlˌboʊ/",
      "pu": 1
     },
     {
      "w": "knee",
      "zh": "膝盖",
      "e": "",
      "ipa": "/ni/",
      "pu": 1
     },
     {
      "w": "protect",
      "zh": "保护",
      "e": "🛡️",
      "ipa": "/prəˈtɛkt/",
      "pu": 1
     },
     {
      "w": "health",
      "zh": "健康",
      "e": "💚",
      "ipa": "/hɛlθ/",
      "pu": 1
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
      "e": "",
      "ipa": "/pɑp stɑr/",
      "pu": 1
     },
     {
      "w": "film star",
      "zh": "电影明星，影星",
      "e": "",
      "ipa": "/fɪlm stɑr/",
      "pu": 1
     },
     {
      "w": "farmer",
      "zh": "农民",
      "e": "👨‍🌾",
      "ipa": "/ˈfɑrmər/",
      "pu": 1
     },
     {
      "w": "cook",
      "zh": "厨师",
      "e": "👩‍🍳",
      "ipa": "/kʊk/",
      "pu": 1
     },
     {
      "w": "dentist",
      "zh": "牙医",
      "e": "",
      "ipa": "/ˈdɛntəst/",
      "pu": 1
     },
     {
      "w": "nurse",
      "zh": "护士",
      "e": "👩‍⚕️",
      "ipa": "/nərs/",
      "pu": 1
     },
     {
      "w": "clown",
      "zh": "小丑",
      "e": "",
      "ipa": "/klaʊn/",
      "pu": 1
     },
     {
      "w": "costume",
      "zh": "服装，装束",
      "e": "",
      "ipa": "/kɑˈstum/",
      "pu": 1
     },
     {
      "w": "pirate",
      "zh": "海盗，海上劫掠者",
      "e": "",
      "ipa": "/ˈpaɪrət/",
      "pu": 1
     },
     {
      "w": "doctor",
      "zh": "医生",
      "e": "👨‍⚕️",
      "ipa": "/ˈdɑktər/",
      "pu": 1
     },
     {
      "w": "present",
      "zh": "礼物",
      "e": "🎁",
      "ipa": "/priˈzɛnt/",
      "pu": 1
     },
     {
      "w": "treasure",
      "zh": "金银财宝，珠宝，财富",
      "e": "",
      "ipa": "/ˈtrɛʒər/",
      "pu": 1
     },
     {
      "w": "thin",
      "zh": "薄的，细的",
      "e": "",
      "ipa": "/θɪn/",
      "pu": 1
     },
     {
      "w": "tall",
      "zh": "高的",
      "e": "",
      "ipa": "/tɔl/",
      "pu": 1
     },
     {
      "w": "straight hair",
      "zh": "直发",
      "e": "",
      "ipa": "/streɪt hɛr/",
      "pu": 1
     },
     {
      "w": "blonde hair",
      "zh": "金色头发",
      "e": "",
      "ipa": "/blɑnd hɛr/",
      "pu": 1
     },
     {
      "w": "short hair",
      "zh": "短毛",
      "e": "",
      "ipa": "/ʃɔrt hɛr/",
      "pu": 1
     },
     {
      "w": "long hair",
      "zh": "长发",
      "e": "",
      "ipa": "/lɔŋ hɛr/",
      "pu": 1
     },
     {
      "w": "curly hair",
      "zh": "卷发",
      "e": "",
      "ipa": "/ˈkərli hɛr/",
      "pu": 1
     },
     {
      "w": "fair hair",
      "zh": "金发，淡黄色头发，浅色头发",
      "e": "",
      "ipa": "/fɛr hɛr/",
      "pu": 1
     },
     {
      "w": "fat",
      "zh": "肥的，肥胖的",
      "e": "",
      "ipa": "/fæt/",
      "pu": 1
     },
     {
      "w": "beard",
      "zh": "胡须，络腮胡子",
      "e": "",
      "ipa": "/bɪrd/",
      "pu": 1
     },
     {
      "w": "moustache",
      "zh": "髭，小胡子",
      "e": "",
      "ipa": "/ˈməˌstæʃ/",
      "pu": 1
     },
     {
      "w": "ugly",
      "zh": "丑陋的，难看的",
      "e": "",
      "ipa": "/ˈəgli/",
      "pu": 1
     },
     {
      "w": "dirty",
      "zh": "脏的",
      "e": "",
      "ipa": "/ˈdərti/",
      "pu": 1
     },
     {
      "w": "clothes",
      "zh": "衣服",
      "e": "🧺",
      "ipa": "/kloʊz/",
      "pu": 1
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
      "ipa": "/ˈəŋkəl/",
      "pu": 1
     },
     {
      "w": "aunt",
      "zh": "阿姨",
      "e": "👩‍🦰",
      "ipa": "/ænt/",
      "pu": 1
     },
     {
      "w": "cousin",
      "zh": "堂兄弟，堂姐妹",
      "e": "",
      "ipa": "/ˈkəzən/",
      "pu": 1
     },
     {
      "w": "son",
      "zh": "儿子",
      "e": "",
      "ipa": "/sən/",
      "pu": 1
     },
     {
      "w": "daughter",
      "zh": "女儿",
      "e": "",
      "ipa": "/ˈdɔtər/",
      "pu": 1
     },
     {
      "w": "grandson",
      "zh": "孙子",
      "e": "",
      "ipa": "/ˈgrændˌsən/",
      "pu": 1
     },
     {
      "w": "granddaughter",
      "zh": "孙女，外孙女",
      "e": "",
      "ipa": "/ˈgrænˌdɔtər/",
      "pu": 1
     },
     {
      "w": "parents",
      "zh": "父母，双亲",
      "e": "",
      "ipa": "/ˈpɛrənts/",
      "pu": 1
     },
     {
      "w": "grandparents",
      "zh": "祖父母",
      "e": "",
      "ipa": "/ˈgrændˌpɛrənts/",
      "pu": 1
     },
     {
      "w": "first floor",
      "zh": "一楼",
      "e": "",
      "ipa": "/fərst flɔr/",
      "pu": 1
     },
     {
      "w": "second floor",
      "zh": "二楼，第二层",
      "e": "",
      "ipa": "/ˈsɛkənd flɔr/",
      "pu": 1
     },
     {
      "w": "third floor",
      "zh": "三楼",
      "e": "",
      "ipa": "/θərd flɔr/",
      "pu": 1
     },
     {
      "w": "lift",
      "zh": "提起，举起",
      "e": "",
      "ipa": "/lɪft/",
      "pu": 1
     },
     {
      "w": "balcony",
      "zh": "露台，阳台",
      "e": "",
      "ipa": "/ˈbælkəni/",
      "pu": 1
     },
     {
      "w": "basement",
      "zh": "地下室，地库",
      "e": "",
      "ipa": "/ˈbeɪsmənt/",
      "pu": 1
     },
     {
      "w": "roof",
      "zh": "屋顶，车顶",
      "e": "",
      "ipa": "/ruf/",
      "pu": 1
     },
     {
      "w": "stairs",
      "zh": "楼梯，一段阶梯",
      "e": "",
      "ipa": "/stɛrz/",
      "pu": 1
     },
     {
      "w": "upstairs",
      "zh": "往楼上，在楼上",
      "e": "",
      "ipa": "/əpˈstɛrz/",
      "pu": 1
     },
     {
      "w": "downstairs",
      "zh": "顺楼梯而下，往楼下",
      "e": "",
      "ipa": "/ˈdaʊnˈstɛrz/",
      "pu": 1
     },
     {
      "w": "inside",
      "zh": "在里面",
      "e": "",
      "ipa": "/ˈɪnˌsaɪd/",
      "pu": 1
     },
     {
      "w": "outside",
      "zh": "在外面",
      "e": "",
      "ipa": "/ˈaʊtˈsaɪd/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "bear",
      "zh": "熊",
      "e": "🐻",
      "ipa": "/bɛr/",
      "pu": 1
     },
     {
      "w": "cage",
      "zh": "笼子",
      "e": "",
      "ipa": "/keɪʤ/",
      "pu": 1
     },
     {
      "w": "dolphin",
      "zh": "海豚",
      "e": "🐬",
      "ipa": "/ˈdɑlfən/",
      "pu": 1
     },
     {
      "w": "kangaroo",
      "zh": "袋鼠",
      "e": "🦘",
      "ipa": "/ˌkæŋgərˈu/",
      "pu": 1
     },
     {
      "w": "lion",
      "zh": "狮子",
      "e": "🦁",
      "ipa": "/laɪən/",
      "pu": 1
     },
     {
      "w": "panda",
      "zh": "熊猫",
      "e": "🐼",
      "ipa": "/ˈpændə/",
      "pu": 1
     },
     {
      "w": "parrot",
      "zh": "鹦鹉",
      "e": "🦜",
      "ipa": "/ˈpɛrət/",
      "pu": 1
     },
     {
      "w": "penguin",
      "zh": "企鹅",
      "e": "🐧",
      "ipa": "/ˈpɛŋgwən/",
      "pu": 1
     },
     {
      "w": "rabbit",
      "zh": "兔子",
      "e": "🐰",
      "ipa": "/ˈræbət/",
      "pu": 1
     },
     {
      "w": "whale",
      "zh": "鲸鱼",
      "e": "🐳",
      "ipa": "/hweɪl/",
      "pu": 1
     },
     {
      "w": "wildlife",
      "zh": "野生动植物",
      "e": "",
      "ipa": "/ˈwaɪlˌdlaɪf/",
      "pu": 1
     },
     {
      "w": "wild",
      "zh": "野性的",
      "e": "",
      "ipa": "/waɪld/",
      "pu": 1
     },
     {
      "w": "fall",
      "zh": "秋天(美式)",
      "e": "🍂",
      "ipa": "/fɑl/",
      "pu": 1
     },
     {
      "w": "move",
      "zh": "移动",
      "e": "",
      "ipa": "/muv/",
      "pu": 1
     },
     {
      "w": "walk",
      "zh": "走路",
      "e": "🚶",
      "ipa": "/wɑk/",
      "pu": 1
     },
     {
      "w": "run",
      "zh": "跑",
      "e": "🏃",
      "ipa": "/rən/",
      "pu": 1
     },
     {
      "w": "hide",
      "zh": "把……藏起来，隐藏",
      "e": "",
      "ipa": "/haɪd/",
      "pu": 1
     },
     {
      "w": "climb",
      "zh": "爬",
      "e": "🧗",
      "ipa": "/klaɪm/",
      "pu": 1
     },
     {
      "w": "jump",
      "zh": "跳",
      "e": "🤸",
      "ipa": "/ʤəmp/",
      "pu": 1
     },
     {
      "w": "fly",
      "zh": "飞",
      "e": "🕊️",
      "ipa": "/flaɪ/",
      "pu": 1
     },
     {
      "w": "lose",
      "zh": "丢失",
      "e": "😵",
      "ipa": "/luz/",
      "pu": 1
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
      "ipa": "/ˈsəni/",
      "pu": 1
     },
     {
      "w": "hot",
      "zh": "热",
      "e": "🥵",
      "ipa": "/hɑt/",
      "pu": 1
     },
     {
      "w": "cold",
      "zh": "冷",
      "e": "🥶",
      "ipa": "/koʊld/",
      "pu": 1
     },
     {
      "w": "rain",
      "zh": "雨",
      "e": "🌧️",
      "ipa": "/reɪn/",
      "pu": 1
     },
     {
      "w": "snow",
      "zh": "雪",
      "e": "❄️",
      "ipa": "/snoʊ/",
      "pu": 1
     },
     {
      "w": "snowy",
      "zh": "下雪的",
      "e": "🌨️",
      "ipa": "/snoʊi/",
      "pu": 1
     },
     {
      "w": "cloudy",
      "zh": "多云的",
      "e": "⛅",
      "ipa": "/ˈklaʊdi/",
      "pu": 1
     },
     {
      "w": "windy",
      "zh": "刮风的",
      "e": "💨",
      "ipa": "/ˈwaɪndi/",
      "pu": 1
     },
     {
      "w": "rainbow",
      "zh": "彩虹",
      "e": "",
      "ipa": "/ˈreɪnˌboʊ/",
      "pu": 1
     },
     {
      "w": "weather",
      "zh": "天气",
      "e": "🌤️",
      "ipa": "/ˈwɛðər/",
      "pu": 1
     },
     {
      "w": "T-shirt",
      "zh": "T恤",
      "e": "👕",
      "ipa": "/ˈtiː ʃɜːrt/",
      "pu": 1
     },
     {
      "w": "shorts",
      "zh": "短裤",
      "e": "🩳",
      "ipa": "/ʃɔrts/",
      "pu": 1
     },
     {
      "w": "scarf",
      "zh": "围巾",
      "e": "🧣",
      "ipa": "/skɑrf/",
      "pu": 1
     },
     {
      "w": "boots",
      "zh": "靴子",
      "e": "",
      "ipa": "/buts/",
      "pu": 1
     },
     {
      "w": "coat",
      "zh": "大衣",
      "e": "🧥",
      "ipa": "/koʊt/",
      "pu": 1
     },
     {
      "w": "sweater",
      "zh": "毛衣",
      "e": "🧶",
      "ipa": "/sˈwɛtər/",
      "pu": 1
     },
     {
      "w": "gloves",
      "zh": "手套",
      "e": "",
      "ipa": "/gləvz/",
      "pu": 1
     },
     {
      "w": "spring",
      "zh": "春天",
      "e": "🌼",
      "ipa": "/sprɪŋ/",
      "pu": 1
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
      "ipa": "/kəp/",
      "pu": 1
     },
     {
      "w": "plate",
      "zh": "盘子",
      "e": "",
      "ipa": "/pleɪt/",
      "pu": 1
     },
     {
      "w": "bowl",
      "zh": "碗",
      "e": "🥣",
      "ipa": "/boʊl/",
      "pu": 1
     },
     {
      "w": "bottle",
      "zh": "瓶子",
      "e": "",
      "ipa": "/ˈbɑtəl/",
      "pu": 1
     },
     {
      "w": "glass",
      "zh": "玻璃",
      "e": "",
      "ipa": "/glæs/",
      "pu": 1
     },
     {
      "w": "sandwich",
      "zh": "三明治，夹心面包片",
      "e": "",
      "ipa": "/ˈsæmwɪʧ/",
      "pu": 1
     },
     {
      "w": "pasta",
      "zh": "意大利面食",
      "e": "",
      "ipa": "/ˈpɑstə/",
      "pu": 1
     },
     {
      "w": "salad",
      "zh": "沙拉，色拉，沙律",
      "e": "",
      "ipa": "/ˈsæləd/",
      "pu": 1
     },
     {
      "w": "vegetables",
      "zh": "蔬菜",
      "e": "",
      "ipa": "/ˈvɛʤtəbəlz/",
      "pu": 1
     },
     {
      "w": "cheese",
      "zh": "干酪，奶酪",
      "e": "",
      "ipa": "/ʧiz/",
      "pu": 1
     },
     {
      "w": "soup",
      "zh": "汤",
      "e": "",
      "ipa": "/sup/",
      "pu": 1
     },
     {
      "w": "boil",
      "zh": "沸腾，煮沸，烧开",
      "e": "",
      "ipa": "/bɔɪl/",
      "pu": 1
     },
     {
      "w": "carry",
      "zh": "搬运",
      "e": "",
      "ipa": "/ˈkæri/",
      "pu": 1
     },
     {
      "w": "cook",
      "zh": "厨师",
      "e": "👩‍🍳",
      "ipa": "/kʊk/",
      "pu": 1
     },
     {
      "w": "wash",
      "zh": "洗",
      "e": "🚿",
      "ipa": "/wɑʃ/",
      "pu": 1
     },
     {
      "w": "fry",
      "zh": "油煎，油炸",
      "e": "",
      "ipa": "/fraɪ/",
      "pu": 1
     },
     {
      "w": "drop",
      "zh": "投，丢",
      "e": "",
      "ipa": "/drɑp/",
      "pu": 1
     },
     {
      "w": "cut",
      "zh": "切，割，剪",
      "e": "",
      "ipa": "/kət/",
      "pu": 1
     },
     {
      "w": "cry",
      "zh": "哭",
      "e": "😢",
      "ipa": "/kraɪ/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "city centre",
      "zh": "城市中心，市中心",
      "e": "",
      "ipa": "/ˈsɪti ˈsɛntər/",
      "pu": 1
     },
     {
      "w": "car park",
      "zh": "停车场或车库，主要用于停放汽车",
      "e": "",
      "ipa": "/kɑr pɑrk/",
      "pu": 1
     },
     {
      "w": "funfair",
      "zh": "游乐场，游艺集市",
      "e": "",
      "ipa": "/ˈfʌnfer/",
      "pu": 1
     },
     {
      "w": "map",
      "zh": "地图",
      "e": "🗺️",
      "ipa": "/mæp/",
      "pu": 1
     },
     {
      "w": "ride",
      "zh": "骑",
      "e": "🚴",
      "ipa": "/raɪd/",
      "pu": 1
     },
     {
      "w": "road",
      "zh": "马路",
      "e": "🛣️",
      "ipa": "/roʊd/",
      "pu": 1
     },
     {
      "w": "station",
      "zh": "车站",
      "e": "🚉",
      "ipa": "/ˈsteɪʃən/",
      "pu": 1
     },
     {
      "w": "ticket",
      "zh": "票",
      "e": "🎫",
      "ipa": "/ˈtɪkət/",
      "pu": 1
     },
     {
      "w": "square",
      "zh": "正方形",
      "e": "🟥",
      "ipa": "/skwɛr/",
      "pu": 1
     },
     {
      "w": "cafe",
      "zh": "咖啡馆，小餐馆",
      "e": "",
      "ipa": "/kæˈfeɪ/",
      "pu": 1
     },
     {
      "w": "library",
      "zh": "图书馆",
      "e": "",
      "ipa": "/ˈlaɪbrɛˌri/",
      "pu": 1
     },
     {
      "w": "market",
      "zh": "市场",
      "e": "",
      "ipa": "/ˈmɑrkət/",
      "pu": 1
     },
     {
      "w": "cinema",
      "zh": "电影院",
      "e": "🎦",
      "ipa": "/ˈsɪnəmə/",
      "pu": 1
     },
     {
      "w": "shopping centre",
      "zh": "购物中心，商场",
      "e": "",
      "ipa": "/ˈʃɑpɪŋ ˈsɛntər/",
      "pu": 1
     },
     {
      "w": "bus station",
      "zh": "公交车站，公共汽车站，汽车站",
      "e": "",
      "ipa": "/bəs ˈsteɪʃən/",
      "pu": 1
     },
     {
      "w": "swimming pool",
      "zh": "游泳池",
      "e": "",
      "ipa": "/sˈwɪmɪŋ pul/",
      "pu": 1
     },
     {
      "w": "sports centre",
      "zh": "体育中心，体育运动中心",
      "e": "",
      "ipa": "/spɔrts ˈsɛntər/",
      "pu": 1
     },
     {
      "w": "hospital",
      "zh": "医院",
      "e": "🏥",
      "ipa": "/ˈhɑˌspɪtəl/",
      "pu": 1
     },
     {
      "w": "supermarket",
      "zh": "超市",
      "e": "🛒",
      "ipa": "/ˈsupərˌmɑrkɪt/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "boring",
      "zh": "令人无聊的（事/物）",
      "e": "",
      "ipa": "/ˈbɔrɪŋ/",
      "pu": 1
     },
     {
      "w": "dangerous",
      "zh": "危险的",
      "e": "⚠️",
      "ipa": "/ˈdeɪnʤərəs/",
      "pu": 1
     },
     {
      "w": "difficult",
      "zh": "困难的，费力的",
      "e": "",
      "ipa": "/ˈdɪfəkəlt/",
      "pu": 1
     },
     {
      "w": "easy",
      "zh": "容易的",
      "e": "",
      "ipa": "/ˈizi/",
      "pu": 1
     },
     {
      "w": "exciting",
      "zh": "令人兴奋的，令人激动的",
      "e": "",
      "ipa": "/ɪkˈsaɪtɪŋ/",
      "pu": 1
     },
     {
      "w": "frightened",
      "zh": "受惊的，害怕的",
      "e": "",
      "ipa": "/ˈfraɪtənd/",
      "pu": 1
     },
     {
      "w": "hungry",
      "zh": "饿的",
      "e": "",
      "ipa": "/ˈhəŋgri/",
      "pu": 1
     },
     {
      "w": "surprised",
      "zh": "惊讶的",
      "e": "😲",
      "ipa": "/sərˈpraɪzd/",
      "pu": 1
     },
     {
      "w": "thirsty",
      "zh": "渴的",
      "e": "",
      "ipa": "/ˈθərsti/",
      "pu": 1
     },
     {
      "w": "tired",
      "zh": "累的",
      "e": "😪",
      "ipa": "/taɪərd/",
      "pu": 1
     },
     {
      "w": "travel",
      "zh": "旅行",
      "e": "",
      "ipa": "/ˈtrævəl/",
      "pu": 1
     },
     {
      "w": "trip",
      "zh": "旅程",
      "e": "",
      "ipa": "/trɪp/",
      "pu": 1
     },
     {
      "w": "journey",
      "zh": "旅途",
      "e": "",
      "ipa": "/ˈʤərni/",
      "pu": 1
     },
     {
      "w": "adventure",
      "zh": "冒险，奇遇",
      "e": "",
      "ipa": "/ædˈvɛnʧər/",
      "pu": 1
     },
     {
      "w": "world tour",
      "zh": "环球旅行",
      "e": "",
      "ipa": "/wərld tʊr/",
      "pu": 1
     },
     {
      "w": "around the world",
      "zh": "环游世界",
      "e": "",
      "ipa": "/əraʊn ði wərld/",
      "pu": 1
     },
     {
      "w": "text",
      "zh": "课文",
      "e": "",
      "ipa": "/tɛkst/",
      "pu": 1
     },
     {
      "w": "email",
      "zh": "电子邮件",
      "e": "📧",
      "ipa": "/iˈmeɪl/",
      "pu": 1
     },
     {
      "w": "country",
      "zh": "国家",
      "e": "",
      "ipa": "/ˈkəntri/",
      "pu": 1
     },
     {
      "w": "video call",
      "zh": "视频通话，视频电话",
      "e": "",
      "ipa": "/ˈvɪdioʊ kɔl/",
      "pu": 1
     },
     {
      "w": "natural",
      "zh": "天然的，非人为的",
      "e": "",
      "ipa": "/ˈnæʧrəl/",
      "pu": 1
     },
     {
      "w": "manmade",
      "zh": "人造的，人工的，人为的",
      "e": "",
      "ipa": "/ˈmænˈmeɪd/",
      "pu": 1
     },
     {
      "w": "coral",
      "zh": "珊瑚",
      "e": "",
      "ipa": "/ˈkɔrəl/",
      "pu": 1
     },
     {
      "w": "whale",
      "zh": "鲸鱼",
      "e": "🐳",
      "ipa": "/hweɪl/",
      "pu": 1
     },
     {
      "w": "hide",
      "zh": "把……藏起来，隐藏",
      "e": "",
      "ipa": "/haɪd/",
      "pu": 1
     },
     {
      "w": "plan",
      "zh": "计划",
      "e": "",
      "ipa": "/plæn/",
      "pu": 1
     },
     {
      "w": "carefully",
      "zh": "小心地，仔细地",
      "e": "",
      "ipa": "/ˈkɛrfəli/",
      "pu": 1
     },
     {
      "w": "circus",
      "zh": "马戏团，马戏演员",
      "e": "",
      "ipa": "/ˈsərkəs/",
      "pu": 1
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
      "e": "👋"
     },
     {
      "w": "hi",
      "zh": "嗨",
      "e": "🙋"
     },
     {
      "w": "meet",
      "zh": "遇见",
      "e": ""
     },
     {
      "w": "introduce",
      "zh": "介绍",
      "e": ""
     },
     {
      "w": "greet",
      "zh": "问候",
      "e": ""
     },
     {
      "w": "name",
      "zh": "名字",
      "e": ""
     },
     {
      "w": "how",
      "zh": "怎样",
      "e": ""
     },
     {
      "w": "what",
      "zh": "什么",
      "e": ""
     },
     {
      "w": "when",
      "zh": "什么时候",
      "e": ""
     },
     {
      "w": "where",
      "zh": "哪里",
      "e": ""
     },
     {
      "w": "which",
      "zh": "哪一个",
      "e": ""
     },
     {
      "w": "who",
      "zh": "谁",
      "e": ""
     },
     {
      "w": "why",
      "zh": "为什么",
      "e": ""
     },
     {
      "w": "goodbye",
      "zh": "再见",
      "e": "🤚"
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
      "e": "",
      "ipa": "/ˈmɪdˌdeɪ/",
      "pu": 1
     },
     {
      "w": "midnight",
      "zh": "午夜",
      "e": "🌃",
      "ipa": "/ˈmɪdˌnaɪt/",
      "pu": 1
     },
     {
      "w": "circus",
      "zh": "马戏团，马戏演员",
      "e": "",
      "ipa": "/ˈsərkəs/",
      "pu": 1
     },
     {
      "w": "acrobat",
      "zh": "杂技演员",
      "e": "",
      "ipa": "/ˈækrəˌbæt/",
      "pu": 1
     },
     {
      "w": "country",
      "zh": "国家",
      "e": "",
      "ipa": "/ˈkəntri/",
      "pu": 1
     },
     {
      "w": "exercise",
      "zh": "锻炼",
      "e": "",
      "ipa": "/ˈɛksərˌsaɪz/",
      "pu": 1
     },
     {
      "w": "practise",
      "zh": "练习，实践",
      "e": "",
      "ipa": "/ˈpræktɪs/",
      "pu": 1
     },
     {
      "w": "dangerous",
      "zh": "危险的",
      "e": "⚠️",
      "ipa": "/ˈdeɪnʤərəs/",
      "pu": 1
     },
     {
      "w": "because",
      "zh": "因为",
      "e": "",
      "ipa": "/bɪkəz/",
      "pu": 1
     },
     {
      "w": "which",
      "zh": "哪一个",
      "e": "",
      "ipa": "/hwɪʧ/",
      "pu": 1
     },
     {
      "w": "costume",
      "zh": "服装，装束",
      "e": "",
      "ipa": "/kɑˈstum/",
      "pu": 1
     },
     {
      "w": "hop",
      "zh": "单脚跳行",
      "e": "",
      "ipa": "/hɑp/",
      "pu": 1
     },
     {
      "w": "skip",
      "zh": "蹦蹦跳跳地走",
      "e": "",
      "ipa": "/skɪp/",
      "pu": 1
     },
     {
      "w": "schedule",
      "zh": "计划，进度表",
      "e": "",
      "ipa": "/ˈskɛʤul/",
      "pu": 1
     },
     {
      "w": "organ",
      "zh": "器官",
      "e": "",
      "ipa": "/ˈɔrgən/",
      "pu": 1
     },
     {
      "w": "straight",
      "zh": "直的，笔直的",
      "e": "",
      "ipa": "/streɪt/",
      "pu": 1
     },
     {
      "w": "backwards",
      "zh": "向后",
      "e": "",
      "ipa": "/ˈbækwərdz/",
      "pu": 1
     },
     {
      "w": "gymnast",
      "zh": "体操运动员",
      "e": "",
      "ipa": "/ˈʤɪmnəst/",
      "pu": 1
     },
     {
      "w": "acrobatics",
      "zh": "杂技",
      "e": "",
      "ipa": "/ˌækrəˈbætɪks/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "yoghurt",
      "zh": "酸奶，酸乳酪",
      "e": "",
      "ipa": "/ˈjoʊɡərt/",
      "pu": 1
     },
     {
      "w": "strawberries",
      "zh": "草莓，士多啤梨",
      "e": "",
      "ipa": "/ˈstrɔˌbɛriz/",
      "pu": 1
     },
     {
      "w": "pancakes",
      "zh": "薄煎饼，薄烤饼，煎饼",
      "e": "",
      "ipa": "/ˈpænˌkeɪks/",
      "pu": 1
     },
     {
      "w": "noodles",
      "zh": "面条，挂面",
      "e": "",
      "ipa": "/ˈnudəlz/",
      "pu": 1
     },
     {
      "w": "glass",
      "zh": "玻璃",
      "e": "",
      "ipa": "/glæs/",
      "pu": 1
     },
     {
      "w": "sauce",
      "zh": "酱，调味汁",
      "e": "",
      "ipa": "/sɔs/",
      "pu": 1
     },
     {
      "w": "coffee",
      "zh": "咖啡",
      "e": "",
      "ipa": "/ˈkɑfi/",
      "pu": 1
     },
     {
      "w": "tea",
      "zh": "茶",
      "e": "🍵",
      "ipa": "/ti/",
      "pu": 1
     },
     {
      "w": "cup",
      "zh": "杯子",
      "e": "☕",
      "ipa": "/kəp/",
      "pu": 1
     },
     {
      "w": "cereal",
      "zh": "谷类食物",
      "e": "",
      "ipa": "/ˈsɪriəl/",
      "pu": 1
     },
     {
      "w": "milkshake",
      "zh": "奶昔",
      "e": "",
      "ipa": "/ˈmɪlkˌʃeɪk/",
      "pu": 1
     },
     {
      "w": "build",
      "zh": "建造",
      "e": "🏗️",
      "ipa": "/bɪld/",
      "pu": 1
     },
     {
      "w": "drive",
      "zh": "驾车送",
      "e": "",
      "ipa": "/draɪv/",
      "pu": 1
     },
     {
      "w": "give",
      "zh": "给",
      "e": "",
      "ipa": "/gɪv/",
      "pu": 1
     },
     {
      "w": "get dressed up",
      "zh": "盛装打扮",
      "e": "",
      "ipa": "/gɛt drɛst əp/",
      "pu": 1
     },
     {
      "w": "grow up",
      "zh": "长大成人，成长",
      "e": "",
      "ipa": "/groʊ əp/",
      "pu": 1
     },
     {
      "w": "have",
      "zh": "有",
      "e": "",
      "ipa": "/hæv/",
      "pu": 1
     },
     {
      "w": "see",
      "zh": "看见",
      "e": "",
      "ipa": "/si/",
      "pu": 1
     },
     {
      "w": "teach",
      "zh": "教",
      "e": "",
      "ipa": "/tiʧ/",
      "pu": 1
     },
     {
      "w": "take",
      "zh": "拿走",
      "e": "",
      "ipa": "/teɪk/",
      "pu": 1
     },
     {
      "w": "write",
      "zh": "写",
      "e": "✍️",
      "ipa": "/raɪt/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "sick",
      "zh": "生病的",
      "e": "🤒",
      "ipa": "/sɪk/",
      "pu": 1
     },
     {
      "w": "elbow",
      "zh": "肘，肘部",
      "e": "",
      "ipa": "/ˈɛlˌboʊ/",
      "pu": 1
     },
     {
      "w": "cold",
      "zh": "冷",
      "e": "🥶",
      "ipa": "/koʊld/",
      "pu": 1
     },
     {
      "w": "stomach",
      "zh": "胃",
      "e": "",
      "ipa": "/ˈstəmək/",
      "pu": 1
     },
     {
      "w": "knee",
      "zh": "膝盖",
      "e": "",
      "ipa": "/ni/",
      "pu": 1
     },
     {
      "w": "toothache",
      "zh": "牙痛，牙疼",
      "e": "",
      "ipa": "/ˈtuːθeɪk/",
      "pu": 1
     },
     {
      "w": "bandage",
      "zh": "绷带",
      "e": "",
      "ipa": "/ˈbændɪʤ/",
      "pu": 1
     },
     {
      "w": "temperature",
      "zh": "温度",
      "e": "",
      "ipa": "/ˈtɛmprəʧər/",
      "pu": 1
     },
     {
      "w": "toe",
      "zh": "脚趾，趾",
      "e": "",
      "ipa": "/toʊ/",
      "pu": 1
     },
     {
      "w": "headache",
      "zh": "头疼",
      "e": "🤕",
      "ipa": "/ˈhɛˌdeɪk/",
      "pu": 1
     },
     {
      "w": "finger",
      "zh": "手指",
      "e": "👆",
      "ipa": "/ˈfɪŋgər/",
      "pu": 1
     },
     {
      "w": "cough",
      "zh": "咳嗽",
      "e": "",
      "ipa": "/kɑf/",
      "pu": 1
     },
     {
      "w": "hurt",
      "zh": "受伤",
      "e": "🩹",
      "ipa": "/hərt/",
      "pu": 1
     },
     {
      "w": "backache",
      "zh": "背痛，腰痛",
      "e": "",
      "ipa": "/ˈbæˌkeɪk/",
      "pu": 1
     },
     {
      "w": "neck",
      "zh": "脖子",
      "e": "",
      "ipa": "/nɛk/",
      "pu": 1
     },
     {
      "w": "stomach-ache",
      "zh": "胃痛，肚子疼，腹痛",
      "e": "",
      "ipa": "/ˈstʌmək eɪk/",
      "pu": 1
     },
     {
      "w": "shoulder",
      "zh": "肩膀",
      "e": "",
      "ipa": "/ˈʃoʊldər/",
      "pu": 1
     },
     {
      "w": "back",
      "zh": "后面",
      "e": "⏪",
      "ipa": "/bæk/",
      "pu": 1
     },
     {
      "w": "sore throat",
      "zh": "喉咙痛，咽喉痛，嗓子疼",
      "e": "",
      "ipa": "/sɔr θroʊt/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "jungle",
      "zh": "丛林",
      "e": "",
      "ipa": "/ˈʤəŋgəl/",
      "pu": 1
     },
     {
      "w": "moon",
      "zh": "月亮",
      "e": "🌙",
      "ipa": "/mun/",
      "pu": 1
     },
     {
      "w": "plant",
      "zh": "植物",
      "e": "🪴",
      "ipa": "/plænt/",
      "pu": 1
     },
     {
      "w": "sky",
      "zh": "天空",
      "e": "",
      "ipa": "/skaɪ/",
      "pu": 1
     },
     {
      "w": "star",
      "zh": "星星",
      "e": "⭐",
      "ipa": "/stɑr/",
      "pu": 1
     },
     {
      "w": "waterfall",
      "zh": "瀑布",
      "e": "",
      "ipa": "/ˈwɔtərˌfɔl/",
      "pu": 1
     },
     {
      "w": "wave",
      "zh": "波浪",
      "e": "",
      "ipa": "/weɪv/",
      "pu": 1
     },
     {
      "w": "world",
      "zh": "世界",
      "e": "🌍",
      "ipa": "/wərld/",
      "pu": 1
     },
     {
      "w": "bounce",
      "zh": "弹起，反弹",
      "e": "",
      "ipa": "/baʊns/",
      "pu": 1
     },
     {
      "w": "catch",
      "zh": "接住",
      "e": "🥅",
      "ipa": "/kæʧ/",
      "pu": 1
     },
     {
      "w": "fish",
      "zh": "鱼",
      "e": "🐟",
      "ipa": "/fɪʃ/",
      "pu": 1
     },
     {
      "w": "fly",
      "zh": "飞",
      "e": "🕊️",
      "ipa": "/flaɪ/",
      "pu": 1
     },
     {
      "w": "hop",
      "zh": "单脚跳行",
      "e": "",
      "ipa": "/hɑp/",
      "pu": 1
     },
     {
      "w": "kick",
      "zh": "踢",
      "e": "",
      "ipa": "/kɪk/",
      "pu": 1
     },
     {
      "w": "learn",
      "zh": "学习",
      "e": "🧠",
      "ipa": "/lərn/",
      "pu": 1
     },
     {
      "w": "drums",
      "zh": "鼓，鼓类乐器",
      "e": "",
      "ipa": "/drəmz/",
      "pu": 1
     },
     {
      "w": "violin",
      "zh": "小提琴",
      "e": "🎻",
      "ipa": "/vaɪəˈlɪn/",
      "pu": 1
     },
     {
      "w": "sound",
      "zh": "声音，声响",
      "e": "",
      "ipa": "/saʊnd/",
      "pu": 1
     },
     {
      "w": "throw",
      "zh": "扔",
      "e": "🤾",
      "ipa": "/θroʊ/",
      "pu": 1
     },
     {
      "w": "leaves",
      "zh": "树叶，叶片",
      "e": "",
      "ipa": "/livz/",
      "pu": 1
     },
     {
      "w": "stem",
      "zh": "茎，干",
      "e": "",
      "ipa": "/stɛm/",
      "pu": 1
     },
     {
      "w": "roots",
      "zh": "植物的根，根须",
      "e": "",
      "ipa": "/ruts/",
      "pu": 1
     },
     {
      "w": "carnivorous",
      "zh": "食肉的，肉食性的",
      "e": "",
      "ipa": "/kɑrˈnɪvərəs/",
      "pu": 1
     },
     {
      "w": "herbivorous",
      "zh": "食草的，草食性的",
      "e": "",
      "ipa": "/hərˈbɪˌvɔrəs/",
      "pu": 1
     },
     {
      "w": "trap",
      "zh": "陷阱，网，夹子",
      "e": "",
      "ipa": "/træp/",
      "pu": 1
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
      "e": "",
      "ipa": "/braɪt/",
      "pu": 1
     },
     {
      "w": "card",
      "zh": "卡片",
      "e": "🃏",
      "ipa": "/kɑrd/",
      "pu": 1
     },
     {
      "w": "dark",
      "zh": "黑暗的，昏暗的",
      "e": "",
      "ipa": "/dɑrk/",
      "pu": 1
     },
     {
      "w": "glass",
      "zh": "玻璃",
      "e": "",
      "ipa": "/glæs/",
      "pu": 1
     },
     {
      "w": "gold",
      "zh": "金",
      "e": "",
      "ipa": "/goʊld/",
      "pu": 1
     },
     {
      "w": "light",
      "zh": "轻的",
      "e": "🪶",
      "ipa": "/laɪt/",
      "pu": 1
     },
     {
      "w": "metal",
      "zh": "重金属音乐",
      "e": "",
      "ipa": "/ˈmɛtəl/",
      "pu": 1
     },
     {
      "w": "paper",
      "zh": "纸",
      "e": "📄",
      "ipa": "/ˈpeɪpər/",
      "pu": 1
     },
     {
      "w": "spotted",
      "zh": "有斑点的，有圆点装饰的",
      "e": "",
      "ipa": "/ˈspɑtəd/",
      "pu": 1
     },
     {
      "w": "plastic",
      "zh": "塑料",
      "e": "",
      "ipa": "/ˈplæstɪk/",
      "pu": 1
     },
     {
      "w": "rubber",
      "zh": "橡胶，合成橡胶",
      "e": "",
      "ipa": "/ˈrəbər/",
      "pu": 1
     },
     {
      "w": "silver",
      "zh": "银",
      "e": "",
      "ipa": "/ˈsɪlvər/",
      "pu": 1
     },
     {
      "w": "spots",
      "zh": "点，斑点，污渍",
      "e": "",
      "ipa": "/spɑts/",
      "pu": 1
     },
     {
      "w": "striped",
      "zh": "有条纹的，有斑纹的",
      "e": "",
      "ipa": "/straɪpt/",
      "pu": 1
     },
     {
      "w": "stripes",
      "zh": "条子布",
      "e": "",
      "ipa": "/straɪps/",
      "pu": 1
     },
     {
      "w": "wings",
      "zh": "翅膀",
      "e": "",
      "ipa": "/wɪŋz/",
      "pu": 1
     },
     {
      "w": "wool",
      "zh": "羊毛，动物毛",
      "e": "",
      "ipa": "/wʊl/",
      "pu": 1
     },
     {
      "w": "wood",
      "zh": "木头",
      "e": "🪵",
      "ipa": "/wʊd/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "break",
      "zh": "打破，折断",
      "e": "",
      "ipa": "/breɪk/",
      "pu": 1
     },
     {
      "w": "geography",
      "zh": "地理，地理学",
      "e": "",
      "ipa": "/ʤiˈɑgrəfi/",
      "pu": 1
     },
     {
      "w": "history",
      "zh": "历史",
      "e": "📜",
      "ipa": "/ˈhɪstri/",
      "pu": 1
     },
     {
      "w": "IT",
      "zh": "它",
      "e": "",
      "ipa": "/ɪt/",
      "pu": 1
     },
     {
      "w": "language",
      "zh": "语言",
      "e": "",
      "ipa": "/ˈlæŋgwəʤ/",
      "pu": 1
     },
     {
      "w": "maths",
      "zh": "数学",
      "e": "",
      "ipa": "/mæθs/",
      "pu": 1
     },
     {
      "w": "music",
      "zh": "音乐",
      "e": "🎵",
      "ipa": "/mˈjuzɪk/",
      "pu": 1
     },
     {
      "w": "science",
      "zh": "科学",
      "e": "",
      "ipa": "/saɪəns/",
      "pu": 1
     },
     {
      "w": "sport",
      "zh": "体育运动",
      "e": "",
      "ipa": "/spɔrt/",
      "pu": 1
     },
     {
      "w": "timetable",
      "zh": "时刻表",
      "e": "",
      "ipa": "/ˈtaɪmˌteɪbəl/",
      "pu": 1
     },
     {
      "w": "app",
      "zh": "应用程序，应用软件",
      "e": "",
      "ipa": "/æp/",
      "pu": 1
     },
     {
      "w": "bin",
      "zh": "垃圾桶",
      "e": "",
      "ipa": "/bɪn/",
      "pu": 1
     },
     {
      "w": "dictionary",
      "zh": "词典",
      "e": "📕",
      "ipa": "/ˈdɪkʃəˌnɛri/",
      "pu": 1
     },
     {
      "w": "e-book",
      "zh": "电子书，电子图书",
      "e": "",
      "ipa": "/ˈiː bʊk/",
      "pu": 1
     },
     {
      "w": "glue",
      "zh": "胶水",
      "e": "🧴",
      "ipa": "/glu/",
      "pu": 1
     },
     {
      "w": "laptop",
      "zh": "膝上型计算机，便携式电脑",
      "e": "",
      "ipa": "/ˈlæpˌtɑp/",
      "pu": 1
     },
     {
      "w": "rucksack",
      "zh": "帆布背包，背囊，背包",
      "e": "",
      "ipa": "/ˈrəkˌsæk/",
      "pu": 1
     },
     {
      "w": "website",
      "zh": "网站",
      "e": "",
      "ipa": "/ˈwɛbˌsaɪt/",
      "pu": 1
     },
     {
      "w": "Internet",
      "zh": "互联网，因特网",
      "e": "",
      "ipa": "/ˈɪntərˌnɛt/",
      "pu": 1
     },
     {
      "w": "scissors",
      "zh": "剪刀",
      "e": "✂️",
      "ipa": "/ˈsɪzərz/",
      "pu": 1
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
      "e": "",
      "ipa": "/ˈæktər/",
      "pu": 1
     },
     {
      "w": "cook",
      "zh": "厨师",
      "e": "👩‍🍳",
      "ipa": "/kʊk/",
      "pu": 1
     },
     {
      "w": "designer",
      "zh": "设计师，设计者",
      "e": "",
      "ipa": "/dɪˈzaɪnər/",
      "pu": 1
     },
     {
      "w": "journalist",
      "zh": "新闻工作者，新闻记者",
      "e": "",
      "ipa": "/ˈʤərnələst/",
      "pu": 1
     },
     {
      "w": "waiter",
      "zh": "服务员",
      "e": "",
      "ipa": "/ˈweɪtər/",
      "pu": 1
     },
     {
      "w": "photographer",
      "zh": "拍照者，摄影师",
      "e": "",
      "ipa": "/fəˈtɑgrəfər/",
      "pu": 1
     },
     {
      "w": "address",
      "zh": "地址，住址",
      "e": "",
      "ipa": "/æˈdrɛs/",
      "pu": 1
     },
     {
      "w": "artist",
      "zh": "画家",
      "e": "",
      "ipa": "/ˈɑrtəst/",
      "pu": 1
     },
     {
      "w": "hour",
      "zh": "小时",
      "e": "⏰",
      "ipa": "/aʊr/",
      "pu": 1
     },
     {
      "w": "driver",
      "zh": "司机",
      "e": "",
      "ipa": "/ˈdraɪvər/",
      "pu": 1
     },
     {
      "w": "singer",
      "zh": "歌手",
      "e": "",
      "ipa": "/ˈsɪŋər/",
      "pu": 1
     },
     {
      "w": "astronaut",
      "zh": "宇航员，太空人",
      "e": "",
      "ipa": "/ˈæstrəˌnɑt/",
      "pu": 1
     },
     {
      "w": "nurse",
      "zh": "护士",
      "e": "👩‍⚕️",
      "ipa": "/nərs/",
      "pu": 1
     },
     {
      "w": "vet",
      "zh": "兽医",
      "e": "🐕",
      "ipa": "/vɛt/",
      "pu": 1
     },
     {
      "w": "clever",
      "zh": "机灵的",
      "e": "",
      "ipa": "/ˈklɛvər/",
      "pu": 1
     },
     {
      "w": "unfriendly",
      "zh": "不友好的，有敌意的",
      "e": "",
      "ipa": "/ənˈfrɛndli/",
      "pu": 1
     },
     {
      "w": "lazy",
      "zh": "懒惰的",
      "e": "🦥",
      "ipa": "/ˈleɪzi/",
      "pu": 1
     },
     {
      "w": "popular",
      "zh": "受大众喜爱的，受欢迎的",
      "e": "",
      "ipa": "/ˈpɑpjələr/",
      "pu": 1
     },
     {
      "w": "brave",
      "zh": "勇敢的",
      "e": "",
      "ipa": "/breɪv/",
      "pu": 1
     },
     {
      "w": "unkind",
      "zh": "不友善的，不亲切的",
      "e": "",
      "ipa": "/ənˈkaɪnd/",
      "pu": 1
     },
     {
      "w": "lovely",
      "zh": "可爱的，迷人的",
      "e": "",
      "ipa": "/ˈləvli/",
      "pu": 1
     },
     {
      "w": "kind",
      "zh": "善良的",
      "e": "💞",
      "ipa": "/kaɪnd/",
      "pu": 1
     },
     {
      "w": "friendly",
      "zh": "友好的",
      "e": "",
      "ipa": "/ˈfrɛndli/",
      "pu": 1
     },
     {
      "w": "interesting",
      "zh": "有趣的",
      "e": "",
      "ipa": "/ˈɪntəˌrɛstɪŋ/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "theatre",
      "zh": "剧场，戏院",
      "e": "",
      "ipa": "/ˈθiətər/",
      "pu": 1
     },
     {
      "w": "west",
      "zh": "西方",
      "e": "",
      "ipa": "/wɛst/",
      "pu": 1
     },
     {
      "w": "south",
      "zh": "南方",
      "e": "⬇️",
      "ipa": "/saʊθ/",
      "pu": 1
     },
     {
      "w": "restaurant",
      "zh": "餐馆",
      "e": "",
      "ipa": "/ˈrɛstərˌɑnt/",
      "pu": 1
     },
     {
      "w": "money",
      "zh": "钱",
      "e": "💰",
      "ipa": "/ˈməni/",
      "pu": 1
     },
     {
      "w": "stamp",
      "zh": "邮票",
      "e": "",
      "ipa": "/stæmp/",
      "pu": 1
     },
     {
      "w": "building",
      "zh": "大楼",
      "e": "🏢",
      "ipa": "/ˈbɪldɪŋ/",
      "pu": 1
     },
     {
      "w": "right",
      "zh": "右边",
      "e": "➡️",
      "ipa": "/raɪt/",
      "pu": 1
     },
     {
      "w": "straight on",
      "zh": "直走",
      "e": "",
      "ipa": "/streɪt ɑn/",
      "pu": 1
     },
     {
      "w": "east",
      "zh": "东方",
      "e": "",
      "ipa": "/ist/",
      "pu": 1
     },
     {
      "w": "university",
      "zh": "大学，综合性大学",
      "e": "",
      "ipa": "/ˌjunəˈvərsəti/",
      "pu": 1
     },
     {
      "w": "museum",
      "zh": "博物馆",
      "e": "🏛️",
      "ipa": "/mjuˈziəm/",
      "pu": 1
     },
     {
      "w": "left",
      "zh": "左边",
      "e": "⬅️",
      "ipa": "/lɛft/",
      "pu": 1
     },
     {
      "w": "chemist's",
      "zh": "<英>药店，药房",
      "e": "",
      "ipa": "/ˈkemɪsts/",
      "pu": 1
     },
     {
      "w": "north",
      "zh": "北方",
      "e": "⬆️",
      "ipa": "/nɔrθ/",
      "pu": 1
     },
     {
      "w": "airport",
      "zh": "机场",
      "e": "🛫",
      "ipa": "/ˈɛrˌpɔrt/",
      "pu": 1
     },
     {
      "w": "post office",
      "zh": "邮局",
      "e": "📮",
      "ipa": "/poʊst ˈɔfəs/",
      "pu": 1
     },
     {
      "w": "hotel",
      "zh": "旅馆",
      "e": "🏨",
      "ipa": "/hoʊˈtɛl/",
      "pu": 1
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
      "e": "",
      "ipa": "/əˈloʊn/",
      "pu": 1
     },
     {
      "w": "excellent",
      "zh": "极好的，卓越的",
      "e": "",
      "ipa": "/ˈɛksələnt/",
      "pu": 1
     },
     {
      "w": "horrible",
      "zh": "可怕的，令人恐惧的",
      "e": "",
      "ipa": "/ˈhɔrəbəl/",
      "pu": 1
     },
     {
      "w": "huge",
      "zh": "庞大的，极大的",
      "e": "",
      "ipa": "/hjuʤ/",
      "pu": 1
     },
     {
      "w": "little",
      "zh": "小的",
      "e": "",
      "ipa": "/ˈlɪtəl/",
      "pu": 1
     },
     {
      "w": "lucky",
      "zh": "幸运的，走运的",
      "e": "",
      "ipa": "/ˈləki/",
      "pu": 1
     },
     {
      "w": "noisy",
      "zh": "嗓门大的，聒噪的",
      "e": "",
      "ipa": "/ˈnɔɪzi/",
      "pu": 1
     },
     {
      "w": "special",
      "zh": "特别的",
      "e": "",
      "ipa": "/ˈspɛʃəl/",
      "pu": 1
     },
     {
      "w": "strange",
      "zh": "奇怪的，不寻常的",
      "e": "",
      "ipa": "/streɪnʤ/",
      "pu": 1
     },
     {
      "w": "pack",
      "zh": "打包",
      "e": "",
      "ipa": "/pæk/",
      "pu": 1
     },
     {
      "w": "pyjamas",
      "zh": "睡衣裤",
      "e": "",
      "ipa": "/pəˈdʒæməz/",
      "pu": 1
     },
     {
      "w": "sandcastle",
      "zh": "沙堡",
      "e": "",
      "ipa": "/ˈsændkæsəl/",
      "pu": 1
     },
     {
      "w": "suitcase",
      "zh": "行李箱",
      "e": "🧳",
      "ipa": "/ˈsutˌkeɪs/",
      "pu": 1
     },
     {
      "w": "tent",
      "zh": "帐篷",
      "e": "",
      "ipa": "/tɛnt/",
      "pu": 1
     },
     {
      "w": "tour",
      "zh": "观光",
      "e": "",
      "ipa": "/tʊr/",
      "pu": 1
     },
     {
      "w": "trainers",
      "zh": "运动鞋",
      "e": "",
      "ipa": "/ˈtreɪnərz/",
      "pu": 1
     },
     {
      "w": "view",
      "zh": "观点，看法",
      "e": "",
      "ipa": "/vju/",
      "pu": 1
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
      "e": "🎊"
     },
     {
      "w": "friend",
      "zh": "朋友",
      "e": "🤝"
     },
     {
      "w": "boy",
      "zh": "男孩",
      "e": "👦"
     },
     {
      "w": "girl",
      "zh": "女孩",
      "e": "👧"
     },
     {
      "w": "name",
      "zh": "名字",
      "e": ""
     },
     {
      "w": "happy",
      "zh": "开心的",
      "e": "😄"
     },
     {
      "w": "twin",
      "zh": "双胞胎",
      "e": ""
     },
     {
      "w": "family",
      "zh": "家",
      "e": "👨‍👩‍👧‍👦"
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
      "ipa": "/ˈʤænjuˌɛri/",
      "pu": 1
     },
     {
      "w": "February",
      "zh": "二月",
      "e": "2️⃣",
      "ipa": "/ˈfɛbjəˌwɛri/",
      "pu": 1
     },
     {
      "w": "March",
      "zh": "三月",
      "e": "3️⃣",
      "ipa": "/mɑrʧ/",
      "pu": 1
     },
     {
      "w": "April",
      "zh": "四月",
      "e": "4️⃣",
      "ipa": "/ˈeɪprəl/",
      "pu": 1
     },
     {
      "w": "May",
      "zh": "五月",
      "e": "5️⃣",
      "ipa": "/meɪ/",
      "pu": 1
     },
     {
      "w": "June",
      "zh": "六月",
      "e": "6️⃣",
      "ipa": "/ʤun/",
      "pu": 1
     },
     {
      "w": "July",
      "zh": "七月",
      "e": "7️⃣",
      "ipa": "/ʤəˈlaɪ/",
      "pu": 1
     },
     {
      "w": "August",
      "zh": "八月",
      "e": "8️⃣",
      "ipa": "/ˈɑgəst/",
      "pu": 1
     },
     {
      "w": "September",
      "zh": "九月",
      "e": "9️⃣",
      "ipa": "/sɛpˈtɛmbər/",
      "pu": 1
     },
     {
      "w": "October",
      "zh": "十月",
      "e": "🔟",
      "ipa": "/ɑkˈtoʊbər/",
      "pu": 1
     },
     {
      "w": "November",
      "zh": "十一月",
      "e": "",
      "ipa": "/noʊˈvɛmbər/",
      "pu": 1
     },
     {
      "w": "December",
      "zh": "十二月",
      "e": "",
      "ipa": "/dɪˈsɛmbər/",
      "pu": 1
     },
     {
      "w": "ambulance",
      "zh": "救护车",
      "e": "🚑",
      "ipa": "/ˈæmbjələns/",
      "pu": 1
     },
     {
      "w": "bicycle",
      "zh": "单车，自行车",
      "e": "",
      "ipa": "/ˈbaɪsɪkəl/",
      "pu": 1
     },
     {
      "w": "motorway",
      "zh": "高速公路",
      "e": "",
      "ipa": "/ˈmoʊtərweɪ/",
      "pu": 1
     },
     {
      "w": "passenger",
      "zh": "乘客，旅客",
      "e": "",
      "ipa": "/ˈpæsənʤər/",
      "pu": 1
     },
     {
      "w": "platform",
      "zh": "平台",
      "e": "",
      "ipa": "/ˈplætˌfɔrm/",
      "pu": 1
     },
     {
      "w": "railway",
      "zh": "<英>铁路，铁道",
      "e": "",
      "ipa": "/ˈreɪlˌweɪ/",
      "pu": 1
     },
     {
      "w": "taxi",
      "zh": "出租车",
      "e": "🚕",
      "ipa": "/ˈtæksi/",
      "pu": 1
     },
     {
      "w": "traffic",
      "zh": "交通",
      "e": "🚥",
      "ipa": "/ˈtræfɪk/",
      "pu": 1
     },
     {
      "w": "lorry",
      "zh": "卡车，货运汽车",
      "e": "",
      "ipa": "/ˈlɔri/",
      "pu": 1
     },
     {
      "w": "journey",
      "zh": "旅途",
      "e": "",
      "ipa": "/ˈʤərni/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "cave",
      "zh": "山洞",
      "e": "🕳️",
      "ipa": "/keɪv/",
      "pu": 1
     },
     {
      "w": "desert",
      "zh": "沙漠",
      "e": "",
      "ipa": "/dɪˈzərt/",
      "pu": 1
     },
     {
      "w": "environment",
      "zh": "环境",
      "e": "",
      "ipa": "/ɪnˈvaɪrənmənt/",
      "pu": 1
     },
     {
      "w": "fire",
      "zh": "火",
      "e": "🔥",
      "ipa": "/faɪr/",
      "pu": 1
     },
     {
      "w": "hill",
      "zh": "小山",
      "e": "",
      "ipa": "/hɪl/",
      "pu": 1
     },
     {
      "w": "land",
      "zh": "陆地",
      "e": "",
      "ipa": "/lænd/",
      "pu": 1
     },
     {
      "w": "ocean",
      "zh": "海洋",
      "e": "🌊",
      "ipa": "/ˈoʊʃən/",
      "pu": 1
     },
     {
      "w": "stream",
      "zh": "小河，小溪",
      "e": "",
      "ipa": "/strim/",
      "pu": 1
     },
     {
      "w": "woods",
      "zh": "树林，森林",
      "e": "",
      "ipa": "/wʊdz/",
      "pu": 1
     },
     {
      "w": "beetle",
      "zh": "甲虫",
      "e": "",
      "ipa": "/ˈbitəl/",
      "pu": 1
     },
     {
      "w": "butterfly",
      "zh": "蝴蝶",
      "e": "🦋",
      "ipa": "/ˈbətərˌflaɪ/",
      "pu": 1
     },
     {
      "w": "camel",
      "zh": "骆驼",
      "e": "🐫",
      "ipa": "/ˈkæməl/",
      "pu": 1
     },
     {
      "w": "creature",
      "zh": "生物，动物",
      "e": "",
      "ipa": "/ˈkriʧər/",
      "pu": 1
     },
     {
      "w": "dinosaur",
      "zh": "恐龙",
      "e": "",
      "ipa": "/ˈdaɪnəˌsɔr/",
      "pu": 1
     },
     {
      "w": "eagle",
      "zh": "老鹰",
      "e": "🦅",
      "ipa": "/ˈigəl/",
      "pu": 1
     },
     {
      "w": "extinct",
      "zh": "灭绝的",
      "e": "",
      "ipa": "/ɪkˈstɪŋkt/",
      "pu": 1
     },
     {
      "w": "octopus",
      "zh": "章鱼",
      "e": "🐙",
      "ipa": "/ˈɑktəˌpʊs/",
      "pu": 1
     },
     {
      "w": "swan",
      "zh": "天鹅",
      "e": "",
      "ipa": "/swɑn/",
      "pu": 1
     },
     {
      "w": "tortoise",
      "zh": "龟，龟",
      "e": "",
      "ipa": "/ˈtɔrtəs/",
      "pu": 1
     },
     {
      "w": "whale",
      "zh": "鲸鱼",
      "e": "🐳",
      "ipa": "/hweɪl/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "score",
      "zh": "得分，比分",
      "e": "",
      "ipa": "/skɔr/",
      "pu": 1
     },
     {
      "w": "match",
      "zh": "比赛，竞赛",
      "e": "",
      "ipa": "/mæʧ/",
      "pu": 1
     },
     {
      "w": "prize",
      "zh": "奖品，奖项",
      "e": "",
      "ipa": "/praɪz/",
      "pu": 1
     },
     {
      "w": "volleyball",
      "zh": "排球运动",
      "e": "",
      "ipa": "/ˈvɑliˌbɔl/",
      "pu": 1
     },
     {
      "w": "stadium",
      "zh": "体育场，运动场",
      "e": "",
      "ipa": "/ˈsteɪdiəm/",
      "pu": 1
     },
     {
      "w": "puzzle",
      "zh": "拼图",
      "e": "🧩",
      "ipa": "/ˈpəzəl/",
      "pu": 1
     },
     {
      "w": "quiz",
      "zh": "问答比赛，智力竞赛",
      "e": "",
      "ipa": "/kwɪz/",
      "pu": 1
     },
     {
      "w": "chess",
      "zh": "国际象棋，西洋棋",
      "e": "",
      "ipa": "/ʧɛs/",
      "pu": 1
     },
     {
      "w": "race",
      "zh": "比赛",
      "e": "🏁",
      "ipa": "/reɪs/",
      "pu": 1
     },
     {
      "w": "winner",
      "zh": "获胜者",
      "e": "🏅",
      "ipa": "/ˈwɪnər/",
      "pu": 1
     },
     {
      "w": "concert",
      "zh": "音乐会",
      "e": "",
      "ipa": "/kənˈsərt/",
      "pu": 1
     },
     {
      "w": "drum",
      "zh": "鼓",
      "e": "🥁",
      "ipa": "/drəm/",
      "pu": 1
     },
     {
      "w": "festival",
      "zh": "节日",
      "e": "🎉",
      "ipa": "/ˈfɛstəvəl/",
      "pu": 1
     },
     {
      "w": "flag",
      "zh": "旗帜",
      "e": "🚩",
      "ipa": "/flæg/",
      "pu": 1
     },
     {
      "w": "instruments",
      "zh": "仪器，仪表",
      "e": "",
      "ipa": "/ˈɪnstrəmənts/",
      "pu": 1
     },
     {
      "w": "musician",
      "zh": "音乐家，乐师，作曲家",
      "e": "",
      "ipa": "/mjuˈzɪʃən/",
      "pu": 1
     },
     {
      "w": "pop",
      "zh": "流行音乐的",
      "e": "",
      "ipa": "/pɑp/",
      "pu": 1
     },
     {
      "w": "rock",
      "zh": "岩石",
      "e": "🪨",
      "ipa": "/rɑk/",
      "pu": 1
     },
     {
      "w": "stage",
      "zh": "舞台",
      "e": "🎭",
      "ipa": "/steɪʤ/",
      "pu": 1
     },
     {
      "w": "tune",
      "zh": "曲调，曲子",
      "e": "",
      "ipa": "/tun/",
      "pu": 1
     },
     {
      "w": "violin",
      "zh": "小提琴",
      "e": "🎻",
      "ipa": "/vaɪəˈlɪn/",
      "pu": 1
     },
     {
      "w": "whistle",
      "zh": "哨子",
      "e": "",
      "ipa": "/hˈwɪsəl/",
      "pu": 1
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
      "reuse": true
     },
     {
      "w": "math",
      "zh": "数学",
      "e": "➗",
      "reuse": true
     },
     {
      "w": "science",
      "zh": "科学",
      "e": "",
      "reuse": true
     },
     {
      "w": "homework",
      "zh": "作业",
      "e": "",
      "reuse": true
     },
     {
      "w": "subject",
      "zh": "学科",
      "e": "",
      "reuse": true
     },
     {
      "w": "hour",
      "zh": "小时",
      "e": "⏰",
      "reuse": true
     },
     {
      "w": "minute",
      "zh": "分钟",
      "e": "⏲️",
      "reuse": true
     },
     {
      "w": "quarter",
      "zh": "一刻钟",
      "e": "",
      "reuse": true
     },
     {
      "w": "whale",
      "zh": "鲸鱼",
      "e": "🐳",
      "reuse": true
     },
     {
      "w": "dolphin",
      "zh": "海豚",
      "e": "🐬",
      "reuse": true
     },
     {
      "w": "shark",
      "zh": "鲨鱼",
      "e": "🦈",
      "reuse": true
     },
     {
      "w": "octopus",
      "zh": "章鱼",
      "e": "🐙",
      "reuse": true
     },
     {
      "w": "sea",
      "zh": "大海",
      "e": "🌊",
      "reuse": true
     },
     {
      "w": "island",
      "zh": "岛",
      "e": "🏝️",
      "reuse": true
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
      "e": "",
      "ipa": "/fɛʧ/",
      "pu": 1
     },
     {
      "w": "tidy",
      "zh": "整洁的，有条理的",
      "e": "",
      "ipa": "/ˈtaɪdi/",
      "pu": 1
     },
     {
      "w": "repair",
      "zh": "修理，修补",
      "e": "",
      "ipa": "/rɪˈpɛr/",
      "pu": 1
     },
     {
      "w": "send",
      "zh": "邮寄，发送",
      "e": "",
      "ipa": "/sɛnd/",
      "pu": 1
     },
     {
      "w": "look after",
      "zh": "照顾，照料",
      "e": "",
      "ipa": "/lʊk ˈæftər/",
      "pu": 1
     },
     {
      "w": "make sure",
      "zh": "确保，设法保证",
      "e": "",
      "ipa": "/meɪk ʃʊr/",
      "pu": 1
     },
     {
      "w": "meet",
      "zh": "遇见",
      "e": "",
      "ipa": "/mit/",
      "pu": 1
     },
     {
      "w": "prepare",
      "zh": "准备",
      "e": "",
      "ipa": "/priˈpɛr/",
      "pu": 1
     },
     {
      "w": "five past three",
      "zh": "三点零五分",
      "e": "",
      "ipa": "/faɪv pæst θri/",
      "pu": 1
     },
     {
      "w": "ten past three",
      "zh": "三点十分",
      "e": "",
      "ipa": "/tɛn pæst θri/",
      "pu": 1
     },
     {
      "w": "quarter past three",
      "zh": "三点一刻",
      "e": "",
      "ipa": "/kˈwɔrtər pæst θri/",
      "pu": 1
     },
     {
      "w": "quarter to three",
      "zh": "差一刻三点",
      "e": "",
      "ipa": "/kˈwɔrtər tu θri/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "summer",
      "zh": "夏天",
      "e": "🌞",
      "ipa": "/ˈsəmər/",
      "pu": 1
     },
     {
      "w": "autumn",
      "zh": "秋天",
      "e": "🍁",
      "ipa": "/ˈɔtəm/",
      "pu": 1
     },
     {
      "w": "winter",
      "zh": "冬季，从冬至点到春分点的期间",
      "e": "",
      "ipa": "/ˈwɪntər/",
      "pu": 1
     },
     {
      "w": "fog",
      "zh": "雾",
      "e": "🌫️",
      "ipa": "/fɑg/",
      "pu": 1
     },
     {
      "w": "foggy",
      "zh": "有雾的，雾气茫茫的",
      "e": "",
      "ipa": "/ˈfɑgi/",
      "pu": 1
     },
     {
      "w": "ice",
      "zh": "冰",
      "e": "🧊",
      "ipa": "/aɪs/",
      "pu": 1
     },
     {
      "w": "storm",
      "zh": "暴风雨",
      "e": "⛈️",
      "ipa": "/stɔrm/",
      "pu": 1
     },
     {
      "w": "stormy",
      "zh": "有暴风雨的，风暴的",
      "e": "",
      "ipa": "/ˈstɔrmi/",
      "pu": 1
     },
     {
      "w": "warm",
      "zh": "温暖",
      "e": "",
      "ipa": "/wɔrm/",
      "pu": 1
     },
     {
      "w": "glove",
      "zh": "手套",
      "e": "🧤",
      "ipa": "/gləv/",
      "pu": 1
     },
     {
      "w": "pocket",
      "zh": "衣袋，口袋",
      "e": "",
      "ipa": "/ˈpɑkət/",
      "pu": 1
     },
     {
      "w": "pond",
      "zh": "池塘",
      "e": "",
      "ipa": "/pɑnd/",
      "pu": 1
     },
     {
      "w": "skiing",
      "zh": "滑雪运动，滑水运动",
      "e": "",
      "ipa": "/skiɪŋ/",
      "pu": 1
     },
     {
      "w": "sledge",
      "zh": "雪橇",
      "e": "",
      "ipa": "/slɛʤ/",
      "pu": 1
     },
     {
      "w": "snowball",
      "zh": "雪球",
      "e": "",
      "ipa": "/sˈnoʊˌbɔl/",
      "pu": 1
     },
     {
      "w": "snowboard",
      "zh": "滑雪板，滑雪单板",
      "e": "",
      "ipa": "/sˈnoʊˌbɔrd/",
      "pu": 1
     },
     {
      "w": "snowboarding",
      "zh": "单板滑雪，滑板滑雪",
      "e": "",
      "ipa": "/ˈsnoʊbɔːrdɪŋ/",
      "pu": 1
     },
     {
      "w": "snowman",
      "zh": "雪人",
      "e": "",
      "ipa": "/sˈnoʊˌmæn/",
      "pu": 1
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
      "e": "",
      "ipa": "/ˈɛnʤəˈnɪr/",
      "pu": 1
     },
     {
      "w": "manager",
      "zh": "经理",
      "e": "",
      "ipa": "/ˈmænəʤər/",
      "pu": 1
     },
     {
      "w": "businessman",
      "zh": "商人，生意人",
      "e": "",
      "ipa": "/ˈbɪznəsˌmæn/",
      "pu": 1
     },
     {
      "w": "businesswoman",
      "zh": "女商人，女实业家，女企业家",
      "e": "",
      "ipa": "/ˈbɪznɪsˌwʊmən/",
      "pu": 1
     },
     {
      "w": "mechanic",
      "zh": "机械工，机修工",
      "e": "",
      "ipa": "/məˈkænɪk/",
      "pu": 1
     },
     {
      "w": "police officer",
      "zh": "警察，警官，警员",
      "e": "",
      "ipa": "/pəˈlis ˈɔfəsər/",
      "pu": 1
     },
     {
      "w": "firefighter",
      "zh": "消防队员",
      "e": "",
      "ipa": "/ˈfaɪrˌfaɪtər/",
      "pu": 1
     },
     {
      "w": "pilot",
      "zh": "飞行员",
      "e": "👨‍✈️",
      "ipa": "/ˈpaɪlət/",
      "pu": 1
     },
     {
      "w": "uniform",
      "zh": "制服，校服",
      "e": "",
      "ipa": "/ˈjunəˌfɔrm/",
      "pu": 1
     },
     {
      "w": "factory",
      "zh": "工厂，制造厂",
      "e": "",
      "ipa": "/ˈfæktəri/",
      "pu": 1
     },
     {
      "w": "fire engine",
      "zh": "消防车，救火车",
      "e": "",
      "ipa": "/faɪr ˈɛnʤən/",
      "pu": 1
     },
     {
      "w": "fire station",
      "zh": "消防站，消防局。",
      "e": "",
      "ipa": "/faɪr ˈsteɪʃən/",
      "pu": 1
     },
     {
      "w": "office",
      "zh": "办公室",
      "e": "",
      "ipa": "/ˈɔfəs/",
      "pu": 1
     },
     {
      "w": "meeting",
      "zh": "会议，集会",
      "e": "",
      "ipa": "/ˈmitɪŋ/",
      "pu": 1
     },
     {
      "w": "news",
      "zh": "新闻",
      "e": "📰",
      "ipa": "/njuz/",
      "pu": 1
     },
     {
      "w": "newspaper",
      "zh": "报纸，报",
      "e": "",
      "ipa": "/ˈnuzˌpeɪpər/",
      "pu": 1
     },
     {
      "w": "police station",
      "zh": "警察局，派出所，公安局",
      "e": "",
      "ipa": "/pəˈlis ˈsteɪʃən/",
      "pu": 1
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
      "reuse": true
     },
     {
      "w": "summer",
      "zh": "夏天",
      "e": "🌞",
      "reuse": true
     },
     {
      "w": "autumn",
      "zh": "秋天",
      "e": "🍁",
      "reuse": true
     },
     {
      "w": "season",
      "zh": "季节",
      "e": "🔄",
      "reuse": true
     },
     {
      "w": "storm",
      "zh": "暴风雨",
      "e": "⛈️",
      "reuse": true
     },
     {
      "w": "temperature",
      "zh": "温度",
      "e": "",
      "reuse": true
     },
     {
      "w": "raincoat",
      "zh": "雨衣",
      "e": "",
      "reuse": true
     },
     {
      "w": "umbrella",
      "zh": "雨伞",
      "e": "☂️",
      "reuse": true
     },
     {
      "w": "wash",
      "zh": "洗",
      "e": "🚿",
      "reuse": true
     },
     {
      "w": "cook",
      "zh": "厨师",
      "e": "👩‍🍳",
      "reuse": true
     },
     {
      "w": "kitchen",
      "zh": "厨房",
      "e": "🍳",
      "reuse": true
     },
     {
      "w": "clock",
      "zh": "钟",
      "e": "🕰️",
      "reuse": true
     },
     {
      "w": "kind",
      "zh": "善良的",
      "e": "💞",
      "reuse": true
     },
     {
      "w": "honest",
      "zh": "诚实的",
      "e": "🤞",
      "reuse": true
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
      "ipa": "/brəʃ/",
      "pu": 1
     },
     {
      "w": "comb",
      "zh": "梳子",
      "e": "💇",
      "ipa": "/koʊm/",
      "pu": 1
     },
     {
      "w": "fridge",
      "zh": "冰箱",
      "e": "",
      "ipa": "/frɪʤ/",
      "pu": 1
     },
     {
      "w": "gate",
      "zh": "大门",
      "e": "",
      "ipa": "/geɪt/",
      "pu": 1
     },
     {
      "w": "key",
      "zh": "钥匙",
      "e": "🔑",
      "ipa": "/ki/",
      "pu": 1
     },
     {
      "w": "oven",
      "zh": "烤炉，烤箱",
      "e": "",
      "ipa": "/ˈəvən/",
      "pu": 1
     },
     {
      "w": "shampoo",
      "zh": "洗发剂，香波",
      "e": "",
      "ipa": "/ʃæmˈpu/",
      "pu": 1
     },
     {
      "w": "shelf",
      "zh": "搁板，架子",
      "e": "",
      "ipa": "/ʃɛlf/",
      "pu": 1
     },
     {
      "w": "soap",
      "zh": "香皂",
      "e": "🧼",
      "ipa": "/soʊp/",
      "pu": 1
     },
     {
      "w": "telephone",
      "zh": "电话通讯系统",
      "e": "",
      "ipa": "/ˈtɛləˌfoʊn/",
      "pu": 1
     },
     {
      "w": "toilet",
      "zh": "抽水马桶，坐便器",
      "e": "",
      "ipa": "/ˈtɔɪlət/",
      "pu": 1
     },
     {
      "w": "broken",
      "zh": "损坏的，破碎的",
      "e": "",
      "ipa": "/ˈbroʊkən/",
      "pu": 1
     },
     {
      "w": "cheap",
      "zh": "便宜的",
      "e": "",
      "ipa": "/ʧip/",
      "pu": 1
     },
     {
      "w": "empty",
      "zh": "空的",
      "e": "",
      "ipa": "/ˈɛmpti/",
      "pu": 1
     },
     {
      "w": "expensive",
      "zh": "昂贵的",
      "e": "💎",
      "ipa": "/ɪkˈspɛnsɪv/",
      "pu": 1
     },
     {
      "w": "full",
      "zh": "饱的",
      "e": "",
      "ipa": "/fʊl/",
      "pu": 1
     },
     {
      "w": "sink",
      "zh": "下沉，沉没",
      "e": "",
      "ipa": "/sɪŋk/",
      "pu": 1
     },
     {
      "w": "ceiling",
      "zh": "天花板，吊顶",
      "e": "",
      "ipa": "/ˈsilɪŋ/",
      "pu": 1
     },
     {
      "w": "microwave",
      "zh": "微波炉",
      "e": "",
      "ipa": "/ˈmaɪkrəˌweɪv/",
      "pu": 1
     },
     {
      "w": "towel",
      "zh": "毛巾",
      "e": "",
      "ipa": "/taʊl/",
      "pu": 1
     },
     {
      "w": "blanket",
      "zh": "毯子，毛毯",
      "e": "",
      "ipa": "/ˈblæŋkət/",
      "pu": 1
     },
     {
      "w": "floor",
      "zh": "地板",
      "e": "",
      "ipa": "/flɔr/",
      "pu": 1
     },
     {
      "w": "pillow",
      "zh": "枕头",
      "e": "",
      "ipa": "/ˈpɪloʊ/",
      "pu": 1
     },
     {
      "w": "toothbrush",
      "zh": "牙刷",
      "e": "🪥",
      "ipa": "/ˈtuθbrəʃ/",
      "pu": 1
     },
     {
      "w": "toothpaste",
      "zh": "牙膏",
      "e": "",
      "ipa": "/ˈtuθˌpeɪst/",
      "pu": 1
     },
     {
      "w": "mirror",
      "zh": "镜子",
      "e": "🪞",
      "ipa": "/ˈmɪrər/",
      "pu": 1
     },
     {
      "w": "bedroom",
      "zh": "卧室",
      "e": "🛌",
      "ipa": "/ˈbɛˌdrum/",
      "pu": 1
     },
     {
      "w": "roof",
      "zh": "屋顶，车顶",
      "e": "",
      "ipa": "/ruf/",
      "pu": 1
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
      "e": "",
      "ipa": "/ˈspeɪsˌʃɪp/",
      "pu": 1
     },
     {
      "w": "telescope",
      "zh": "望远镜",
      "e": "",
      "ipa": "/ˈtɛləˌskoʊp/",
      "pu": 1
     },
     {
      "w": "deep",
      "zh": "深的",
      "e": "",
      "ipa": "/dip/",
      "pu": 1
     },
     {
      "w": "turn on",
      "zh": "打开",
      "e": "",
      "ipa": "/tərn ɑn/",
      "pu": 1
     },
     {
      "w": "rocket",
      "zh": "火箭",
      "e": "",
      "ipa": "/ˈrɑkət/",
      "pu": 1
     },
     {
      "w": "enter",
      "zh": "进入",
      "e": "",
      "ipa": "/ˈɛntər/",
      "pu": 1
     },
     {
      "w": "engine",
      "zh": "发动机，引擎",
      "e": "",
      "ipa": "/ˈɛnʤən/",
      "pu": 1
     },
     {
      "w": "enormous",
      "zh": "巨大的，极大的",
      "e": "",
      "ipa": "/iˈnɔrməs/",
      "pu": 1
     },
     {
      "w": "planet",
      "zh": "行星",
      "e": "🪐",
      "ipa": "/ˈplænət/",
      "pu": 1
     },
     {
      "w": "land",
      "zh": "陆地",
      "e": "",
      "ipa": "/lænd/",
      "pu": 1
     },
     {
      "w": "follow",
      "zh": "跟随",
      "e": "",
      "ipa": "/ˈfɑloʊ/",
      "pu": 1
     },
     {
      "w": "astronaut",
      "zh": "宇航员，太空人",
      "e": "",
      "ipa": "/ˈæstrəˌnɑt/",
      "pu": 1
     },
     {
      "w": "space",
      "zh": "太空",
      "e": "🌌",
      "ipa": "/speɪs/",
      "pu": 1
     },
     {
      "w": "stay",
      "zh": "停留",
      "e": "⏸️",
      "ipa": "/steɪ/",
      "pu": 1
     },
     {
      "w": "turn off",
      "zh": "关闭，关掉",
      "e": "",
      "ipa": "/tərn ɔf/",
      "pu": 1
     },
     {
      "w": "touch",
      "zh": "触摸，碰",
      "e": "",
      "ipa": "/təʧ/",
      "pu": 1
     },
     {
      "w": "exit",
      "zh": "出口，通道，太平门",
      "e": "",
      "ipa": "/ˈɛgzɪt/",
      "pu": 1
     },
     {
      "w": "entrance",
      "zh": "入口，进口",
      "e": "",
      "ipa": "/ˈɛntrəns/",
      "pu": 1
     },
     {
      "w": "save",
      "zh": "拯救",
      "e": "🦸",
      "ipa": "/seɪv/",
      "pu": 1
     },
     {
      "w": "frightening",
      "zh": "可怕的，骇人的",
      "e": "",
      "ipa": "/ˈfraɪtnɪŋ/",
      "pu": 1
     },
     {
      "w": "the Milky Way",
      "zh": "银河",
      "e": "",
      "ipa": "/ðə ˈmɪlki weɪ/",
      "pu": 1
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
      "pu": 1
     },
     {
      "w": "fork",
      "zh": "叉子",
      "e": "🍴",
      "ipa": "/fɔrk/",
      "pu": 1
     },
     {
      "w": "knife",
      "zh": "刀",
      "e": "🔪",
      "ipa": "/naɪf/",
      "pu": 1
     },
     {
      "w": "olives",
      "zh": "橄榄",
      "e": "",
      "ipa": "/ˈɑlɪvz/",
      "pu": 1
     },
     {
      "w": "pepper",
      "zh": "辣椒",
      "e": "🌶️",
      "ipa": "/ˈpɛpər/",
      "pu": 1
     },
     {
      "w": "piece",
      "zh": "块，张，片，段",
      "e": "",
      "ipa": "/pis/",
      "pu": 1
     },
     {
      "w": "pizza",
      "zh": "比萨饼，披萨",
      "e": "",
      "ipa": "/ˈpitsə/",
      "pu": 1
     },
     {
      "w": "salt",
      "zh": "盐，食盐",
      "e": "",
      "ipa": "/sɔlt/",
      "pu": 1
     },
     {
      "w": "snacks",
      "zh": "零食，小吃，零嘴",
      "e": "",
      "ipa": "/snæks/",
      "pu": 1
     },
     {
      "w": "spoon",
      "zh": "勺子",
      "e": "🥄",
      "ipa": "/spun/",
      "pu": 1
     },
     {
      "w": "bake",
      "zh": "炎热，灼热",
      "e": "",
      "ipa": "/beɪk/",
      "pu": 1
     },
     {
      "w": "biscuit",
      "zh": "饼干",
      "e": "🍪",
      "ipa": "/ˈbɪskət/",
      "pu": 1
     },
     {
      "w": "butter",
      "zh": "黄油，牛油",
      "e": "",
      "ipa": "/ˈbətər/",
      "pu": 1
     },
     {
      "w": "cooker",
      "zh": "<英>炊具，锅，厨灶",
      "e": "",
      "ipa": "/ˈkʊkər/",
      "pu": 1
     },
     {
      "w": "egg",
      "zh": "鸡蛋",
      "e": "🥚",
      "ipa": "/ɛg/",
      "pu": 1
     },
     {
      "w": "flour",
      "zh": "面粉，粉",
      "e": "",
      "ipa": "/flaʊr/",
      "pu": 1
     },
     {
      "w": "honey",
      "zh": "蜂蜜",
      "e": "",
      "ipa": "/ˈhəni/",
      "pu": 1
     },
     {
      "w": "jam",
      "zh": "果酱",
      "e": "",
      "ipa": "/ʤæm/",
      "pu": 1
     },
     {
      "w": "sugar",
      "zh": "食糖",
      "e": "",
      "ipa": "/ˈʃʊgər/",
      "pu": 1
     },
     {
      "w": "wash up",
      "zh": "用肥皂和水洗手、洗脸",
      "e": "",
      "ipa": "/wɑʃ əp/",
      "pu": 1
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
      "reuse": true
     },
     {
      "w": "price",
      "zh": "价格",
      "e": "",
      "reuse": true
     },
     {
      "w": "expensive",
      "zh": "昂贵的",
      "e": "💎",
      "reuse": true
     },
     {
      "w": "market",
      "zh": "市场",
      "e": "",
      "reuse": true
     },
     {
      "w": "size",
      "zh": "尺码",
      "e": "",
      "reuse": true
     },
     {
      "w": "travel",
      "zh": "旅行",
      "e": "",
      "reuse": true
     },
     {
      "w": "ticket",
      "zh": "票",
      "e": "🎫",
      "reuse": true
     },
     {
      "w": "beach",
      "zh": "海滩",
      "e": "🏖️",
      "reuse": true
     },
     {
      "w": "photo",
      "zh": "照片",
      "e": "📷",
      "reuse": true
     },
     {
      "w": "TV",
      "zh": "电视",
      "e": "📺",
      "reuse": true
     },
     {
      "w": "phone",
      "zh": "电话",
      "e": "📱",
      "reuse": true
     },
     {
      "w": "piano",
      "zh": "钢琴",
      "e": "🎹",
      "reuse": true
     },
     {
      "w": "concert",
      "zh": "音乐会",
      "e": "",
      "reuse": true
     },
     {
      "w": "cartoon",
      "zh": "动画片",
      "e": "",
      "reuse": true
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
      "e": "",
      "ipa": "/sˈwɪmɪŋ kɑˈstum/",
      "pu": 1
     },
     {
      "w": "jumper",
      "zh": "跳跃运动员",
      "e": "",
      "ipa": "/ˈʤəmpər/",
      "pu": 1
     },
     {
      "w": "blouse",
      "zh": "短上衣，衬衫",
      "e": "",
      "ipa": "/blaʊs/",
      "pu": 1
     },
     {
      "w": "jewellery",
      "zh": "珠宝，首饰",
      "e": "",
      "ipa": "/ˈdʒuːəlri/",
      "pu": 1
     },
     {
      "w": "raincoat",
      "zh": "雨衣",
      "e": "",
      "ipa": "/ˈreɪnˌkoʊt/",
      "pu": 1
     },
     {
      "w": "trainers",
      "zh": "运动鞋",
      "e": "",
      "ipa": "/ˈtreɪnərz/",
      "pu": 1
     },
     {
      "w": "tracksuit",
      "zh": "运动服，运动套装",
      "e": "",
      "ipa": "/ˈtræksuːt/",
      "pu": 1
     },
     {
      "w": "suit",
      "zh": "套装，西装",
      "e": "",
      "ipa": "/sut/",
      "pu": 1
     },
     {
      "w": "tie",
      "zh": "系，扎，捆",
      "e": "",
      "ipa": "/taɪ/",
      "pu": 1
     },
     {
      "w": "tights",
      "zh": "紧身裤袜",
      "e": "",
      "ipa": "/taɪts/",
      "pu": 1
     },
     {
      "w": "handbag",
      "zh": "手提包",
      "e": "",
      "ipa": "/ˈhændˌbæg/",
      "pu": 1
     },
     {
      "w": "earrings",
      "zh": "耳环，耳饰",
      "e": "",
      "ipa": "/ˈirɪŋz/",
      "pu": 1
     },
     {
      "w": "cotton",
      "zh": "棉，棉花",
      "e": "",
      "ipa": "/ˈkɑtən/",
      "pu": 1
     },
     {
      "w": "leather",
      "zh": "皮，皮革",
      "e": "",
      "ipa": "/ˈlɛðər/",
      "pu": 1
     },
     {
      "w": "collar",
      "zh": "衣领，领口",
      "e": "",
      "ipa": "/ˈkɑlər/",
      "pu": 1
     },
     {
      "w": "silk",
      "zh": "丝绸，丝线",
      "e": "",
      "ipa": "/sɪlk/",
      "pu": 1
     },
     {
      "w": "buttons",
      "zh": "按钮，按键",
      "e": "",
      "ipa": "/ˈbətənz/",
      "pu": 1
     },
     {
      "w": "pattern",
      "zh": "模式，方式",
      "e": "",
      "ipa": "/ˈpætərn/",
      "pu": 1
     },
     {
      "w": "size",
      "zh": "尺码",
      "e": "",
      "ipa": "/saɪz/",
      "pu": 1
     },
     {
      "w": "sleeves",
      "zh": "袖子，衣袖",
      "e": "",
      "ipa": "/slivz/",
      "pu": 1
     },
     {
      "w": "label",
      "zh": "标签，标牌",
      "e": "",
      "ipa": "/ˈleɪbəl/",
      "pu": 1
     },
     {
      "w": "chain",
      "zh": "链，链条",
      "e": "",
      "ipa": "/ʧeɪn/",
      "pu": 1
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
      "e": "",
      "ipa": "/ˈhɑrdˌwɛr/",
      "pu": 1
     },
     {
      "w": "software",
      "zh": "软件",
      "e": "",
      "ipa": "/ˈsɔftˌwɛr/",
      "pu": 1
     },
     {
      "w": "mouse",
      "zh": "老鼠",
      "e": "🐭",
      "ipa": "/maʊs/",
      "pu": 1
     },
     {
      "w": "keyboard",
      "zh": "键盘",
      "e": "",
      "ipa": "/ˈkiˌbɔrd/",
      "pu": 1
     },
     {
      "w": "mobile phone",
      "zh": "移动电话，即手机",
      "e": "",
      "ipa": "/ˈmoʊbəl foʊn/",
      "pu": 1
     },
     {
      "w": "program",
      "zh": "节目",
      "e": "🎙️",
      "ipa": "/ˈproʊˌgræm/",
      "pu": 1
     },
     {
      "w": "click",
      "zh": "点击",
      "e": "",
      "ipa": "/klɪk/",
      "pu": 1
     },
     {
      "w": "email",
      "zh": "电子邮件",
      "e": "📧",
      "ipa": "/iˈmeɪl/",
      "pu": 1
     },
     {
      "w": "download",
      "zh": "下载",
      "e": "",
      "ipa": "/ˈdaʊnˌloʊd/",
      "pu": 1
     },
     {
      "w": "chat",
      "zh": "闲聊，聊天",
      "e": "",
      "ipa": "/ʧæt/",
      "pu": 1
     },
     {
      "w": "text",
      "zh": "课文",
      "e": "",
      "ipa": "/tɛkst/",
      "pu": 1
     },
     {
      "w": "upload",
      "zh": "上载，上传",
      "e": "",
      "ipa": "/ˈəˌploʊd/",
      "pu": 1
     },
     {
      "w": "install",
      "zh": "安装，设置",
      "e": "",
      "ipa": "/ˌɪnˈstɔl/",
      "pu": 1
     },
     {
      "w": "turn on",
      "zh": "打开",
      "e": "",
      "ipa": "/tərn ɑn/",
      "pu": 1
     },
     {
      "w": "turn off",
      "zh": "关闭，关掉",
      "e": "",
      "ipa": "/tərn ɔf/",
      "pu": 1
     },
     {
      "w": "screen",
      "zh": "屏幕",
      "e": "🖥️",
      "ipa": "/skrin/",
      "pu": 1
     },
     {
      "w": "laptop",
      "zh": "膝上型计算机，便携式电脑",
      "e": "",
      "ipa": "/ˈlæpˌtɑp/",
      "pu": 1
     },
     {
      "w": "printer",
      "zh": "打印机",
      "e": "",
      "ipa": "/ˈprɪntər/",
      "pu": 1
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
      "zh": "蟋蟀",
      "e": "",
      "ipa": "/ˈkrɪkɪt/",
      "pu": 1
     },
     {
      "w": "diving",
      "zh": "跳水，跳水运动",
      "e": "",
      "ipa": "/ˈdaɪvɪŋ/",
      "pu": 1
     },
     {
      "w": "boxing",
      "zh": "拳击",
      "e": "",
      "ipa": "/ˈbɑksɪŋ/",
      "pu": 1
     },
     {
      "w": "rugby",
      "zh": "英式橄榄球",
      "e": "",
      "ipa": "/ˈrəgbi/",
      "pu": 1
     },
     {
      "w": "athletics",
      "zh": "田径运动，田径",
      "e": "",
      "ipa": "/æθˈlɛtɪks/",
      "pu": 1
     },
     {
      "w": "cycling",
      "zh": "骑自行车",
      "e": "",
      "ipa": "/ˈsaɪklɪŋ/",
      "pu": 1
     },
     {
      "w": "golf",
      "zh": "高尔夫",
      "e": "⛳",
      "ipa": "/gɑlf/",
      "pu": 1
     },
     {
      "w": "ice-hockey",
      "zh": "冰球，冰上曲棍球",
      "e": "",
      "ipa": "/ˈaɪs ˌhɑːki/",
      "pu": 1
     },
     {
      "w": "water-skiing",
      "zh": "滑水运动",
      "e": "",
      "ipa": "/ˈwɔːtər ˌskiːɪŋ/",
      "pu": 1
     },
     {
      "w": "surfing",
      "zh": "冲浪运动",
      "e": "",
      "ipa": "/ˈsərfɪŋ/",
      "pu": 1
     },
     {
      "w": "gymnastics",
      "zh": "体操，体操训练",
      "e": "",
      "ipa": "/ʤɪmˈnæstɪks/",
      "pu": 1
     },
     {
      "w": "coach",
      "zh": "教练",
      "e": "🥇",
      "ipa": "/koʊʧ/",
      "pu": 1
     },
     {
      "w": "training",
      "zh": "训练，培训",
      "e": "",
      "ipa": "/ˈtreɪnɪŋ/",
      "pu": 1
     },
     {
      "w": "court",
      "zh": "法院，法庭",
      "e": "",
      "ipa": "/kɔrt/",
      "pu": 1
     },
     {
      "w": "cyclist",
      "zh": "骑自行车的人",
      "e": "",
      "ipa": "/ˈsaɪklɪst/",
      "pu": 1
     },
     {
      "w": "helmet",
      "zh": "头盔，安全帽",
      "e": "",
      "ipa": "/ˈhɛlmət/",
      "pu": 1
     },
     {
      "w": "surfboard",
      "zh": "冲浪板",
      "e": "",
      "ipa": "/ˈsərfˌbɔrd/",
      "pu": 1
     },
     {
      "w": "goal",
      "zh": "目标",
      "e": "",
      "ipa": "/goʊl/",
      "pu": 1
     },
     {
      "w": "hitting",
      "zh": "击中，击打或碰撞的动作",
      "e": "",
      "ipa": "/ˈhɪtɪŋ/",
      "pu": 1
     },
     {
      "w": "net",
      "zh": "网，网状物",
      "e": "",
      "ipa": "/nɛt/",
      "pu": 1
     },
     {
      "w": "racket",
      "zh": "球拍",
      "e": "",
      "ipa": "/ˈrækɪt/",
      "pu": 1
     },
     {
      "w": "track",
      "zh": "小道，小径",
      "e": "",
      "ipa": "/træk/",
      "pu": 1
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
      "reuse": true
     },
     {
      "w": "space",
      "zh": "太空",
      "e": "🌌",
      "reuse": true
     },
     {
      "w": "plant",
      "zh": "植物",
      "e": "🪴",
      "reuse": true
     },
     {
      "w": "air",
      "zh": "空气",
      "e": "",
      "reuse": true
     },
     {
      "w": "environment",
      "zh": "环境",
      "e": "",
      "reuse": true
     },
     {
      "w": "pollution",
      "zh": "污染",
      "e": "🏭",
      "reuse": true
     },
     {
      "w": "rubbish",
      "zh": "垃圾",
      "e": "🗑️",
      "reuse": true
     },
     {
      "w": "recycle",
      "zh": "回收利用",
      "e": "♻️",
      "reuse": true
     },
     {
      "w": "energy",
      "zh": "能源",
      "e": "",
      "reuse": true
     },
     {
      "w": "shape",
      "zh": "形状",
      "e": "🔷",
      "reuse": true
     },
     {
      "w": "round",
      "zh": "圆的",
      "e": "",
      "reuse": true
     },
     {
      "w": "heavy",
      "zh": "重的",
      "e": "🏋️",
      "reuse": true
     },
     {
      "w": "health",
      "zh": "健康",
      "e": "💚",
      "reuse": true
     },
     {
      "w": "exercise",
      "zh": "锻炼",
      "e": "",
      "reuse": true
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
      "pu": 1
     },
     {
      "w": "ankle",
      "zh": "脚踝，踝关节",
      "e": "",
      "ipa": "/ˈæŋkəl/",
      "pu": 1
     },
     {
      "w": "heart",
      "zh": "心形",
      "e": "💖",
      "ipa": "/hɑrt/",
      "pu": 1
     },
     {
      "w": "injury",
      "zh": "伤，损害",
      "e": "",
      "ipa": "/ˈɪnʤəri/",
      "pu": 1
     },
     {
      "w": "painful",
      "zh": "疼痛的",
      "e": "",
      "ipa": "/ˈpeɪnfəl/",
      "pu": 1
     },
     {
      "w": "appointment",
      "zh": "约会，约定",
      "e": "",
      "ipa": "/əˈpɔɪntmənt/",
      "pu": 1
     },
     {
      "w": "bandage",
      "zh": "绷带",
      "e": "",
      "ipa": "/ˈbændɪʤ/",
      "pu": 1
     },
     {
      "w": "pills",
      "zh": "药丸",
      "e": "",
      "ipa": "/pɪlz/",
      "pu": 1
     },
     {
      "w": "prescription",
      "zh": "处方，药方",
      "e": "",
      "ipa": "/prəˈskrɪpʃən/",
      "pu": 1
     },
     {
      "w": "operation",
      "zh": "运作，实施",
      "e": "",
      "ipa": "/ˌɑpərˈeɪʃən/",
      "pu": 1
     },
     {
      "w": "cough",
      "zh": "咳嗽",
      "e": "",
      "ipa": "/kɑf/",
      "pu": 1
     },
     {
      "w": "cold",
      "zh": "冷",
      "e": "🥶",
      "ipa": "/koʊld/",
      "pu": 1
     },
     {
      "w": "temperature",
      "zh": "温度",
      "e": "",
      "ipa": "/ˈtɛmprəʧər/",
      "pu": 1
     },
     {
      "w": "toothache",
      "zh": "牙痛，牙疼",
      "e": "",
      "ipa": "/ˈtuːθeɪk/",
      "pu": 1
     },
     {
      "w": "headache",
      "zh": "头疼",
      "e": "🤕",
      "ipa": "/ˈhɛˌdeɪk/",
      "pu": 1
     },
     {
      "w": "stomach-ache",
      "zh": "胃痛，肚子疼，腹痛",
      "e": "",
      "ipa": "/ˈstʌmək eɪk/",
      "pu": 1
     },
     {
      "w": "sore throat",
      "zh": "喉咙痛，咽喉痛，嗓子疼",
      "e": "",
      "ipa": "/sɔr θroʊt/",
      "pu": 1
     },
     {
      "w": "medicine",
      "zh": "药",
      "e": "💊",
      "ipa": "/ˈmɛdəsən/",
      "pu": 1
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
      "e": "",
      "ipa": "/ˈbrɑkli/",
      "pu": 1
     },
     {
      "w": "oil",
      "zh": "燃油，润滑油",
      "e": "",
      "ipa": "/ɔɪl/",
      "pu": 1
     },
     {
      "w": "garlic",
      "zh": "大蒜",
      "e": "",
      "ipa": "/ˈgɑrlɪk/",
      "pu": 1
     },
     {
      "w": "lamb",
      "zh": "羔羊，小羊",
      "e": "",
      "ipa": "/læm/",
      "pu": 1
     },
     {
      "w": "herbs",
      "zh": "香草，药草，草药",
      "e": "",
      "ipa": "/ərbz/",
      "pu": 1
     },
     {
      "w": "steak",
      "zh": "肉排，牛排",
      "e": "",
      "ipa": "/steɪk/",
      "pu": 1
     },
     {
      "w": "fruit",
      "zh": "水果",
      "e": "🍏",
      "ipa": "/frut/",
      "pu": 1
     },
     {
      "w": "vegetables",
      "zh": "蔬菜",
      "e": "",
      "ipa": "/ˈvɛʤtəbəlz/",
      "pu": 1
     },
     {
      "w": "sauce",
      "zh": "酱，调味汁",
      "e": "",
      "ipa": "/sɔs/",
      "pu": 1
     },
     {
      "w": "carrot",
      "zh": "胡萝卜",
      "e": "🥕",
      "ipa": "/ˈkærət/",
      "pu": 1
     },
     {
      "w": "roast",
      "zh": "炙，烘",
      "e": "",
      "ipa": "/roʊst/",
      "pu": 1
     },
     {
      "w": "boil",
      "zh": "沸腾，煮沸，烧开",
      "e": "",
      "ipa": "/bɔɪl/",
      "pu": 1
     },
     {
      "w": "slice",
      "zh": "薄片，片",
      "e": "",
      "ipa": "/slaɪs/",
      "pu": 1
     },
     {
      "w": "melt",
      "zh": "熔化，融化",
      "e": "",
      "ipa": "/mɛlt/",
      "pu": 1
     },
     {
      "w": "dessert",
      "zh": "甜点",
      "e": "",
      "ipa": "/dɪˈzərt/",
      "pu": 1
     },
     {
      "w": "calcium",
      "zh": "钙",
      "e": "",
      "ipa": "/ˈkælsiəm/",
      "pu": 1
     },
     {
      "w": "protein",
      "zh": "蛋白质，朊",
      "e": "",
      "ipa": "/ˈproʊˌtin/",
      "pu": 1
     },
     {
      "w": "vitamin A",
      "zh": "维生素 A",
      "e": "",
      "ipa": "/ˈvaɪtəmən eɪ/",
      "pu": 1
     },
     {
      "w": "carbohydrates",
      "zh": "碳水化合物，糖类，碳水化物",
      "e": "",
      "ipa": "/ˌkɑrboʊˈhaɪdreɪts/",
      "pu": 1
     },
     {
      "w": "fibre",
      "zh": "纤维素",
      "e": "",
      "ipa": "/ˈfaɪbər/",
      "pu": 1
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
      "e": "",
      "ipa": "/ɛr kənˈdɪʃənər/",
      "pu": 1
     },
     {
      "w": "light bulb",
      "zh": "灯泡，电灯泡",
      "e": "",
      "ipa": "/laɪt bəlb/",
      "pu": 1
     },
     {
      "w": "candle",
      "zh": "蜡烛",
      "e": "🕯️",
      "ipa": "/ˈkændəl/",
      "pu": 1
     },
     {
      "w": "dishwasher",
      "zh": "洗碗机，洗碟机",
      "e": "",
      "ipa": "/ˈdɪʃˌwɑʃər/",
      "pu": 1
     },
     {
      "w": "dustbin",
      "zh": "垃圾箱",
      "e": "",
      "ipa": "/ˈdəstbɪn/",
      "pu": 1
     },
     {
      "w": "electricity",
      "zh": "电，电流，电力",
      "e": "",
      "ipa": "/ɪˌlɛkˈtrɪsəti/",
      "pu": 1
     },
     {
      "w": "heating",
      "zh": "供暖，暖气供应",
      "e": "",
      "ipa": "/ˈhitɪŋ/",
      "pu": 1
     },
     {
      "w": "plug",
      "zh": "插头",
      "e": "",
      "ipa": "/pləg/",
      "pu": 1
     },
     {
      "w": "rubbish",
      "zh": "垃圾",
      "e": "🗑️",
      "ipa": "/ˈrəbɪʃ/",
      "pu": 1
     },
     {
      "w": "sink",
      "zh": "下沉，沉没",
      "e": "",
      "ipa": "/sɪŋk/",
      "pu": 1
     },
     {
      "w": "tap",
      "zh": "轻拍，轻扣，轻敲",
      "e": "",
      "ipa": "/tæp/",
      "pu": 1
     },
     {
      "w": "curtain",
      "zh": "窗帘，门帘",
      "e": "",
      "ipa": "/ˈkərtən/",
      "pu": 1
     },
     {
      "w": "path",
      "zh": "小径，小道",
      "e": "",
      "ipa": "/pæθ/",
      "pu": 1
     },
     {
      "w": "area",
      "zh": "地区，区域",
      "e": "",
      "ipa": "/ˈɛriə/",
      "pu": 1
     },
     {
      "w": "litter",
      "zh": "垃圾，废弃物",
      "e": "",
      "ipa": "/ˈlɪtər/",
      "pu": 1
     },
     {
      "w": "pollution",
      "zh": "污染",
      "e": "🏭",
      "ipa": "/pəˈluʃən/",
      "pu": 1
     },
     {
      "w": "recycle",
      "zh": "回收利用",
      "e": "♻️",
      "ipa": "/riˈsaɪkəl/",
      "pu": 1
     },
     {
      "w": "rainforest",
      "zh": "雨林",
      "e": "",
      "ipa": "/ˈraɪnˌfɔrəst/",
      "pu": 1
     },
     {
      "w": "petrol",
      "zh": "<英>汽油",
      "e": "",
      "ipa": "/ˈpɛtroʊl/",
      "pu": 1
     },
     {
      "w": "traffic jam",
      "zh": "交通堵塞、塞车、交通阻塞",
      "e": "",
      "ipa": "/ˈtræfɪk ʤæm/",
      "pu": 1
     },
     {
      "w": "public transport",
      "zh": "公共交通",
      "e": "",
      "ipa": "/ˈpəblɪk trænˈspɔrt/",
      "pu": 1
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
      "reuse": true
     },
     {
      "w": "south",
      "zh": "南方",
      "e": "⬇️",
      "reuse": true
     },
     {
      "w": "direction",
      "zh": "方向",
      "e": "🧭",
      "reuse": true
     },
     {
      "w": "left",
      "zh": "左边",
      "e": "⬅️",
      "reuse": true
     },
     {
      "w": "right",
      "zh": "右边",
      "e": "➡️",
      "reuse": true
     },
     {
      "w": "piano",
      "zh": "钢琴",
      "e": "🎹",
      "reuse": true
     },
     {
      "w": "guitar",
      "zh": "吉他",
      "e": "🎸",
      "reuse": true
     },
     {
      "w": "violin",
      "zh": "小提琴",
      "e": "🎻",
      "reuse": true
     },
     {
      "w": "song",
      "zh": "歌曲",
      "e": "🎶",
      "reuse": true
     },
     {
      "w": "concert",
      "zh": "音乐会",
      "e": "",
      "reuse": true
     },
     {
      "w": "phone",
      "zh": "电话",
      "e": "📱",
      "reuse": true
     },
     {
      "w": "email",
      "zh": "电子邮件",
      "e": "📧",
      "reuse": true
     },
     {
      "w": "video",
      "zh": "视频",
      "e": "📹",
      "reuse": true
     },
     {
      "w": "news",
      "zh": "新闻",
      "e": "📰",
      "reuse": true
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
      "e": "",
      "ipa": "/əˈmeɪzd/",
      "pu": 1
     },
     {
      "w": "bored",
      "zh": "感到无聊的（人）",
      "e": "",
      "ipa": "/bɔrd/",
      "pu": 1
     },
     {
      "w": "stressed",
      "zh": "焦虑的，紧张的",
      "e": "",
      "ipa": "/strɛst/",
      "pu": 1
     },
     {
      "w": "interested",
      "zh": "感兴趣的，关心的",
      "e": "",
      "ipa": "/ˈɪntəˌrɛstɪd/",
      "pu": 1
     },
     {
      "w": "worried",
      "zh": "担心的",
      "e": "😟",
      "ipa": "/ˈwərid/",
      "pu": 1
     },
     {
      "w": "embarrassed",
      "zh": "尴尬的，窘迫的",
      "e": "",
      "ipa": "/ɪmˈbɛrəst/",
      "pu": 1
     },
     {
      "w": "miserable",
      "zh": "痛苦的，使人难受的",
      "e": "",
      "ipa": "/ˈmɪzrəbəl/",
      "pu": 1
     },
     {
      "w": "relaxed",
      "zh": "放松的，轻松的",
      "e": "",
      "ipa": "/riˈlækst/",
      "pu": 1
     },
     {
      "w": "satisfied",
      "zh": "满意的，满足的",
      "e": "",
      "ipa": "/ˈsætəsˌfaɪd/",
      "pu": 1
     },
     {
      "w": "annoyed",
      "zh": "恼怒的，烦恼的",
      "e": "",
      "ipa": "/əˈnɔɪd/",
      "pu": 1
     },
     {
      "w": "sad",
      "zh": "难过的",
      "e": "😔",
      "ipa": "/sæd/",
      "pu": 1
     },
     {
      "w": "angry",
      "zh": "生气的",
      "e": "😠",
      "ipa": "/ˈæŋgri/",
      "pu": 1
     },
     {
      "w": "positive",
      "zh": "乐观的，有信心的",
      "e": "",
      "ipa": "/ˈpɑzətɪv/",
      "pu": 1
     },
     {
      "w": "negative",
      "zh": "有害的，负面的",
      "e": "",
      "ipa": "/ˈnɛgətɪv/",
      "pu": 1
     },
     {
      "w": "stressful",
      "zh": "紧张的，压力大的",
      "e": "",
      "ipa": "/ˈstrɛsfəl/",
      "pu": 1
     },
     {
      "w": "diet",
      "zh": "规定饮食",
      "e": "",
      "ipa": "/daɪət/",
      "pu": 1
     },
     {
      "w": "relax",
      "zh": "休息，放松",
      "e": "",
      "ipa": "/riˈlæks/",
      "pu": 1
     },
     {
      "w": "recover",
      "zh": "恢复",
      "e": "",
      "ipa": "/rɪˈkəvər/",
      "pu": 1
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
      "zh": "<英>环岛，环形交叉路口",
      "e": "",
      "ipa": "/ˈraʊndəˌbaʊt/",
      "pu": 1
     },
     {
      "w": "booking office",
      "zh": "售票处，订票处",
      "e": "",
      "ipa": "/ˈbʊkɪŋ ˈɔfəs/",
      "pu": 1
     },
     {
      "w": "signpost",
      "zh": "路标",
      "e": "",
      "ipa": "/ˈsaɪnˌpoʊst/",
      "pu": 1
     },
     {
      "w": "cash machine",
      "zh": "<英>自动取款机，提款机，自动柜员机",
      "e": "",
      "ipa": "/kæʃ məˈʃin/",
      "pu": 1
     },
     {
      "w": "tourist information centre",
      "zh": "旅游信息中心",
      "e": "",
      "ipa": "/ˈtʊrəst ˌɪnˌfɔrˈmeɪʃən ˈsɛntər/",
      "pu": 1
     },
     {
      "w": "opening hours",
      "zh": "营业时间，开放时间。",
      "e": "",
      "ipa": "/ˈoʊpənɪŋ aʊrz/",
      "pu": 1
     },
     {
      "w": "car park",
      "zh": "停车场或车库，主要用于停放汽车",
      "e": "",
      "ipa": "/kɑr pɑrk/",
      "pu": 1
     },
     {
      "w": "pavement",
      "zh": "<英>人行道",
      "e": "",
      "ipa": "/ˈpeɪvmənt/",
      "pu": 1
     },
     {
      "w": "underground",
      "zh": "在地下",
      "e": "",
      "ipa": "/ˈəndərˌgraʊnd/",
      "pu": 1
     },
     {
      "w": "notice",
      "zh": "注意，察觉",
      "e": "",
      "ipa": "/ˈnoʊtəs/",
      "pu": 1
     },
     {
      "w": "gallery",
      "zh": "美术馆，画廊",
      "e": "",
      "ipa": "/ˈgæləri/",
      "pu": 1
     },
     {
      "w": "monument",
      "zh": "纪念碑，纪念馆，纪念物",
      "e": "",
      "ipa": "/ˈmɑnjumənt/",
      "pu": 1
     },
     {
      "w": "sculpture",
      "zh": "雕像，雕塑作品",
      "e": "",
      "ipa": "/ˈskəlpʧər/",
      "pu": 1
     },
     {
      "w": "collection",
      "zh": "收藏品，收集物",
      "e": "",
      "ipa": "/kəˈlɛkʃən/",
      "pu": 1
     },
     {
      "w": "festival",
      "zh": "节日",
      "e": "🎉",
      "ipa": "/ˈfɛstəvəl/",
      "pu": 1
     },
     {
      "w": "department store",
      "zh": "百货商店，百货公司，百货商场",
      "e": "",
      "ipa": "/dɪˈpɑrtmənt stɔr/",
      "pu": 1
     },
     {
      "w": "sightseeing",
      "zh": "观光，游览",
      "e": "",
      "ipa": "/ˈsaɪtˈsiɪŋ/",
      "pu": 1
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
      "e": "",
      "ipa": "/ˌdɑkjuˈmɛntəri/",
      "pu": 1
     },
     {
      "w": "comedy",
      "zh": "喜剧，喜剧片",
      "e": "",
      "ipa": "/ˈkɑmədi/",
      "pu": 1
     },
     {
      "w": "chat show",
      "zh": "脱口秀，访谈节目",
      "e": "",
      "ipa": "/ʧæt ʃoʊ/",
      "pu": 1
     },
     {
      "w": "action film",
      "zh": "动作片",
      "e": "",
      "ipa": "/ˈækʃən fɪlm/",
      "pu": 1
     },
     {
      "w": "horror film",
      "zh": "恐怖电影，恐怖片",
      "e": "",
      "ipa": "/ˈhɔrər fɪlm/",
      "pu": 1
     },
     {
      "w": "cartoon",
      "zh": "动画片",
      "e": "",
      "ipa": "/kɑrˈtun/",
      "pu": 1
     },
     {
      "w": "series",
      "zh": "连续，一系列",
      "e": "",
      "ipa": "/ˈsɪriz/",
      "pu": 1
     },
     {
      "w": "channel",
      "zh": "频道",
      "e": "📡",
      "ipa": "/ˈʧænəl/",
      "pu": 1
     },
     {
      "w": "programmes",
      "zh": "英国英语 programme 的复数",
      "e": "",
      "ipa": "/ˈproʊɡræmz/",
      "pu": 1
     },
     {
      "w": "performance",
      "zh": "表演，演出",
      "e": "",
      "ipa": "/pərˈfɔrməns/",
      "pu": 1
     },
     {
      "w": "celebrity",
      "zh": "名声，名望",
      "e": "",
      "ipa": "/səˈlɛbrɪti/",
      "pu": 1
     },
     {
      "w": "adverts",
      "zh": "广告",
      "e": "",
      "ipa": "/ˈædvɜːrts/",
      "pu": 1
     },
     {
      "w": "news",
      "zh": "新闻",
      "e": "📰",
      "ipa": "/njuz/",
      "pu": 1
     },
     {
      "w": "interviewer",
      "zh": "采访者，面试官，接见者",
      "e": "",
      "ipa": "/ˈɪntərvˌjuər/",
      "pu": 1
     },
     {
      "w": "audience",
      "zh": "观众，听众",
      "e": "",
      "ipa": "/ˈɑdiəns/",
      "pu": 1
     },
     {
      "w": "costume",
      "zh": "服装，装束",
      "e": "",
      "ipa": "/kɑˈstum/",
      "pu": 1
     },
     {
      "w": "stage",
      "zh": "舞台",
      "e": "🎭",
      "ipa": "/steɪʤ/",
      "pu": 1
     },
     {
      "w": "script",
      "zh": "剧本，讲稿",
      "e": "",
      "ipa": "/skrɪpt/",
      "pu": 1
     },
     {
      "w": "scene",
      "zh": "事发地，现场",
      "e": "",
      "ipa": "/sin/",
      "pu": 1
     },
     {
      "w": "actor",
      "zh": "演员",
      "e": "",
      "ipa": "/ˈæktər/",
      "pu": 1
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
      "reuse": true
     },
     {
      "w": "dream",
      "zh": "梦想",
      "e": "💫",
      "reuse": true
     },
     {
      "w": "goal",
      "zh": "目标",
      "e": "",
      "reuse": true
     },
     {
      "w": "success",
      "zh": "成功",
      "e": "",
      "reuse": true
     },
     {
      "w": "effort",
      "zh": "努力",
      "e": "",
      "reuse": true
     },
     {
      "w": "college",
      "zh": "大学",
      "e": "",
      "reuse": true
     },
     {
      "w": "festival",
      "zh": "节日",
      "e": "🎉",
      "reuse": true
     },
     {
      "w": "Christmas",
      "zh": "圣诞节",
      "e": "🎄",
      "reuse": true
     },
     {
      "w": "present",
      "zh": "礼物",
      "e": "🎁",
      "reuse": true
     },
     {
      "w": "celebrate",
      "zh": "庆祝",
      "e": "",
      "reuse": true
     },
     {
      "w": "country",
      "zh": "国家",
      "e": "",
      "reuse": true
     },
     {
      "w": "language",
      "zh": "语言",
      "e": "",
      "reuse": true
     },
     {
      "w": "flag",
      "zh": "旗帜",
      "e": "🚩",
      "reuse": true
     },
     {
      "w": "friendship",
      "zh": "友谊",
      "e": "🤝",
      "reuse": true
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
      "zh": "磅",
      "e": "",
      "ipa": "/paʊndz/",
      "pu": 1
     },
     {
      "w": "shop assistant",
      "zh": "店员",
      "e": "",
      "ipa": "/ʃɑp əˈsɪstənt/",
      "pu": 1
     },
     {
      "w": "euros",
      "zh": "欧洛斯风",
      "e": "",
      "ipa": "/ˈjuˌroʊz/",
      "pu": 1
     },
     {
      "w": "change",
      "zh": "改变",
      "e": "",
      "ipa": "/ʧeɪnʤ/",
      "pu": 1
     },
     {
      "w": "price",
      "zh": "价格",
      "e": "",
      "ipa": "/praɪs/",
      "pu": 1
     },
     {
      "w": "cost",
      "zh": "花费",
      "e": "💸",
      "ipa": "/kɑst/",
      "pu": 1
     },
     {
      "w": "return",
      "zh": "回来，回去",
      "e": "",
      "ipa": "/riˈtərn/",
      "pu": 1
     },
     {
      "w": "sell",
      "zh": "卖",
      "e": "🏷️",
      "ipa": "/sɛl/",
      "pu": 1
     },
     {
      "w": "spend",
      "zh": "花费",
      "e": "",
      "ipa": "/spɛnd/",
      "pu": 1
     },
     {
      "w": "exchange",
      "zh": "交换，互换",
      "e": "",
      "ipa": "/ɪksˈʧeɪnʤ/",
      "pu": 1
     },
     {
      "w": "sale",
      "zh": "出售，销售",
      "e": "",
      "ipa": "/seɪl/",
      "pu": 1
     },
     {
      "w": "for sale",
      "zh": "待售，出售",
      "e": "",
      "ipa": "/frər seɪl/",
      "pu": 1
     },
     {
      "w": "reduce",
      "zh": "减少，降低",
      "e": "",
      "ipa": "/rɪˈdus/",
      "pu": 1
     },
     {
      "w": "second-hand",
      "zh": "旧的，二手的",
      "e": "",
      "ipa": "/ˌsekənd ˈhænd/",
      "pu": 1
     },
     {
      "w": "damage",
      "zh": "损坏，损失",
      "e": "",
      "ipa": "/ˈdæməʤ/",
      "pu": 1
     },
     {
      "w": "reasonable",
      "zh": "有道理的，合情理的",
      "e": "",
      "ipa": "/ˈriznəbəl/",
      "pu": 1
     },
     {
      "w": "interested",
      "zh": "感兴趣的，关心的",
      "e": "",
      "ipa": "/ˈɪntəˌrɛstɪd/",
      "pu": 1
     },
     {
      "w": "afraid",
      "zh": "害怕的",
      "e": "😨",
      "ipa": "/əˈfreɪd/",
      "pu": 1
     },
     {
      "w": "proud",
      "zh": "自豪的",
      "e": "😎",
      "ipa": "/praʊd/",
      "pu": 1
     },
     {
      "w": "keen",
      "zh": "渴望的，热衷的",
      "e": "",
      "ipa": "/kin/",
      "pu": 1
     },
     {
      "w": "famous",
      "zh": "著名的",
      "e": "🌟",
      "ipa": "/ˈfeɪməs/",
      "pu": 1
     },
     {
      "w": "review",
      "zh": "复习",
      "e": "",
      "ipa": "/ˌrivˈju/",
      "pu": 1
     },
     {
      "w": "recording",
      "zh": "录音，录像",
      "e": "",
      "ipa": "/rəˈkɔrdɪŋ/",
      "pu": 1
     },
     {
      "w": "stage",
      "zh": "舞台",
      "e": "🎭",
      "ipa": "/steɪʤ/",
      "pu": 1
     },
     {
      "w": "spectacular",
      "zh": "壮观的，令人惊叹的",
      "e": "",
      "ipa": "/spɛkˈtækjələr/",
      "pu": 1
     },
     {
      "w": "string",
      "zh": "线，细绳，带子",
      "e": "",
      "ipa": "/strɪŋ/",
      "pu": 1
     },
     {
      "w": "upset",
      "zh": "使心烦意乱，使生气",
      "e": "",
      "ipa": "/əpˈsɛt/",
      "pu": 1
     },
     {
      "w": "bossy",
      "zh": "好指挥人的，专横的",
      "e": "",
      "ipa": "/ˈbɔsi/",
      "pu": 1
     },
     {
      "w": "reliable",
      "zh": "可靠的，可信赖的",
      "e": "",
      "ipa": "/riˈlaɪəbəl/",
      "pu": 1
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
      "e": "",
      "ipa": "/ˈhɑrbər/",
      "pu": 1
     },
     {
      "w": "hike",
      "zh": "徒步",
      "e": "🥾",
      "ipa": "/haɪk/",
      "pu": 1
     },
     {
      "w": "cliff",
      "zh": "悬崖，峭壁",
      "e": "",
      "ipa": "/klɪf/",
      "pu": 1
     },
     {
      "w": "fancy",
      "zh": "<英，非正式> 喜欢，想要",
      "e": "",
      "ipa": "/ˈfænsi/",
      "pu": 1
     },
     {
      "w": "stalls",
      "zh": "摊位，货摊",
      "e": "",
      "ipa": "/stɔlz/",
      "pu": 1
     },
     {
      "w": "narrow",
      "zh": "狭窄的，狭小的",
      "e": "",
      "ipa": "/ˈnæroʊ/",
      "pu": 1
     },
     {
      "w": "however",
      "zh": "然而",
      "e": "",
      "ipa": "/ˌhaʊˈɛvər/",
      "pu": 1
     },
     {
      "w": "used to",
      "zh": "习惯于",
      "e": "",
      "ipa": "/juzd tu/",
      "pu": 1
     },
     {
      "w": "climate change",
      "zh": "气候变化，气候变迁",
      "e": "",
      "ipa": "/ˈklaɪmət ʧeɪnʤ/",
      "pu": 1
     },
     {
      "w": "costumes",
      "zh": "服装",
      "e": "",
      "ipa": "/kɑˈstumz/",
      "pu": 1
     },
     {
      "w": "landscape",
      "zh": "风景，景色",
      "e": "",
      "ipa": "/ˈlændˌskeɪp/",
      "pu": 1
     },
     {
      "w": "look after",
      "zh": "照顾，照料",
      "e": "",
      "ipa": "/lʊk ˈæftər/",
      "pu": 1
     },
     {
      "w": "bay",
      "zh": "湾",
      "e": "",
      "ipa": "/beɪ/",
      "pu": 1
     },
     {
      "w": "campsite",
      "zh": "露营地，营地",
      "e": "",
      "ipa": "/ˈkæmpˌsaɪt/",
      "pu": 1
     },
     {
      "w": "canal boat",
      "zh": "运河船",
      "e": "",
      "ipa": "/kəˈnæl boʊt/",
      "pu": 1
     },
     {
      "w": "seaside",
      "zh": "海边",
      "e": "",
      "ipa": "/ˈsiˌsaɪd/",
      "pu": 1
     },
     {
      "w": "valley",
      "zh": "山谷，溪谷，谷地",
      "e": "",
      "ipa": "/ˈvæli/",
      "pu": 1
     },
     {
      "w": "scenery",
      "zh": "风景，景色",
      "e": "",
      "ipa": "/ˈsinəri/",
      "pu": 1
     },
     {
      "w": "cheerful",
      "zh": "欢快的，高兴的",
      "e": "",
      "ipa": "/ˈʧɪrfəl/",
      "pu": 1
     },
     {
      "w": "classical music",
      "zh": "古典音乐",
      "e": "",
      "ipa": "/ˈklæsɪkəl mˈjuzɪk/",
      "pu": 1
     },
     {
      "w": "DJ",
      "zh": "流行音乐播音员，流行音乐节目主持人",
      "e": "",
      "ipa": "/ˈdiː dʒeɪ/",
      "pu": 1
     },
     {
      "w": "disco",
      "zh": "迪斯科，的士高，迪斯科舞曲",
      "e": "",
      "ipa": "/ˈdɪskoʊ/",
      "pu": 1
     },
     {
      "w": "hip-hop",
      "zh": "嘻哈",
      "e": "",
      "ipa": "/ˈhɪˌphɔp/",
      "pu": 1
     },
     {
      "w": "opera",
      "zh": "歌剧",
      "e": "🎼",
      "ipa": "/ˈɑprə/",
      "pu": 1
     },
     {
      "w": "studio",
      "zh": "录音室，播音室，演播室",
      "e": "",
      "ipa": "/ˈstudiˌoʊ/",
      "pu": 1
     },
     {
      "w": "folk music",
      "zh": "民间音乐",
      "e": "",
      "ipa": "/foʊk mˈjuzɪk/",
      "pu": 1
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
      "e": "",
      "ipa": "/ˈbɑrgən/",
      "pu": 1
     },
     {
      "w": "price",
      "zh": "价格",
      "e": "",
      "ipa": "/praɪs/",
      "pu": 1
     },
     {
      "w": "cash",
      "zh": "现款，现金",
      "e": "",
      "ipa": "/kæʃ/",
      "pu": 1
     },
     {
      "w": "dollars",
      "zh": "美元",
      "e": "",
      "ipa": "/ˈdɑlərz/",
      "pu": 1
     },
     {
      "w": "cents",
      "zh": "cent 的复数形式",
      "e": "",
      "ipa": "/sɛns/",
      "pu": 1
     },
     {
      "w": "discount",
      "zh": "减价，折扣",
      "e": "",
      "ipa": "/dɪˈskaʊnt/",
      "pu": 1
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
      "reuse": true
     },
     {
      "w": "understand",
      "zh": "明白",
      "e": "",
      "reuse": true
     },
     {
      "w": "remember",
      "zh": "记住",
      "e": "",
      "reuse": true
     },
     {
      "w": "forget",
      "zh": "忘记",
      "e": "",
      "reuse": true
     },
     {
      "w": "spell",
      "zh": "拼写",
      "e": "",
      "reuse": true
     },
     {
      "w": "question",
      "zh": "问题",
      "e": "❓",
      "reuse": true
     },
     {
      "w": "rule",
      "zh": "规则",
      "e": "",
      "reuse": true
     },
     {
      "w": "protect",
      "zh": "保护",
      "e": "🛡️",
      "reuse": true
     },
     {
      "w": "team",
      "zh": "团队",
      "e": "",
      "reuse": true
     },
     {
      "w": "volunteer",
      "zh": "志愿者",
      "e": "",
      "reuse": true
     },
     {
      "w": "kind",
      "zh": "善良的",
      "e": "💞",
      "reuse": true
     },
     {
      "w": "honest",
      "zh": "诚实的",
      "e": "🤞",
      "reuse": true
     },
     {
      "w": "patient",
      "zh": "耐心的",
      "e": "",
      "reuse": true
     },
     {
      "w": "careful",
      "zh": "小心的",
      "e": "",
      "reuse": true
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
      "ipa": "/ˈɛrˌpɔrt/",
      "pu": 1
     },
     {
      "w": "boarding pass",
      "zh": "登机牌，登机证，登机卡（乘客登机前须出示的有效凭证",
      "e": "",
      "ipa": "/ˈbɔrdɪŋ pæs/",
      "pu": 1
     },
     {
      "w": "check-in",
      "zh": "办理登机、入住等手续，报到，登记",
      "e": "",
      "ipa": "/ˈtʃek ɪn/",
      "pu": 1
     },
     {
      "w": "departures",
      "zh": "出发，离开，启程",
      "e": "",
      "ipa": "/dɪˈpɑrʧərz/",
      "pu": 1
     },
     {
      "w": "arrivals",
      "zh": "到达，抵达",
      "e": "",
      "ipa": "/ərˈaɪvəlz/",
      "pu": 1
     },
     {
      "w": "duty-free",
      "zh": "免税的，免关税的",
      "e": "",
      "ipa": "/ˌduːti ˈfriː/",
      "pu": 1
     },
     {
      "w": "gate",
      "zh": "大门",
      "e": "",
      "ipa": "/geɪt/",
      "pu": 1
     },
     {
      "w": "take off",
      "zh": "脱下，取下，拆下",
      "e": "",
      "ipa": "/teɪk ɔf/",
      "pu": 1
     },
     {
      "w": "land",
      "zh": "陆地",
      "e": "",
      "ipa": "/lænd/",
      "pu": 1
     },
     {
      "w": "exchange rate",
      "zh": "汇率，兑换率，汇价",
      "e": "",
      "ipa": "/ɪksˈʧeɪnʤ reɪt/",
      "pu": 1
     },
     {
      "w": "announcement",
      "zh": "公告",
      "e": "",
      "ipa": "/əˈnaʊnsmɛnt/",
      "pu": 1
     },
     {
      "w": "security",
      "zh": "保护措施，安全工作",
      "e": "",
      "ipa": "/sɪˈkjʊrəti/",
      "pu": 1
     },
     {
      "w": "hot air balloon",
      "zh": "热气球",
      "e": "",
      "ipa": "/hɑt ɛr bəˈlun/",
      "pu": 1
     },
     {
      "w": "airship",
      "zh": "飞艇，飞船",
      "e": "",
      "ipa": "/ˈɛrˌʃɪp/",
      "pu": 1
     },
     {
      "w": "spaceport",
      "zh": "宇航中心，航天发射场",
      "e": "",
      "ipa": "/ˈspeɪˌspɔrt/",
      "pu": 1
     },
     {
      "w": "ferry",
      "zh": "渡船，摆渡",
      "e": "",
      "ipa": "/ˈfɛri/",
      "pu": 1
     },
     {
      "w": "passport",
      "zh": "护照",
      "e": "🛂",
      "ipa": "/ˈpæˌspɔrt/",
      "pu": 1
     },
     {
      "w": "luggage",
      "zh": "行李",
      "e": "",
      "ipa": "/ˈləgəʤ/",
      "pu": 1
     },
     {
      "w": "tunnel",
      "zh": "隧道，地道",
      "e": "",
      "ipa": "/ˈtənəl/",
      "pu": 1
     },
     {
      "w": "tram",
      "zh": "<英>有轨电车",
      "e": "",
      "ipa": "/træm/",
      "pu": 1
     },
     {
      "w": "tour guide",
      "zh": "导游",
      "e": "",
      "ipa": "/tʊr gaɪd/",
      "pu": 1
     },
     {
      "w": "guide book",
      "zh": "指南书，旅行指南",
      "e": "",
      "ipa": "/gaɪd bʊk/",
      "pu": 1
     },
     {
      "w": "backpacker",
      "zh": "背包旅行者，背包客",
      "e": "",
      "ipa": "/ˈbækˌpækər/",
      "pu": 1
     },
     {
      "w": "waiting room",
      "zh": "等候室，候诊室",
      "e": "",
      "ipa": "/ˈweɪtɪŋ rum/",
      "pu": 1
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
      "e": "",
      "ipa": "/sərˈtɪfɪkət/",
      "pu": 1
     },
     {
      "w": "instructions",
      "zh": "用法说明，操作指南",
      "e": "",
      "ipa": "/ˌɪnˈstrəkʃənz/",
      "pu": 1
     },
     {
      "w": "essay",
      "zh": "短文，论说文",
      "e": "",
      "ipa": "/ɛˈseɪ/",
      "pu": 1
     },
     {
      "w": "information",
      "zh": "消息，资料，情报",
      "e": "",
      "ipa": "/ˌɪnˌfɔrˈmeɪʃən/",
      "pu": 1
     },
     {
      "w": "level",
      "zh": "数量，程度",
      "e": "",
      "ipa": "/ˈlɛvəl/",
      "pu": 1
     },
     {
      "w": "mark",
      "zh": "痕迹，污点",
      "e": "",
      "ipa": "/mɑrk/",
      "pu": 1
     },
     {
      "w": "project",
      "zh": "项目，计划",
      "e": "",
      "ipa": "/prɑˈʤɛkt/",
      "pu": 1
     },
     {
      "w": "term",
      "zh": "学期",
      "e": "",
      "ipa": "/tərm/",
      "pu": 1
     },
     {
      "w": "test",
      "zh": "测验",
      "e": "",
      "ipa": "/tɛst/",
      "pu": 1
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
      "e": "",
      "ipa": "/ˈɑrkəˌtɛkt/",
      "pu": 1
     },
     {
      "w": "programmer",
      "zh": "程序员，程序设计员",
      "e": "",
      "ipa": "/ˈproʊˌgræmər/",
      "pu": 1
     },
     {
      "w": "postal worker",
      "zh": "邮递员",
      "e": "",
      "ipa": "/ˈpoʊstəl ˈwərkər/",
      "pu": 1
     },
     {
      "w": "hairdresser",
      "zh": "美发师，理发师",
      "e": "",
      "ipa": "/ˈhɛrˌdrɛsər/",
      "pu": 1
     },
     {
      "w": "actor",
      "zh": "演员",
      "e": "",
      "ipa": "/ˈæktər/",
      "pu": 1
     },
     {
      "w": "librarian",
      "zh": "图书馆馆长，图书馆管理员",
      "e": "",
      "ipa": "/laɪˈbrɛˌriən/",
      "pu": 1
     },
     {
      "w": "scientist",
      "zh": "科学家",
      "e": "🔬",
      "ipa": "/ˈsaɪəntɪst/",
      "pu": 1
     },
     {
      "w": "sailor",
      "zh": "水手",
      "e": "⚓",
      "ipa": "/ˈseɪlər/",
      "pu": 1
     },
     {
      "w": "publisher",
      "zh": "出版者，出版商，出版社",
      "e": "",
      "ipa": "/ˈpəblɪʃər/",
      "pu": 1
     },
     {
      "w": "politician",
      "zh": "从政者，政治家",
      "e": "",
      "ipa": "/ˌpɑləˈtɪʃən/",
      "pu": 1
     },
     {
      "w": "full-time",
      "zh": "全职的，全日制的，专职的",
      "e": "",
      "ipa": "/ˈfʊlˌtaɪm/",
      "pu": 1
     },
     {
      "w": "part-time",
      "zh": "兼职的，非全日制的，部分时间的",
      "e": "",
      "ipa": "/ˈpɑrtˈtaɪm/",
      "pu": 1
     },
     {
      "w": "unemployed",
      "zh": "未被雇用的，失业的",
      "e": "",
      "ipa": "/ˌənɛmˈplɔɪd/",
      "pu": 1
     },
     {
      "w": "colleague",
      "zh": "同事，同僚",
      "e": "",
      "ipa": "/ˈkɑlig/",
      "pu": 1
     },
     {
      "w": "earn",
      "zh": "赚得，挣钱",
      "e": "",
      "ipa": "/ərn/",
      "pu": 1
     },
     {
      "w": "quit",
      "zh": "<美，非正式>停止，戒掉",
      "e": "",
      "ipa": "/kwɪt/",
      "pu": 1
     },
     {
      "w": "career",
      "zh": "职业，事业",
      "e": "",
      "ipa": "/kərɪr/",
      "pu": 1
     },
     {
      "w": "salary",
      "zh": "薪金，薪水",
      "e": "",
      "ipa": "/ˈsæləri/",
      "pu": 1
     },
     {
      "w": "boss",
      "zh": "上司，领导，领班",
      "e": "",
      "ipa": "/bɑs/",
      "pu": 1
     },
     {
      "w": "retire",
      "zh": "退职，退休",
      "e": "",
      "ipa": "/riˈtaɪr/",
      "pu": 1
     },
     {
      "w": "staff",
      "zh": "全体员工，全体雇员",
      "e": "",
      "ipa": "/stæf/",
      "pu": 1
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
      "reuse": true
     },
     {
      "w": "screen",
      "zh": "屏幕",
      "e": "🖥️",
      "reuse": true
     },
     {
      "w": "video",
      "zh": "视频",
      "e": "📹",
      "reuse": true
     },
     {
      "w": "magazine",
      "zh": "杂志",
      "e": "📔",
      "reuse": true
     },
     {
      "w": "environment",
      "zh": "环境",
      "e": "",
      "reuse": true
     },
     {
      "w": "recycle",
      "zh": "回收利用",
      "e": "♻️",
      "reuse": true
     },
     {
      "w": "energy",
      "zh": "能源",
      "e": "",
      "reuse": true
     },
     {
      "w": "fresh",
      "zh": "新鲜的",
      "e": "",
      "reuse": true
     },
     {
      "w": "history",
      "zh": "历史",
      "e": "📜",
      "reuse": true
     },
     {
      "w": "future",
      "zh": "未来",
      "e": "🚀",
      "reuse": true
     },
     {
      "w": "continue",
      "zh": "继续",
      "e": "⏭️",
      "reuse": true
     },
     {
      "w": "change",
      "zh": "改变",
      "e": "",
      "reuse": true
     },
     {
      "w": "become",
      "zh": "变成",
      "e": "",
      "reuse": true
     },
     {
      "w": "grow",
      "zh": "生长",
      "e": "",
      "reuse": true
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
      "pu": 1
     },
     {
      "w": "pear",
      "zh": "梨",
      "e": "🍐",
      "ipa": "/pɛr/",
      "pu": 1
     },
     {
      "w": "spinach",
      "zh": "菠菜",
      "e": "",
      "ipa": "/ˈspɪnəʧ/",
      "pu": 1
     },
     {
      "w": "rice",
      "zh": "米饭",
      "e": "🍚",
      "ipa": "/raɪs/",
      "pu": 1
     },
     {
      "w": "cream",
      "zh": "奶油，乳脂",
      "e": "",
      "ipa": "/krim/",
      "pu": 1
     },
     {
      "w": "interrupt",
      "zh": "打断，打扰",
      "e": "",
      "ipa": "/ˌɪntərˈəpt/",
      "pu": 1
     },
     {
      "w": "starter",
      "zh": "参赛人，参赛的马",
      "e": "",
      "ipa": "/ˈstɑrtər/",
      "pu": 1
     },
     {
      "w": "main course",
      "zh": "主菜",
      "e": "",
      "ipa": "/meɪn kɔrs/",
      "pu": 1
     },
     {
      "w": "tuna",
      "zh": "金枪鱼",
      "e": "",
      "ipa": "/ˈtunə/",
      "pu": 1
     },
     {
      "w": "claim",
      "zh": "声称，断言",
      "e": "",
      "ipa": "/kleɪm/",
      "pu": 1
     },
     {
      "w": "demand",
      "zh": "强烈要求",
      "e": "",
      "ipa": "/dɪˈmænd/",
      "pu": 1
     },
     {
      "w": "dessert",
      "zh": "甜点",
      "e": "",
      "ipa": "/dɪˈzərt/",
      "pu": 1
     },
     {
      "w": "scream",
      "zh": "尖叫",
      "e": "",
      "ipa": "/skrim/",
      "pu": 1
     },
     {
      "w": "complain",
      "zh": "诉说",
      "e": "",
      "ipa": "/kəmˈpleɪn/",
      "pu": 1
     },
     {
      "w": "whisper",
      "zh": "耳语，低语，小声说",
      "e": "",
      "ipa": "/hˈwɪspər/",
      "pu": 1
     },
     {
      "w": "suggest",
      "zh": "建议",
      "e": "",
      "ipa": "/səˈʤɛst/",
      "pu": 1
     },
     {
      "w": "curry",
      "zh": "咖喱菜肴",
      "e": "",
      "ipa": "/ˈkəri/",
      "pu": 1
     },
     {
      "w": "coconut",
      "zh": "椰子",
      "e": "🥥",
      "ipa": "/ˈkoʊkəˌnət/",
      "pu": 1
     },
     {
      "w": "ask",
      "zh": "问",
      "e": "",
      "ipa": "/æsk/",
      "pu": 1
     },
     {
      "w": "reply",
      "zh": "回答，答复",
      "e": "",
      "ipa": "/riˈplaɪ/",
      "pu": 1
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
      "e": "",
      "ipa": "/ʤəŋk fud/",
      "pu": 1
     },
     {
      "w": "greasy",
      "zh": "沾油脂的，油污的",
      "e": "",
      "ipa": "/ˈgrisi/",
      "pu": 1
     },
     {
      "w": "treat myself",
      "zh": "犒劳自己",
      "e": "",
      "ipa": "/trit ˌmaɪˈsɛlf/",
      "pu": 1
     },
     {
      "w": "convenient",
      "zh": "方便的，便利的",
      "e": "",
      "ipa": "/kənˈvinjənt/",
      "pu": 1
     },
     {
      "w": "chef",
      "zh": "厨师，主厨",
      "e": "",
      "ipa": "/ʃɛf/",
      "pu": 1
     },
     {
      "w": "tasty",
      "zh": "美味的",
      "e": "",
      "ipa": "/ˈteɪsti/",
      "pu": 1
     },
     {
      "w": "independent",
      "zh": "自治的，独立的",
      "e": "",
      "ipa": "/ˌɪndɪˈpɛndənt/",
      "pu": 1
     },
     {
      "w": "nutrition",
      "zh": "营养，滋养",
      "e": "",
      "ipa": "/nuˈtrɪʃən/",
      "pu": 1
     },
     {
      "w": "table manners",
      "zh": "餐桌礼仪",
      "e": "",
      "ipa": "/ˈteɪbəl ˈmænərz/",
      "pu": 1
     },
     {
      "w": "savoury",
      "zh": "咸味的，辛辣的",
      "e": "",
      "ipa": "/ˈseɪvəri/",
      "pu": 1
     },
     {
      "w": "dessert",
      "zh": "甜点",
      "e": "",
      "ipa": "/dɪˈzərt/",
      "pu": 1
     },
     {
      "w": "main course",
      "zh": "主菜",
      "e": "",
      "ipa": "/meɪn kɔrs/",
      "pu": 1
     },
     {
      "w": "starter",
      "zh": "参赛人，参赛的马",
      "e": "",
      "ipa": "/ˈstɑrtər/",
      "pu": 1
     },
     {
      "w": "creamy",
      "zh": "含奶油的，含油脂的",
      "e": "",
      "ipa": "/ˈkrimi/",
      "pu": 1
     },
     {
      "w": "cuisine",
      "zh": "烹饪，风味",
      "e": "",
      "ipa": "/kwɪˈzin/",
      "pu": 1
     },
     {
      "w": "ingredients",
      "zh": "原料，配料，成分",
      "e": "",
      "ipa": "/ˌɪnˈgridiənts/",
      "pu": 1
     },
     {
      "w": "recipe",
      "zh": "烹饪法，食谱",
      "e": "",
      "ipa": "/ˈrɛsəpi/",
      "pu": 1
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
      "e": "",
      "ipa": "/ˈfrizɪŋ/",
      "pu": 1
     },
     {
      "w": "snowy",
      "zh": "下雪的",
      "e": "🌨️",
      "ipa": "/snoʊi/",
      "pu": 1
     },
     {
      "w": "icy",
      "zh": "冰冷的",
      "e": "",
      "ipa": "/ˈaɪsi/",
      "pu": 1
     },
     {
      "w": "dry",
      "zh": "干的",
      "e": "🏜️",
      "ipa": "/draɪ/",
      "pu": 1
     },
     {
      "w": "mild",
      "zh": "不严重的，轻微的",
      "e": "",
      "ipa": "/maɪld/",
      "pu": 1
     },
     {
      "w": "wet",
      "zh": "湿的",
      "e": "💦",
      "ipa": "/wɛt/",
      "pu": 1
     },
     {
      "w": "humid",
      "zh": "潮湿的，湿热的",
      "e": "",
      "ipa": "/ˈhjuməd/",
      "pu": 1
     },
     {
      "w": "cool",
      "zh": "凉爽",
      "e": "",
      "ipa": "/kul/",
      "pu": 1
     },
     {
      "w": "typical",
      "zh": "典型的，有代表性的",
      "e": "",
      "ipa": "/ˈtɪpəkəl/",
      "pu": 1
     },
     {
      "w": "weather forecast",
      "zh": "天气预报，天气预测",
      "e": "",
      "ipa": "/ˈwɛðər ˈfɔrˌkæst/",
      "pu": 1
     },
     {
      "w": "thunderstorm",
      "zh": "雷雨，雷暴，雷雨交加",
      "e": "",
      "ipa": "/ˈθəndərˌstɔrm/",
      "pu": 1
     },
     {
      "w": "lightning",
      "zh": "闪电",
      "e": "",
      "ipa": "/ˈlaɪtnɪŋ/",
      "pu": 1
     },
     {
      "w": "blizzard",
      "zh": "暴风雪",
      "e": "",
      "ipa": "/ˈblɪzərd/",
      "pu": 1
     },
     {
      "w": "drizzle",
      "zh": "下毛毛雨，下蒙蒙细雨",
      "e": "",
      "ipa": "/ˈdrɪzəl/",
      "pu": 1
     },
     {
      "w": "breeze",
      "zh": "微风，和风",
      "e": "",
      "ipa": "/briz/",
      "pu": 1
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
      "reuse": true
     },
     {
      "w": "price",
      "zh": "价格",
      "e": "",
      "reuse": true
     },
     {
      "w": "choice",
      "zh": "选择",
      "e": "",
      "reuse": true
     },
     {
      "w": "chance",
      "zh": "机会",
      "e": "",
      "reuse": true
     },
     {
      "w": "journey",
      "zh": "旅途",
      "e": "",
      "reuse": true
     },
     {
      "w": "culture",
      "zh": "文化",
      "e": "",
      "reuse": true
     },
     {
      "w": "language",
      "zh": "语言",
      "e": "",
      "reuse": true
     },
     {
      "w": "foreign",
      "zh": "外国的",
      "e": "",
      "reuse": true
     },
     {
      "w": "abroad",
      "zh": "国外",
      "e": "",
      "reuse": true
     },
     {
      "w": "explain",
      "zh": "解释",
      "e": "",
      "reuse": true
     },
     {
      "w": "success",
      "zh": "成功",
      "e": "",
      "reuse": true
     },
     {
      "w": "review",
      "zh": "复习",
      "e": "",
      "reuse": true
     },
     {
      "w": "believe",
      "zh": "相信",
      "e": "",
      "reuse": true
     },
     {
      "w": "practice",
      "zh": "练习",
      "e": "🔁",
      "reuse": true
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
