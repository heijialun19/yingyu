/* ============================================================
   Power Up 知识点卡 v5（2026-12-17）
   · PU1-PU3：原始 6 张/单元 + 拓展卡（口语/易错/巧记/挑战）
   · PU4-PU6：逐单元重写：语法逐点讲透 + 词汇 + 拼读 + 跨学科 + 任务 + 拓展
   · 每张卡都有 en 例句 + zh 中文 + 整句音频（或词音频）
   · 自动生成自 _pu/v5/build_v5.py，勿手改
   ============================================================ */
'use strict';
const POWERUP_POINTS = {
 "pu1": {
  "pu1-u0": [
   {
    "t": "英语的\"我是\"不能拆",
    "kid": "中文说\"我叫小明\"，英语要先说\"我\"，再说\"是\"：I am Lily。I 就是你自己——英语的句子几乎都要先有 I / you / he / she 这样的小主人，说完主人再说什么事。",
    "tip": "英语先报主人，再说话",
    "en": "Hello! I am Lily.",
    "zh": "你好！我是莉莉。"
   },
   {
    "t": "打招呼三件套",
    "kid": "早上说 Good morning，下午说 Good afternoon，晚上说 Good night——good 是\"好的\"，配上时间就是一句完整问候。见面 Hello，告别 Goodbye，两句走天下。",
    "tip": "早中晚各有问候",
    "en": "Good morning, Mum!",
    "zh": "妈妈，早上好！"
   },
   {
    "t": "Thank you 和 Please 是礼貌钥匙",
    "kid": "别人帮你，说 Thank you 或 Thanks；想要东西，前面加 Please：Please sit down。礼貌的话一说出口，大家都开心。",
    "tip": "谢人用 thank，要东西加 please",
    "en": "Thank you! Here you are.",
    "zh": "谢谢！给你。"
   },
   {
    "t": "How old 问年龄",
    "kid": "问\"你多大\"用 How old are you?——old 是\"老\"，问的就是\"你几岁了\"。回答 I'm six.（我六岁）。注意是 I'm，不是 I is。",
    "tip": "年龄用 How old 问",
    "en": "How old are you? I am six.",
    "zh": "你几岁了？我六岁。"
   },
   {
    "t": "Sorry、Yes 和 No 三个小开关",
    "kid": "做错事说 Sorry（对不起）；同意说 Yes，不同意说 No——这三个词是英语里最常用的\"开关\"，一天要说几十遍。",
    "tip": "认错 sorry，同意 yes",
    "en": "Sorry! That is OK.",
    "zh": "对不起！没关系。"
   },
   {
    "t": "🗣️ 开口说：第一次见面",
    "kid": "见到新朋友，先笑一笑说 Hello!，再说自己的名字 I'm ...。问别人名字用 What's your name? 别人回答后，回一句 Nice to meet you!，你们就是朋友啦。",
    "tip": "先问名字，再说很高兴认识你",
    "en": "Hello! What's your name?",
    "zh": "你好！你叫什么名字？"
   },
   {
    "t": "⚠️ 易错提醒：I 后面配 am",
    "kid": "介绍自己要说 I am Lily 或 I'm Lily。I 后面的 am 不能省，也不能说成 I is Lily——I 只和 am 做好朋友。",
    "tip": "I 后面配 am",
    "en": "I am Lily.",
    "zh": "我是莉莉。"
   },
   {
    "t": "🧠 词汇巧记：good 加时间",
    "kid": "good 是“好的”：好早上 = Good morning，好下午 = Good afternoon，好晚上 = Good night。记住 Good night 是睡前说的“晚安”，告别用 Goodbye。",
    "tip": "good + 时间 = 问候",
    "en": "Good night, Mum!",
    "zh": "晚安，妈妈！"
   },
   {
    "t": "✍️ 小挑战：三句话交朋友",
    "kid": "一位新同学想和你交朋友。用三句话说清楚：Hello! I am ... 说出名字；I am six. 说出年龄；What's your name? 问对方名字。",
    "tip": "三句话交到新朋友",
    "en": "I am six. What's your name?",
    "zh": "我六岁。你叫什么名字？"
   }
  ],
  "pu1-u1": [
   {
    "t": "Where is...? 问东西在哪",
    "kid": "Where is the crayon?（蜡笔在哪？）答 It's on the desk.——Where 问位置，回答必须有介词。找不到东西，先说这一句。",
    "tip": "Where 问，介词答",
    "en": "Where is the crayon? It is on the desk.",
    "zh": "蜡笔在哪？在书桌上。"
   },
   {
    "t": "介词是位置照片",
    "kid": "in 在里面（in the bag）、on 在上面（on the desk）、under 在下面（under the chair）、next to 在旁边（next to the window）——介词给东西\"拍了张位置照片\"，四个词记住四个位置。",
    "tip": "in/on/under/next to 四个位置",
    "en": "The book is in the bag.",
    "zh": "书在书包里。"
   },
   {
    "t": "一个用 this，一群用 these",
    "kid": "this 指\"这一个\"（this pen），these 指\"这一群\"（these pens）。一个的时候名词不加 s，一群要加 s：this book / these books。",
    "tip": "一个 this，一群 these",
    "en": "This is a ruler. These are pens.",
    "zh": "这是一把尺子。这些是钢笔。"
   },
   {
    "t": "一般疑问句：把 is 提到句首",
    "kid": "This is a book. 变问句就把 is 挪到最前面：Is this a book?（这是一本书吗？）回答 Yes, it is. 或 No, it isn't。把 is 提前，句子就\"会提问\"了。",
    "tip": "is 提前就成问句",
    "en": "Is this your bag? Yes, it is.",
    "zh": "这是你的书包吗？是的。"
   },
   {
    "t": "拼读 p 和 b",
    "kid": "p 轻轻喷气（pen、pencil），b 嘴唇嗡一声（book、bag）。两个音都靠嘴唇：对着纸条试一试，p 能把纸吹动，b 不动。",
    "tip": "p 喷气，b 嗡鸣",
    "en": "pencil",
    "zh": "拼读示范词：铅笔"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Be kind at school 对同学友善；本单元阅读：The first day（剧本）；社会情感：帮助他人。新学校里，一句 Can I help? 就能交到朋友。",
    "tip": "友善是最好的自我介绍",
    "en": "Can I help you?",
    "zh": "我能帮你吗？"
   },
   {
    "t": "🗣️ 开口说：找不到东西怎么问",
    "kid": "找不到铅笔盒，就问 Where is my pencil case? 回答要把位置说清楚：It's in the bag. / It's on the desk. / It's under the chair. 问的东西不止一个，用 Where are ...?",
    "tip": "Where 问位置，介词来回答",
    "en": "Where is my pencil case?",
    "zh": "我的铅笔盒在哪里？"
   },
   {
    "t": "⚠️ 易错提醒：this / these 跟数量走",
    "kid": "一个东西用 this + 单词：This is a pen. 两个以上用 these + 单词加 s：These are pens. 不要说出 This is two pens，数量变了，this 也要变成 these。",
    "tip": "一个 this，一群 these",
    "en": "These are my pens.",
    "zh": "这些是我的钢笔。"
   },
   {
    "t": "🧠 词汇巧记：长单词会“拼积木”",
    "kid": "pencil case = pencil 铅笔 + case 盒子。classroom = class 班级 + room 房间：上课的房间就是教室。playground = play 玩 + ground 地面：玩的场地就是操场。",
    "tip": "两个小词拼成大词",
    "en": "This is my classroom.",
    "zh": "这是我们的教室。"
   },
   {
    "t": "✍️ 小挑战：介绍你的教室",
    "kid": "看看你的教室：用 This is ... 和 These are ... 各说一句；再指一样东西问同桌 Where is ...? 看看他能不能用方位介词答对。",
    "tip": "先说有什么，再问在哪里",
    "en": "This is my desk. These are my books.",
    "zh": "这是我的课桌。这些是我的书。"
   }
  ],
  "pu1-u2": [
   {
    "t": "This is... 万能介绍法",
    "kid": "介绍身边的人就用 This is...：This is my mum.（这是我妈妈。）介绍一个说 This is，介绍两个用 These are。不用绕弯子，一句到位。",
    "tip": "介绍人就用 This is",
    "en": "This is my mum.",
    "zh": "这是我妈妈。"
   },
   {
    "t": "一个用 is，一群用 are",
    "kid": "一个东西/人用 is（He is my dad.），两个以上用 are（They are cute.）——is 是\"一个\"，are 是\"一群\"，跟着主人的数量走。",
    "tip": "一个 is，一群 are",
    "en": "They are my family.",
    "zh": "他们是我的家人。"
   },
   {
    "t": "Who's this? 问人",
    "kid": "Who is = Who's（谁）——Who's this?（这是谁？）答 This is my grandma.。who's 是\"谁是\"，whose 是\"谁的\"，读音一样，意思不同。",
    "tip": "Who's 问人，whose 问主人",
    "en": "Who's this? This is my grandma.",
    "zh": "这是谁？这是我奶奶。"
   },
   {
    "t": "他她它，用 has",
    "kid": "I have a brother. 但 He has a brother.——第三人称单数（他/她/它）用 has，其他用 have。就像 he/she 要配 is 一样，has 是它们的专属搭档。",
    "tip": "他她它，用 has",
    "en": "He has a big family.",
    "zh": "他有一个大家庭。"
   },
   {
    "t": "grand = 跳一代",
    "kid": "grandpa、grandma 里的 grand 是\"跳一辈\"的意思——爸爸的爸爸叫 grandpa，妈妈的妈妈叫 grandma。grand 后面接谁，就跳到谁的上一辈。",
    "tip": "grand 就是跳一辈",
    "en": "This is my grandpa.",
    "zh": "这是我爷爷。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Using our senses 五官与感官；本单元阅读：Mo's friends（真实故事）；社会情感：同理心。认识新朋友时，认真看、认真听，就是最大的友善。",
    "tip": "用心认识每一个人",
    "en": "I like my family.",
    "zh": "我爱我的家人。"
   },
   {
    "t": "🗣️ 开口说：介绍我的家人",
    "kid": "拿出全家福：一个人用 This is ...，两个人以上用 These are ...。介绍爸爸妈妈：This is my mother. This is my father. 介绍哥哥姐姐：He's my brother. She's my sister.",
    "tip": "一个 This is，一群 These are",
    "en": "This is my family.",
    "zh": "这是我的家人。"
   },
   {
    "t": "⚠️ 易错提醒：has got 和 have got",
    "kid": "I have got a brother. 我有哥哥。He has got a brother. 他有哥哥。he / she / it 用 has got，I / you / we / they 用 have got，别混。",
    "tip": "他她它用 has got",
    "en": "She has got long hair.",
    "zh": "她有一头长发。"
   },
   {
    "t": "🧠 词汇巧记：grand 跳一辈",
    "kid": "grand 表示“隔一辈”：grandma 奶奶、grandpa 爷爷。身体词一起记：head 头、hand 手、foot 脚、eye 眼睛、nose 鼻子，它们都属于 body 身体。",
    "tip": "grand 跳一辈，身体词成串",
    "en": "This is my grandma.",
    "zh": "这是我奶奶。"
   },
   {
    "t": "✍️ 小挑战：猜猜是谁",
    "kid": "选一位家人，用两句话让同学猜：This is my ... He / She has got ...（长长的头发？大大的眼睛？），看看同学能不能猜中。",
    "tip": "先说谁，再说样子",
    "en": "He has got short hair.",
    "zh": "他有一头短发。"
   }
  ],
  "pu1-u3": [
   {
    "t": "形容词是名词的标签",
    "kid": "形容词就是给名词贴标签：a big cow、a small chick——标签要贴在名词前面（或 be 的后面）。形容词不变形，复数也不加 s。",
    "tip": "标签贴在名词前",
    "en": "The duck is small.",
    "zh": "这只鸭子很小。"
   },
   {
    "t": "has got 说\"它有\"",
    "kid": "It has got long ears.（它有长耳朵。）——has got 就是\"有\"，第三人称用 has got，否定是 hasn't got。描述动物长相时最常用。",
    "tip": "它有 = It has got",
    "en": "The rabbit has got long ears.",
    "zh": "兔子有长耳朵。"
   },
   {
    "t": "What is it? 问\"它是什么\"",
    "kid": "What is it?（它是什么？）答 It is a panda.——What 问\"东西\"，回答用 It is...。注意别答成 This is。",
    "tip": "What 问物，It is 答",
    "en": "What is it? It is a cow.",
    "zh": "它是什么？它是一头牛。"
   },
   {
    "t": "复数加 s 的三个小规矩",
    "kid": "一般加 s（ducks、pigs）；s/x/ch/sh 结尾加 es（box→boxes）；辅音+y 变 i 加 es（baby→babies）。笔试就考这三条！",
    "tip": "复数三条规矩",
    "en": "I see three chicks.",
    "zh": "我看见三只小鸡。"
   },
   {
    "t": "拼读 c, k 和 ck",
    "kid": "c 和 k 都读 /k/（cow、kid），两个字母凑一起的 ck 也读一个 /k/（duck、chick）。k 在词首，ck 在词尾，别放错位置。",
    "tip": "c/k/ck 都读 /k/",
    "en": "duck",
    "zh": "拼读示范词：鸭子"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：What do animals give us? 动物给我们什么；本单元阅读：Animal babies（网页）；社会情感：批判性思维。农场的动物各有用处——牛奶、鸡蛋、羊毛，都来自它们。",
    "tip": "动物是人类的好朋友",
    "en": "I like the little pig.",
    "zh": "我喜欢这只小猪。"
   },
   {
    "t": "🗣️ 开口说：问动物是什么",
    "kid": "指着农场里的小动物问 What is it? 回答 It is a duck. 问一群动物用 What are they? They are goats. 别忘了配上形容词：It is big. It is funny.",
    "tip": "一只 What is it，一群 What are they",
    "en": "What is it? It is a duck.",
    "zh": "它是什么？它是一只鸭子。"
   },
   {
    "t": "⚠️ 易错提醒：复数加 s 的三条小规矩",
    "kid": "① 一般直接加 s：cat → cats；② 以 s、x、ch、sh 结尾加 es：fox → foxes；③ 辅音字母加 y 结尾，变 y 为 i 再加 es：baby → babies。",
    "tip": "直接加 s，特殊加 es",
    "en": "I see three cats.",
    "zh": "我看见三只猫。"
   },
   {
    "t": "🧠 词汇巧记：sheep 单复数一个样",
    "kid": "一只 sheep，两只还是 sheep，不加 s！农场动物串起来记：cow 奶牛、horse 马、goat 山羊、donkey 驴、duck 鸭子、chicken 鸡。",
    "tip": "sheep 不变，其余动物加 s",
    "en": "The sheep is white.",
    "zh": "这只绵羊是白色的。"
   },
   {
    "t": "✍️ 小挑战：说一只农场动物",
    "kid": "选一只你最喜欢的农场动物，说两句：第一句 It is a ...；第二句 It has got ... 或 It is + 形容词。说完让同桌猜是哪一只。",
    "tip": "一句说是什么，一句说样子",
    "en": "It is a rabbit. It has got long ears.",
    "zh": "它是一只兔子。它有长长的耳朵。"
   }
  ],
  "pu1-u4": [
   {
    "t": "like 是个小钩子",
    "kid": "I like cake.（我喜欢蛋糕。）不喜欢就说 I don't like...——like 是个\"小钩子\"，钩住你喜欢的东西。钩子后面直接挂名词就行。",
    "tip": "喜欢 like，不喜欢 don't like",
    "en": "I like milk and bread.",
    "zh": "我喜欢牛奶和面包。"
   },
   {
    "t": "Can I have...? 要东西的礼貌问法",
    "kid": "想要什么就说 Can I have some rice, please?（请给我些米饭好吗？）——Can I have 是\"我能得到吗\"，加上 please 更礼貌。别人给你，说 Thank you! 就行。",
    "tip": "要东西用 Can I have",
    "en": "Can I have some water, please?",
    "zh": "请给我些水好吗？"
   },
   {
    "t": "Would you like...? 请别人吃",
    "kid": "你想请别人吃东西：Would you like an apple?（你想要个苹果吗？）对方想要就说 Yes, please.，不想要说 No, thank you.。请人吃东西，英语都用这个句型。",
    "tip": "请人吃用 Would you like",
    "en": "Would you like an apple?",
    "zh": "你想要个苹果吗？"
   },
   {
    "t": "三餐交给 have",
    "kid": "have breakfast（吃早餐）——英语吃三餐固定用 have，不用 eat。have 是英语里最忙的词：\"有、吃、喝\"都归它管。",
    "tip": "吃三餐用 have",
    "en": "I have bread for breakfast.",
    "zh": "我早餐吃面包。"
   },
   {
    "t": "拼读 a",
    "kid": "a 在闭音节里读 /æ/，嘴巴张大（apple、banana 的开头、cat）。拼读时先发 a 的音，再把后面的辅音接上。",
    "tip": "a 张大嘴 /æ/",
    "en": "apple",
    "zh": "拼读示范词：苹果"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Making a recipe 食材与做法；本单元阅读：A picnic with friends（真实故事）；社会情感：协作。和朋友分享食物，是最快乐的时刻。",
    "tip": "分享让食物更美味",
    "en": "We share the cake.",
    "zh": "我们一起分享蛋糕。"
   },
   {
    "t": "🗣️ 开口说：有礼貌地点餐",
    "kid": "想要东西，句尾加上 please：Can I have some water, please? 想请别人吃：Would you like an apple? 对方会说 Yes, please. 或 No, thank you.",
    "tip": "要东西加 please，请人吃用 Would you like",
    "en": "Would you like a banana?",
    "zh": "你想吃一根香蕉吗？"
   },
   {
    "t": "⚠️ 易错提醒：like 后面怎么说食物",
    "kid": "喜欢一种食物可以直接说 I like milk. 牛奶是不可数名词，前面不加 a；水果可以用复数泛指：I like bananas. 不喜欢就说 I don't like ...。",
    "tip": "不可数不加 a，水果可加 s",
    "en": "I like bread and milk.",
    "zh": "我喜欢面包和牛奶。"
   },
   {
    "t": "🧠 词汇巧记：饮料和点心找朋友",
    "kid": "lemonade = lemon 柠檬 + ade 饮料：柠檬水。burger 汉堡、cake 蛋糕、salad 沙拉、chocolate 巧克力——把每个词和它对应的样子、味道对上号，就记得牢。",
    "tip": "词和食物对号入座",
    "en": "I like lemonade.",
    "zh": "我喜欢柠檬水。"
   },
   {
    "t": "✍️ 小挑战：问问朋友爱吃什么",
    "kid": "对朋友说三句话：I like ... 说一样你爱吃的；I don't like ... 说一样你不爱吃的；Would you like ...? 问问朋友想不想吃。",
    "tip": "喜欢、不喜欢、问问你",
    "en": "I don't like burgers. Would you like some cake?",
    "zh": "我不喜欢汉堡。你想吃点蛋糕吗？"
   }
  ],
  "pu1-u5": [
   {
    "t": "Whose 问\"谁的\"",
    "kid": "Whose bike is this?（这是谁的自行车？）——Whose 问的是\"主人\"，不是\"人\"。回答 It's Jim's bike. 或 It's mine.。whose 和 who's（是谁）读音一样，写法差一个撇号。",
    "tip": "Whose 问主人，who's 问人",
    "en": "Whose ball is it? It is mine.",
    "zh": "这是谁的球？是我的。"
   },
   {
    "t": "名词加 's 表示\"谁的\"",
    "kid": "Jim's bike = Jim 的自行车——名词后面加个 's，就变成\"某某的\"。这跟中文加\"的\"一样简单。注意是加在人名后面：Mum's car、Dad's hat。",
    "tip": "人名后加 's 表所有",
    "en": "It is my dad's car.",
    "zh": "这是我爸爸的车。"
   },
   {
    "t": "my / your / his / her 管东西",
    "kid": "my 是\"我的\"，your 是\"你的\"，his 是\"他的\"，her 是\"她的\"——后面必须跟东西：my ball、your kite、his doll。它们是\"谁 + 的\"的合并写法，不能再跟名词重复。",
    "tip": "物主代词后面跟东西",
    "en": "This is her doll.",
    "zh": "这是她的娃娃。"
   },
   {
    "t": "want 说\"想要\"",
    "kid": "I want a kite.（我想要风筝。）——want 就是\"想要\"，后面直接挂想要的东西。他/她想要用 wants：She wants a teddy bear。",
    "tip": "想要用 want，他她用 wants",
    "en": "I want a new bike.",
    "zh": "我想要一辆新自行车。"
   },
   {
    "t": "拼读 h",
    "kid": "h 是轻轻呵一口气（hat、house），像哈气一样。注意 h 在词首才发音，hour 这种词里的 h 是哑巴。",
    "tip": "h 呵气 /h/",
    "en": "hat",
    "zh": "拼读示范词：帽子"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Shapes around us 身边的形状；本单元阅读：Nora and Flora can share（真实故事）；社会情感：情绪发展。生日最棒的不是礼物，是和朋友一起许愿。",
    "tip": "分享让快乐加倍",
    "en": "This present is for you.",
    "zh": "这个礼物是给你的。"
   },
   {
    "t": "🗣️ 开口说：问东西是谁的",
    "kid": "看到一个玩具想知道主人是谁：Whose kite is it? 回答 It is Tom's. 或 It is mine. 东西有两件就用 Whose books are these? They are Tom's.",
    "tip": "Whose 问谁的，'s 答谁的",
    "en": "Whose kite is it? It is Tom's.",
    "zh": "这个风筝是谁的？是汤姆的。"
   },
   {
    "t": "⚠️ 易错提醒：want 遇到第三人称要加 s",
    "kid": "I want a doll. 但 He wants a robot. 他想要一个机器人。he / she / it 后面的 want 要写成 wants，别漏了 s。",
    "tip": "他她它，want 加 s",
    "en": "He wants a new bike.",
    "zh": "他想要一辆新自行车。"
   },
   {
    "t": "🧠 词汇巧记：玩具名字的样子",
    "kid": "birthday = birth 出生 + day 日子：出生的日子就是生日。ball 球、balloon 气球，两个都圆圆的好玩；kite 风筝、doll 娃娃、robot 机器人、teddy 泰迪熊，边玩边念。",
    "tip": "ball 和 balloon 都圆圆",
    "en": "This is my birthday present.",
    "zh": "这是我的生日礼物。"
   },
   {
    "t": "✍️ 小挑战：送生日礼物",
    "kid": "把礼物递给朋友说：This is for you. It is your birthday present. 再问一句 Whose ... is it? 让朋友笑着回答 It is mine!",
    "tip": "送礼说 This is for you",
    "en": "This is for you. It is your birthday present.",
    "zh": "这是给你的。它是你的生日礼物。"
   }
  ],
  "pu1-u6": [
   {
    "t": "there is / there are 说\"有\"",
    "kid": "There is a bus.（有一辆公交车。）There are two pandas.（有两只熊猫。）——\"存在什么\"用 there is/are：一个 is，一群 are。别说 It has a bus。",
    "tip": "存在用 there is/are",
    "en": "There is a lion in the zoo.",
    "zh": "动物园里有一头狮子。"
   },
   {
    "t": "Let's... 邀请一起做",
    "kid": "Let's go to the park!（我们去公园吧！）——Let's 就是\"让我们\"，后面直接跟动词原形。想邀请别人做什么，都用 Let's 开头。",
    "tip": "邀请就用 Let's",
    "en": "Let's go to the zoo.",
    "zh": "我们去动物园吧。"
   },
   {
    "t": "Is there...? 问\"有没有\"",
    "kid": "问\"有没有\"用 Is there...?（一个）/ Are there...?（一群）：Is there a shop near here? 答 Yes, there is. / No, there isn't。",
    "tip": "问存在用 Is/Are there",
    "en": "Is there a park? Yes, there is.",
    "zh": "有公园吗？有的。"
   },
   {
    "t": "方位介词大集合",
    "kid": "in the street（在街上）、at the zoo（在动物园）、next to the shop（在商店旁边）——记住：小地方用 at，长条的用 in，紧挨着用 next to。",
    "tip": "at 小地方，in 长条",
    "en": "The bus is on the street.",
    "zh": "公交车在街上。"
   },
   {
    "t": "拼读 ai 和 a-e",
    "kid": "ai 在词中间读 /eɪ/（train），a-e 是\"a + 辅音 + e\"，e 不发音、a 读字母音 /eɪ/（plane）。两种拼法，一个音。",
    "tip": "ai 和 a-e 都读 /eɪ/",
    "en": "train",
    "zh": "拼读示范词：火车"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Animals in the wild 野生动物的家；本单元阅读：When we go to the wildlife park（诗）；社会情感：换位思考。看野生动物时安静观察，不打扰它们的家。",
    "tip": "爱护动物的家",
    "en": "The pandas are in the zoo.",
    "zh": "熊猫在动物园里。"
   },
   {
    "t": "🗣️ 开口说：提议去玩",
    "kid": "想约朋友出门，说 Let's go to the zoo! 或 Let's go to the park! 朋友同意就说 Good idea! 或 OK, let's go!",
    "tip": "Let's + 动词 = 我们一起……吧",
    "en": "Let's go to the zoo!",
    "zh": "我们去动物园吧！"
   },
   {
    "t": "⚠️ 易错提醒：There is 还是 There are",
    "kid": "看后面的东西有几样：There is a lion. 有一只狮子。There are two pandas. 有两只熊猫。一个用 is，两个以上用 are。",
    "tip": "一个 is，一群 are",
    "en": "There are two pandas in the zoo.",
    "zh": "动物园里有两只熊猫。"
   },
   {
    "t": "🧠 词汇巧记：ai 和 a-e 都读字母 A",
    "kid": "train、rain 里 ai 读 /eɪ/，像字母 A 的名字；plane、name 里 a-e 中间夹一个字母，尾巴上的 e 不出声，只提醒前面的 a 读长音 /eɪ/。",
    "tip": "ai、a-e 都读 /eɪ/",
    "en": "Let's take the train.",
    "zh": "我们去坐火车吧。"
   },
   {
    "t": "✍️ 小挑战：介绍一个公园",
    "kid": "想象一个公园，用 There is ... 和 There are ... 各说一句，说说那里有什么，再邀请朋友：Let's go!",
    "tip": "There is / There are 说有什么",
    "en": "There is a tree. There are two boats.",
    "zh": "有一棵树。有两只小船。"
   }
  ],
  "pu1-u7": [
   {
    "t": "正在做：be + 动词-ing",
    "kid": "What are you doing? I'm riding a bike.（你正在做什么？我正在骑车。）——说\"此刻正在\"，动词要加 -ing，前面还要有 am/is/are。两个缺一不可。",
    "tip": "此刻正在 = be + ing",
    "en": "I am riding a bike.",
    "zh": "我正在骑自行车。"
   },
   {
    "t": "can 表示\"会、能\"",
    "kid": "I can swim.（我会游泳。）He can't skate.（他不会滑冰。）——can 后面动词永远用原形，不加 s、不加 ing。问句把 can 提前：Can you jump?",
    "tip": "can 后面动词用原形",
    "en": "I can play football.",
    "zh": "我会踢足球。"
   },
   {
    "t": "Can we...? 请求许可",
    "kid": "想做一件事先问一问：Can we play football?（我们可以踢足球吗？）——表示\"允许\"用 can，回答 Yes, you can. / No, you can't。",
    "tip": "请求许可用 Can we",
    "en": "Can we play ping-pong?",
    "zh": "我们可以打乒乓球吗？"
   },
   {
    "t": "play + 球类不加 the",
    "kid": "play football、play ping-pong——play 后面接球类运动时，中间不加 the。但 play the piano（弹钢琴）要加 the。球类\"裸奔\"，乐器\"戴帽\"。",
    "tip": "球类不加 the，乐器加",
    "en": "I play football after school.",
    "zh": "我放学后踢足球。"
   },
   {
    "t": "拼读 s",
    "kid": "s 轻轻嘶一声（sun、skate、swim）。s 在词首发 /s/，在两个元音中间有时读 /z/（如 music）。先练词首的清音。",
    "tip": "s 嘶嘶 /s/",
    "en": "skate",
    "zh": "拼读示范词：滑冰"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Look after your body! 让身体更强壮；本单元阅读：A good friend（真实故事）；社会情感：社会责任。多运动、多跑跳，身体才会棒。",
    "tip": "运动让身体更强壮",
    "en": "We run and jump together.",
    "zh": "我们一起跑跑跳跳。"
   },
   {
    "t": "🗣️ 开口说：问别人在干什么",
    "kid": "打电话问朋友在做什么：What are you doing? 回答用 be + 动词-ing：I am playing football. / I'm riding a bike. 问他在打什么球：What are you playing?",
    "tip": "What are you doing? 答 be + -ing",
    "en": "What are you doing? I am playing football.",
    "zh": "你在做什么？我在踢足球。"
   },
   {
    "t": "⚠️ 易错提醒：play 球不加 the，乐器要加 the",
    "kid": "play football、play tennis、play basketball 球类前面不加 the；play the guitar、play the piano 乐器前面要加 the。",
    "tip": "球不加 the，乐器加 the",
    "en": "I play the piano. I play football.",
    "zh": "我弹钢琴。我踢足球。"
   },
   {
    "t": "🧠 词汇巧记：进行时 = be + 动词-ing",
    "kid": "说“正在做”，be 动词要先变对：I am、He is、She is。后面的动词加上 -ing：swim → swimming，ride → riding。",
    "tip": "先变 be，再加 -ing",
    "en": "She is riding a bike.",
    "zh": "她正在骑自行车。"
   },
   {
    "t": "✍️ 小挑战：说说你会什么、在做什么",
    "kid": "用 I can ... 说出两种你会做的运动；再用 I am ...ing 说出你现在正在做的一件事，两句连起来说给家长听。",
    "tip": "can 说会，am -ing 说正在",
    "en": "I can swim. I am playing basketball.",
    "zh": "我会游泳。我正在打篮球。"
   }
  ],
  "pu1-u8": [
   {
    "t": "can 说\"会做什么\"",
    "kid": "I can swim.（我会游泳。）I can't cook.（我不会做饭。）——\"有能力做\"就用 can，否定是 can't。注意 can 后面的动词不变形。",
    "tip": "会做用 can，不会用 can't",
    "en": "I can cook in the kitchen.",
    "zh": "我会在厨房做饭。"
   },
   {
    "t": "in front of / between / behind",
    "kid": "in front of 在前面、between 在中间、behind 在后面——三个新方位词，把东西的位置说得更准。The lamp is behind the sofa.（灯在沙发后面。）",
    "tip": "前、中、后三个新位置",
    "en": "The lamp is behind the sofa.",
    "zh": "灯在沙发后面。"
   },
   {
    "t": "There is / There are 房间里的东西",
    "kid": "介绍房间：There is a bed in the bedroom. There are two chairs in the kitchen.——一个 is，一群 are。介绍\"有什么\"就用这个句型。",
    "tip": "介绍房间用 there be",
    "en": "There is a bed in my bedroom.",
    "zh": "我的卧室里有一张床。"
   },
   {
    "t": "一般疑问句：can 提前",
    "kid": "I can swim. 变问句：Can you swim?（你会游泳吗？）——把 can 挪到主语前面就行，回答 Yes, I can. / No, I can't。",
    "tip": "can 提前就成问句",
    "en": "Can you make your bed?",
    "zh": "你会整理床铺吗？"
   },
   {
    "t": "拼读 i",
    "kid": "i 在闭音节里读 /ɪ/，短促有力（window、living 的开头、sit）。先读 i 再接后面的音，像拼积木。",
    "tip": "i 短促 /ɪ/",
    "en": "window",
    "zh": "拼读示范词：窗户"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Houses around the world 世界各地的房子；本单元阅读：The clock on the wall（诗）；社会情感：自主性。自己的房间自己收拾，是最棒的本领。",
    "tip": "自己的事情自己做",
    "en": "I clean my room.",
    "zh": "我打扫我的房间。"
   },
   {
    "t": "🗣️ 开口说：家里的东西在哪儿",
    "kid": "找猫咪：The cat is behind the sofa. 猫在沙发后面。球在床和书桌之间：The ball is between the bed and the desk. 用 in front of / behind / between 说清位置。",
    "tip": "前面 in front of，后面 behind",
    "en": "The cat is behind the sofa.",
    "zh": "猫在沙发后面。"
   },
   {
    "t": "⚠️ 易错提醒：between 后面用 and",
    "kid": "between the bed and the desk 在床和书桌之间——between 后面要配 and，不能说 between ... to ...。in front of 在前面，behind 在后面，正好是一对反义词。",
    "tip": "between A and B",
    "en": "The lamp is between the bed and the sofa.",
    "zh": "台灯在床和沙发之间。"
   },
   {
    "t": "🧠 词汇巧记：带 room 的房间名",
    "kid": "bedroom = bed 床 + room 房间：卧室。bathroom = bath 洗澡 + room：浴室。living room = living 生活 + room：客厅。dining room = dining 吃饭 + room：餐厅。",
    "tip": "room 前面说是干什么的",
    "en": "This is my bedroom.",
    "zh": "这是我的卧室。"
   },
   {
    "t": "✍️ 小挑战：介绍你的房间",
    "kid": "用 There is / There are 加上 in front of、between、behind，说三样东西在哪里。例如：There is a desk in front of the window.",
    "tip": "三样东西三个方位",
    "en": "There is a desk in front of the window.",
    "zh": "窗户前面有一张书桌。"
   }
  ],
  "pu1-u9": [
   {
    "t": "小命令不用主语",
    "kid": "Share!（分享）Listen!（听）Help!（帮帮忙）——让别人做事时，英语把主语\"你\"藏起来，直接说动词，像喊口号一样干脆有力。",
    "tip": "命令句直接说动词",
    "en": "Look at this T-shirt.",
    "zh": "看这件 T 恤。"
   },
   {
    "t": "Don't 开头，别再做这件事",
    "kid": "Don't run on the beach!（别在沙滩上跑！）——想让人\"别做\"，就在动词前加 Don't。Don't 后面的动词也用原形。",
    "tip": "否定命令用 Don't",
    "en": "Don't play on the sand!",
    "zh": "别在沙滩上玩！"
   },
   {
    "t": "like / enjoy + 动词-ing",
    "kid": "like reading（喜欢阅读）、enjoy swimming（享受游泳）——like 和 enjoy 后面跟动词时，动词要加 -ing。跟在 like 后面的动词都爱\"穿 ing 外套\"。",
    "tip": "like/enjoy 后面动词加 ing",
    "en": "I like riding my bike.",
    "zh": "我喜欢骑自行车。"
   },
   {
    "t": "please 站哪儿都不影响句子",
    "kid": "Please open the door. / Open the door, please.——please 放句首句尾都行，意思是\"请\"。加上 please，命令就变成了礼貌的请求。",
    "tip": "please 随处可放",
    "en": "Please clean your shoes.",
    "zh": "请擦干净你的鞋。"
   },
   {
    "t": "拼读 j, h 和 sh",
    "kid": "j 读 /dʒ/（jacket、jeans），sh 读 /ʃ/（shirt、shoe、shorts）——sh 是两个字母读一个音，\"嘘——\"就是它。",
    "tip": "sh 读\"嘘\" /ʃ/",
    "en": "shirt",
    "zh": "拼读示范词：衬衫"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：What can we see on holiday? 自然景观；本单元阅读：The monkey and the shark（传统故事）；社会情感：批判性思维。海边度假，防晒和安全一样重要。",
    "tip": "海边玩要注意安全",
    "en": "We go to the beach.",
    "zh": "我们去海边。"
   },
   {
    "t": "🗣️ 开口说：海边的安全提醒",
    "kid": "在海边用祈使句提醒小伙伴：Be careful! 小心！Don't run on the sand! 别在沙滩上跑！Put on your sun hat! 戴上太阳帽！",
    "tip": "提醒别人用动词开头",
    "en": "Be careful! Don't run on the sand.",
    "zh": "小心！别在沙滩上跑。"
   },
   {
    "t": "⚠️ 易错提醒：like 和 enjoy 后面动词加 -ing",
    "kid": "I like swimming in the sea. 我喜欢在海里游泳。I enjoy fishing. 我喜欢钓鱼。like、enjoy 后面的动词要加 -ing，不能直接放动词原形。",
    "tip": "like / enjoy + 动词-ing",
    "en": "I like swimming in the sea.",
    "zh": "我喜欢在海里游泳。"
   },
   {
    "t": "🧠 词汇巧记：海边的长单词会拼积木",
    "kid": "seagull = sea 海 + gull 海鸥；sandcastle = sand 沙 + castle 城堡；jellyfish = jelly 果冻 + fish 鱼——像果冻一样的鱼，就是水母。",
    "tip": "两词一拼，意思就懂",
    "en": "We build a sandcastle on the beach.",
    "zh": "我们在沙滩上堆沙堡。"
   },
   {
    "t": "✍️ 小挑战：说说你的假期",
    "kid": "用 I like ...ing 说两件你在假期喜欢做的事，再问朋友 Do you? 如果他也喜欢，就对他说 Me too! 或 So do I!",
    "tip": "喜欢做的事用 -ing",
    "en": "I like fishing by the sea.",
    "zh": "我喜欢在海边钓鱼。"
   }
  ],
  "pu1-r1": [
   {
    "t": "复习卡：本阶段句型回顾",
    "kid": "前三个单元的四个句型：This is...（介绍人）、Where is...?（问位置）、is/are（一个一群）、has got（它有）。把它们排排队，说出来。",
    "tip": "把句型串起来",
    "en": "This is my friend. He has got a big family.",
    "zh": "这是我的朋友。他有一个大家庭。"
   },
   {
    "t": "复习卡：易错点提醒",
    "kid": "常见错误：① this/these 混用（一个 this 一群 these）；② is/are 跟错数量；③ Where 的回答漏介词。",
    "tip": "错过的不再错",
    "en": "Where is the book? It is in the bag.",
    "zh": "书在哪？在书包里。"
   },
   {
    "t": "复习卡：开口练一练",
    "kid": "用五个词造句：family、desk、big、Where、is。每个词说一句完整的话。",
    "tip": "说出来才是会了",
    "en": "Where is my family photo?",
    "zh": "我的全家福在哪里？"
   },
   {
    "t": "🔤 拼读复盘：p / b、th、ck",
    "kid": "p 轻轻喷气（pen、pencil）；b 声带振动（bag、book）；th 舌尖轻咬（three、thank）；ck 只跟在短元音后面（duck、clock），读 /k/。",
    "tip": "p 喷气，b 振动，th 咬舌",
    "en": "The duck is in the box.",
    "zh": "鸭子在盒子里面。"
   },
   {
    "t": "🧠 自测小清单：1-3 单元",
    "kid": "① 用 This is / These are 介绍两样文具；② 用 Where is ...? 问东西在哪；③ 用 have got / has got 说家人有什么；④ 说出六个农场动物。四关全过，前三单元就过关！",
    "tip": "四关自测，过了才算会",
    "en": "Where is my pencil case? It is in the bag.",
    "zh": "我的铅笔盒在哪里？在书包里。"
   }
  ],
  "pu1-r2": [
   {
    "t": "复习卡：本阶段句型回顾",
    "kid": "第四到六单元：like/don't like（喜欢）、Can I have...?（要东西）、Whose（谁的）、there is/are（有）、Let's（一起做）。",
    "tip": "把句型串起来",
    "en": "I like milk. Can I have some water, please?",
    "zh": "我喜欢牛奶。请给我些水好吗？"
   },
   {
    "t": "复习卡：易错点提醒",
    "kid": "常见错误：① Whose 和 who's 混用；② there is 后面接复数；③ Let's 后面的动词忘了用原形。",
    "tip": "错过的不再错",
    "en": "There are two pandas in the zoo.",
    "zh": "动物园里有两只熊猫。"
   },
   {
    "t": "复习卡：开口练一练",
    "kid": "用五个词造句：Whose、there、Let's、like、Can。每个词说一句完整的话。",
    "tip": "说出来才是会了",
    "en": "Whose ball is it? Let's play!",
    "zh": "这是谁的球？我们一起玩！"
   },
   {
    "t": "🔤 拼读复盘：a、h、ai / a-e",
    "kid": "apple、cat、bag 里的 a 读 /æ/，嘴巴张大；h 是轻轻哈气（hat、hand）；ai 和 a-e 都读字母 A 的音 /eɪ/（train、plane）。",
    "tip": "a 张大嘴，ai 读字母名",
    "en": "I have a hat and a bag.",
    "zh": "我有一顶帽子和一个书包。"
   },
   {
    "t": "🧠 自测小清单：4-6 单元",
    "kid": "① 用 I like ... 说喜欢的食物；② 用 Can I have ...? 礼貌要东西；③ 用 Whose ...? 问东西是谁的；④ 用 There is / There are 说动物园里有什么。",
    "tip": "四关自测，过了才算会",
    "en": "Whose ball is this? It is mine.",
    "zh": "这个球是谁的？是我的。"
   }
  ],
  "pu1-r3": [
   {
    "t": "复习卡：本阶段句型回顾",
    "kid": "第七到九单元：be + ing（正在做）、can（会做）、in front of/between/behind（方位）、祈使句（命令）、like/enjoy + ing。",
    "tip": "把句型串起来",
    "en": "I am riding a bike. I can ride fast.",
    "zh": "我正在骑车。我能骑得快。"
   },
   {
    "t": "复习卡：易错点提醒",
    "kid": "常见错误：① be + ing 只写了一半（漏 am/is/are 或漏 ing）；② can 后面的动词加了 s；③ like 后面的动词忘了 ing。",
    "tip": "错过的不再错",
    "en": "I like swimming. Do not run here!",
    "zh": "我喜欢游泳。别在这里跑！"
   },
   {
    "t": "复习卡：开口练一练",
    "kid": "用五个词造句：swim、can、behind、like、Don't。每个词说一句完整的话。",
    "tip": "说出来才是会了",
    "en": "I can swim in the sea.",
    "zh": "我能在海里游泳。"
   },
   {
    "t": "🔤 拼读复盘：s、i、sh",
    "kid": "s 在词首读 /s/（sun、sea、sand）；i 短音读 /ɪ/（fish、swim）；sh 像“嘘”了一样不出声的 /ʃ/（shell、ship）。",
    "tip": "s 嘶嘶，i 短促，sh 嘘",
    "en": "I see a ship and a shell.",
    "zh": "我看见一艘船和一个贝壳。"
   },
   {
    "t": "🧠 自测小清单：7-9 单元",
    "kid": "① 用现在进行时说正在做的事；② 用 can 说会做的事；③ 用 in front of / between / behind 说位置；④ 用 Don't ... 说一条规矩。",
    "tip": "四关自测，过了才算会",
    "en": "I can swim. I am swimming in the sea.",
    "zh": "我会游泳。我正在海里游泳。"
   }
  ]
 },
 "pu2": {
  "pu2-u0": [
   {
    "t": "How old is she? 问别人年龄",
    "kid": "问第三人称年龄：How old is she? She's five.——问\"你\"用 are，问\"他/她\"用 is。回答把 is 换成具体年龄就行。",
    "tip": "问她多大用 is",
    "en": "How old is she? She is five.",
    "zh": "她几岁？她五岁。"
   },
   {
    "t": "He's got long hair. 描述长相",
    "kid": "说长相用 have got / has got：He's got long hair.（他有长头发。）She's got big eyes.——\"有\"什么特征就 got 什么。",
    "tip": "描述长相用 have got",
    "en": "He's got long hair.",
    "zh": "他有长头发。"
   },
   {
    "t": "男 he 女 she",
    "kid": "男的用 he（他），女的用 she（她）——he 后面配 is/has，she 后面也是。介绍家人时先把 he/she 分清楚，句子就不会乱。",
    "tip": "男 he 女 she",
    "en": "She is my friend.",
    "zh": "她是我的朋友。"
   },
   {
    "t": "This is... 介绍人",
    "kid": "This is my mum.（这是我妈妈。）——介绍别人认识时，用 This is + 人。比说 \"She is my mum\" 更自然，像把人\"递\"到对方面前。",
    "tip": "介绍人用 This is",
    "en": "This is my sister.",
    "zh": "这是我姐姐。"
   },
   {
    "t": "人称代词小表格",
    "kid": "I（我）you（你）he（他）she（她）——英语每个\"人称\"都有专属词，动词跟着变：I am / You are / He is。记住四个主语，句子就有主人了。",
    "tip": "先找主人再说话",
    "en": "We are friends.",
    "zh": "我们是朋友。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：介绍家庭树 family tree；本单元阅读：Meet the Diversicus family（人物介绍）；社会情感：尊重与关爱。每个人的家庭都不一样，都值得被尊重。",
    "tip": "每个家都值得尊重",
    "en": "I love my family.",
    "zh": "我爱我的家人。"
   },
   {
    "t": "🗣️ 开口说：问问新朋友",
    "kid": "想认识新朋友，可以先问 How old are you? 再问家里有几口人：How many people are there in your family? 也可以介绍自己：I'm nine. I've got one sister.",
    "tip": "先问年龄，再问家人",
    "en": "How old are you? I am nine.",
    "zh": "你几岁了？我九岁。"
   },
   {
    "t": "⚠️ 易错提醒：he 和 she 别用反",
    "kid": "说男孩、男人、爸爸用 he：He is my brother. 说女孩、女人、妈妈用 she：She is my sister. 介绍某人用 This is ...，不要漏掉 is。",
    "tip": "男 he 女 she，介绍用 This is",
    "en": "She is my sister.",
    "zh": "她是我的姐姐。"
   },
   {
    "t": "🧠 词汇巧记：people 和 person",
    "kid": "一个人是 a person，很多人是 people。child 的复数是 children（不是 childs）。Mr 加在男的姓前，Miss 加在女的姓前。",
    "tip": "一个 person，一群 people",
    "en": "There are four people in my family.",
    "zh": "我家有四口人。"
   },
   {
    "t": "✍️ 小挑战：介绍你的一位家人",
    "kid": "用两句话介绍家里一个人：This is my ...；He / She is ... years old. 再说一句他长什么样：He has got short hair.",
    "en": "This is my brother. He is seven.",
    "zh": "这是我的弟弟。他七岁。"
   }
  ],
  "pu2-u1": [
   {
    "t": "正在做 vs 每天做",
    "kid": "She is reading now.（她正在读。）She reads every day.（她每天读。）——\"此刻\"用 be + ing，\"每天/习惯\"用动词原形或加 s。两个时间，两种长相。",
    "tip": "此刻 be+ing，习惯用原形",
    "en": "I get up at seven.",
    "zh": "我七点起床。"
   },
   {
    "t": "o'clock 只管整点",
    "kid": "It's seven o'clock.（七点整。）——o'clock 只用在整点，7:30 就不能说 o'clock。问时间：What time is it?",
    "tip": "整点才用 o'clock",
    "en": "It is six o'clock.",
    "zh": "六点了。"
   },
   {
    "t": "一般现在时第三人称加 s",
    "kid": "He gets up at six.（他六点起床。）——每天做的事，他/她/它做的，动词后面要加 s。这是最容易忘的小尾巴。",
    "tip": "他她它做的，动词加 s",
    "en": "She goes to school.",
    "zh": "她去上学。"
   },
   {
    "t": "in the morning / at night",
    "kid": "早上用 in the morning，中午 at noon，晚上 at night——时间前面的小词要记牢：大时间用 in，小时间点用 at。",
    "tip": "大时间 in，小时间 at",
    "en": "I read in the morning.",
    "zh": "我早上读书。"
   },
   {
    "t": "拼读 r",
    "kid": "r 卷舌 /r/（rain、river、tree 里的 r）。发音时舌头卷起来，别读成\"阿\"。",
    "tip": "r 卷舌 /r/",
    "en": "rain",
    "zh": "拼读示范词：雨"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Look after our planet 照顾我们的星球；本单元阅读：The race（诗）；本单元社会情感：社会责任。日出而作，大自然有自己的作息。",
    "tip": "跟着太阳过一天",
    "en": "The sun is in the sky.",
    "zh": "太阳在天上。"
   },
   {
    "t": "🗣️ 开口说：问问几点了",
    "kid": "整点时间用 It's ... o'clock. 问别人几点起床：What time do you get up? 回答 I get up at six o'clock. 别忘了 at。",
    "tip": "整点用 o'clock",
    "en": "It is six o'clock.",
    "zh": "现在六点钟。"
   },
   {
    "t": "⚠️ 易错提醒：every day 和 now 不一样",
    "kid": "说每天做的事用一般现在时：I get up at seven every day. 说正在做的事用现在进行时：I am getting dressed now. 看到 every day 就选现在时。",
    "tip": "every day 用现在时，now 用进行时",
    "en": "I get up at seven every day.",
    "zh": "我每天七点起床。"
   },
   {
    "t": "🧠 词汇巧记：日常作息的顺序",
    "kid": "按顺序记：wake up 醒来 → get up 起床 → get dressed 穿衣服 → have a shower 淋浴 → have breakfast 吃早饭。刷牙要用 toothbrush 牙刷 + toothpaste 牙膏。",
    "tip": "醒来、起床、穿衣、早饭",
    "en": "I wake up and get dressed.",
    "zh": "我醒来然后穿衣服。"
   },
   {
    "t": "✍️ 小挑战：说你的早晨",
    "kid": "用三句话说说你的早晨：I get up at ...；I have breakfast at ...；I go to school by ... 说得越具体越好。",
    "en": "I have breakfast at seven o'clock.",
    "zh": "我七点吃早饭。"
   }
  ],
  "pu2-u2": [
   {
    "t": "How often 问\"多久一次\"",
    "kid": "How often do you read?（你多久读一次书？）——often 问的是频率。回答用 always（总是）、often（经常）、sometimes（有时）、never（从不）。",
    "tip": "频率四兄弟：always/often/sometimes/never",
    "en": "I often draw on weekends.",
    "zh": "我经常在周末画画。"
   },
   {
    "t": "must 和 mustn't",
    "kid": "must 是\"必须\"，mustn't 是\"绝不可以\"：You must do your homework.（你必须做作业。）You mustn't run here.（这里绝不能跑。）——都是\"规定\"，一正一反。",
    "tip": "must 必须，mustn't 禁止",
    "en": "You must do your homework.",
    "zh": "你必须做作业。"
   },
   {
    "t": "星期一到星期天",
    "kid": "Monday / Tuesday / Wednesday / Thursday / Friday / Saturday / Sunday——一周七天都要大写首字母！问：What day is it today?",
    "tip": "星期几都要大写",
    "en": "Today is Monday.",
    "zh": "今天是星期一。"
   },
   {
    "t": "on + 星期几",
    "kid": "on Monday（在周一）、on weekends（在周末）——星期几前面用 on，不用 in。on 是\"踩在那一天上\"。",
    "tip": "星期几前用 on",
    "en": "We dance on Friday.",
    "zh": "我们周五跳舞。"
   },
   {
    "t": "拼读 ay",
    "kid": "ay 在词尾读 /eɪ/（day、Monday、play、Sunday 的 day）——ay 几乎都在词尾，见到它就想到\"诶\"。",
    "tip": "ay 词尾 /eɪ/",
    "en": "day",
    "zh": "拼读示范词：天"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Let's be healthy! 运动安全；本单元阅读：Bad, bad Monday（叙事）；社会情感：考虑行为的后果。合理安排一周，每天都有期待。",
    "tip": "把一周安排好",
    "en": "I sing on Sunday.",
    "zh": "我周日唱歌。"
   },
   {
    "t": "🗣️ 开口说：问多久做一次",
    "kid": "问频率用 How often ...? 回答时选频率副词：always 总是、often 经常、sometimes 有时、never 从不。I always read a comic. I never watch a DVD.",
    "tip": "How often 问，频率副词答",
    "en": "How often do you read? I often read.",
    "zh": "你多久读一次书？我经常读。"
   },
   {
    "t": "⚠️ 易错提醒：must 和 mustn't",
    "kid": "must 是必须做：You must do your homework. mustn't 是绝对不许：You must not run in the classroom. 记住 mustn't = must not，意思是“禁止”。",
    "tip": "must 必须，mustn't 禁止",
    "en": "You must not run in the classroom.",
    "zh": "你不可以在教室里跑。"
   },
   {
    "t": "🧠 词汇巧记：星期和频率",
    "kid": "星期名字的第一个字母都要大写（Monday 到 Sunday）。搭配用 on：on Monday、on Friday。ey 结尾的 Monday 读起来像“Monday，ei”。",
    "tip": "星期首字母大写，前面用 on",
    "en": "We go skating on Friday.",
    "zh": "我们周五去滑冰。"
   },
   {
    "t": "✍️ 小挑战：说说你的一周",
    "kid": "说一说你的一周：I often ... on Saturday. I never ... on Monday. 再用 must / mustn't 说一条你家的规矩。",
    "en": "I always do my homework on Sunday.",
    "zh": "我总是在星期日做作业。"
   }
  ],
  "pu2-u3": [
   {
    "t": "一般现在时 vs 现在进行时",
    "kid": "He is a doctor.（他是医生。）He is helping a sick man.（他正在帮助病人。）——\"是什么/每天做\"用一般时，\"此刻正在\"用 be + ing。",
    "tip": "身份用一般时，正在用进行时",
    "en": "The doctor is helping now.",
    "zh": "医生正在帮忙。"
   },
   {
    "t": "Why 问，because 答",
    "kid": "Why do they help us? Because they are doctors.——英语要求把原因明明白白说出来，不能只回半句。问句用 why，答句开头常接 because。",
    "tip": "问原因，答原因",
    "en": "Why? Because they help us.",
    "zh": "为什么？因为他们帮助我们。"
   },
   {
    "t": "a / an 的分工",
    "kid": "a doctor、a nurse，但 an artist、an engineer——元音（a/e/i/o/u）开头的词前面用 an，其他用 a。这是笔试必考的小细节。",
    "tip": "元音前用 an",
    "en": "She is an artist.",
    "zh": "她是一位艺术家。"
   },
   {
    "t": "look + 形容词表\"看起来\"",
    "kid": "The party is fun.（派对很有趣。）——is 后面接形容词是\"是什么样\"。要说\"看起来\"用 look：You look happy!（你看起来很开心！）",
    "tip": "状态用 be，看起来用 look",
    "en": "The party is fun.",
    "zh": "派对很有趣。"
   },
   {
    "t": "拼读 /ɑː/（ar 音）",
    "kid": "arm、party、candle 里的 a 读\"啊\" /ɑː/。嘴巴张大，声音拉长——就像去看医生说\"啊——\"。",
    "tip": "a 张大嘴\"啊\"",
    "en": "party",
    "zh": "拼读示范词：派对"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：People who help us 帮助我们的人；本单元阅读：The costume party（故事）；社会情感：求助与提供帮助。需要帮助就大胆开口，帮助别人也一样。",
    "tip": "互助让社区更温暖",
    "en": "The nurse is kind.",
    "zh": "护士很友善。"
   },
   {
    "t": "🗣️ 开口说：问原因和看外表",
    "kid": "问“为什么”用 Why ...? 回答用 Because ...。说“看起来怎么样”用 look + 形容词：She looks thin. He looks tired. The pirate looks ugly.",
    "tip": "Why 问，Because 答",
    "en": "Why are you tired? Because I ran a lot.",
    "zh": "你为什么累？因为我跑了很多。"
   },
   {
    "t": "⚠️ 易错提醒：a 和 an 看读音",
    "kid": "辅音音素开头用 a：a doctor、a nurse；元音音素开头用 an：an artist、an actor、an ugly dog。看的是读音，不是字母。",
    "tip": "元音开头用 an",
    "en": "She is an artist. He is a doctor.",
    "zh": "她是一位画家。他是一位医生。"
   },
   {
    "t": "🧠 词汇巧记：头发词串一串",
    "kid": "hair 头发配样子：long hair 长发、short hair 短发、curly hair 卷发、straight hair 直发、blonde hair 金发。脸前面带胡子的：beard 络腮胡，moustache 小胡子。",
    "tip": "长、短、卷、直，配 hair",
    "en": "She has got curly hair.",
    "zh": "她有一头卷发。"
   },
   {
    "t": "✍️ 小挑战：描述一个人",
    "kid": "选一位明星或一位亲戚来描述：He / She is a ... He / She has got ... hair. He / She looks ... 说三句，看同学能不能猜到是谁。",
    "en": "He is a film star. He has got short hair.",
    "zh": "他是一位电影明星。他有一头短发。"
   }
  ],
  "pu2-u4": [
   {
    "t": "比较级 -er：更……",
    "kid": "longer（更长）、bigger（更大）——比较两样东西，形容词加 -er。辅音+y 变 i：happy→happier。双写末尾辅音：big→bigger。",
    "tip": "比一比加 -er",
    "en": "My room is bigger than yours.",
    "zh": "我的房间比你的大。"
   },
   {
    "t": "better / worse 不规则比较级",
    "kid": "good 的比较级是 better（更好），bad 是 worse（更差）——这两个不加 -er，直接换词，要背下来。",
    "tip": "better/worse 要背",
    "en": "This bed is better.",
    "zh": "这张床更好。"
   },
   {
    "t": "than 引出\"比谁\"",
    "kid": "A is bigger than B.——than 就是\"比\"，前面是比较级，后面是被比的对象。My house is taller than his.（我的房子比他的高。）",
    "tip": "比较级 + than + 对象",
    "en": "My house is bigger than his.",
    "zh": "我的房子比他的大。"
   },
   {
    "t": "ours / theirs 名词性物主代词",
    "kid": "This house is ours.（这房子是我们的。）——ours = our house，\"我们的东西\"。yours、hers、theirs 一样，后面不再跟名词。",
    "tip": "ours 后面不跟名词",
    "en": "The garden is theirs.",
    "zh": "花园是他们的。"
   },
   {
    "t": "拼读 /ʌ/（u 短音）",
    "kid": "uncle、summer、duck 里的 u 读短促的\"阿\" /ʌ/。嘴巴放松，声音短——别读成\"乌\"。",
    "tip": "u 短促 /ʌ/",
    "en": "uncle",
    "zh": "拼读示范词：叔叔"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Machines in our homes 家里的机器；本单元阅读：Surprise!（故事）；社会情感：主动性与情绪管理。家的大小不重要，住得开心才重要。",
    "tip": "家是温暖的地方",
    "en": "Our home is warm.",
    "zh": "我们的家很温暖。"
   },
   {
    "t": "🗣️ 开口说：比较两个人的东西",
    "kid": "说“比……更”用 -er + than：My room is bigger than yours. 小卧室更好说：better than；更差：worse than。说“我们的”用 ours，“他们的”用 theirs：The garden is ours.",
    "tip": "比更用 -er，后面带 than",
    "en": "My room is bigger than yours.",
    "zh": "我的房间比你的大。"
   },
   {
    "t": "⚠️ 易错提醒：比较级拼写别写错",
    "kid": "big → bigger（双写 g 再加 er）；easy → easier（变 y 为 i 再加 er）；good → better；bad → worse。别写出 gooder、more worse。",
    "tip": "big 双写，easy 变 y 为 i",
    "en": "This bed is better than that one.",
    "zh": "这张床比那张好。"
   },
   {
    "t": "🧠 词汇巧记：楼层的说法",
    "kid": "楼层的说法：first floor 一楼、second floor 二楼、third floor 三楼。lift 是电梯，stairs 是楼梯；往楼上走是 upstairs，往楼下走是 downstairs。",
    "tip": "lift 电梯，stairs 楼梯",
    "en": "The bedroom is upstairs.",
    "zh": "卧室在楼上。"
   },
   {
    "t": "✍️ 小挑战：参观你的家",
    "kid": "带朋友参观：This is the living room. It is bigger than my bedroom. 用比较级说两处地方，用 ours / theirs 各说一句。",
    "en": "Our parents are downstairs.",
    "zh": "我们的父母在楼下。"
   }
  ],
  "pu2-u5": [
   {
    "t": "最高级 the + -est",
    "kid": "the tallest（最高）、the fattest（最胖）——三个以上比\"最\"，形容词加 -est，前面别忘了 the。不规则：the best、the worst。",
    "tip": "最……用 the -est",
    "en": "The giraffe is the tallest.",
    "zh": "长颈鹿是最高的。"
   },
   {
    "t": "above / below / near / opposite",
    "kid": "above 在上方、below 在下方、near 在附近、opposite 在对面——四个方位词把位置说得清清楚楚。",
    "tip": "上下、附近、对面",
    "en": "The bird is above the tree.",
    "zh": "鸟在树的上方。"
   },
   {
    "t": "has got + 形容词 + 名词",
    "kid": "It has got a big body.（它有一个大身体。）——has got 后面可以接\"形容词 + 名词\"，描述动物外形最常用。",
    "tip": "has got + 形容词 + 名词",
    "en": "The horse has got long legs.",
    "zh": "马有长腿。"
   },
   {
    "t": "动物名称一串记",
    "kid": "horse、goat、fox、wolf、deer、snake、frog、turtle——农场和野外的动物各有特点，配上外形形容词就是一句好话：The fox is smart.（狐狸很聪明。）",
    "tip": "动物 + 形容词",
    "en": "The fox is smart.",
    "zh": "狐狸很聪明。"
   },
   {
    "t": "拼读 g",
    "kid": "g 读 /g/（goat、tiger、frog），在 e/i/y 前有时读 /dʒ/（如 giraffe 的 g）。先记硬 g：go、get、goat。",
    "tip": "g 硬音 /g/",
    "en": "goat",
    "zh": "拼读示范词：山羊"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：The animal kingdom 动物与食物；本单元阅读：Why the kangaroo has a pouch（澳洲梦幻故事）；社会情感：帮助他人。动物之间也互相帮忙。",
    "tip": "动物世界也有温情",
    "en": "The panda is cute.",
    "zh": "熊猫很可爱。"
   },
   {
    "t": "🗣️ 开口说：比一比动物",
    "kid": "说“最……”用 the + -est：The giraffe is the tallest. The horse is the prettiest? 说“最擅长”：the best。说位置：The bird is above the cage. / The cat is below the table.",
    "tip": "最高级前面加 the",
    "en": "The panda is the cutest animal.",
    "zh": "熊猫是最可爱的动物。"
   },
   {
    "t": "⚠️ 易错提醒：最高级别漏 the",
    "kid": "the tallest、the prettiest、the best 都离不开 the。short → the shortest；pretty → the prettiest（变 y 为 i 再加 est）。",
    "tip": "最高级，the 别忘",
    "en": "The lion is the strongest.",
    "zh": "狮子是最强壮的。"
   },
   {
    "t": "🧠 词汇巧记：动物和它们的家",
    "kid": "bat 蝙蝠、bear 熊、bear 还指“忍受”；parrot 鹦鹉会“说话”；kangaroo 袋鼠；penguin 企鹅；whale 鲸鱼是最大的动物。wild 野生的：wildlife 野生动物。",
    "tip": "wild 野生的，wildlife 野生动物",
    "en": "The whale is the biggest animal in the sea.",
    "zh": "鲸鱼是海洋里最大的动物。"
   },
   {
    "t": "✍️ 小挑战：做一张动物名片",
    "kid": "选一种动物说三句：It is a ... It lives in ... It is the ... in the world. 比如：The whale lives in the sea. It is the biggest.",
    "en": "The lion lives in Africa.",
    "zh": "狮子生活在非洲。"
   }
  ],
  "pu2-u6": [
   {
    "t": "was / were：过去的\"是\"",
    "kid": "It was hot yesterday.（昨天很热。）They were happy.（他们很开心。）——am/is 的过去是 was，are 的过去是 were。",
    "tip": "is→was，are→were",
    "en": "It was sunny yesterday.",
    "zh": "昨天是晴天。"
   },
   {
    "t": "there was / there were",
    "kid": "There was a rainbow.（有一道彩虹。）There were many clouds.（有很多云。）——过去的\"有\"用 there was/were，一个 was，一群 were。",
    "tip": "过去的\"有\"用 was/were",
    "en": "There were many clouds.",
    "zh": "有很多云。"
   },
   {
    "t": "天气句型 It is + 天气词",
    "kid": "It is rainy.（下雨。）It is windy.（刮风。）——英语说天气必须有个\"它\"It 当主语，不能说 Rainy today.。",
    "tip": "天气句必须有 It",
    "en": "It is windy today.",
    "zh": "今天刮风。"
   },
   {
    "t": "sun + y = 晴朗的",
    "kid": "rain→rainy（下雨的）、snow→snowy（下雪的）、wind→windy（有风的）——名词加 y 变形容词，天气词最爱这么变。",
    "tip": "名词加 y 变天气形容词",
    "en": "It is cloudy today.",
    "zh": "今天多云。"
   },
   {
    "t": "拼读 ee 和 y",
    "kid": "ee 在词中间读 /iː/（tree、green、see），y 在词尾常读 /i/（rainy、cloudy、sunny）。两种拼法都是\"衣\"的音。",
    "tip": "ee /iː/，词尾 y /i/",
    "en": "tree",
    "zh": "拼读示范词：树"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：What's the weather like today? 测量天气的工具；本单元阅读：Fun in all types of weather!（诗）；社会情感：积极心态。每种天气都有自己的玩法。",
    "tip": "坏天气也有好心情",
    "en": "I like sunny days.",
    "zh": "我喜欢晴天。"
   },
   {
    "t": "🗣️ 开口说：说说昨天的天气",
    "kid": "说过去的天气用 It was ...：It was sunny yesterday. It was cold last night. 问天气：What was the weather like? 回答 It was cloudy.",
    "tip": "昨天的天气用 was",
    "en": "It was cloudy yesterday.",
    "zh": "昨天是多云。"
   },
   {
    "t": "⚠️ 易错提醒：was 还是 were",
    "kid": "一个用 was：There was a rainbow. It was hot. 两个以上用 were：There were many clouds. You were at home. 记住 I / He / She / It 配 was。",
    "tip": "一个 was，一群 were",
    "en": "There were many clouds.",
    "zh": "有很多云。"
   },
   {
    "t": "🧠 词汇巧记：天气词变形容词",
    "kid": "rain 雨 + y = rainy 下雨的；snow 雪 + y = snowy 下雪的；cloud 云 + y = cloudy 多云的；wind 风 + y = windy 刮风的；sun 太阳 + y = sunny 晴朗的。名词加 y 变形容词！",
    "tip": "天气名词 + y 变形容词",
    "en": "It is sunny today.",
    "zh": "今天是晴天。"
   },
   {
    "t": "✍️ 小挑战：播报天气预报",
    "kid": "当一次小主播：Yesterday it was ... Today it is ... 再提醒大家穿什么：Put on your coat. / Wear your gloves.",
    "en": "Yesterday it was rainy. Put on your coat.",
    "zh": "昨天在下雨。穿上你的大衣。"
   }
  ],
  "pu2-u7": [
   {
    "t": "一般过去时：规则动词加 -ed",
    "kid": "cooked（煮了）、washed（洗了）、mixed（混合了）——过去做的事，动词加 -ed。这是过去时最常见的样子。",
    "tip": "过去做的事加 -ed",
    "en": "I washed the potatoes.",
    "zh": "我洗了土豆。"
   },
   {
    "t": "不规则过去式要背",
    "kid": "go→went、eat→ate、buy→bought、find→found——有些动词的过去式不加 -ed，要单独背。先背最常见的 10 个。",
    "tip": "不规则过去式要背",
    "en": "She went to the shop.",
    "zh": "她去了商店。"
   },
   {
    "t": "cook 是\"做饭\"也是\"厨师\"",
    "kid": "I cook dinner.（我做晚饭。）My dad is a cook.（我爸爸是厨师。）——同一个词，做动词是\"做饭\"，做名词是\"厨师\"。",
    "tip": "cook 一词两用",
    "en": "I cook dinner at home.",
    "zh": "我在家做晚饭。"
   },
   {
    "t": "祈使句：直接说动作",
    "kid": "Wash the vegetables!（洗菜！）Mix it well!（拌匀！）——做饭时的口令都是祈使句：动词开头，主语\"你\"藏起来。",
    "tip": "做饭口令都是祈使句",
    "en": "Wash the carrots, please.",
    "zh": "请洗一下胡萝卜。"
   },
   {
    "t": "拼读 ch",
    "kid": "ch 读 /tʃ/（chicken、carrot、peach），像\"吃\"的开头。sh 是\"嘘\"，ch 是\"吃\"，别弄混。",
    "tip": "ch 读\"吃\" /tʃ/",
    "en": "chicken",
    "zh": "拼读示范词：鸡肉"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Plants are delicious! 植物与食物；本单元阅读：Sonny's dream（奇幻故事）；社会情感：坚持。自己做的饭，再简单也香。",
    "tip": "自己动手做饭香",
    "en": "We eat together.",
    "zh": "我们一起吃饭。"
   },
   {
    "t": "🗣️ 开口说：在厨房帮忙",
    "kid": "妈妈在做饭，你可以说：Wash the vegetables, please. Cut the salad. Fry the eggs. 说“昨天做了”：I washed the potatoes. She cooked the soup.",
    "tip": "祈使句直接说动作",
    "en": "Wash the vegetables, please.",
    "zh": "请把蔬菜洗一洗。"
   },
   {
    "t": "⚠️ 易错提醒：过去式加 -ed 的拼写",
    "kid": "一般直接加 -ed：cook → cooked；以 e 结尾只加 d：boil → boiled；辅音字母加 y 结尾变 y 为 i 加 ed：carry → carried。不规则的要背：cut → cut，drop → dropped。",
    "tip": "规则加 -ed，不规则要背",
    "en": "She carried the bowl.",
    "zh": "她端着碗。"
   },
   {
    "t": "🧠 词汇巧记：厨房里的词",
    "kid": "厨房里的词成串记：cup 杯子、plate 盘子、bowl 碗、bottle 瓶子、glass 玻璃杯；做饭动作：boil 煮、fry 煎、wash 洗、cut 切。cook 既能当动词“做饭”，也能当名词“厨师”。",
    "tip": "锅碗瓢盆和煎煮洗切",
    "en": "I fried an egg for breakfast.",
    "zh": "我早餐煎了一个鸡蛋。"
   },
   {
    "t": "✍️ 小挑战：说说昨天做的菜",
    "kid": "用过去时说一道你会做的菜：First I washed ... Then I cut ... I cooked ... It was delicious!",
    "en": "I cooked pasta and salad.",
    "zh": "我做了意大利面和沙拉。"
   }
  ],
  "pu2-u8": [
   {
    "t": "更多不规则过去式",
    "kid": "find→found、buy→bought、see→saw、have→had——去城里玩一圈，过去式就攒了一堆：We found the park.（我们找到了公园。）",
    "tip": "过去式继续攒",
    "en": "We found the park.",
    "zh": "我们找到了公园。"
   },
   {
    "t": "have to / don't have to",
    "kid": "have to 是\"必须\"（规定），don't have to 是\"不必\"：I have to wear a seat belt.（我必须系安全带。）注意：don't have to ≠ mustn't（禁止）。",
    "tip": "have to 必须，不必用 don't have to",
    "en": "We have to wait here.",
    "zh": "我们必须在这里等。"
   },
   {
    "t": "go + 地点 + by + 交通工具",
    "kid": "We go to the zoo by bus.（我们坐公交车去动物园。）——by bus、by train、by taxi，by 后面交通工具前不加 the。",
    "tip": "by + 交通工具不加 the",
    "en": "We go to the park by bus.",
    "zh": "我们坐公交去公园。"
   },
   {
    "t": "城镇地点大集合",
    "kid": "shop、store、supermarket、hospital、library、cinema、museum、hotel——城里每个地方都有名字，问路先说地点：Where is the library?",
    "tip": "问路先说地点",
    "en": "Where is the library?",
    "zh": "图书馆在哪里？"
   },
   {
    "t": "拼读 ow 和 oa",
    "kid": "ow 在词尾读 /aʊ/（cow、down），oa 在词中读 /əʊ/（road、boat）。两个组合长得像，读音不同。",
    "tip": "ow /aʊ/，oa /əʊ/",
    "en": "road",
    "zh": "拼读示范词：路"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Road safety 交通安全；本单元阅读：Tom's first day at the new school（幽默故事）；社会情感：乐观。去新地方，迷路也是冒险。",
    "tip": "遵守交规安全行",
    "en": "We walk on the road.",
    "zh": "我们在路上走。"
   },
   {
    "t": "🗣️ 开口说：问路和回答",
    "kid": "在城里问路：Where is the library? 回答：It is next to the cafe. 说去某地怎么走：We go to the park by bus. We go to school on foot.",
    "tip": "by + 交通工具",
    "en": "We go to the park by bus.",
    "zh": "我们坐公交车去公园。"
   },
   {
    "t": "⚠️ 易错提醒：have to 和 don't have to",
    "kid": "have to 是不得不：We have to wait here. don't have to 是不必：You don't have to come. 注意第三人称：He has to go.",
    "tip": "have to 不得不，don't have to 不必",
    "en": "We have to wait here.",
    "zh": "我们得在这里等。"
   },
   {
    "t": "🧠 词汇巧记：城市地点对对碰",
    "kid": "city centre 市中心、car park 停车场、bus station 汽车站、supermarket 超市、cinema 电影院、library 图书馆、market 市场、funfair 游乐场。把词和常见的招牌对上号！",
    "tip": "地点词和招牌对号",
    "en": "The cinema is next to the supermarket.",
    "zh": "电影院在超市旁边。"
   },
   {
    "t": "✍️ 小挑战：设计一次一日游",
    "kid": "计划一次去市里的行程：First we go to ... Then we go to ... We go by ... 用上昨天学过的过去式说：We saw a film at the cinema.",
    "en": "We went to the library and read a map.",
    "zh": "我们去了图书馆，还看了地图。"
   }
  ],
  "pu2-u9": [
   {
    "t": "more + 形容词：更多/更……",
    "kid": "more beautiful（更漂亮）、more interesting（更有趣）——长的形容词不加 -er，前面加 more。旅行见闻就靠它比较。",
    "tip": "长形容词用 more",
    "en": "This trip is more fun.",
    "zh": "这趟旅行更有趣。"
   },
   {
    "t": "the most + 形容词：最……",
    "kid": "the most beautiful（最漂亮）——三个以上比\"最\"，长形容词用 the most。My trip is the most exciting.（我的旅行是最激动人心的。）",
    "tip": "最……用 the most",
    "en": "This is the most beautiful place.",
    "zh": "这是最美的地方。"
   },
   {
    "t": "情感形容词大集合",
    "kid": "tired（累）、thirsty（渴）、hungry（饿）、afraid（怕）、worried（担心）、excited（兴奋）——感受用 be + 形容词说出来：I am excited!（我很兴奋！）",
    "tip": "感受用 be + 形容词",
    "en": "I am excited about the trip.",
    "zh": "我对旅行很兴奋。"
   },
   {
    "t": "want to + 动词：想做",
    "kid": "I want to visit China.（我想去中国旅行。）——want 后面加 to 再接动词，表示\"想做某事\"。注意是 want to do，不是 want do。",
    "tip": "want 后面接 to do",
    "en": "I want to visit China.",
    "zh": "我想去中国旅行。"
   },
   {
    "t": "拼读 ing / in",
    "kid": "ing 在词尾读 /ɪŋ/（singing、morning），in 在词中读 /ɪn/（visit、big）。ing 是\"后鼻音\"，in 是\"前鼻音\"。",
    "tip": "ing 后鼻音 /ɪŋ/",
    "en": "visiting",
    "zh": "拼读示范词：参观"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：The wonders of the world 世界奇观；本单元阅读：旅行与成长主题故事；社会情感：自豪。每一次旅行，都让你的世界更大一点。",
    "tip": "世界很大，去看看",
    "en": "I want to travel the world.",
    "zh": "我想环游世界。"
   },
   {
    "t": "🗣️ 开口说：说说旅行感受",
    "kid": "旅行回来感受多多：The trip is exciting. I am excited. 说“更……”用 more：This trip is more fun. 说“最……”用 the most：This is the most beautiful place.",
    "tip": "more 更，the most 最",
    "en": "This trip is more fun than the last one.",
    "zh": "这次旅行比上次更有趣。"
   },
   {
    "t": "⚠️ 易错提醒：-ed 和 -ing 形容词别用反",
    "kid": "exciting 说事物（It is exciting.）；excited 说人的感受（I am excited.）。boring 无聊的（事）；bored 感到无聊的（人）。同类还有 interesting / interested。",
    "tip": "事物 -ing，人的感受 -ed",
    "en": "I am excited because the trip is exciting.",
    "zh": "我很兴奋，因为这次旅行很刺激。"
   },
   {
    "t": "🧠 词汇巧记：旅行三兄弟",
    "kid": "travel 是“旅行”这件事；trip 是一次具体的旅行；journey 是一段路程（走多久的旅途）。adventure 冒险。around the world = world tour 环球旅行。",
    "tip": "travel 旅行事，trip 一次行",
    "en": "We want to travel around the world.",
    "zh": "我们想环游世界。"
   },
   {
    "t": "✍️ 小挑战：秀一下你的旅行",
    "kid": "用三句话说一次难忘的旅行：I went to ... The trip was ... I felt ... 比如：I went to the beach. It was exciting. I felt happy.",
    "en": "I went to the beach. It was exciting.",
    "zh": "我去了海滩。那真让人激动。"
   }
  ],
  "pu2-r1": [
   {
    "t": "复习卡：本阶段句型回顾",
    "kid": "前三单元：How old is she?（问年龄）、have got（有）、一般现在时第三人称加 s、How often（频率）、must/mustn't。",
    "tip": "把句型串起来",
    "en": "She is five. She has got long hair. She must sleep early.",
    "zh": "她五岁。她有长头发。她必须早睡。"
   },
   {
    "t": "复习卡：易错点提醒",
    "kid": "常见错误：① 第三人称动词忘加 s；② must 后面的动词加了 ing；③ 星期几忘了大写。",
    "tip": "错过的不再错",
    "en": "I often draw on Monday. She always sings.",
    "zh": "我经常周一画画。她总是唱歌。"
   },
   {
    "t": "复习卡：开口练一练",
    "kid": "用五个词造句：must、often、Monday、has、How。每个词说一句完整的话。",
    "tip": "说出来才是会了",
    "en": "How often do you read? I read every day.",
    "zh": "你多久读一次书？我每天都读。"
   },
   {
    "t": "🔤 拼读复盘：r、ay 和 /ɑː/",
    "kid": "r 要卷舌：rain、red、run；ay 读 /eɪ/：day、play、Monday；ar 常读 /ɑː/：car、party、farmer。读的时候把重音放对位置。",
    "tip": "r 卷舌，ay 读 A",
    "en": "I play on Monday and read by the river.",
    "zh": "我星期一玩，还在河边读书。"
   },
   {
    "t": "🧠 自测小清单：1-3 单元",
    "kid": "① 用 now 说一个正在做的动作；② 用 always / often / sometimes / never 说频率；③ 用 must / mustn't 说两条规矩；④ 用 Why ...? Because ... 问答一次。",
    "tip": "四关自测，过了才算会",
    "en": "I must do my homework, but I sometimes play a game first.",
    "zh": "我必须写作业，但有时会先玩一会儿游戏。"
   }
  ],
  "pu2-r2": [
   {
    "t": "复习卡：本阶段句型回顾",
    "kid": "第四到六单元：比较级 -er、最高级 the -est、was/were（过去是）、there was/were（过去有）、天气句型。",
    "tip": "把句型串起来",
    "en": "My room is bigger than yours. It was sunny yesterday.",
    "zh": "我的房间比你的大。昨天是晴天。"
   },
   {
    "t": "复习卡：易错点提醒",
    "kid": "常见错误：① 比较级前面漏 than；② 最高级前面漏 the；③ 天气句漏 It。",
    "tip": "错过的不再错",
    "en": "The giraffe is the tallest. There were many clouds.",
    "zh": "长颈鹿是最高的。曾经有很多云。"
   },
   {
    "t": "复习卡：开口练一练",
    "kid": "用五个词造句：bigger、was、tallest、cloudy、than。每个词说一句完整的话。",
    "tip": "说出来才是会了",
    "en": "It was cloudy, but now it is sunny.",
    "zh": "之前多云，现在晴了。"
   },
   {
    "t": "🔤 拼读复盘：u 短音 /ʌ/、g 和 ee / y",
    "kid": "u 在闭音节里读 /ʌ/：uncle、cup、bus、jump；g 硬音 /g/：goat、garden、big；ee 和 y 常读 /iː/：tree、green、happy、windy。",
    "tip": "/ʌ/ 短促，ee / y 读长 i",
    "en": "My uncle has a big green garden.",
    "zh": "我叔叔有一个大绿花园。"
   },
   {
    "t": "🧠 自测小清单：4-6 单元",
    "kid": "① 用 -er / more 比较一样东西；② 用 the -est / the most 说“最”；③ 用 was / were 说昨天的天气；④ 用 There was / There were 说昨天有什么。",
    "tip": "四关自测，过了才算会",
    "en": "The giraffe is the tallest animal in the zoo.",
    "zh": "长颈鹿是动物园里最高的动物。"
   }
  ],
  "pu2-r3": [
   {
    "t": "复习卡：本阶段句型回顾",
    "kid": "第七到九单元：过去时（规则 -ed / 不规则）、have to（必须）、more/most（长形容词比较）、情感形容词。",
    "tip": "把句型串起来",
    "en": "We cooked dinner. It was better than yesterday.",
    "zh": "我们做了晚饭。比昨天的好。"
   },
   {
    "t": "复习卡：易错点提醒",
    "kid": "常见错误：① 不规则过去式按 -ed 变（goed 错了，是 went）；② more 后面又加了 -er；③ want to 后面漏了 to。",
    "tip": "错过的不再错",
    "en": "I want to travel more. The trip was exciting.",
    "zh": "我想多旅行。这趟旅行很激动人心。"
   },
   {
    "t": "复习卡：开口练一练",
    "kid": "用五个词造句：went、better、want、most、excited。每个词说一句完整的话。",
    "tip": "说出来才是会了",
    "en": "I went to the park. I was excited!",
    "zh": "我去了公园。我很兴奋！"
   },
   {
    "t": "🔤 拼读复盘：ch、ow / oa 和 ing / in",
    "kid": "ch 读 /tʃ/：chicken、cheese、kitchen；ow 和 oa 读 /əʊ/：road、coat、boat、snow；ing / in 里 i 读 /ɪ/：sing、swim、visit。",
    "tip": "ch 吃，oa 欧，ing 短 i",
    "en": "I cooked chicken and cheese for lunch.",
    "zh": "我午饭做了鸡肉和奶酪。"
   },
   {
    "t": "🧠 自测小清单：7-9 单元",
    "kid": "① 说三件昨天做的事（过去式）；② 用 have to / don't have to 各说一句；③ 说出五个城市地点；④ 用 more / the most 夸一夸你的家乡。",
    "tip": "四关自测，过了才算会",
    "en": "I went to the cinema. It was the most exciting film.",
    "zh": "我去了电影院。那是最刺激的一部电影。"
   }
  ]
 },
 "pu3": {
  "pu3-u0": [
   {
    "t": "疑问词全家福",
    "kid": "how（怎样）、what（什么）、when（何时）、where（哪里）、which（哪个）、who（谁）、why（为什么）——七个疑问词是提问的\"钥匙\"，先选钥匙再开门。",
    "tip": "七个疑问词七把钥匙",
    "en": "Where do you live?",
    "zh": "你住在哪里？"
   },
   {
    "t": "was / were + could 说过去",
    "kid": "I could swim when I was four.（我四岁就会游泳。）——could 是\"过去会\"，was/were 是\"过去是\"。回忆过去，这两个最常用。",
    "tip": "过去会用 could",
    "en": "I could dance when I was four.",
    "zh": "我四岁就会跳舞。"
   },
   {
    "t": "introduce 和 greet",
    "kid": "introduce 是\"介绍\"（Let me introduce my friend.），greet 是\"问候\"（She greets her teacher.）——认识新朋友，先问候再介绍。",
    "tip": "先问候 greet，再介绍 introduce",
    "en": "Let me introduce my friend.",
    "zh": "我来介绍一下我的朋友。"
   },
   {
    "t": "Nice to meet you! 见面礼",
    "kid": "初次见面说 Nice to meet you!（很高兴认识你！）对方回答 Nice to meet you, too!（我也很高兴！）——固定对话，背下来就成。",
    "tip": "见面固定对话",
    "en": "Nice to meet you!",
    "zh": "很高兴认识你！"
   },
   {
    "t": "拼读数字 one-ten",
    "kid": "one /wʌn/、two /tuː/、three /θriː/、four、five、six、seven、eight、nine、ten——数字是拼读课的老朋友，先读顺 1-10。",
    "tip": "数字 1-10 读顺",
    "en": "three",
    "zh": "拼读示范词：三"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：本单元是全册的欢迎课，复习语言与问候；社会情感：包容与友善。第一次见面，一个微笑就是最好的开场白。",
    "tip": "微笑是通用语言",
    "en": "Hello! What is your name?",
    "zh": "你好！你叫什么名字？"
   },
   {
    "t": "🗣️ 开口说：认识新朋友",
    "kid": "第一次见面可以这样说：Let me introduce my friend. This is ... 然后问：Where are you from? How old are you? What's your name? 告别说 Goodbye! See you!",
    "tip": "介绍、问候、告别三句话",
    "en": "Let me introduce my friend.",
    "zh": "我来介绍一下我的朋友。"
   },
   {
    "t": "⚠️ 易错提醒：could 说“过去会”",
    "kid": "说现在会做用 can：I can swim. 说小时候会做用 could：I could swim when I was four. could 后面的动词永远用原形。",
    "tip": "过去会做用 could",
    "en": "I could swim when I was four.",
    "zh": "我四岁时就会游泳了。"
   },
   {
    "t": "🧠 词汇巧记：疑问词七兄弟",
    "kid": "what 问什么、who 问谁、where 问哪里、when 问什么时候、why 问为什么、which 问哪一个、how 问怎么样。把它们和答句里的关键词对上号。",
    "tip": "七个小词问七件事",
    "en": "Where do you live?",
    "zh": "你住在哪里？"
   },
   {
    "t": "✍️ 小挑战：采访你的同桌",
    "kid": "用四个疑问词采访同桌：What's your name? How old are you? Where do you live? Which sport do you like? 把答案说成一段话。",
    "en": "What is your name? Where do you live?",
    "zh": "你叫什么名字？你住在哪里？"
   }
  ],
  "pu3-u1": [
   {
    "t": "could 说\"过去会做\"",
    "kid": "I could hop when I was four.（我四岁就会单脚跳。）I couldn't skip.（我不会跳绳。）——could 是 can 的过去式，表示\"那时会/不会\"。",
    "tip": "过去会/不会用 could",
    "en": "I could dance when I was four.",
    "zh": "我四岁就会跳舞。"
   },
   {
    "t": "What time...? 问时间点",
    "kid": "What time is it?（几点了？）What time do you start?（你几点开始？）——问具体时间点用 what time，比 when 更精确。",
    "tip": "问几点用 what time",
    "en": "What time do you start?",
    "zh": "你几点开始？"
   },
   {
    "t": "early 和 late",
    "kid": "early（早）、late（晚）——I am early.（我来早了。）Don't be late!（别迟到！）这两个词描述时间的\"前后\"。",
    "tip": "early 早，late 晚",
    "en": "Do not be late for class.",
    "zh": "上课别迟到。"
   },
   {
    "t": "minute / hour / day 时间家族",
    "kid": "60 seconds = 1 minute，60 minutes = 1 hour，24 hours = 1 day——时间从小到大排排队，量词不能混用。",
    "tip": "秒分时天排排队",
    "en": "It takes five minutes.",
    "zh": "要花五分钟。"
   },
   {
    "t": "拼读 o'clock 的读法",
    "kid": "o'clock = of the clock，读 /əˈklɒk/（英）/əˈklɑːk/（美）——撇号 ' 代表省略的 f。整点才用它。",
    "tip": "o'clock 表整点",
    "en": "o'clock",
    "zh": "拼读示范词：整点"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Balancing act 平衡与协调；本单元阅读：The circus child（真实故事）；社会情感：坚持。马戏团的每一个动作，都是千百次练习换来的。",
    "tip": "练习成就一切",
    "en": "I practise every day.",
    "zh": "我每天练习。"
   },
   {
    "t": "🗣️ 开口说：问问时间安排",
    "kid": "问别人几点做什么：What time do you practise? 回答用 at：I practise at midday. I go to bed at midnight. 说过去会做的事：I could hop when I was six.",
    "tip": "几点钟用 at",
    "en": "What time do you practise? I practise at midday.",
    "zh": "你几点练习？我中午练习。"
   },
   {
    "t": "⚠️ 易错提醒：was 和 were 别用错",
    "kid": "I / He / She / It 后面用 was：I was at the circus. You / We / They 后面用 were：We were at school. 别说 I were。",
    "tip": "I was，you were",
    "en": "I was at the circus yesterday.",
    "zh": "我昨天在杂技团。"
   },
   {
    "t": "🧠 词汇巧记：马戏团的词",
    "kid": "circus 杂技团，acrobat 杂技演员，gymnast 体操运动员，costume 服装，acrobatics 杂技。hop 单脚跳，skip 蹦蹦跳跳，backwards 向后。practice makes perfect：多练就熟练。",
    "tip": "hop 单脚，skip 双脚",
    "en": "The acrobat can hop backwards.",
    "zh": "杂技演员会向后单脚跳。"
   },
   {
    "t": "✍️ 小挑战：说说你小时候",
    "kid": "用 could / couldn't 说三件你小时候会或不会做的事：I could ... when I was four. I couldn't ... 再说说现在会了没有。",
    "en": "I could skip when I was six.",
    "zh": "我六岁时就会跳绳了。"
   }
  ],
  "pu3-u2": [
   {
    "t": "定语从句 where / who / which",
    "kid": "the place where I studied（我学习过的地方）、the woman who is cooking（正在做饭的女士）、the fruit which is sweet（甜的水果）——从句像\"标签\"，跟在名词后面补充说明。",
    "tip": "从句是名词的标签",
    "en": "This is the fruit which is sweet.",
    "zh": "这就是那个甜的水果。"
   },
   {
    "t": "过去时 + when/with",
    "kid": "I ate eggs when I was young.（我小时候吃鸡蛋。）——when 引出\"什么时候\"，with 引出\"和谁/用什么\"。回忆过去，加个 when 故事更完整。",
    "tip": "when 补时间，with 补同伴",
    "en": "I had milk when I was young.",
    "zh": "我小时候喝牛奶。"
   },
   {
    "t": "三餐怎么说",
    "kid": "breakfast（早餐）、lunch（午餐）、dinner（晚餐）——三餐用 have/eat：I have eggs for breakfast.（我早餐吃鸡蛋。）",
    "tip": "三餐词汇要记牢",
    "en": "I have eggs for breakfast.",
    "zh": "我早餐吃鸡蛋。"
   },
   {
    "t": "want / need + to do",
    "kid": "I want to eat lunch.（我想吃午饭。）I need to drink water.（我需要喝水。）——want/need 后面加 to 再接动词。",
    "tip": "want/need 后面加 to",
    "en": "I want to eat an apple.",
    "zh": "我想吃个苹果。"
   },
   {
    "t": "拼读 c 发 /s/ 和 /k/",
    "kid": "c 在 e/i/y 前读 /s/（city、rice），其他读 /k/（cat、cook）。一个字母两种读音，看它后面跟谁。",
    "tip": "c 跟 e/i/y 读 /s/",
    "en": "rice",
    "zh": "拼读示范词：米饭"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Food, glorious food 食物与营养；本单元阅读：The old man and the small fish（真实故事）；社会情感：尊重他人的选择。健康饮食，从早餐开始。",
    "tip": "早餐要吃好",
    "en": "Breakfast is important.",
    "zh": "早餐很重要。"
   },
   {
    "t": "🗣️ 开口说：早餐吃什么",
    "kid": "问别人早餐吃什么：What do you have for breakfast? 回答 I have cereal and milk. 说“我喜欢吃”：I like pancakes. 请别人喝：Would you like some tea?",
    "tip": "三餐前面用 for",
    "en": "What do you have for breakfast? I have cereal.",
    "zh": "你早餐吃什么？我吃麦片。"
   },
   {
    "t": "⚠️ 易错提醒：定语从句 who / which / where",
    "kid": "说人用 who：the man who lives here；说物用 which：the cake which is sweet；说地方用 where：the cafe where we had lunch。它们就像贴纸，把名词说得更清楚。",
    "tip": "人 who，物 which，地方 where",
    "en": "This is the shop where we buy bread.",
    "zh": "这就是我们买面包的那家店。"
   },
   {
    "t": "🧠 词汇巧记：早餐桌上",
    "kid": "cereal 麦片、yoghurt 酸奶、pancakes 薄煎饼、noodles 面条、strawberries 草莓、milkshake 奶昔、sauce 酱汁。不规则过去式一起记：have → had、take → took、see → saw、give → gave、drive → drove、write → wrote。",
    "tip": "先记食物，再记过去式",
    "en": "I had pancakes and milk for breakfast.",
    "zh": "我早餐吃了薄煎饼，喝了牛奶。"
   },
   {
    "t": "✍️ 小挑战：介绍你的早餐店",
    "kid": "当小老板介绍你的早餐店：We have ... and ... for breakfast. Our cereal is the best! 用上 have / take / write 的过去式说一句昨天的事。",
    "en": "We have soup and noodles for breakfast.",
    "zh": "我们早餐有汤和面条。"
   }
  ],
  "pu3-u3": [
   {
    "t": "as...as 一样……",
    "kid": "I am as tall as you.（我和你一样高。）——as 中间放形容词原形，表示\"和……一样\"。否定：I am not as fast as her.（我没她快。）",
    "tip": "as 中间用原形",
    "en": "I am as tall as my brother.",
    "zh": "我和哥哥一样高。"
   },
   {
    "t": "want / need + to 不定式",
    "kid": "I want to be healthy.（我想变健康。）I need to rest.（我需要休息。）——to 后面接动词原形，这就是\"不定式\"。",
    "tip": "want/need + to + 动词",
    "en": "I need to rest.",
    "zh": "我需要休息。"
   },
   {
    "t": "身体部位大集合",
    "kid": "head、hand、arm、leg、foot、eye、ear、nose、mouth、tooth——身体部位配动词：see with eyes（用眼看）、hear with ears（用耳听）。",
    "tip": "部位配动词记",
    "en": "My head hurts.",
    "zh": "我头疼。"
   },
   {
    "t": "healthy 和 sick",
    "kid": "healthy 是\"健康的\"，sick 是\"生病的\"——多吃水果才能 healthy，不吃早饭容易 sick。两个词是反义词。",
    "tip": "healthy vs sick",
    "en": "I am healthy and strong.",
    "zh": "我健康又强壮。"
   },
   {
    "t": "拼读 kn 和 n",
    "kid": "kn 开头的词 k 不发音，只读 n（knee、knife）——k 是\"哑巴\"，n 出声。词中的 n 就读 /n/（nose、hand）。",
    "tip": "kn 里 k 不发音",
    "en": "knee",
    "zh": "拼读示范词：膝盖"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Work your body 骨骼与关节；本单元阅读：Too-too-moo and the Komodo dragon（奇幻剧本）；社会情感：同理心。身体不舒服要说出来。",
    "tip": "关心自己也关心别人",
    "en": "I feel sick today.",
    "zh": "我今天不舒服。"
   },
   {
    "t": "🗣️ 开口说：说说哪里不舒服",
    "kid": "身体不舒服就说：I have a headache. / I have a sore throat. / My knee hurts. 问别人怎么了：What's the matter? 建议休息：You should rest.",
    "tip": "哪里不舒服说哪里",
    "en": "What is the matter? I have a headache.",
    "zh": "怎么了？我头疼。"
   },
   {
    "t": "⚠️ 易错提醒：as … as 一样……",
    "kid": "说两个人一样高：I am as tall as my brother. 说“不如”：I am not as tall as my brother. as 和 as 之间放形容词原形，不能放比较级。",
    "tip": "as + 原形 + as",
    "en": "I am as tall as my brother.",
    "zh": "我和我哥哥一样高。"
   },
   {
    "t": "🧠 词汇巧记：病痛词带 –ache",
    "kid": "ache 是“痛”：head 头 + ache = headache 头疼；tooth 牙 + ache = toothache 牙疼；stomach 胃 + ache = stomach-ache 胃疼；back 背 + ache = backache 背疼。kn 里 k 不发音：knee、know、knife。",
    "tip": "身体部位 + ache = 哪里痛",
    "en": "I have a headache and a toothache.",
    "zh": "我头疼又牙疼。"
   },
   {
    "t": "✍️ 小挑战：健康小医生",
    "kid": "扮演医生给同学建议：You should ... You shouldn't ... I want to ... I need to ... 比如：You should drink water. You need to rest.",
    "en": "You should rest and drink some water.",
    "zh": "你应该休息，喝点水。"
   }
  ],
  "pu3-u4": [
   {
    "t": "副词说\"做得怎么样\"",
    "kid": "well（好）、badly（差）、loudly（大声）、quickly（快）——动词说\"做什么\"，副词说\"怎么做\"：He runs quickly.（他跑得快。）",
    "tip": "副词修饰动词",
    "en": "He runs quickly.",
    "zh": "他跑得快。"
   },
   {
    "t": "比较副词 faster / better",
    "kid": "run faster（跑得更快）、sing better（唱得更好）——副词也能比，规则同形容词：加 -er 或用 more。",
    "tip": "副词比较加 -er",
    "en": "She runs faster than me.",
    "zh": "她比我跑得快。"
   },
   {
    "t": "自然地貌词汇",
    "kid": "earth（地球）、planet（行星）、rock（岩石）、cave（洞穴）、volcano（火山）、desert（沙漠）、jungle（丛林）、forest（森林）——大自然的地貌各有名字。",
    "tip": "地貌词汇大集合",
    "en": "The volcano is big.",
    "zh": "火山很大。"
   },
   {
    "t": "There is / There are + 自然景物",
    "kid": "There is a lake in the jungle.（丛林里有一个湖。）There are many trees.（有很多树。）——描述自然风光就用 there be。",
    "tip": "描述风光用 there be",
    "en": "There is a cave in the mountain.",
    "zh": "山里有一个洞穴。"
   },
   {
    "t": "拼读 l, ll 和 le",
    "kid": "l 读 /l/（lake、plant），ll 双写读一个 /l/（hill、bell），词尾 le 读 /əl/（cave 的 ve 不算，apple、table）。",
    "tip": "ll 双写读一个音",
    "en": "hill",
    "zh": "拼读示范词：小山"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：From the roots to the flower 植物怎么长；本单元阅读：The story of Rama and Sita（印度神话）；社会情感：帮助他人。大自然的每个生命都值得尊重。",
    "tip": "大自然是共同的家",
    "en": "The jungle is green.",
    "zh": "丛林是绿色的。"
   },
   {
    "t": "🗣️ 开口说：说说丛林里的动作",
    "kid": "在丛林探险里说说谁会做什么：The monkey can climb. It can jump and catch. The frog hops and swims. 用副词说“怎么样”：He runs fast. She sings well.",
    "tip": "动作 + 副词，说得更生动",
    "en": "The monkey can climb and jump.",
    "zh": "猴子会爬会跳。"
   },
   {
    "t": "⚠️ 易错提醒：副词和比较副词",
    "kid": "well 是“做得好”，better 是“做得更好”，best 是“做得最好”。He runs faster than me. 别忘 than。形容词加 -ly 变副词：loud → loudly，quick → quickly。",
    "tip": "well → better → best",
    "en": "He runs faster than me.",
    "zh": "他跑得比我快。"
   },
   {
    "t": "🧠 词汇巧记：丛林里的植物和动物",
    "kid": "carnivorous 吃肉的，herbivorous 吃草的（herb 是草本）。plant 植物分 stem 茎、roots 根、leaves 叶。jungle 丛林、waterfall 瀑布、island 岛、wave 波浪。",
    "tip": "carn 肉，herb 草",
    "en": "The plant has roots, a stem and leaves.",
    "zh": "这株植物有根、茎和叶。"
   },
   {
    "t": "✍️ 小挑战：编一个丛林故事",
    "kid": "用三句编一个丛林小故事：First the monkey climbs the tree. Then it sees a trap. It runs away quickly. 每句都要有动作。",
    "en": "The monkey climbs the tree and runs away.",
    "zh": "猴子爬上了树，然后跑走了。"
   }
  ],
  "pu3-u5": [
   {
    "t": "be made of 用什么做的",
    "kid": "What is it made of? It is made of gold.（它是什么做的？金子做的。）——问材料用 be made of，材料跟在后面。",
    "tip": "问材料用 be made of",
    "en": "The ring is made of gold.",
    "zh": "戒指是金子做的。"
   },
   {
    "t": "Shall we...? 提建议",
    "kid": "Shall we sing a song?（我们唱首歌好吗？）——提建议用 Shall we + 动词原形，比 Let's 更客气一点。",
    "tip": "提建议用 Shall we",
    "en": "Shall we sing a song?",
    "zh": "我们唱首歌好吗？"
   },
   {
    "t": "服装词汇大集合",
    "kid": "shirt（衬衫）、dress（连衣裙）、coat（外套）、hat（帽子）、scarf（围巾）、glove（手套）、belt（腰带）——上台演出，服装要配齐。",
    "tip": "服装词汇要记牢",
    "en": "I wear a red dress.",
    "zh": "我穿一条红裙子。"
   },
   {
    "t": "could / let's 表建议",
    "kid": "We could paint the stage.（我们可以粉刷舞台。）Let's practise together!（我们一起练习吧！）——could 表示\"可以试试\"，let's 表示\"一起做\"。",
    "tip": "could 试试，let's 一起",
    "en": "Let's practise together.",
    "zh": "我们一起练习吧。"
   },
   {
    "t": "拼读 igh 和 i-e",
    "kid": "igh 在词中读 /aɪ/（light、night、right），i-e 的 e 不发音 i 读字母音 /aɪ/（like、nine）。两种拼法同一个音。",
    "tip": "igh 和 i-e 都读 /aɪ/",
    "en": "light",
    "zh": "拼读示范词：灯"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Materials and properties 材料的性质；本单元阅读：The myth of Icarus（希腊神话）；社会情感：批判性思维。演出的服装，也是戏的一部分。",
    "tip": "服装也是表演",
    "en": "The band is on the stage.",
    "zh": "乐队在舞台上。"
   },
   {
    "t": "🗣️ 开口说：提建议请人帮忙",
    "kid": "提建议三样说法：Shall we make a mask? 我们一起做面具好吗？Let's make a costume! 我们来做戏服吧！Could you help me? 你能帮我吗？",
    "tip": "Shall we / Let's / Could you",
    "en": "Shall we make a costume for the play?",
    "zh": "我们为话剧做一套戏服好吗？"
   },
   {
    "t": "⚠️ 易错提醒：be made of 看材料",
    "kid": "说东西是什么做的用 be made of：The ring is made of gold. The window is made of glass. 回答 From? 不对，是 made of。",
    "tip": "be made of + 材料",
    "en": "The ring is made of gold.",
    "zh": "这枚戒指是用金子做的。"
   },
   {
    "t": "🧠 词汇巧记：材料词成串",
    "kid": "gold 金、silver 银、wood 木头、wool 羊毛、glass 玻璃、paper 纸、card 卡片、plastic 塑料、rubber 橡胶、metal 金属。igh 读 /aɪ/：light、bright、night；i-e 也读 /aɪ/：white、kite、nine。",
    "tip": "igh 和 i-e 都读“爱”",
    "en": "The window is made of glass.",
    "zh": "窗户是玻璃做的。"
   },
   {
    "t": "✍️ 小挑战：介绍你的戏服",
    "kid": "给你的戏服介绍三样：It is made of ... It has got ... 用上材料词和颜色词。比如：My costume is made of paper. It has got big wings.",
    "en": "My costume is made of paper.",
    "zh": "我的戏服是用纸做的。"
   }
  ],
  "pu3-u6": [
   {
    "t": "should / shouldn't 给建议",
    "kid": "You should listen carefully.（你应该认真听。）You shouldn't talk in class.（你不该在课堂上说话。）——should 是\"应该\"，给建议最常用。",
    "tip": "建议用 should",
    "en": "You should do your homework.",
    "zh": "你应该做作业。"
   },
   {
    "t": "学科名称大集合",
    "kid": "Chinese（语文）、English（英语）、math（数学）、music（音乐）、art（美术）、science（科学）——问：What subject do you like?（你喜欢什么课？）",
    "tip": "学科词汇要记牢",
    "en": "I like English best.",
    "zh": "我最喜欢英语。"
   },
   {
    "t": "like + 学科 vs like + 动词",
    "kid": "I like math.（我喜欢数学。）I like reading.（我喜欢阅读。）——学科直接跟，动词要加 ing。两个 like，两种接法。",
    "tip": "学科直接跟，动词加 ing",
    "en": "I like reading stories.",
    "zh": "我喜欢读故事。"
   },
   {
    "t": "good at 擅长",
    "kid": "I am good at math.（我擅长数学。）——good at 表示\"擅长某事\"，at 后面接名词或动词-ing。",
    "tip": "擅长用 good at",
    "en": "She is good at music.",
    "zh": "她擅长音乐。"
   },
   {
    "t": "拼读 -er 和 -ar",
    "kid": "-er 在词尾读 /ə(r)/（teacher、computer），-ar 读 /ɑː(r)/（star、garden）。er 像\"儿\"，ar 像\"啊儿\"。",
    "tip": "er 轻 /ə/，ar /ɑː/",
    "en": "teacher",
    "zh": "拼读示范词：老师"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Where are we? 地图与符号；本单元阅读：The project（故事带歌）；社会情感：协作。小组作业，分工合作最重要。",
    "tip": "合作让学习更有趣",
    "en": "We work together.",
    "zh": "我们一起合作。"
   },
   {
    "t": "🗣️ 开口说：给同学提建议",
    "kid": "同学学习遇困难，用 should 给建议：You should listen carefully. You should do your homework. 说“不该做”：You shouldn't play games in class.",
    "tip": "should 建议，shouldn't 别做",
    "en": "You should do your homework.",
    "zh": "你应该做你的作业。"
   },
   {
    "t": "⚠️ 易错提醒：like + 学科 vs like + 动词-ing",
    "kid": "喜欢一个学科直接用名词：I like English. 喜欢做某事要加 -ing：I like reading stories. 别说 I like read。good at 后面也要加 -ing：She is good at music.",
    "tip": "喜欢做某事，动词加 -ing",
    "en": "I like reading stories.",
    "zh": "我喜欢读故事。"
   },
   {
    "t": "🧠 词汇巧记：学科和文具",
    "kid": "maths 数学、science 科学、history 历史、geography 地理、art 美术、music 音乐、IT 信息技术。文具：dictionary 词典、e-book 电子书、laptop 笔记本电脑、glue 胶水、scissors 剪刀、rucksack 帆布背包、bin 垃圾桶。",
    "tip": "学科名首字母小写，学科里专有名词除外",
    "en": "I like science and art.",
    "zh": "我喜欢科学和美术。"
   },
   {
    "t": "✍️ 小挑战：说说你的课程表",
    "kid": "拿出你的课程表，用英语说：On Monday we have ... and ... I like ... best because ... 再说一句 should 的建议。",
    "en": "We have maths and music on Monday.",
    "zh": "我们星期一有数学和音乐。"
   }
  ],
  "pu3-u7": [
   {
    "t": "have to / must 必须做",
    "kid": "I have to study.（我必须学习。）You must be kind.（你必须友善。）——两个都表示\"必须\"，must 语气更强，像\"硬规定\"。",
    "tip": "have to 必须，must 更强硬",
    "en": "I have to study hard.",
    "zh": "我必须努力学习。"
   },
   {
    "t": "because 说原因",
    "kid": "I want to be a doctor because I like helping people.（我想当医生，因为我喜欢帮助人。）——because 后面就是原因，一问一答最清楚。",
    "tip": "because 后面是原因",
    "en": "I like science because it is fun.",
    "zh": "我喜欢科学，因为它有趣。"
   },
   {
    "t": "职业词汇大集合",
    "kid": "doctor（医生）、nurse（护士）、teacher（老师）、driver（司机）、cook（厨师）、farmer（农民）、writer（作家）、pilot（飞行员）、scientist（科学家）——长大想做什么？",
    "tip": "职业词汇要记牢",
    "en": "I want to be a teacher.",
    "zh": "我想当老师。"
   },
   {
    "t": "want to be 长大后想当",
    "kid": "I want to be a scientist.（我想当科学家。）——want to be 后面接职业，说梦想最常用。也可以用 I want to be a/an...，注意 an artist。",
    "tip": "梦想用 want to be",
    "en": "I want to be a pilot.",
    "zh": "我想当飞行员。"
   },
   {
    "t": "拼读 -er, -ar 结尾",
    "kid": "worker、farmer 的 -er 是\"做这事的人\"，artist、dancer 也是。职业词很多都以 -er / -or / -ist 结尾。",
    "tip": "职业词尾 -er/-or/-ist",
    "en": "writer",
    "zh": "拼读示范词：作家"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Time detectives 考古；本单元阅读：Don Quixote（冒险剧本）；社会情感：数字素养。每个职业都需要知识，学习就是给未来投资。",
    "tip": "学习给未来投资",
    "en": "Every job is important.",
    "zh": "每个职业都重要。"
   },
   {
    "t": "🗣️ 开口说：说说长大想当什么",
    "kid": "问别人理想：What do you want to be? 回答：I want to be a pilot. 我长大想当飞行员。说原因：because I like planes. 说必须做的事：I have to study hard.",
    "tip": "want to be + 职业",
    "en": "What do you want to be? I want to be a pilot.",
    "zh": "你长大想当什么？我想当飞行员。"
   },
   {
    "t": "⚠️ 易错提醒：have to 和 must 说必须",
    "kid": "have to 是“不得不”，有外界要求：I have to get up early. must 是“必须”，说话人觉得必须：I must study hard. 第三人称：He has to work. He must go.",
    "tip": "have to 不得已，must 自己非要",
    "en": "I have to study hard.",
    "zh": "我必须努力学习。"
   },
   {
    "t": "🧠 词汇巧记：职业词尾巴",
    "kid": "很多职业以 -er 结尾：driver 司机、singer 歌手、waiter 服务员、photographer 摄影师；-or：actor 演员、doctor 医生；-ist：artist 画家、journalist 记者。形容词加 un- 变否定：friendly → unfriendly、kind → unkind。",
    "tip": "职业常带 -er / -or / -ist",
    "en": "My aunt is a photographer.",
    "zh": "我阿姨是一位摄影师。"
   },
   {
    "t": "✍️ 小挑战：谈谈你的理想",
    "kid": "用三句话说说你的理想：I want to be a ... because ... I have to ... 比如：I want to be a doctor because I like helping people. I have to study hard.",
    "en": "I want to be a doctor because I like helping people.",
    "zh": "我想当医生，因为我喜欢帮助别人。"
   }
  ],
  "pu3-u8": [
   {
    "t": "be going to 表计划",
    "kid": "We are going to visit a museum.（我们打算参观博物馆。）——\"打算做\"用 be going to，后面接动词原形。比 will 更强调\"已计划好\"。",
    "tip": "计划用 be going to",
    "en": "We are going to visit a museum.",
    "zh": "我们打算参观博物馆。"
   },
   {
    "t": "问路和指路",
    "kid": "Go straight.（直走。）Turn left.（左转。）Turn right.（右转。）It is on your left.（在你左边。）——指路就这几个词，够用了。",
    "tip": "指路三件套",
    "en": "Turn left at the corner.",
    "zh": "在拐角处左转。"
   },
   {
    "t": "方位大集合",
    "kid": "east（东）、west（西）、north（北）、south（南）——地图上\"上北下南左西右东\"，英语也一样用这四个词。",
    "tip": "东南西北四个方向",
    "en": "The park is to the north.",
    "zh": "公园在北边。"
   },
   {
    "t": "building / tower / corner",
    "kid": "building（大楼）、tower（塔）、corner（拐角）、block（街区）——城市建筑各有名字，看图说话就用它们。",
    "tip": "城市建筑词汇",
    "en": "The tower is very tall.",
    "zh": "塔很高。"
   },
   {
    "t": "拼读 ow / ou",
    "kid": "ow 和 ou 都可以读 /aʊ/（town、house、south）——\"奥\"的音两种拼法。先读 ow 再记 ou。",
    "tip": "ow/ou 读 /aʊ/",
    "en": "town",
    "zh": "拼读示范词：城镇"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Home, sweet home 城市与乡村；本单元阅读：The road to Hope（诗）；社会情感：社会责任。城市让生活更方便，也更需要人人爱护。",
    "tip": "爱护我们的城市",
    "en": "The city is beautiful.",
    "zh": "这座城市很美。"
   },
   {
    "t": "🗣️ 开口说：问路和指路",
    "kid": "在城里问路：Excuse me, where is the museum? 指路用：Go straight on. Turn left at the bank. Turn right at the post office. It is next to the hotel.",
    "tip": "直走、左转、右转",
    "en": "Where is the museum? Go straight on.",
    "zh": "博物馆在哪里？一直往前走。"
   },
   {
    "t": "⚠️ 易错提醒：be going to 表计划",
    "kid": "打算做某事用 be going to + 动词原形：We are going to visit a museum. He is going to buy stamps. 别漏了 be。",
    "tip": "打算做，be going to 别漏 be",
    "en": "We are going to visit a museum.",
    "zh": "我们打算去参观博物馆。"
   },
   {
    "t": "🧠 词汇巧记：方向和地点",
    "kid": "north 北、south 南、east 东、west 西；left 左、right 右、straight on 直走。地点：bank 银行、theatre 剧院、museum 博物馆、university 大学、restaurant 餐馆、hotel 旅馆、airport 机场、post office 邮局、chemist's 药店、stamp 邮票。",
    "tip": "上北下南，左西右东",
    "en": "The bank is next to the post office.",
    "zh": "银行在邮局旁边。"
   },
   {
    "t": "✍️ 小挑战：规划一次城市短假",
    "kid": "说说你的城市短假计划：We are going to visit ... We are going there by ... We are going to see ... 三句话把计划说清楚。",
    "en": "We are going to visit the museum by bus.",
    "zh": "我们打算坐公交车去参观博物馆。"
   }
  ],
  "pu3-u9": [
   {
    "t": "before / after / when 从句",
    "kid": "Before we travel, we pack a suitcase.（旅行前，我们收拾行李。）When we arrive, we visit the beach.（到达后，我们去海边。）——三个小词把事情的先后说清楚。",
    "tip": "before 先，after 后，when 当时",
    "en": "Before we travel, we pack a bag.",
    "zh": "旅行前我们收拾包。"
   },
   {
    "t": "travel / trip / journey 的区别",
    "kid": "travel 是\"旅行\"这个活动，trip 是\"一次出行\"，journey 是\"一段旅程\"。I love travel.（我爱旅行。）We had a long trip.（我们有一次长途旅行。）",
    "tip": "travel 活动，trip 一次",
    "en": "We are on a trip.",
    "zh": "我们在旅行中。"
   },
   {
    "t": "It takes + 时间 + to do",
    "kid": "It takes two hours to get there.（到那里要花两小时。）——take 在这里是\"花费时间\"，句型是 It takes...to do。",
    "tip": "花时间用 It takes",
    "en": "It takes two hours to get there.",
    "zh": "到那里要两小时。"
   },
   {
    "t": "旅行准备词汇",
    "kid": "ticket（票）、suitcase（行李箱）、passport（护照）、photo（照片）——出国旅行四件套。没有 passport 可出不了国！",
    "tip": "旅行四件套",
    "en": "I pack my suitcase.",
    "zh": "我收拾行李箱。"
   },
   {
    "t": "拼读 a-e 和 -ay 复习",
    "kid": "plane、game 的 a-e 和 day、play 的 -ay 都读 /eɪ/。旅行词汇里这两种拼法最常见。",
    "tip": "a-e / -ay 都读 /eɪ/",
    "en": "plane",
    "zh": "拼读示范词：飞机"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：North, south, east and west 徒步带什么；本单元阅读：The story of Popocatepetl and Iztaccihuatl（传说）；社会情感：情绪发展。旅行会累，但看到新世界的那一刻都值了。",
    "tip": "旅行开阔眼界",
    "en": "I want to travel the world.",
    "zh": "我想环游世界。"
   },
   {
    "t": "🗣️ 开口说：说说旅行准备",
    "kid": "出发前收拾行李：I pack my suitcase. I take my pyjamas and trainers. 说旅行感受：The view is excellent! It is a lovely tent.",
    "tip": "行李里有什么，一样一样说",
    "en": "I pack my suitcase and my pyjamas.",
    "zh": "我收拾行李箱，带上睡衣。"
   },
   {
    "t": "⚠️ 易错提醒：before / after / when 从句",
    "kid": "before 在……之前，after 在……之后，when 当……时候。Before we travel, we pack a bag. After we arrive, we go to the hotel. When I was little, I went to the beach.",
    "tip": "Before 前，after 后，when 当",
    "en": "Before we travel, we pack a bag.",
    "zh": "旅行前，我们收拾行李。"
   },
   {
    "t": "🧠 词汇巧记：旅行带什么",
    "kid": "suitcase 行李箱、tent 帐篷、pyjamas 睡衣、sandcastle 沙堡、trainers 运动鞋、pack 打包、tour 观光、view 风景。形容词：lucky 幸运的、noisy 吵闹的、huge 巨大的、horrible 可怕的、excellent 极好的、special 特别的、strange 奇怪的。",
    "tip": "行李、帐篷、运动鞋，出门三件套",
    "en": "We pack our tent and go on a tour.",
    "zh": "我们打包帐篷去观光。"
   },
   {
    "t": "✍️ 小挑战：说说你上次的旅行",
    "kid": "用 Before / When / After 说三句上次旅行的经历：Before we went, we packed ... When we got there, ... After the trip, I felt ...",
    "en": "When we got there, I saw a huge tent.",
    "zh": "我们到那里时，我看见了一顶巨大的帐篷。"
   }
  ],
  "pu3-r1": [
   {
    "t": "复习卡：本阶段句型回顾",
    "kid": "前三单元：疑问词（how/what/when/where/which/who/why）、could（过去会）、定语从句（where/who/which）、as...as（一样）。",
    "tip": "把句型串起来",
    "en": "Where do you live? I could swim when I was four.",
    "zh": "你住在哪里？我四岁就会游泳。"
   },
   {
    "t": "复习卡：易错点提醒",
    "kid": "常见错误：① 疑问词选错（人用 who、物用 what）；② could 后面的动词加了 s；③ as...as 中间用了比较级。",
    "tip": "错过的不再错",
    "en": "This is the fruit which is sweet. I am as tall as you.",
    "zh": "这就是那个甜的水果。我和你一样高。"
   },
   {
    "t": "复习卡：开口练一练",
    "kid": "用五个词造句：Where、could、which、as、when。每个词说一句完整的话。",
    "tip": "说出来才是会了",
    "en": "When I was young, I could sing.",
    "zh": "我小时候会唱歌。"
   },
   {
    "t": "🔤 拼读复盘：c 的两种读法、kn 和数字",
    "kid": "c 在 a、o、u 前读 /k/：cake、cold、cup；在 e、i、y 前读 /s/：rice、city、cinema。kn 里 k 不发音：knee、know、knife。数字 one 到 ten 要读得又快又准。",
    "tip": "c 在 e/i 前读 /s/",
    "en": "I have a cup of rice and a cake.",
    "zh": "我有一杯米和一块蛋糕。"
   },
   {
    "t": "🧠 自测小清单：1-3 单元",
    "kid": "① 用 could 说一件小时候会做的事；② 用 who / which / where 各造一个短句；③ 用 as … as 比一比；④ 用 want / need + to do 说两句需要做的事。",
    "tip": "四关自测，过了才算会",
    "en": "I could read when I was four.",
    "zh": "我四岁时就会读书了。"
   }
  ],
  "pu3-r2": [
   {
    "t": "复习卡：本阶段句型回顾",
    "kid": "第四到六单元：副词（well/badly/quickly）、be made of（材料）、should（建议）、Shall we...?（提议）。",
    "tip": "把句型串起来",
    "en": "He runs quickly. The ring is made of gold.",
    "zh": "他跑得快。戒指是金子做的。"
   },
   {
    "t": "复习卡：易错点提醒",
    "kid": "常见错误：① 形容词和副词混用（quick 是形容词，quickly 是副词）；② be made of 漏了 be；③ should 后面的动词加了 ing。",
    "tip": "错过的不再错",
    "en": "You should listen well. Shall we sing a song?",
    "zh": "你应该好好听。我们唱首歌好吗？"
   },
   {
    "t": "复习卡：开口练一练",
    "kid": "用五个词造句：quickly、should、made、Shall、well。每个词说一句完整的话。",
    "tip": "说出来才是会了",
    "en": "You should sing well on the stage.",
    "zh": "你应该在台上唱得好。"
   },
   {
    "t": "🔤 拼读复盘：l / ll / le 和 igh / i-e",
    "kid": "l 在词首舌头顶上齿龈：lion、leg；ll 双写也只读一个 /l/：hill、bell；-le 在词尾成音节：apple、table。igh 读 /aɪ/：light、night。",
    "tip": "ll 只读一个 l",
    "en": "I can see the light on the hill.",
    "zh": "我能看见山丘上的光。"
   },
   {
    "t": "🧠 自测小清单：4-6 单元",
    "kid": "① 用副词说两件事做得好不好；② 用 faster / better 比一比；③ 用 be made of 说两样东西的材料；④ 用 should / shouldn't 给同学两条建议。",
    "tip": "四关自测，过了才算会",
    "en": "The ring is made of gold and the cup is made of glass.",
    "zh": "这枚戒指是用金子做的，这个杯子是用玻璃做的。"
   }
  ],
  "pu3-r3": [
   {
    "t": "复习卡：本阶段句型回顾",
    "kid": "第七到九单元：have to/must（必须）、because（原因）、be going to（计划）、before/after/when（时间顺序）。",
    "tip": "把句型串起来",
    "en": "I have to study because the test is coming.",
    "zh": "我必须学习，因为考试要来了。"
   },
   {
    "t": "复习卡：易错点提醒",
    "kid": "常见错误：① be going to 后面漏了动词原形；② because 前后时态不一致；③ before/after 位置放反。",
    "tip": "错过的不再错",
    "en": "Before we travel, we are going to pack.",
    "zh": "旅行前我们打算收拾行李。"
   },
   {
    "t": "复习卡：开口练一练",
    "kid": "用五个词造句：going、because、before、must、after。每个词说一句完整的话。",
    "tip": "说出来才是会了",
    "en": "After the test, I am going to travel.",
    "zh": "考试后我打算去旅行。"
   },
   {
    "t": "🔤 拼读复盘：-er / -ar 和 ow / ou",
    "kid": "-er 在词尾读 /ə/：teacher、driver、singer；-ar 读 /ə/ 或 /ɑː/：dollar、garden、car。ow / ou 常读 /aʊ/：town、house、mountain；ow 也读 /əʊ/：snow、show。",
    "tip": "ow 可能读“奥”，也可能读“欧”",
    "en": "The teacher drives to town.",
    "zh": "那位老师开车去镇上。"
   },
   {
    "t": "🧠 自测小清单：7-9 单元",
    "kid": "① 用 have to / must 说两条规矩；② 用 be going to 说一个计划；③ 用 before / after / when 说一个句子；④ 用五个词做一次问路对话。",
    "tip": "四关自测，过了才算会",
    "en": "Before we go to the museum, we have to pack our bags.",
    "zh": "去博物馆之前，我们得收拾好书包。"
   }
  ]
 },
 "pu4": {
  "pu4-u0": [
   {
    "t": "📐 语法：开学复习 Level 3 的四大金刚",
    "kid": "欢迎回到 Power Up 4！先用四句话热热身：① I'm Lily and I'm ten.（介绍自己）② I've got a twin brother.（have got 说拥有）③ I like playing football.（like + 动词-ing）④ Last year we went to the beach.（一般过去时）",
    "tip": "介绍、拥有、喜好、过去",
    "en": "I have got a twin brother.",
    "zh": "我有一个双胞胎兄弟。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：主角人名 · 人物描写。本单元要会读会认的 8 个词：welcome 欢迎、friend 朋友、boy 男孩、girl 女孩、name 名字、happy 开心的、twin 双胞胎、family 家。",
    "tip": "会读、会认、会说",
    "en": "welcome",
    "zh": "欢迎"
   },
   {
    "t": "🗣️ 开口说：欢迎新同学",
    "kid": "新学期见到新同学，可以大方地说：Welcome to our class! I am happy to meet you. What's your name? 再介绍自己：I am ten years old. I have got a sister.",
    "tip": "Welcome 欢迎，happy 开心",
    "en": "Welcome to our class! I am happy to meet you.",
    "zh": "欢迎来到我们班！很高兴认识你。"
   },
   {
    "t": "⚠️ 易错提醒：have got 和 am 别混",
    "kid": "说“有什么东西”用 have got：I have got a friend. 说“自己是什么样”用 am：I am happy. 不能说 I am got a friend，也不能说 I have happy。",
    "tip": "东西用 have got，样子用 am",
    "en": "I have got a friend. I am happy.",
    "zh": "我有一个朋友。我很开心。"
   },
   {
    "t": "🧠 词汇巧记：friend 和 welcome",
    "kid": "friend 朋友：ie 两个字母手拉手，同根词 friendly 友好的。welcome = well 好 + come 来——“来得真好”就是欢迎。",
    "tip": "ie 手拉手，well + come 是欢迎",
    "en": "This is my friend. She is friendly.",
    "zh": "这是我的朋友。她很友好。"
   },
   {
    "t": "✍️ 小挑战：开学四句话",
    "kid": "用四句话做一次自我介绍：名字、年龄、家人、爱好。比如：I am Lily. I am ten. I have got a brother. I like drawing. 说完问问同学：What about you?",
    "tip": "名字、年龄、家人、爱好",
    "en": "I am happy to be in this class.",
    "zh": "我很高兴来到这个班。"
   }
  ],
  "pu4-u1": [
   {
    "t": "📐 语法：might / may 表推测",
    "kid": "猜一件拿不准的事用 might 或 may：It might be hot.（可能很热。）You may need boots.（你可能要穿靴子。）might 比 may 更没把握。它们后面直接跟动词原形——不加 to，也不加 s。",
    "tip": "拿不准，就用 might / may",
    "en": "It might be hot.",
    "zh": "天气可能很热。"
   },
   {
    "t": "📐 语法：不定代词 everywhere / someone / everything",
    "kid": "every- 是“每个”、some- 是“某个”、any- 是“任何”、no- 是“没有”。说人用 -one / -body：everyone / someone / anyone / no one；说物用 -thing：everything / something / anything / nothing；说地方用 -where：everywhere / somewhere / anywhere / nowhere。它们都当“一个”用，后面跟单数动词：Everyone is here.",
    "tip": "-one 说人，-thing 说物，-where 说地方",
    "en": "Everyone is here, and everything is ready.",
    "zh": "大家都到了，一切都准备好了。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：月份与序数词 · 旅程。本单元要会读会认的 22 个词：January 一月、February 二月、March 三月、April 四月、May 五月、June 六月、July 七月、August 八月、September 九月、October 十月、November 十一月、December 十二月、ambulance 救护车、bicycle 单车，自行车、motorway 高速公路、passenger 乘客，旅客、platform 平台、railway <英>铁路，铁道、taxi 出租车、traffic 交通、lorry 卡车，货运汽车、journey 旅途。",
    "tip": "会读、会认、会说",
    "en": "January",
    "zh": "一月"
   },
   {
    "t": "🔤 拼读：月份词的重音",
    "kid": "月份词的读法要抓重音：Ja-nu-a-ry、Feb-ru-a-ry 四个音节，重音常落在最前面；No-vem-ber、De-cem-ber 的重音在中间的 vem 和 cem。边读边拍手，把重音那一拍拍得响一点。",
    "tip": "月份先分音节，重音拍重",
    "en": "February is the second month of the year.",
    "zh": "二月是一年里的第二个月。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：What's the climate like? 气候与气候带 · The Arabian Desert；本单元阅读：The lion of the Seas（儿童百科条目）；社会情感：文化意识；考试对接：A2 Reading and Writing。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "What is the climate like in the desert?",
    "zh": "沙漠里的气候是怎么样的？"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Plan a trip with a friend。考试对接：A2 Reading and Writing。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Plan a trip with a friend.",
    "zh": "和朋友一起计划一次旅行。"
   },
   {
    "t": "🗣️ 开口说：在车站问路",
    "kid": "在车站可以问：Which platform does the train leave from?（火车从几号站台发车？）在路上说：We are passengers on the train. 看交通：There is a lot of traffic on the motorway. 坐出租车：Let's take a taxi to the station.",
    "tip": "问站台、说乘客、看交通",
    "en": "Which platform does the train leave from?",
    "zh": "这趟火车从几号站台发车？"
   },
   {
    "t": "⚠️ 易错提醒：might / may 后面跟原形",
    "kid": "might 和 may 是情态动词，后面永远跟动词原形：It might rain this afternoon.（不能说 It might rains 或 It might to rain。）表示“可能”还可以把 maybe 放句首：Maybe it will rain.",
    "tip": "情态动词一出手，动词原形不乱走",
    "en": "It may rain this afternoon.",
    "zh": "今天下午可能会下雨。"
   },
   {
    "t": "🧠 词汇巧记：月份和车站词",
    "kid": "九到十二月都带着 -ber 的小尾巴：Septem-ber、Octo-ber、Novem-ber、Decem-ber。出行词一起记：platform 站台、railway 铁路、passenger 乘客、ticket 车票、traffic 交通、motorway 高速公路、journey 旅途。",
    "tip": "九到十二月，都带 -ber 尾巴",
    "en": "The passengers are waiting on the platform.",
    "zh": "乘客们正在站台上等车。"
   },
   {
    "t": "✍️ 小挑战：猜猜下个月的旅行",
    "kid": "用 might / may 猜一猜下个月的旅行：We might go to ... by ... We may stay for three days. 再用一句 everyone 或 somewhere 说说大家的期待。",
    "tip": "might 猜一猜，everywhere 说一说",
    "en": "We might go to the sea by train next month.",
    "zh": "下个月我们可能坐火车去海边。"
   }
  ],
  "pu4-u2": [
   {
    "t": "📐 语法：一般过去时复习 + ago",
    "kid": "说过去发生的事用过去式：规则动词加 -ed（walk → walked），不规则要记牢（go → went、see → saw、get → got）。说“多久以前”把 ago 放在时间的后面：We got here three days ago.（我们三天前到达这里。）",
    "tip": "多久以前：时间 + ago",
    "en": "We got here three days ago.",
    "zh": "我们三天前到了这里。"
   },
   {
    "t": "📐 语法：too 和 enough",
    "kid": "too 是“太……”（过头了）：There is too much pollution.（污染太严重了。）enough 是“足够”：There is not enough ice.（冰不够。）too 放在形容词或 much / many 前面；enough 放在名词前面、形容词后面：old enough.",
    "tip": "too 太多，enough 足够",
    "en": "There is too much pollution.",
    "zh": "污染太严重了。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：自然界 · 动物。本单元要会读会认的 21 个词：stone 石头、cave 山洞、desert 沙漠、environment 环境、fire 火、hill 小山、land 陆地、ocean 海洋、stream 小河，小溪、woods 树林，森林、beetle 甲虫、butterfly 蝴蝶、camel 骆驼、creature 生物，动物、dinosaur 恐龙、eagle 老鹰、extinct 灭绝的、octopus 章鱼、swan 天鹅、tortoise 龟，龟、whale 鲸鱼。",
    "tip": "会读、会认、会说",
    "en": "stone",
    "zh": "石头"
   },
   {
    "t": "🔤 拼读：silent e 不发音的 e",
    "kid": "不发音的 e 是“魔法 e”：它自己不出声，却让前面的元音读长音——hop 变成 hope，cut 变成 cute，plan 变成 plane。词尾遇到 e 别急着念它，先看它有没有把前面的音拉长。",
    "tip": "魔法 e：不发音，变长音",
    "en": "The whale is a giant creature of the sea.",
    "zh": "鲸鱼是大海里的巨大生物。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Save our world 濒危动物 · Animals in Australia；本单元阅读：When Dad lost his glasses（诗歌）；社会情感：系统思维 · 欣赏相互依存；考试对接：A2 Listening。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "We must save the whales and other endangered animals.",
    "zh": "我们必须拯救鲸鱼和其他濒危动物。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Make an explorer's expedition diary。考试对接：A2 Listening。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Make an explorer's expedition diary.",
    "zh": "写一篇探险家的探险日记。"
   },
   {
    "t": "🗣️ 开口说：猜猜这种动物",
    "kid": "描述一种动物让同学猜：It was extinct. It was huge. It had a long tail. 如果是现在的动物：It lives in the sea. It is the biggest animal. 看看同学能不能猜中！",
    "tip": "先说样子，再让人猜",
    "en": "It is extinct. It was bigger than a house. What is it?",
    "zh": "它已经灭绝了。它比房子还大。它是什么？"
   },
   {
    "t": "⚠️ 易错提醒：too much 和 too many",
    "kid": "too much 加不可数名词：too much pollution、too much water；too many 加可数名词复数：too many cars、too many people。别写成 too many pollution。",
    "tip": "too much 不可数，too many 可数",
    "en": "There are too many cars in the city.",
    "zh": "城里的汽车太多了。"
   },
   {
    "t": "🧠 词汇巧记：自然环境词串一串",
    "kid": "环境词：environment 环境、desert 沙漠（只有一个 s）、cave 山洞、stone 石头、hill 小山、stream 小溪、ocean 海洋、woods 树林。动物词：camel 骆驼、eagle 老鹰、swan 天鹅、whale 鲸、octopus 章鱼、beetle 甲虫、butterfly 蝴蝶。",
    "tip": "山石海林，鸟兽虫鱼",
    "en": "Camels can walk a long way in the desert.",
    "zh": "骆驼能在沙漠里走很远。"
   },
   {
    "t": "✍️ 小挑战：环保宣言",
    "kid": "用 ago、too、enough 各说一句关于地球的话：There is too much rubbish. There is not enough clean water. We must save the earth. 大声读给家人听。",
    "tip": "三个词，三句宣言",
    "en": "There is not enough clean water, so we must save it.",
    "zh": "干净的水不够，所以我们必须节约用水。"
   }
  ],
  "pu4-u3": [
   {
    "t": "📐 语法：现在完成时表经历",
    "kid": "问“你有没有做过某事”用 Have you ever + 过去分词：Have you ever won a competition?（你赢过比赛吗？）回答 Yes, I have. 或 No, I never have. 它说的是“到现在为止的经历”，不问什么时候做的。",
    "tip": "Have you ever …? 问经历",
    "en": "Have you ever won a competition?",
    "zh": "你赢过比赛吗？"
   },
   {
    "t": "📐 语法：现在完成时 + just / already / yet",
    "kid": "刚做完用 just：We have just finished. 已经做完用 already：I have already taken more than a hundred photos.（我已经拍了一百多张照片了。）还没做完用 yet，放在句尾：I have not seen the pyramids yet. yet 只用在否定句和疑问句里。",
    "tip": "just 刚，already 已，yet 还没",
    "en": "I have already taken more than a hundred photos.",
    "zh": "我已经拍了一百多张照片了。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：比赛 · 音乐与节日。本单元要会读会认的 23 个词：team 团队、score 得分，比分、match 比赛，竞赛、prize 奖品，奖项、volleyball 排球运动、stadium 体育场，运动场、puzzle 拼图、quiz 问答比赛，智力竞赛、chess 国际象棋，西洋棋、race 比赛、winner 获胜者、concert 音乐会、drum 鼓、festival 节日、flag 旗帜、instruments 仪器，仪表、musician 音乐家，乐师，作曲家、pop 流行音乐的、rock 岩石、stage 舞台、tune 曲调，曲子、violin 小提琴、whistle 哨子。",
    "tip": "会读、会认、会说",
    "en": "team",
    "zh": "团队"
   },
   {
    "t": "🔤 拼读：b 和 v 的辨音",
    "kid": "b 和 v 都要动嘴唇，区别在这：b 双唇先闭紧“啵”一声再放开（ball、book、board）；v 用上牙轻咬下唇，让气从缝里震出来（violin、very、five）。摸着喉咙，两个音都会震，看镜子盯住嘴唇最清楚。",
    "tip": "b 闭唇爆，v 咬唇震",
    "en": "The violin is a very popular instrument.",
    "zh": "小提琴是一种很受欢迎的乐器。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Making music history 乐器的历史 · Brazilian carnival music；本单元阅读：The local football hero（真实故事）；社会情感：创意思维；考试对接：A2 Listening。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Carnival music makes everyone want to dance.",
    "zh": "狂欢节的音乐让每个人都想跳舞。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Have a quiz party。考试对接：A2 Listening。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Have a quiz party.",
    "zh": "办一场问答派对。"
   },
   {
    "t": "🗣️ 开口说：比赛和演出",
    "kid": "看完比赛说：Our team won the match and we got a prize!（我们队赢了比赛，还得了奖品！）看比分：The score is three to two. 看演出：The musician plays the violin on the stage. 在节日里：There are many flags at the festival.",
    "tip": "比赛说 score，演出去 stage",
    "en": "Our team won the match and we got a prize!",
    "zh": "我们队赢了比赛，还得了一个奖品！"
   },
   {
    "t": "⚠️ 易错提醒：ever 和 never 放中间",
    "kid": "ever 放在 Have 和过去分词中间：Have you ever won a race? never 也放中间：I have never won a race. never 本身就是“从不”，前面别再加 don't。",
    "tip": "have + ever / never + 过去分词",
    "en": "I have never been to a big concert.",
    "zh": "我从没去过大型音乐会。"
   },
   {
    "t": "🧠 词汇巧记：节日和乐器",
    "kid": "乐器词：drum 鼓、violin 小提琴、guitar 吉他、piano 钢琴；演出词：concert 音乐会、stage 舞台、festival 节日、flag 旗帜、prize 奖品、winner 获胜者、musician 音乐家。",
    "tip": "鼓、琴、舞台、音乐会",
    "en": "The winner is playing the drum on the stage.",
    "zh": "获胜者正在舞台上打鼓。"
   },
   {
    "t": "✍️ 小挑战：采访三连问",
    "kid": "用 Have you ever …? 问同学三个问题（won a prize / played chess / seen a concert），他把答案告诉你后，再用 already 或 never 转述一句。",
    "tip": "三问一答，再转述",
    "en": "Have you ever played chess? Yes, I have. I have already won a game.",
    "zh": "你下过国际象棋吗？下过。我已经赢过一局了。"
   }
  ],
  "pu4-r1": [
   {
    "t": "🎯 复习聚焦：推测、不定代词、过去与完成时",
    "kid": "前三单元的核心：猜事情用 might / may + 动词原形；everyone / everything / everywhere 各管“人、物、地方”；多久以前用“时间 + ago”；已经做完用 have / has + 过去分词。",
    "tip": "推测、不定代词、ago、完成时",
    "en": "Everyone has already finished the quiz.",
    "zh": "大家都已经做完测试了。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：English 英语、math 数学、science 科学、homework 作业、subject 学科、hour 小时、minute 分钟、quarter 一刻钟、whale 鲸鱼、dolphin 海豚、shark 鲨鱼、octopus 章鱼、sea 大海、island 岛。",
    "tip": "会读、会认、会说",
    "en": "English",
    "zh": "英语"
   },
   {
    "t": "🔤 拼读复习：月份重音、silent e、b / v",
    "kid": "月份词先拍手分音节再读（Ja-nu-a-ry、Sep-tem-ber）；silent e 让前面的元音读长音（whale、stone、cave）；b 闭唇“啵”，v 咬下唇震（berry / very）。",
    "tip": "读准月份、长音、b 与 v",
    "en": "A whale lives in the ocean near the island.",
    "zh": "一条鲸鱼住在海岛附近的海洋里。"
   },
   {
    "t": "⚠️ 易错提醒：三个最容易错的地方",
    "kid": "① too much 加不可数名词，too many 加可数名词复数；② Have you ever 后面跟过去分词：Have you ever seen a whale? ③ 不定代词都当单数：Everyone is here.（不是 Everyone are here.）",
    "tip": "too much / too many、过去分词、单数动词",
    "en": "Have you ever seen a whale? Everyone is here.",
    "zh": "你见过鲸鱼吗？大家都到齐了。"
   },
   {
    "t": "🧠 综合小测：五件事说给家长听",
    "kid": "① 用 might 猜明天天气；② 用 everywhere 说一句话；③ 用 ago 说一件三天前的事；④ 用 too / enough 说一句话；⑤ 用 Have you ever 问一个问题。全部说出来，前三单元才算真的会。",
    "tip": "五句话，前三单元过关",
    "en": "Our team might win the match, and everyone is excited.",
    "zh": "我们队可能会赢下比赛，大家都很兴奋。"
   }
  ],
  "pu4-u4": [
   {
    "t": "📐 语法：过去进行时",
    "kid": "说过去某一刻正在做的事，用 was / were + 动词-ing：I was looking for my ticket when it started to rain. 一段长动作做背景（进行时），突然发生的事用一般过去时；两个动作同时进行用 while：While we were getting on the bus, I was looking for my ticket.",
    "tip": "那一刻正在做：was / were + -ing",
    "en": "We were waiting at the bus stop when it started to rain.",
    "zh": "我们正在公交站等车，天突然下起雨来。"
   },
   {
    "t": "📐 语法：现在完成时 + since / for",
    "kid": "说“从过去一直持续到现在”，用现在完成时。since 后面跟“起点”：I have worked here since I was a teenager. for 后面跟“时长”：I have worked here for twenty years. 一个说“从什么时候起”，一个说“多久了”。",
    "tip": "since 跟起点，for 跟时长",
    "en": "I have worked in this shop since I was a teenager.",
    "zh": "我从十几岁起就在这家店工作了。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：提供/承诺/请求的动词 · 报时。本单元要会读会认的 12 个词：fetch 拿来，找来、tidy 整洁的，有条理的、repair 修理，修补、send 邮寄，发送、look after 照顾，照料、make sure 确保，设法保证、meet 遇见、prepare 准备、five past three 三点零五分、ten past three 三点十分、quarter past three 三点一刻、quarter to three 差一刻三点。",
    "tip": "会读、会认、会说",
    "en": "fetch",
    "zh": "拿来，找来"
   },
   {
    "t": "🔤 拼读：ee 的多种拼法",
    "kid": "发 /iː/ 的不只 ee：ee（meet、tree、week）、ea（tea、read）、e-e（these、Chinese）、ie（field、piece）、y（city、sunny）。ee 最老实——两个 e 手拉手，稳稳读长音。",
    "tip": "/iː/ 写法多：ee、ea、e-e、ie、y",
    "en": "Three weeks ago we had a meeting in the street.",
    "zh": "三周前我们在街上开了一次会。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Time zones 时区 · New Year celebrations around the world；本单元阅读：The legend of Mother Mountain（传说）；社会情感：数字素养 · 欣赏相互依存；考试对接：A2 Listening。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "New Year is celebrated around the world with fireworks.",
    "zh": "世界各地都会放烟花庆祝新年。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a chain story。考试对接：A2 Listening。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Write a chain story.",
    "zh": "写一个接力故事。"
   },
   {
    "t": "🗣️ 开口说：现在几点了",
    "kid": "整点说 three o'clock；过五分说 five past three；过一刻说 quarter past three；差一刻说 quarter to three。问时间用 What time is it? 约时间用 at：The meeting starts at quarter past three.",
    "tip": "past 过，to 差",
    "en": "What time is it? It is five past three.",
    "zh": "现在几点了？三点零五分。"
   },
   {
    "t": "⚠️ 易错提醒：when 配一般过去时",
    "kid": "过去进行时 + when + 一般过去时：I was tidying my room when he called.（他打电话来时，我正在整理房间。）两个动作同时进行才用 while + 过去进行时。",
    "tip": "when 接一个小动作，while 接两段长动作",
    "en": "I was tidying my room when he called.",
    "zh": "他打电话来时，我正在整理房间。"
   },
   {
    "t": "🧠 词汇巧记：家务动词串一串",
    "kid": "fetch 去拿来、send 寄送、repair 修理、prepare 准备、tidy 整理、look after 照顾、make sure 确认、meet 见面。短短几个词，都是帮家里干活的好帮手。",
    "tip": "拿、寄、修、备、整、照顾",
    "en": "I look after my little brother and tidy my room.",
    "zh": "我照顾我的小弟弟，还整理我的房间。"
   },
   {
    "t": "✍️ 小挑战：昨天这个时刻",
    "kid": "选三个时刻，用过去进行时说昨天那时你正在做什么：At seven o'clock I was having breakfast. At eight o'clock I was ... 再挑一件事，用 when 加上一个突然发生的小插曲。",
    "tip": "三个时刻，三句进行时",
    "en": "I was having breakfast at seven o'clock.",
    "zh": "七点时我正在吃早饭。"
   }
  ],
  "pu4-u5": [
   {
    "t": "📐 语法：will / won't",
    "kid": "说将来会发生的事用 will + 动词原形：It will snow tonight.（今晚会下雪。）否定用 won't = will not：We will not go outside today. 提问把 will 放句首：Will it be cold tomorrow? Yes, it will.",
    "tip": "will 说将来，won't 说不会",
    "en": "We will not go outside today.",
    "zh": "我们今天不出去。"
   },
   {
    "t": "📐 语法：连词 so 和 because",
    "kid": "because 后面说原因：We did not go skiing because it was foggy.（因为起雾，我们没去滑雪。）so 后面说结果：It was foggy, so we did not go skiing.（起雾了，所以我们没去滑雪。）同一件事换个顺序说，because 和 so 正好掉个头。",
    "tip": "because 说原因，so 说结果",
    "en": "We did not go skiing because it was foggy.",
    "zh": "因为下雾，我们没有去滑雪。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：季节与天气 · 冬季。本单元要会读会认的 19 个词：spring 春天、summer 夏天、autumn 秋天、winter 冬季，从冬至点到春分点的期间、fog 雾、foggy 有雾的，雾气茫茫的、ice 冰、storm 暴风雨、stormy 有暴风雨的，风暴的、warm 温暖、glove 手套、pocket 衣袋，口袋、pond 池塘、skiing 滑雪运动，滑水运动、sledge 雪橇、snowball 雪球、snowboard 滑雪板，滑雪单板、snowboarding 单板滑雪，滑板滑雪、snowman 雪人。",
    "tip": "会读、会认、会说",
    "en": "spring",
    "zh": "春天"
   },
   {
    "t": "🔤 拼读：-er / -ar / -or 结尾复习",
    "kid": "词尾的 -er / -ar / -or 不读重音，弱弱地读 /ə/：weather 天气、winter 冬天、teacher 老师、doctor 医生。它们多半表示“人”或“东西”：teach + er 教的人就是老师。",
    "tip": "词尾 -er / -or 读轻音",
    "en": "The weather is cold in winter.",
    "zh": "冬天天气很冷。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Spring, summer, autumn, winter 四季成因 · Climate in Argentina；本单元阅读：Tomás and the snowman（真实故事）；社会情感：创意思维；考试对接：A2 Speaking。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "In Argentina the summer is in December.",
    "zh": "在阿根廷，夏天是在十二月。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Prepare a TV weather report。考试对接：A2 Speaking。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Prepare a TV weather report.",
    "zh": "准备一期电视天气预报。"
   },
   {
    "t": "🗣️ 开口说：小小天气预报员",
    "kid": "站在电视前当一回天气主播：Tomorrow it will be sunny and warm. You won't need a coat. It will be cold at night, so put on your gloves! 记得用上 will / won't 和 so。",
    "tip": "明天 will do，不会 won't do",
    "en": "It will snow tomorrow, so put on your gloves.",
    "zh": "明天会下雪，所以戴上你的手套。"
   },
   {
    "t": "⚠️ 易错提醒：will 后面的动词不变形",
    "kid": "will / won't 后面永远跟动词原形：It will rain. It won't snow.（不能说 It will rains，也不能说 It won't snows。）",
    "tip": "will 后面，动词原形",
    "en": "It will be sunny and warm tomorrow.",
    "zh": "明天会是晴天，很暖和。"
   },
   {
    "t": "🧠 词汇巧记：四季和冬天的宝贝",
    "kid": "四季：spring 春、summer 夏、autumn 秋、winter 冬。天冷要穿：glove 手套、coat 大衣、scarf 围巾、sweater 毛衣。下雪能玩：snowball 雪球、snowman 雪人、sledge 雪橇、skiing 滑雪、snowboarding 单板滑雪。",
    "tip": "春夏秋冬，雪球雪人雪橇",
    "en": "In winter we make a snowman and ride a sledge.",
    "zh": "冬天我们堆雪人、坐雪橇。"
   },
   {
    "t": "✍️ 小挑战：下雪天的计划",
    "kid": "用 will / won't 说说下雪天你打算做什么：We will ride a sledge and throw snowballs. We won't stay inside all day. 再用 so 或 because 说一个理由。",
    "tip": "will 计划，won't 拒绝",
    "en": "We will ride a sledge and throw snowballs.",
    "zh": "我们将坐雪橇、扔雪球。"
   }
  ],
  "pu4-u6": [
   {
    "t": "📐 语法：反义疑问句",
    "kid": "反义疑问句：前面肯定，后面就否定；前面否定，后面就肯定。You are a mechanic, aren't you?（你是机械师，对吧？）You cannot fix robots, can you?（你修不好机器人，对吧？）回答按事实来：是就用 Yes，不是就用 No。",
    "tip": "前肯后否，前否后肯",
    "en": "You are a mechanic, aren't you?",
    "zh": "你是机械师，对吧？"
   },
   {
    "t": "📐 语法：短问句",
    "kid": "别人说了一件事，你想表达“真的吗？……吗？”，就重复他的助动词：I have got a problem. — Have you?（你也有吗？）I cannot find my mobile phone. — Can't you?（你找不到吗？）She likes tea. — Does she? 又短又自然。",
    "tip": "重复助动词，就是短问句",
    "en": "I have got a problem. Have you?",
    "zh": "我遇到麻烦了。你也有吗？"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：职业 · 职场。本单元要会读会认的 17 个词：engineer 工程师，设计师、manager 经理、businessman 商人，生意人、businesswoman 女商人，女实业家，女企业家、mechanic 机械工，机修工、police officer 警察，警官，警员、firefighter 消防队员、pilot 飞行员、uniform 制服，校服、factory 工厂，制造厂、fire engine 消防车，救火车、fire station 消防站，消防局。、office 办公室、meeting 会议，集会、news 新闻、newspaper 报纸，报、police station 警察局，派出所，公安局。",
    "tip": "会读、会认、会说",
    "en": "engineer",
    "zh": "工程师，设计师"
   },
   {
    "t": "🔤 拼读：复合名词的重音",
    "kid": "复合名词的重音一般落在第一个词上：FIRE station、POLICE officer、BUSINESSman、NEWSpaper——前重后轻，后面的词读得轻一些。读的时候先重拍第一个词。",
    "tip": "复合名词，前重后轻",
    "en": "My uncle works at a fire station.",
    "zh": "我叔叔在消防站工作。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Inventions and robotics 发明与机器人 · South Korean inventions；本单元阅读：Buddie has fun（科幻故事）；社会情感：情感发展 · 数字素养；考试对接：A2 Reading and Writing。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Robots can help people do dangerous jobs.",
    "zh": "机器人可以帮人们做危险的工作。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Prepare for a job interview。考试对接：A2 Reading and Writing。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Prepare for a job interview.",
    "zh": "为一场求职面试做准备。"
   },
   {
    "t": "🗣️ 开口说：问问职业",
    "kid": "问别人做什么工作：What do you do? 问他爸爸：What does your father do? 回答：He is a firefighter. She works in a hospital. 说说工作地点：He works at a police station.",
    "tip": "问职业用 What does … do?",
    "en": "What does your father do? He is a firefighter.",
    "zh": "你爸爸做什么工作？他是一名消防员。"
   },
   {
    "t": "⚠️ 易错提醒：does 后面的动词回原形",
    "kid": "问句里用了 does，后面的动词要变回原形：What does your mother do?（不是 What does your mother does?）She works → Does she work?",
    "tip": "does 一出现，动词回原形",
    "en": "What does your mother do? She is a nurse.",
    "zh": "你妈妈做什么工作？她是一名护士。"
   },
   {
    "t": "🧠 词汇巧记：职业词的尾巴",
    "kid": "很多职业带 -er / -or / -ist：engineer 工程师、manager 经理、firefighter 消防员、mechanic 机械师、pilot 飞行员、scientist 科学家。工作地点：factory 工厂、office 办公室、police station 警察局、fire station 消防站。",
    "tip": "动词加 -er，就是做这事的人",
    "en": "The engineer is having a meeting in the office.",
    "zh": "工程师正在办公室开会。"
   },
   {
    "t": "✍️ 小挑战：职业采访",
    "kid": "和同桌做一次采访：What do you want to be? Why? 然后你再用反义疑问句确认一遍：You want to be a pilot, don't you? 让同桌用 Yes, I do. 或 No, I don't. 回答。",
    "tip": "问问理想，再确认一遍",
    "en": "You want to be a pilot, don't you? Yes, I do.",
    "zh": "你想当一名飞行员，对吧？是的。"
   }
  ],
  "pu4-r2": [
   {
    "t": "🎯 复习聚焦：进行时、完成时、将来与连接词",
    "kid": "was / were + 动词-ing 说过去那一刻正在做；since 跟起点、for 跟时长；will 说将来、won't 说不会；because 接原因、so 接结果；反义疑问句前肯后否、前否后肯。",
    "tip": "进行、完成、将来、连接、反问",
    "en": "We were waiting outside because the door was closed.",
    "zh": "我们在外面等着，因为门关着。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：spring 春天、summer 夏天、autumn 秋天、season 季节、storm 暴风雨、temperature 温度、raincoat 雨衣、umbrella 雨伞、wash 洗、cook 厨师、kitchen 厨房、clock 钟、kind 善良的、honest 诚实的。",
    "tip": "会读、会认、会说",
    "en": "spring",
    "zh": "春天"
   },
   {
    "t": "🔤 拼读复习：ee 的拼法、-er/-ar/-or、复合名词重音",
    "kid": "/iː/ 可以写成 ee（meet）、ea（tea）、e-e（these）、ie（field）；词尾 -er / -ar / -or 读轻音 /ə/（weather、teacher、doctor）；复合名词前重后轻：fire station、police officer。",
    "tip": "一边长音，一边轻音",
    "en": "The teacher has a meeting in the office.",
    "zh": "那位老师在办公室开会。"
   },
   {
    "t": "⚠️ 易错提醒：will 后面别加 s",
    "kid": "① will / won't 后面永远跟动词原形：It will snow. ② because 和 so 不能同时出现在一个句子里，二选一。③ 反义疑问句按事实回答：You are a student, aren't you? — Yes, I am.",
    "tip": "will 原形，because 和 so 不同框",
    "en": "You are a student, aren't you? Yes, I am.",
    "zh": "你是学生，对吧？是的。"
   },
   {
    "t": "🧠 综合小测：讲一个下雪天的故事",
    "kid": "把五件事连成一个小故事：It was snowing. We were riding a sledge. It was cold, so we went home. Will it snow tomorrow? It will snow tomorrow, won't it?",
    "tip": "五句话，一个小故事",
    "en": "It was snowing, so we went home and drank hot milk.",
    "zh": "当时正在下雪，所以我们回家了，喝了热牛奶。"
   }
  ],
  "pu4-u7": [
   {
    "t": "📐 语法：过去分词（seen / found / taken …）",
    "kid": "过去分词是完成时和被动语态的积木：see → seen、find → found、drive → driven、ride → ridden、take → taken、break → broken、go → gone、leave → left、try → tried、forget → forgotten、put → put、stand → stood、fall → fallen、cut → cut。现在完成时 = have / has + 过去分词。",
    "tip": "have + 过去分词 = 已经做完",
    "en": "We have found an old key in the box.",
    "zh": "我们在盒子里找到了一把旧钥匙。"
   },
   {
    "t": "📐 语法：be used for / be used to",
    "kid": "说“某物被用来做某事”：be used to + 动词原形，或 be used for + 动词-ing。They were used to bury the kings.（它们被用来安葬国王。）It is used for teaching people.（它被用来教人们知识。）to 后面跟原形，for 后面跟 doing。",
    "tip": "be used to do，be used for doing",
    "en": "They were used to bury the Egyptian kings.",
    "zh": "它们曾被用来安葬埃及的国王。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：家中物品 · 描写物品的形容词。本单元要会读会认的 28 个词：brush 画笔、comb 梳子、fridge 冰箱、gate 大门、key 钥匙、oven 烤炉，烤箱、shampoo 洗发剂，香波、shelf 搁板，架子、soap 香皂、telephone 电话通讯系统、toilet 抽水马桶，坐便器、broken 损坏的，破碎的、cheap 便宜的、empty 空的、expensive 昂贵的、full 饱的、sink 下沉，沉没、ceiling 天花板，吊顶、microwave 微波炉、towel 毛巾、blanket 毯子，毛毯、floor 地板、pillow 枕头、toothbrush 牙刷、toothpaste 牙膏、mirror 镜子、bedroom 卧室、roof 屋顶，车顶。",
    "tip": "会读、会认、会说",
    "en": "brush",
    "zh": "画笔"
   },
   {
    "t": "🔤 拼读：j 的拼法",
    "kid": "字母 j 读 /dʒ/：jam、job、jump、January。这个音还有别的拼法：ge（fridge、orange、page）、dge（bridge、fridge）、g（age、giant）。看到 j、ge、dge 都要想到 /dʒ/。",
    "tip": "j、ge、dge 都读 /dʒ/",
    "en": "The fridge is next to the shelf.",
    "zh": "冰箱在架子旁边。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Time machines 物品的演化 · The pyramids of Ancient Egypt；本单元阅读：The boy king（历史小说）；社会情感：社会责任；考试对接：A2 Reading and Writing。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Ancient Egyptian pyramids are still standing today.",
    "zh": "古埃及的金字塔至今还矗立着。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Make a poster about a household object。考试对接：A2 Reading and Writing。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Make a poster about a household object.",
    "zh": "做一张关于一件家用物品的海报。"
   },
   {
    "t": "🗣️ 开口说：旧物新用",
    "kid": "说说家里的旧东西能拿来做什么：This old box is used for keeping books. This bottle is used to hold flowers. 再用 be used for + doing 说一遍：It is used for keeping books.",
    "tip": "be used for doing 被用来做……",
    "en": "This old box is used for keeping books.",
    "zh": "这个旧盒子被用来装书。"
   },
   {
    "t": "⚠️ 易错提醒：used to 的两种身份",
    "kid": "be used to do 是“被用来做……”：The knife is used to cut bread. used to do 是“过去常常做”：I used to ride a bike to school. 一个是被动，一个是过去的习惯，看前面有没有 be 动词。",
    "tip": "be used to do 被用来，used to do 过去常",
    "en": "The knife is used to cut bread.",
    "zh": "这把刀用来切面包。"
   },
   {
    "t": "🧠 词汇巧记：家里的物品成对记",
    "kid": "tooth + brush = toothbrush 牙刷，tooth + paste = toothpaste 牙膏；bed + room = bedroom 卧室；micro + wave = microwave 微波炉。形容词：broken 坏了的、cheap 便宜的、expensive 昂贵的、empty 空的、full 满的。",
    "tip": "两个词拼一拼，新词就记住",
    "en": "The fridge is empty, so we need to go shopping.",
    "zh": "冰箱空了，我们得去买东西。"
   },
   {
    "t": "✍️ 小挑战：今昔对比讲解员",
    "kid": "当一回博物馆讲解员：Long ago people used a candle. Now we use a lamp. A candle is used for giving light. 用 used to / be used for 各说一句。",
    "tip": "过去用……，现在用……",
    "en": "Long ago people used a candle, but now we use a lamp.",
    "zh": "很久以前人们用蜡烛，现在我们用台灯。"
   }
  ],
  "pu4-u8": [
   {
    "t": "📐 语法：will 和 going to",
    "kid": "打算好要做的事用 be going to：We are going to have a special visitor.（我们将迎来一位特别的客人。）预测、临时想到的用 will：Some people think we will live on Mars.（有些人觉得我们会住在火星上。）",
    "tip": "计划好的用 going to，预测用 will",
    "en": "We are going to have a special visitor.",
    "zh": "我们将迎来一位特别的客人。"
   },
   {
    "t": "📐 语法：过去时态总复习",
    "kid": "一般过去时说发生过的事：We landed on Mars. 过去进行时说当时正在做：We were looking at the stars. 现在完成时说已经完成：We have finished our mission. 讲故事时，三个时态分工合作。",
    "tip": "发生过、正在做、已完成",
    "en": "We landed on Mars and took some photos.",
    "zh": "我们在火星着陆，还拍了一些照片。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：太空 · 冒险词汇。本单元要会读会认的 21 个词：spaceship 宇宙飞船、telescope 望远镜、deep 深的、turn on 打开、rocket 火箭、enter 进入、engine 发动机，引擎、enormous 巨大的，极大的、planet 行星、land 陆地、follow 跟随、astronaut 宇航员，太空人、space 太空、stay 停留、turn off 关闭，关掉、touch 触摸，碰、exit 出口，通道，太平门、entrance 入口，进口、save 拯救、frightening 可怕的，骇人的、the Milky Way 银河。",
    "tip": "会读、会认、会说",
    "en": "spaceship",
    "zh": "宇宙飞船"
   },
   {
    "t": "🔤 拼读：s + 辅音连缀",
    "kid": "s 打头的辅音连缀别拆开读：sp（space、spaceship）、st（star、stay）、sk（sky、skate）、sm（smile、small）、sn（snow、snake）、sw（swim、sweet）。s 和后面的音一气呵成，别读成“斯—塔”。",
    "tip": "s 打头，一口气滑过去",
    "en": "The spaceship is travelling to a distant star.",
    "zh": "宇宙飞船正飞向一颗遥远的星星。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Preparing for Mars 火星探索 · The International Space Station；本单元阅读：My space blog（博客）；社会情感：想象替代未来；考试对接：A2 Reading and Writing。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Astronauts on the International Space Station work in space.",
    "zh": "国际空间站上的宇航员在太空中工作。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a space mission report。考试对接：A2 Reading and Writing。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Write a space mission report.",
    "zh": "写一份太空任务报告。"
   },
   {
    "t": "🗣️ 开口说：聊聊太空梦",
    "kid": "聊太空可以用这些句子：I want to go to the Moon. I am going to be an astronaut. We will travel in a spaceship. 再问同学：Do you want to travel in space?",
    "tip": "我想……，我打算……",
    "en": "What do you want to see in space?",
    "zh": "你想在太空里看到什么？"
   },
   {
    "t": "⚠️ 易错提醒：turn on / turn off 的宾语",
    "kid": "turn on 是打开，turn off 是关掉。宾语是代词时一定放中间：Turn it on. / Turn them off. 名词放两边都行：Turn on the light. = Turn the light on.",
    "tip": "代词放中间：turn it on",
    "en": "Please turn on the radio. Turn it on!",
    "zh": "请打开收音机。把它打开！"
   },
   {
    "t": "🧠 词汇巧记：太空词拼积木",
    "kid": "space + ship = spaceship 宇宙飞船；astro（星星）+ naut（航海者）= astronaut 宇航员；tele（远）+ scope（看）= telescope 望远镜。还有：rocket 火箭、planet 行星、the Milky Way 银河、enormous 巨大的。",
    "tip": "tele 远 + scope 看 = 望远镜",
    "en": "The astronaut looked at the stars through a telescope.",
    "zh": "宇航员通过望远镜观察星星。"
   },
   {
    "t": "✍️ 小挑战：太空任务日志",
    "kid": "写三句太空日志：We are going to land on the planet. We will save our friend. We were flying past the Moon when we saw a light. 三种时态都用上。",
    "tip": "going to、will、过去进行",
    "en": "We are going to land on the planet and save our friend.",
    "zh": "我们将降落在那个星球上，去救我们的朋友。"
   }
  ],
  "pu4-u9": [
   {
    "t": "📐 语法：感官动词 + like",
    "kid": "闻起来、尝起来、看起来像什么，用感官动词 + like + 名词：It smells like carrot cake.（闻起来像胡萝卜蛋糕。）It tasted like honey.（尝起来像蜂蜜。）It looked like a nest.（看起来像个鸟窝。）说“它闻起来很香”则是 It smells good.",
    "tip": "smell / taste / look / feel + like",
    "en": "It smelled like carrot cake.",
    "zh": "它闻起来像胡萝卜蛋糕。"
   },
   {
    "t": "📐 语法：make somebody + 形容词",
    "kid": "说“让某人觉得怎么样”，用 make + 人 + 形容词：The smell is making me hungry.（这香味让我饿了。）The story made us happy.（这个故事让我们很开心。）make 后面紧跟着形容词，不加 be 也不加 very。",
    "tip": "make + 人 + 形容词",
    "en": "The smell is making me hungry.",
    "zh": "这香味让我饿了。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：三餐与零食 · 烹饪。本单元要会读会认的 20 个词：delicious 美味的、fork 叉子、knife 刀、olives 橄榄、pepper 辣椒、piece 块，张，片，段、pizza 比萨饼，披萨、salt 盐，食盐、snacks 零食，小吃，零嘴、spoon 勺子、bake 炎热，灼热、biscuit 饼干、butter 黄油，牛油、cooker <英>炊具，锅，厨灶、egg 鸡蛋、flour 面粉，粉、honey 蜂蜜、jam 果酱、sugar 食糖、wash up 用肥皂和水洗手、洗脸。",
    "tip": "会读、会认、会说",
    "en": "delicious",
    "zh": "美味的"
   },
   {
    "t": "🔤 拼读：sh 的拼法",
    "kid": "sh 读 /ʃ/，像让人安静时那声“嘘”：she、ship、fish、shirt。也有个别调皮的 s 读成 /ʃ/：sugar 糖、sure 当然。但 sun、sea 里的 s 老老实实读 /s/。",
    "tip": "sh 发“嘘”，sugar 的 s 也发嘘",
    "en": "She put a spoon of sugar in the tea.",
    "zh": "她往茶里放了一勺糖。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：How chocolate is made 巧克力生产 · Traditional food in the UK；本单元阅读：The gingerbread girl's adventure（童话改编）；社会情感：情感发展 · 欣赏文化多样性；考试对接：A2 Reading and Writing。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Chocolate is made from cocoa beans.",
    "zh": "巧克力是用可可豆做的。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Invent a new recipe。考试对接：A2 Reading and Writing。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Invent a new recipe.",
    "zh": "发明一个新食谱。"
   },
   {
    "t": "🗣️ 开口说：尝一口说说味道",
    "kid": "尝一口美食，用英语描述它：It tastes sweet. / It tastes delicious. It smells nice. It is making me hungry! 还可以摸摸它：It feels soft.",
    "tip": "taste、smell、look、feel 都用上",
    "en": "It tastes sweet and delicious.",
    "zh": "它尝起来又甜又好吃。"
   },
   {
    "t": "⚠️ 易错提醒：感官动词后面别加 be",
    "kid": "说“它闻起来很香”是 It smells good.（不是 It is smells good.）说“它看起来不错”是 It looks nice. 说“摸起来软”是 It feels soft. 后面直接用形容词，不加 be。",
    "tip": "感官动词 + 形容词",
    "en": "The cake looks great and it feels soft.",
    "zh": "这个蛋糕看起来很棒，摸起来软软的。"
   },
   {
    "t": "🧠 词汇巧记：厨房里的词",
    "kid": "餐具：fork 叉、knife 刀、spoon 勺子。调味：salt 盐、sugar 糖、butter 黄油、jam 果酱、honey 蜂蜜、flour 面粉。动作：bake 烘烤、wash up 洗碗、eat 吃。一块用 piece：a piece of cake。",
    "tip": "叉、刀、勺、盐、糖、黄油、果酱",
    "en": "I baked a pizza with flour, butter and salt.",
    "zh": "我用面粉、黄油和盐烤了一个披萨。"
   },
   {
    "t": "✍️ 小挑战：小厨师讲菜",
    "kid": "选一道你拿手的菜，用三句话介绍：It looks ... It smells ... It tastes ... 最后加一句 It is making everyone hungry!",
    "tip": "看起来、闻起来、尝起来",
    "en": "It tastes like pizza! It is making everyone happy.",
    "zh": "它尝起来像披萨！大家都吃得很开心。"
   }
  ],
  "pu4-r3": [
   {
    "t": "🎯 复习聚焦：被用来、打算、感官描述",
    "kid": "be used to do / be used for doing 说用途；be going to 说计划、will 说预测；感官动词 smell / taste / look / feel + like + 名词，说“像……”；make + 人 + 形容词，说“让某人怎么样”。",
    "tip": "用途、计划、预测、感官",
    "en": "This old machine is used for making bread.",
    "zh": "这台旧机器被用来做面包。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：money 钱、price 价格、expensive 昂贵的、market 市场、size 尺码、travel 旅行、ticket 票、beach 海滩、photo 照片、TV 电视、phone 电话、piano 钢琴、concert 音乐会、cartoon 动画片。",
    "tip": "会读、会认、会说",
    "en": "money",
    "zh": "钱"
   },
   {
    "t": "🔤 拼读复习：j 的拼法、s + 辅音连缀、sh 的拼法",
    "kid": "j 的音 /dʒ/ 还写成 ge（fridge）、dge（bridge）；s 打头的连缀 sp、st、sk、sm、sn、sw 一气呵成（space、star、sky）；sh 发 /ʃ/（ship），sugar 里的 s 也发 /ʃ/。",
    "tip": "j 音、连缀、sh",
    "en": "The fridge is small, but the spaceship is huge.",
    "zh": "冰箱很小，可宇宙飞船很大。"
   },
   {
    "t": "⚠️ 易错提醒：感官动词不加 be",
    "kid": "① It smells good.（不能说 It is smells good.）② be used to 后面跟动词原形，be used for 后面跟动词-ing。③ going to 前面别丢 be：We are going to bake a cake.",
    "tip": "闻起来香：It smells good",
    "en": "It smells good and it tastes great.",
    "zh": "它闻起来很香，尝起来也很棒。"
   },
   {
    "t": "🧠 综合小测：厨房小记者",
    "kid": "走进厨房说五句：The cake smells like honey. It is making me hungry. Sugar is used for making jam. We are going to bake a pizza. It will be delicious!",
    "tip": "五句话，厨房直播",
    "en": "The cake smells like honey, and it is making me hungry.",
    "zh": "蛋糕闻起来像蜂蜜，让我都饿了。"
   }
  ]
 },
 "pu5": {
  "pu5-u1": [
   {
    "t": "📐 语法：比较级与 as … as",
    "kid": "说“更……”：单音节加 -er（cheaper、fits better），长词用 more（more expensive than）。说“和……一样”：as … as，中间放原形：It is not as heavy as the grey jacket.（它没有那件灰夹克重。）than 引出比较对象，不能丢。",
    "tip": "更……用比较级，一样用 as … as",
    "en": "The blue jacket is more expensive than the grey one, but it fits better.",
    "zh": "这件蓝夹克比那件灰的贵，但穿着更合身。"
   },
   {
    "t": "📐 语法：一般现在时表将来",
    "kid": "按时刻表发生的将来事（火车、电影、时装秀），用一般现在时：What time does the fashion show start tomorrow?（明天的时装秀几点开始？）The train leaves at six. 问句用 does 帮忙，动词回原形。",
    "tip": "时刻表上的将来，用一般现在时",
    "en": "What time does the fashion show start tomorrow?",
    "zh": "明天的时装秀几点开始？"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：衣服 · 衣服部件。本单元要会读会认的 22 个词：swimming costume 泳衣、jumper 跳跃运动员、blouse 短上衣，衬衫、jewellery 珠宝，首饰、raincoat 雨衣、trainers 运动鞋、tracksuit 运动服，运动套装、suit 套装，西装、tie 系，扎，捆、tights 紧身裤袜、handbag 手提包、earrings 耳环，耳饰、cotton 棉，棉花、leather 皮，皮革、collar 衣领，领口、silk 丝绸，丝线、buttons 按钮，按键、pattern 模式，方式、size 尺码、sleeves 袖子，衣袖、label 标签，标牌、chain 链，链条。",
    "tip": "会读、会认、会说",
    "en": "jumper",
    "zh": "跳跃运动员"
   },
   {
    "t": "🔤 拼读：复数 s 的发音",
    "kid": "复数 s 有三种读音：清辅音后读 /s/（coats、hats）；浊辅音和元音后读 /z/（trainers、sleeves、buttons）；s、x、sh、ch 结尾读 /ɪz/（dresses、boxes、watches）。",
    "tip": "清 /s/、浊 /z/、丝音后 /ɪz/",
    "en": "Coats are cheap, but trainers are expensive.",
    "zh": "外套很便宜，但运动鞋很贵。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Clothes throughout history 服饰的过去、现在与未来；本单元阅读：King Canute's day on the beach（面对挫折的故事）；社会情感：情感发展 · 探索解决方案；考试对接：A2 Key for Schools: Reading and Writing Part 1 / Listening Part 1。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "People have worn different clothes throughout history.",
    "zh": "自古以来，人们穿过各式各样的衣服。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Plan a fashion show。考试对接：A2 Key for Schools: Reading and Writing Part 1 / Listening Part 1。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Plan a fashion show.",
    "zh": "策划一场时装秀。"
   },
   {
    "t": "🗣️ 开口说：在服装店",
    "kid": "在店里试衣服：Can I try on this jacket, please? 问尺码：What size is it? 照镜子问朋友：How does it look? 朋友夸你：It fits you well!",
    "tip": "试穿、问尺码、问意见",
    "en": "Can I try on this jacket, please?",
    "zh": "我可以试穿这件夹克吗？"
   },
   {
    "t": "⚠️ 易错提醒：more 和 -er 不能叠用",
    "kid": "不能说 more cheaper 或 more bigger。单音节一般加 -er（cheap → cheaper、big → bigger），长词才用 more（more expensive、more comfortable）。as … as 中间用原形：as expensive as。",
    "tip": "more 和 -er 只选一个",
    "en": "This sweater is cheaper than that suit.",
    "zh": "这件毛衣比那套西装便宜。"
   },
   {
    "t": "🧠 词汇巧记：衣服和布料",
    "kid": "穿在身上的：jumper 套头毛衣、blouse 女式衬衫、tracksuit 运动套装、suit 西装、raincoat 雨衣、swimming costume 泳衣。布料：cotton 棉、silk 丝绸、leather 皮革、wool 羊毛。部件：collar 衣领、sleeves 袖子、buttons 纽扣、label 标签。",
    "tip": "棉、丝、皮、毛，领子、袖子、扣子",
    "en": "The blouse is made of silk, and the collar is cotton.",
    "zh": "这件女式衬衫是丝绸做的，衣领是棉的。"
   },
   {
    "t": "✍️ 小挑战：点评两套衣服",
    "kid": "用比较级点评两套衣服：The blue tracksuit is cheaper than the black suit, but the suit looks nicer. 再用 as … as 说一句：It is not as warm as my raincoat.",
    "tip": "先比一比，再和……一样",
    "en": "The blue tracksuit is cheaper than the black suit.",
    "zh": "蓝色运动套装比黑色西装便宜。"
   }
  ],
  "pu5-u2": [
   {
    "t": "📐 语法：第一条件句",
    "kid": "说“如果……就会……”，用第一条件句：If + 一般现在时，主句用 will + 动词原形。If something breaks, a robot will fix it.（如果东西坏了，机器人会来修。）if 从句里不用 will——这叫“主将从现”。",
    "tip": "if 从句现在时，主句 will",
    "en": "If something breaks, a robot will fix it.",
    "zh": "如果有什么东西坏了，机器人会修好它。"
   },
   {
    "t": "📐 语法：零条件句",
    "kid": "说“一……就……”的规律和真理，用零条件句：If + 一般现在时，主句也用一般现在时。If you press this button, it turns on.（按下这个按钮，它就开机。）两个分句都用现在时。",
    "tip": "零条件句：两边都用现在时",
    "en": "If you press this button, it turns on.",
    "zh": "按下这个按钮，它就会开机。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：科技 · 使用电脑的动词。本单元要会读会认的 18 个词：hardware 硬件、software 软件、mouse 老鼠、keyboard 键盘、mobile phone 移动电话，即手机、program 节目、click 点击、email 电子邮件、download 下载、chat 闲聊，聊天、text 课文、upload 上载，上传、install 安装，设置、turn on 打开、turn off 关闭，关掉、screen 屏幕、laptop 膝上型计算机，便携式电脑、printer 打印机。",
    "tip": "会读、会认、会说",
    "en": "hardware",
    "zh": "硬件"
   },
   {
    "t": "🔤 拼读：双音节词的音节重音",
    "kid": "双音节词大多“前重后轻”：PRIN-ter 打印机、PRO-gram 程序、E-mail 电子邮件；三音节词常重读中间：com-PU-ter 电脑。边读边打拍子，重音那一拍拍响一点。",
    "tip": "双音节前重，三音节常中重",
    "en": "The laptop is connected to the printer.",
    "zh": "这台笔记本电脑连着打印机。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：How to make an app 什么是应用、怎么做一个；本单元阅读：The Tech Times（关于嫉妒的报纸文章）；社会情感：创意思维 · 沟通；考试对接：A2 Key for Schools: Speaking Part 1 / Reading and Writing Part 2。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "An app is a small program you can use on a phone.",
    "zh": "应用程序就是手机上可以用的小程序。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Invent a piece of technology for a home of the future。考试对接：A2 Key for Schools: Speaking Part 1 / Reading and Writing Part 2。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Invent a piece of technology for a home of the future.",
    "zh": "为未来的家发明一件科技产品。"
   },
   {
    "t": "🗣️ 开口说：电脑小指令",
    "kid": "用电脑时说的话：Click here. 点这里。Turn on the computer. 打开电脑。Install the program. 安装程序。Upload the photo. 上传照片。请求帮助：Can you show me how to download it?",
    "tip": "点击、安装、上传、下载",
    "en": "Click here to install the program.",
    "zh": "点击这里安装程序。"
   },
   {
    "t": "⚠️ 易错提醒：if 从句里不用 will",
    "kid": "第一条件句里，if 后面用一般现在时：If it rains, we will stay at home.（不能说 If it will rain……）只有主句才用 will。",
    "tip": "if 后面现在时，主句才用 will",
    "en": "If you press the button, the screen will turn on.",
    "zh": "如果你按下按钮，屏幕就会亮。"
   },
   {
    "t": "🧠 词汇巧记：电脑词成双成对",
    "kid": "hard + ware = hardware 硬件，soft + ware = software 软件；key + board = keyboard 键盘；lap + top = laptop 笔记本电脑；mobile phone 手机。动作：click 点击、download 下载、upload 上传、install 安装、chat 聊天。",
    "tip": "hard 硬、soft 软，key + board 键盘",
    "en": "I download a new program on my laptop.",
    "zh": "我在笔记本电脑上下载了一个新程序。"
   },
   {
    "t": "✍️ 小挑战：未来科技预言",
    "kid": "用第一条件句预测未来：If you press the button, the robot will clean the room. 再来一条零条件句：If you touch the screen, the app opens.",
    "tip": "会怎样用 will，规律用现在时",
    "en": "If you touch the screen, the app opens.",
    "zh": "你碰一下屏幕，应用就打开了。"
   }
  ],
  "pu5-u3": [
   {
    "t": "📐 语法：一般现在时被动语态",
    "kid": "说“谁被怎样、由谁决定”，用被动语态：is / are + 过去分词。The hosts are decided by the World Rugby Council.（主办方由世界橄榄球理事会决定。）by 后面是“做这件事的人或机构”。",
    "tip": "被动 = is / are + 过去分词",
    "en": "The hosts are decided by the World Rugby Council.",
    "zh": "主办方由世界橄榄球理事会决定。"
   },
   {
    "t": "📐 语法：shall / could / should 提建议",
    "kid": "提建议三件套：Shall we watch the wheelchair rugby?（我们看轮椅橄榄球好吗？）I think we should ask Mum and Dad.（我觉得我们应该问问爸爸妈妈。）Maybe we could try diving.（也许我们可以试试跳水。）",
    "tip": "Shall we / should / could 都能提建议",
    "en": "Shall we watch the wheelchair rugby?",
    "zh": "我们看轮椅橄榄球比赛好吗？"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：运动 · 运动动作、人物与装备。本单元要会读会认的 22 个词：cricket 蟋蟀、diving 跳水，跳水运动、boxing 拳击、rugby 英式橄榄球、athletics 田径运动，田径、cycling 骑自行车、golf 高尔夫、ice-hockey 冰球，冰上曲棍球、water-skiing 滑水运动、surfing 冲浪运动、gymnastics 体操，体操训练、coach 教练、training 训练，培训、court 法院，法庭、cyclist 骑自行车的人、helmet 头盔，安全帽、surfboard 冲浪板、goal 目标、hitting 击中，击打或碰撞的动作、net 网，网状物、racket 球拍、track 小道，小径。",
    "tip": "会读、会认、会说",
    "en": "cricket",
    "zh": "蟋蟀"
   },
   {
    "t": "🔤 拼读：元音发音",
    "kid": "元音有长有短：短音短促干脆（sit、cup、hot），长音要拖住（see /iː/、ball /ɔː/、goal /əʊ/）。拼读时按音节拆开，重音落在哪，哪个元音就读清楚。",
    "tip": "短音干脆，长音拖住",
    "en": "We play football on the court beside the track.",
    "zh": "我们在跑道旁边的球场踢足球。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Practice makes perfect 运动员赛前怎么训练吃睡；本单元阅读：The Spartan Princess（关于坚持的漫画）；社会情感：创意思维；考试对接：A2 Key for Schools: Listening Part 2 / Reading and Writing Part 5。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Athletes train hard every day to get ready for the games.",
    "zh": "运动员每天刻苦训练，为比赛做好准备。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Create a news report about a sporting event。考试对接：A2 Key for Schools: Listening Part 2 / Reading and Writing Part 5。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Create a news report about a sporting event.",
    "zh": "写一篇关于体育赛事的新闻报道。"
   },
   {
    "t": "🗣️ 开口说：聊聊运动",
    "kid": "问别人会什么运动：Can you dive? Do you like surfing? 回答：I love diving. I go swimming every week. 提建议：Shall we play rugby after school?",
    "tip": "会什么、喜不喜欢、要不要一起",
    "en": "Can you dive? Yes, I can. I love diving.",
    "zh": "你会跳水吗？会。我很喜欢跳水。"
   },
   {
    "t": "⚠️ 易错提醒：被动语态别漏 be",
    "kid": "被动语态一定要有 be 动词：The goal is scored by the player.（不能说 The goal scored by the player.）现在时用 is / are，过去时用 was / were。",
    "tip": "被动语态，be 不能少",
    "en": "The match is won by our team.",
    "zh": "比赛被我们队赢下了。"
   },
   {
    "t": "🧠 词汇巧记：运动名称和装备",
    "kid": "运动：cricket 板球、diving 跳水、boxing 拳击、rugby 橄榄球、athletics 田径、cycling 自行车、golf 高尔夫、ice-hockey 冰球、surfing 冲浪、gymnastics 体操、water-skiing 滑水。装备：helmet 头盔、surfboard 冲浪板、racket 球拍、net 网、goal 球门。",
    "tip": "运动一大串，装备跟着记",
    "en": "The cyclist wears a helmet and rides fast.",
    "zh": "那位自行车手戴着头盔，骑得很快。"
   },
   {
    "t": "✍️ 小挑战：运动小记者",
    "kid": "假装在比赛现场报道：The match is played on the court. The ball is hit by the player. The winner is decided by the last point! 用 be + 过去分词说三句。",
    "tip": "三句被动，现场报道",
    "en": "The match is played on the court and the ball is hit by the player.",
    "zh": "比赛在球场上进行，球由选手击出。"
   }
  ],
  "pu5-r1": [
   {
    "t": "🎯 复习聚焦：比较、将来、条件句、被动",
    "kid": "as … as 说“一样”，-er / more 说“更”；时刻表上的将来用一般现在时；第一条件句 if + 现在时、will + 原形，零条件句两边都用现在时；被动语态 = be + 过去分词。",
    "tip": "一样、更、将来、条件、被动",
    "en": "If you recycle the rubbish, you will help the earth.",
    "zh": "如果你回收垃圾，你就帮了地球。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：earth 地球、space 太空、plant 植物、air 空气、environment 环境、pollution 污染、rubbish 垃圾、recycle 回收利用、energy 能源、shape 形状、round 圆的、heavy 重的、health 健康、exercise 锻炼。",
    "tip": "会读、会认、会说",
    "en": "earth",
    "zh": "地球"
   },
   {
    "t": "🔤 拼读复习：复数 s、双音节重音、元音长短",
    "kid": "复数 s 读 /s/、/z/ 或 /ɪz/（coats、trainers、dresses）；双音节词前重后轻（PRIN-ter、PRO-gram）；元音有长有短（sit / hot / cup 短，see / ball 长）。",
    "tip": "三套发音，一起复习",
    "en": "Trainers and shirts are in the shop.",
    "zh": "运动鞋和衬衫都在店里。"
   },
   {
    "t": "⚠️ 易错提醒：四个高频错",
    "kid": "① as … as 中间用原形；② if 从句里不用 will；③ 被动语态别漏 be；④ 时刻表上的将来用一般现在时：The film starts at seven.",
    "tip": "原形、现在时、be 动词",
    "en": "The film starts at seven.",
    "zh": "电影七点开始。"
   },
   {
    "t": "🧠 综合小测：环保小演讲",
    "kid": "用五句话说一段环保小演讲：If we recycle, the earth will be cleaner. The air is polluted by cars. We should plant more trees. We recycle paper at school. Small actions make a big change!",
    "tip": "五句话，一段小演讲",
    "en": "If we plant more trees, the air will be cleaner.",
    "zh": "如果我们种更多树，空气会更干净。"
   }
  ],
  "pu5-u4": [
   {
    "t": "📐 语法：现在完成时 + how long / for / since",
    "kid": "问“持续多久了”用 How long + 现在完成时：How long has your arm been sore?（你的胳膊疼了多久了？）回答：for + 时长（for three days）；since + 起点（since yesterday）。",
    "tip": "How long 问多久，for 时长 since 起点",
    "en": "How long has your arm been sore?",
    "zh": "你的胳膊疼了多久了？"
   },
   {
    "t": "📐 语法：现在进行时表将来",
    "kid": "已经安排好的将来事，用现在进行时：I am seeing the doctor again.（我又要去看医生了。）We are going to the hospital this afternoon. 常和 this afternoon、tomorrow 连用。",
    "tip": "安排好的将来：be + 动词-ing",
    "en": "I am seeing the doctor again.",
    "zh": "我又要去看医生了。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：事故与疾病 · 健康与医药。本单元要会读会认的 18 个词：patient 耐心的、ankle 脚踝，踝关节、heart 心形、injury 伤，损害、painful 疼痛的、appointment 约会，约定、bandage 绷带、pills 药丸、prescription 处方，药方、operation 运作，实施、cough 咳嗽、cold 冷、temperature 温度、toothache 牙痛，牙疼、headache 头疼、stomach-ache 胃痛，肚子疼，腹痛、sore throat 喉咙痛，咽喉痛，嗓子疼、medicine 药。",
    "tip": "会读、会认、会说",
    "en": "patient",
    "zh": "耐心的"
   },
   {
    "t": "🔤 拼读：句子重音",
    "kid": "说话有重音：把最重要的词读重一点。I have a SORE THROAT.（重读 sore throat）I am SEEING the doctor again.（重读 seeing）同一句话，重音不同，听的人抓到的重点就不同。",
    "tip": "重要信息，读重一点",
    "en": "I have a sore throat and a headache.",
    "zh": "我嗓子疼，还头疼。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Making lives better 科学如何改善生活；本单元阅读：The £20,000 adventure（关于情绪的故事）；社会情感：情感发展 · 学会学习；考试对接：A2 Key for Schools: Reading and Writing Part 4 / Listening Part 4。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Surgery and medicine can make our lives better.",
    "zh": "手术和药物能让我们的生活更美好。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Make a wellness diary。考试对接：A2 Key for Schools: Reading and Writing Part 4 / Listening Part 4。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Make a wellness diary.",
    "zh": "写一本健康日记。"
   },
   {
    "t": "🗣️ 开口说：看病小对话",
    "kid": "医生说：What's the matter? 你说：I have a sore throat. 医生嘱咐：Take this medicine twice a day and rest. 你问：Do I need to stay in bed?",
    "tip": "哪里不舒服，怎么吃药",
    "en": "What is the matter? I have a sore throat.",
    "zh": "怎么了？我嗓子疼。"
   },
   {
    "t": "⚠️ 易错提醒：for 和 since",
    "kid": "for 后面跟一段时间：for two days、for a week；since 后面跟时间点：since Monday、since yesterday、since I was six。for 加“段”，since 加“点”。",
    "tip": "for + 段，since + 点",
    "en": "I have had this cough for three days.",
    "zh": "我咳嗽已经三天了。"
   },
   {
    "t": "🧠 词汇巧记：病痛和药品",
    "kid": "ill 生病的、painful 疼的、injury 伤、ankle 脚踝、heart 心脏。看病：appointment 预约、prescription 处方、pills 药丸、medicine 药、bandage 绷带、operation 手术。病症：cough 咳嗽、toothache 牙疼、headache 头疼、stomach-ache 胃疼、sore throat 嗓子疼。",
    "tip": "病症、药品、看病三串词",
    "en": "The doctor gave me some pills and a bandage.",
    "zh": "医生给了我一些药丸和一条绷带。"
   },
   {
    "t": "✍️ 小挑战：健康小建议",
    "kid": "用 should / shouldn't 给生病的朋友提建议：You should drink more water and stay in bed. You shouldn't eat too much sweet food. 再用 for / since 说你病了多久。",
    "tip": "给建议，再说病了多久",
    "en": "You should stay in bed for two days.",
    "zh": "你应该卧床休息两天。"
   }
  ],
  "pu5-u5": [
   {
    "t": "📐 语法：prefer / would prefer / would rather",
    "kid": "说“更喜欢”有三种说法：I prefer eating salad to potatoes.（prefer + 动词-ing + to …）I would prefer to have salmon.（would prefer + to do）I would rather have steak.（would rather + 动词原形）",
    "tip": "prefer doing A to doing B",
    "en": "I prefer eating salad to potatoes.",
    "zh": "比起土豆，我更喜欢吃沙拉。"
   },
   {
    "t": "📐 语法：一般过去时被动语态",
    "kid": "被怎样做成、被谁发明，用 was / were + 过去分词：Pizza was first made in southern Italy!（披萨最早是在意大利南部做的！）Chocolate-chip cookies were invented by Ruth Wakefield. by 后面说出发明的人。",
    "tip": "过去被动：was / were + 过去分词",
    "en": "Pizza was first made in southern Italy.",
    "zh": "披萨最早是在意大利南部做出来的。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：烹饪食材 · 烹饪动作与装备。本单元要会读会认的 20 个词：broccoli 花茎甘蓝，西兰花菜、oil 燃油，润滑油、garlic 大蒜、lamb 羔羊，小羊、herbs 香草，药草，草药、steak 肉排，牛排、fruit 水果、vegetables 蔬菜、sauce 酱，调味汁、carrot 胡萝卜、roast 炙，烘、boil 沸腾，煮沸，烧开、slice 薄片，片、melt 熔化，融化、dessert 甜点、calcium 钙、protein 蛋白质，朊、vitamin A 维生素 A、carbohydrates 碳水化合物，糖类，碳水化物、fibre 纤维素。",
    "tip": "会读、会认、会说",
    "en": "broccoli",
    "zh": "花茎甘蓝，西兰花菜"
   },
   {
    "t": "🔤 拼读：动词过去式结尾的发音",
    "kid": "动词过去式 -ed 有三种读音：清辅音后读 /t/（cooked、washed）；浊辅音和元音后读 /d/（boiled、fried）；t、d 结尾读 /ɪd/（roasted、wanted）。",
    "tip": "清 /t/、浊 /d/、t d 后 /ɪd/",
    "en": "The meat was roasted and the eggs were boiled.",
    "zh": "肉烤好了，鸡蛋也煮好了。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Healthy eating 为什么有些食物对健康有益；本单元阅读：A very interesting week in the life of Juana Sánchez（关于情绪管理的日记）；社会情感：情感发展 · 系统思维；考试对接：A2 Key for Schools: Listening Part 5 / Reading and Writing Part 7。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "A healthy diet has lots of vegetables and a little fat.",
    "zh": "健康的饮食要有大量蔬菜和少量脂肪。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Present a traditional food or dish。考试对接：A2 Key for Schools: Listening Part 5 / Reading and Writing Part 7。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Present a traditional food or dish.",
    "zh": "介绍一种传统食物或菜肴。"
   },
   {
    "t": "🗣️ 开口说：分享你爱吃的",
    "kid": "说偏好：I prefer chicken to lamb. I would rather have fruit than dessert. 说做法：The soup is made with herbs and garlic. The cheese is melted on the bread.",
    "tip": "我更喜欢……，我更愿意……",
    "en": "I prefer chicken to lamb.",
    "zh": "比起羊肉，我更喜欢鸡肉。"
   },
   {
    "t": "⚠️ 易错提醒：prefer 后面别加 than",
    "kid": "prefer A to B，用 to 不用 than！I prefer fruit to dessert. would rather 后面跟动词原形：I would rather eat at home. 别写出 would rather to eat。",
    "tip": "prefer A to B，不写 than",
    "en": "I prefer fruit to dessert.",
    "zh": "比起甜点，我更喜欢水果。"
   },
   {
    "t": "🧠 词汇巧记：食材和营养",
    "kid": "食材：broccoli 西兰花、garlic 大蒜、herbs 香草、lamb 羊羔肉、steak 牛排、oil 油、sauce 酱汁。营养：protein 蛋白质、calcium 钙、vitamin 维生素、fibre 纤维素、carbohydrates 碳水化合物。动作：roast 烤、boil 煮、slice 切片、melt 熔化。",
    "tip": "食材、营养、动作三组词",
    "en": "Broccoli has a lot of fibre and vitamin A.",
    "zh": "西兰花富含纤维素和维生素 A。"
   },
   {
    "t": "✍️ 小挑战：美食播报",
    "kid": "介绍一道传统美食：The dish is made with ... It is boiled for two hours. It is served with ... We prefer eating it at festivals.",
    "tip": "被做成、被端上桌",
    "en": "This dish is made with lamb and herbs.",
    "zh": "这道菜是用羊肉和香草做的。"
   }
  ],
  "pu5-u6": [
   {
    "t": "📐 语法：a few / a little / a lot of / lots of",
    "kid": "可数名词复数用 a few（a few old clothes 几件旧衣服）；不可数名词用 a little（a little water 一点水）；“很多”用 a lot of / lots of，两种名词都能用：a lot of old clothes、lots of water。",
    "tip": "a few 可数，a little 不可数",
    "en": "There are a lot of old clothes in this box.",
    "zh": "这个箱子里有许多旧衣服。"
   },
   {
    "t": "📐 语法：反义疑问句",
    "kid": "前面用了 can / could / should 这样的情态动词，反义部分也用同一个词：We could be more environmentally friendly, could we not? We should not throw plastic into the wrong bin, should we? 前肯后否，前否后肯。",
    "tip": "情态动词反问，重复同一个词",
    "en": "We could be more environmentally friendly, could we not?",
    "zh": "我们可以更环保一些，不是吗？"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：家 · 环境。本单元要会读会认的 21 个词：air conditioner 空调、light bulb 灯泡，电灯泡、candle 蜡烛、dishwasher 洗碗机，洗碟机、dustbin 垃圾箱、electricity 电，电流，电力、heating 供暖，暖气供应、plug 插头、rubbish 垃圾、sink 下沉，沉没、tap 轻拍，轻扣，轻敲、curtain 窗帘，门帘、path 小径，小道、area 地区，区域、litter 垃圾，废弃物、pollution 污染、recycle 回收利用、rainforest 雨林、petrol <英>汽油、traffic jam 交通堵塞、塞车、交通阻塞、public transport 公共交通。",
    "tip": "会读、会认、会说",
    "en": "candle",
    "zh": "蜡烛"
   },
   {
    "t": "🔤 拼读：schwa 弱央元音",
    "kid": "英语里出现最多、读得最轻的音是 /ə/：about 的 a、sofa 结尾的 a、banana 里的几个 a。没有重音的音节要读得又轻又快，别把每个字母都读成字母表里的音。",
    "tip": "没重音的音节，轻读成 /ə/",
    "en": "There is a tap and a dustbin near the path.",
    "zh": "小路旁边有一个水龙头和一个垃圾箱。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Ecosystems 城市里的动物家园；本单元阅读：The fall of a Mayan city（保护环境的故事）；社会情感：推动积极改变 · 系统思维；考试对接：A2 Key for Schools: Speaking Part 2 / Reading and Writing Part 6。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Small actions at home can help the environment.",
    "zh": "家里的小行动也能帮到环境。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Discover how schools could be more environmentally friendly。考试对接：A2 Key for Schools: Speaking Part 2 / Reading and Writing Part 6。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Discover how schools could be more environmentally friendly.",
    "zh": "探究学校怎样才能更环保。"
   },
   {
    "t": "🗣️ 开口说：在家环保",
    "kid": "在家提醒家人：Turn off the tap. Turn off the light. Don't throw litter on the path. We should recycle the rubbish. Shall we walk or take public transport?",
    "tip": "关水、关灯、回收、分类",
    "en": "Turn off the tap and turn off the light, please.",
    "zh": "请关掉水龙头，再关灯。"
   },
   {
    "t": "⚠️ 易错提醒：a few 跟复数名词",
    "kid": "a few 后面一定是可数名词复数：a few bottles、a few light bulbs；a little 后面跟不可数名词：a little water、a little electricity。a lot of 两边都行。",
    "tip": "a few 跟复数，a little 跟不可数",
    "en": "There are a few old light bulbs in the box.",
    "zh": "盒子里有几个旧灯泡。"
   },
   {
    "t": "🧠 词汇巧记：家电和环保词",
    "kid": "家电：air conditioner 空调、light bulb 灯泡、dishwasher 洗碗机、heating 暖气。环保：rubbish 垃圾、litter 乱扔的垃圾、dustbin 垃圾箱、recycle 回收、pollution 污染、rainforest 雨林、petrol 汽油、traffic jam 堵车、public transport 公共交通。",
    "tip": "家电、垃圾、环保三串词",
    "en": "We recycle the rubbish and save electricity.",
    "zh": "我们回收垃圾，节约用电。"
   },
   {
    "t": "✍️ 小挑战：环保小提案",
    "kid": "给家人提一条环保建议，再请他们确认：We could use public transport more, couldn't we? We should recycle paper, shouldn't we? 最后说说理由：Because it saves energy.",
    "tip": "建议 + 反问，再加理由",
    "en": "We should recycle the rubbish, shouldn't we?",
    "zh": "我们应该回收垃圾，对吧？"
   }
  ],
  "pu5-r2": [
   {
    "t": "🎯 复习聚焦：持续时间、偏好、数量、反问",
    "kid": "How long + 现在完成时说持续多久（for / since）；prefer A to B、would rather + 原形说偏好；a few 跟可数名词复数、a little 跟不可数名词；反义疑问句前肯后否、前否后肯。",
    "tip": "多久、偏好、多少、反问",
    "en": "How long have you played the guitar?",
    "zh": "你弹吉他多久了？"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：map 地图、south 南方、direction 方向、left 左边、right 右边、piano 钢琴、guitar 吉他、violin 小提琴、song 歌曲、concert 音乐会、phone 电话、email 电子邮件、video 视频、news 新闻。",
    "tip": "会读、会认、会说",
    "en": "map",
    "zh": "地图"
   },
   {
    "t": "🔤 拼读复习：句子重音、schwa、b / v / w",
    "kid": "重要信息读重音（I have a SORE THROAT）；没重音的音节读成轻轻的 /ə/；b 闭、v 咬唇、w 圆唇（boy、very、worried）。",
    "tip": "重音、轻音、唇形",
    "en": "The boy is very worried about the test.",
    "zh": "这个男孩非常担心考试。"
   },
   {
    "t": "⚠️ 易错提醒：prefer 和 for / since",
    "kid": "① prefer A to B，不是 than；② for 加时长、since 加时间点；③ a few 后跟可数名词复数，a little 后跟不可数名词。",
    "tip": "to 不写 than，for 段 since 点",
    "en": "I have played the guitar for two years.",
    "zh": "我弹吉他两年了。"
   },
   {
    "t": "🧠 综合小测：介绍你的音乐爱好",
    "kid": "说五句：I have played the piano since I was six. I prefer playing the piano to singing. I listen to a little music every day. I have a few favourite songs. I love pop music, don't you?",
    "tip": "五句话，说说音乐爱好",
    "en": "I prefer playing the piano to singing.",
    "zh": "比起唱歌，我更喜欢弹钢琴。"
   }
  ],
  "pu5-u7": [
   {
    "t": "📐 语法：must / have to / needn't / mustn't",
    "kid": "必须做：have to（外界要求）和 must（自己觉得必须）。不必做：don't have to / needn't：You need not worry.（你不必担心。）千万别做：mustn't：You mustn't shout in the library.（千万别在图书馆大喊。）",
    "tip": "must 必须，needn't 不必，mustn't 禁止",
    "en": "You need not worry — you have studied a lot.",
    "zh": "你不必担心——你学得已经很多了。"
   },
   {
    "t": "📐 语法：so … that / such … that",
    "kid": "so + 形容词 + that：I felt so scared that I wanted to go home!（我害怕得直想回家！）such + 名词短语 + that：It was such a scary film that I closed my eyes. 说“如此……以至于……”。",
    "tip": "so + 形容词，such + 名词",
    "en": "I felt so scared that I wanted to go home.",
    "zh": "我害怕得直想回家。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：感受与情绪 · 身心健康。本单元要会读会认的 18 个词：amazed 惊奇的，惊讶的、bored 感到无聊的（人）、stressed 焦虑的，紧张的、interested 感兴趣的，关心的、worried 担心的、embarrassed 尴尬的，窘迫的、miserable 痛苦的，使人难受的、relaxed 放松的，轻松的、satisfied 满意的，满足的、annoyed 恼怒的，烦恼的、sad 难过的、angry 生气的、positive 乐观的，有信心的、negative 有害的，负面的、stressful 紧张的，压力大的、diet 规定饮食、relax 休息，放松、recover 恢复。",
    "tip": "会读、会认、会说",
    "en": "amazed",
    "zh": "惊奇的，惊讶的"
   },
   {
    "t": "🔤 拼读：/b/ /v/ /w/ 辨音",
    "kid": "三个音的嘴形完全不同：b 双唇闭紧再爆开（boy、bored）；v 上牙轻咬下唇震动（very）；w 嘴唇收圆往前送气（worried、water）。b 靠闭，v 靠咬，w 靠圆。",
    "tip": "b 闭、v 咬、w 圆唇",
    "en": "That worried boy was very bored.",
    "zh": "那个担心的男孩觉得很无聊。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Emotional awareness 同理心与情绪表达；本单元阅读：The cowboy who cried wolf（诚实的故事）；社会情感：情感发展；考试对接：A2 Key for Schools: Reading and Writing Part 3 / Listening Part 3。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Talking about feelings helps us understand each other.",
    "zh": "聊聊感受，能帮我们互相理解。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Make a feelings chart。考试对接：A2 Key for Schools: Reading and Writing Part 3 / Listening Part 3。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Make a feelings chart.",
    "zh": "做一张情绪图表。"
   },
   {
    "t": "🗣️ 开口说：说说你的感受",
    "kid": "表达情绪：I feel stressed. I am worried about the test. I am amazed! 安慰别人：Don't worry. Relax and take a deep breath. You will recover soon.",
    "tip": "我很……；别担心",
    "en": "I am worried about the test. Don't worry!",
    "zh": "我担心考试。别担心！"
   },
   {
    "t": "⚠️ 易错提醒：-ed 说人，-ing 说事",
    "kid": "I am bored.（我觉得无聊）The film is boring.（电影很无聊）I am interested.（我感兴趣）The book is interesting.（书很有趣）bored、stressed、worried 说人的感受；boring、stressful 说事情。",
    "tip": "人用 -ed，事用 -ing",
    "en": "I am stressed because this week is very stressful.",
    "zh": "我很紧张，因为这一周压力很大。"
   },
   {
    "t": "🧠 词汇巧记：情绪词成对记",
    "kid": "positive 积极的 / negative 消极的；relaxed 放松的 / stressed 紧张的；satisfied 满意的 / annoyed 恼怒的；amazed 惊奇的、embarrassed 尴尬的、miserable 痛苦的。动词：relax 放松、recover 恢复。",
    "tip": "正反成对，记一半会一双",
    "en": "I feel relaxed and positive after a good rest.",
    "zh": "好好休息之后，我既放松又积极。"
   },
   {
    "t": "✍️ 小挑战：心情日记",
    "kid": "用 so … that 写一句今天的心情：I was so happy that I sang all the way home. 再用 mustn't / needn't 各写一句今天的规矩。",
    "tip": "so … that 说心情",
    "en": "I was so happy that I sang all the way home.",
    "zh": "我高兴得一路唱着歌回家。"
   }
  ],
  "pu5-u8": [
   {
    "t": "📐 语法：间接疑问句",
    "kid": "客气地问长问题，要把疑问句变成陈述语序：Could you tell us what that big building is, please?（能告诉我们那座大楼是什么吗？）Do you know where the museum is? 注意：is 放到主语后面，不再提前。",
    "tip": "间接疑问：疑问词 + 陈述语序",
    "en": "Could you tell us what that big building is, please?",
    "zh": "请问你能告诉我们那座大楼是什么吗？"
   },
   {
    "t": "📐 语法：used to / didn't use to",
    "kid": "说“过去常常、过去曾有”，用 used to + 动词原形：People didn't use to have running water in their kitchens.（过去人们厨房里没有自来水。）否定是 didn't use to（used 要去掉 d）。",
    "tip": "过去常常 used to + 原形",
    "en": "People didn't use to have running water in their kitchens.",
    "zh": "过去人们厨房里没有自来水。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：城市游览 · 拜访新地方。本单元要会读会认的 17 个词：roundabout <英>环岛，环形交叉路口、booking office 售票处，订票处、signpost 路标、cash machine <英>自动取款机，提款机，自动柜员机、tourist information centre 旅游信息中心、opening hours 营业时间，开放时间。、car park 停车场或车库，主要用于停放汽车、pavement <英>人行道、underground 在地下、notice 注意，察觉、gallery 美术馆，画廊、monument 纪念碑，纪念馆，纪念物、sculpture 雕像，雕塑作品、collection 收藏品，收集物、festival 节日、department store 百货商店，百货公司，百货商场、sightseeing 观光，游览。",
    "tip": "会读、会认、会说",
    "en": "roundabout",
    "zh": "<英>环岛，环形交叉路口"
   },
   {
    "t": "🔤 拼读：疑问句的语调",
    "kid": "一般疑问句（用 Yes / No 回答的）句尾升调：Is it far from here? ↗ 特殊疑问句（问什么、在哪）句尾降调：Where is the museum? ↘ 想再确认时，特殊疑问句也可以微微升调。",
    "tip": "一般疑问升，特殊疑问降",
    "en": "Is the museum far from here?",
    "zh": "博物馆离这儿远吗？"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Responsible tourism 假期如何爱护景点；本单元阅读：The case of the Butterfly Diamond（管理压力的故事）；社会情感：创意思维 · 社会责任；考试对接：A2 Key for Schools: Reading and Writing Part 4 / B1 Preliminary for Schools: Reading Part 6。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Tourists should respect the places they visit.",
    "zh": "游客应当尊重他们到访的地方。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Plan a city visit。考试对接：A2 Key for Schools: Reading and Writing Part 4 / B1 Preliminary for Schools: Reading Part 6。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Plan a city visit.",
    "zh": "规划一次城市游览。"
   },
   {
    "t": "🗣️ 开口说：在游客中心",
    "kid": "问信息：Could you tell me where the booking office is? 问开放时间：What are the opening hours? 问路：How do we get to the gallery from here?",
    "tip": "客气问句用 Could you tell me …",
    "en": "Could you tell me where the booking office is?",
    "zh": "请问售票处在哪里？"
   },
   {
    "t": "⚠️ 易错提醒：间接疑问句别倒装",
    "kid": "直接问 Where is the gallery? 变成客气问句要写：Do you know where the gallery is?（不是 where is the gallery）疑问词后面跟“主语 + 动词”。",
    "tip": "疑问词后面：主语 + 动词",
    "en": "Do you know where the cash machine is?",
    "zh": "你知道自动取款机在哪里吗？"
   },
   {
    "t": "🧠 词汇巧记：逛城市的词",
    "kid": "roundabout 环岛、signpost 路标、pavement 人行道、underground 地铁、cash machine 取款机、booking office 售票处、tourist information centre 游客中心、department store 百货商场、gallery 美术馆、monument 纪念碑、sculpture 雕塑、sightseeing 观光。",
    "tip": "问路看路标，坐车看站牌",
    "en": "The signpost shows the way to the monument.",
    "zh": "路标指明了去纪念碑的路。"
   },
   {
    "t": "✍️ 小挑战：小导游带路",
    "kid": "当一次小导游：People didn't use to have this tall building here. Now it is the tallest monument in the city. Let me show you the gallery and the sculpture. 三句话带客人逛一逛。",
    "tip": "过去怎样，现在怎样",
    "en": "People didn't use to have a gallery here.",
    "zh": "过去这里没有美术馆。"
   }
  ],
  "pu5-u9": [
   {
    "t": "📐 语法：have / get something done",
    "kid": "说“请别人帮自己做某事”，用 have / get + 东西 + 过去分词：We are having the costumes made.（我们正请人做戏服。）She got her hair cut.（她请人剪了头发。）不是自己动手，是“让别人做”。",
    "tip": "have sth done：请人把事做好",
    "en": "We are having the costumes made.",
    "zh": "我们正请人做戏服。"
   },
   {
    "t": "📐 语法：第二条件句",
    "kid": "说“假想、不太可能实现”的情况，用第二条件句：If + 过去式，主句用 would + 动词原形。If I had two hundred and fifty million euros, I would give lots of it to charity.（如果我有一大笔钱，我会把很多捐给慈善机构。）",
    "tip": "假想：if + 过去式，would + 原形",
    "en": "If I had two hundred and fifty million euros, I would give lots of it to charity.",
    "zh": "如果我有一大笔钱，我会把很多捐给慈善机构。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：影视类型 · 电视。本单元要会读会认的 20 个词：documentary 纪实节目，纪录片、comedy 喜剧，喜剧片、chat show 脱口秀，访谈节目、action film 动作片、horror film 恐怖电影，恐怖片、cartoon 动画片、series 连续，一系列、channel 频道、programmes 英国英语 programme 的复数、performance 表演，演出、celebrity 名声，名望、adverts 广告、news 新闻、interviewer 采访者，面试官，接见者、audience 观众，听众、costume 服装，装束、stage 舞台、script 剧本，讲稿、scene 事发地，现场、actor 演员。",
    "tip": "会读、会认、会说",
    "en": "documentary",
    "zh": "纪实节目，纪录片"
   },
   {
    "t": "🔤 拼读：单词重音",
    "kid": "长单词靠重音撑住：DOC-u-ment 纪录片、CE-leb-ri-ty 名人、in-ter-VIEW 采访、per-FOR-mance 表演。读不准就查音标，重音在哪个音节，就重读哪个音节。",
    "tip": "先找重音，再读整词",
    "en": "The interviewer asked the celebrity about the new film.",
    "zh": "主持人向那位名人询问了这部新电影。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Special effects 电影特效怎么做；本单元阅读：Lost in the Rainforest（环保电影脚本）；社会情感：创意思维；考试对接：A2 Key for Schools: Reading and Writing Part 7 / B1 Preliminary for Schools: Writing Part 1。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Special effects make films look real.",
    "zh": "特效让电影看起来像真的一样。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Plan and record an interview with a celebrity。考试对接：A2 Key for Schools: Reading and Writing Part 7 / B1 Preliminary for Schools: Writing Part 1。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Plan and record an interview with a celebrity.",
    "zh": "策划并录制一段对名人的采访。"
   },
   {
    "t": "🗣️ 开口说：聊聊电视节目",
    "kid": "问别人喜欢看什么：What do you like watching? I love comedies and chat shows. 说观点：I think documentary films are more interesting than horror films. 说频率：I watch cartoons every Saturday.",
    "tip": "说类型，说喜好",
    "en": "What do you like watching? I love comedies.",
    "zh": "你喜欢看什么？我喜欢看喜剧。"
   },
   {
    "t": "⚠️ 易错提醒：第二条件句别用 will",
    "kid": "第二条件句说的是假想的事：If I were a film star, I would make a wonderful movie.（不能用 will make）be 动词常用 were：If I were you …",
    "tip": "假想句里用 would，不用 will",
    "en": "If I were a film star, I would make a comedy.",
    "zh": "如果我是电影明星，我会拍一部喜剧。"
   },
   {
    "t": "🧠 词汇巧记：影视词分三组",
    "kid": "节目类型：documentary 纪录片、comedy 喜剧、chat show 访谈节目、action film 动作片、horror film 恐怖片、cartoon 动画片、series 连续剧、channel 频道、adverts 广告。剧组：actor 演员、audience 观众、interviewer 采访者、celebrity 名人、script 剧本、scene 场景、stage 舞台、costume 服装、performance 表演。",
    "tip": "节目一组，剧组一组",
    "en": "The actor read the script and went on the stage.",
    "zh": "演员读了剧本，然后走上舞台。"
   },
   {
    "t": "✍️ 小挑战：假如我是导演",
    "kid": "用第二条件句说你的电影梦：If I had money, I would make an action film. If I made a film, I would choose ... to be the star. 再用 have sth done 说一句：We would have the costumes made.",
    "tip": "假如……我就……",
    "en": "If I made a film, I would have the costumes made.",
    "zh": "如果我拍一部电影，我会请人做好戏服。"
   }
  ],
  "pu5-r3": [
   {
    "t": "🎯 复习聚焦：必须、结果、间接问、过去习惯、假想",
    "kid": "must / have to 说必须，mustn't 说禁止；so + 形容词 + that、such + 名词 + that 说“如此……以至于”；间接疑问句用陈述语序；used to 说过去的习惯；第二条件句 if + 过去式、would + 原形。",
    "tip": "必须、结果、问句、过去、假想",
    "en": "If I had more time, I would learn another language.",
    "zh": "如果我有更多时间，我会再学一门语言。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：job 工作、dream 梦想、goal 目标、success 成功、effort 努力、college 大学、festival 节日、Christmas 圣诞节、present 礼物、celebrate 庆祝、country 国家、language 语言、flag 旗帜、friendship 友谊。",
    "tip": "会读、会认、会说",
    "en": "job",
    "zh": "工作"
   },
   {
    "t": "🔤 拼读复习：b / v / w、疑问句语调、单词重音",
    "kid": "b 闭唇、v 咬唇、w 圆唇；一般疑问句升调、特殊疑问句降调；长单词先找重音（in-ter-VIEW、CE-leb-ri-ty）。",
    "tip": "唇形、语调、重音",
    "en": "Do you want to be famous? What is your dream?",
    "zh": "你想出名吗？你的梦想是什么？"
   },
   {
    "t": "⚠️ 易错提醒：间接疑问不倒装",
    "kid": "① Do you know where he is?（不是 where is he）② 第二条件句里用 would，不用 will。③ mustn't 是“禁止”，needn't 是“不必”，意思正好相反。",
    "tip": "不倒装、用 would、分清楚必须与禁止",
    "en": "Could you tell me where the college is?",
    "zh": "请问学院在哪里？"
   },
   {
    "t": "🧠 综合小测：谈谈你的梦想",
    "kid": "说五句：I want to go to college. I used to dream about it when I was little. If I worked hard, I would make it come true. Learning a language takes effort. Success comes from hard work!",
    "tip": "五句话，说说你的梦想",
    "en": "If I worked hard, I would make my dream come true.",
    "zh": "如果我努力，我就能让梦想成真。"
   }
  ]
 },
 "pu6": {
  "pu6-u1": [
   {
    "t": "📐 语法：形容词 + 介词",
    "kid": "有些形容词后面固定跟一个介词：keen on 热衷于、interested in 对……感兴趣、perfect for 正适合、good at 擅长。It is perfect for people who are keen on music.（它非常适合热爱音乐的人。）",
    "tip": "keen on、good at、interested in",
    "en": "It is perfect for people who are keen on music.",
    "zh": "它非常适合热爱音乐的人。"
   },
   {
    "t": "📐 语法：so 和 nor 的短答",
    "kid": "附和别人的肯定，用 So + 助动词 + 主语：I had lots of fun! — So did we!（我们也是！）附和否定，用 Nor + 助动词 + 主语：I don't know. — Nor do I.（我也不。）助动词要跟前一句一致。",
    "tip": "肯定用 So，否定用 Nor",
    "en": "I had lots of fun! So did we!",
    "zh": "我玩得很开心！我们也是！"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：音乐 · 描写性格的形容词。本单元要会读会认的 29 个词：pounds 英镑、shop assistant 店员、euros 欧元、change 改变、price 价格、cost 花费、return 退货、sell 卖、spend 花费、exchange 交换，互换、sale 出售，销售、for sale 待售，出售、reduce 减少，降低、second-hand 旧的，二手的、damage 损坏，损失、reasonable 有道理的，合情理的、interested 感兴趣的，关心的、afraid 害怕的、proud 自豪的、keen 渴望的，热衷的、famous 著名的、review 复习、recording 录音，录像、stage 舞台、spectacular 壮观的，令人惊叹的、string 线，细绳，带子、upset 使心烦意乱，使生气、bossy 好指挥人的，专横的、reliable 可靠的，可信赖的。",
    "tip": "会读、会认、会说",
    "en": "pounds",
    "zh": "英镑"
   },
   {
    "t": "🔤 拼读：辅音连缀的连读",
    "kid": "辅音连缀要连着读，中间不能加元音：play /pleɪ/（不是“泼—类”）、practise、bring、street、strong。两个辅音挤在一起时，前一个轻轻带过，重音放在后面的元音上。",
    "tip": "两个辅音一口气，中间别塞元音",
    "en": "The band will play in the street.",
    "zh": "乐队将在街上演奏。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Eighteenth-century music 贝多芬与莫扎特；本单元阅读：The Concert（日记）；社会情感：社交情感技能：自信；考试对接：Preliminary for Schools: Reading Part 1 / Listening Part 1。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Mozart and Beethoven wrote famous music long ago.",
    "zh": "莫扎特和贝多芬很久以前就写出了著名的音乐。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a concert review。考试对接：Preliminary for Schools: Reading Part 1 / Listening Part 1。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Write a concert review.",
    "zh": "写一篇音乐会评论。"
   },
   {
    "t": "🗣️ 开口说：聊聊音乐",
    "kid": "说说你的音乐生活：I am keen on music. I play the guitar in a band. My sister is good at singing. I love pop concerts! 用上 keen on 和 good at。",
    "tip": "热衷用 keen on，擅长用 good at",
    "en": "I play the guitar in a band.",
    "zh": "我在乐队里弹吉他。"
   },
   {
    "t": "⚠️ 易错提醒：乐器前面要加 the",
    "kid": "play the piano、play the guitar、play the violin，乐器前面加 the；球类前不加：play football。说“擅长”：be good at + 名词或动词-ing：She is good at singing.",
    "tip": "乐器加 the，球类不加",
    "en": "She is good at playing the piano.",
    "zh": "她擅长弹钢琴。"
   },
   {
    "t": "🧠 词汇巧记：音乐人到齐",
    "kid": "music 音乐 → musician 音乐家；piano 钢琴 → pianist 钢琴家；violin 小提琴 → violinist 小提琴手；drum 鼓 → drummer 鼓手。concert 音乐会、band 乐队、stage 舞台、practise 练习、perform 表演、instrument 乐器。",
    "tip": "词尾 -ist / -er 变成“人”",
    "en": "The drummer practises with the band.",
    "zh": "鼓手和乐队一起练习。"
   },
   {
    "t": "✍️ 小挑战：音乐会观后感",
    "kid": "用 So did I / Nor did I 和同学对答：I loved the concert! — So did I! I don't like drums. — Nor do I! 再说说你最喜欢的乐器。",
    "tip": "肯定 So，否定 Nor",
    "en": "I loved the concert. So did my friend.",
    "zh": "我很喜欢这场音乐会。我朋友也是。"
   }
  ],
  "pu6-u2": [
   {
    "t": "📐 语法：关系从句",
    "kid": "关系从句贴在名词后面给它加说明：人用 who，物用 which / that，地方用 where。My cousins who live in Portugal speak Portuguese.（住在葡萄牙的那些表亲说葡萄牙语。）",
    "tip": "人 who，物 which，地方 where",
    "en": "My cousins who live in Portugal speak Portuguese.",
    "zh": "我那些住在葡萄牙的表亲说葡萄牙语。"
   },
   {
    "t": "📐 语法：more / fewer / less … than",
    "kid": "比数量：可数名词复数用 more / fewer + than：more tourists than before、fewer cars；不可数名词用 more / less + than：less water than people。最高级：the most tourists、the fewest cars、the least water、the best、the worst。",
    "tip": "可数 fewer，不可数 less",
    "en": "People can drink less water than camels.",
    "zh": "人喝的水比骆驼少。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：大洲、语言与文化 · 我们周围的地方。本单元要会读会认的 26 个词：harbour 港口、hike 徒步、cliff 悬崖，峭壁、fancy <英，非正式> 喜欢，想要、stalls 摊位，货摊、narrow 狭窄的，狭小的、however 然而、used to 过去常常、climate change 气候变化，气候变迁、costumes 服装、landscape 风景，景色、look after 照顾，照料、bay 湾、campsite 露营地，营地、canal boat 运河船、seaside 海边、valley 山谷，溪谷，谷地、scenery 风景，景色、cheerful 欢快的，高兴的、classical music 古典音乐、DJ 流行音乐播音员，流行音乐节目主持人、disco 迪斯科，的士高，迪斯科舞曲、hip-hop 嘻哈、opera 歌剧、studio 录音室，播音室，演播室、folk music 民间音乐。",
    "tip": "会读、会认、会说",
    "en": "harbour",
    "zh": "港口"
   },
   {
    "t": "🔤 拼读：比较结构的重音",
    "kid": "比较句里重音落在对比的词上：People drink LESS water than CAMELS. 比较对象 camels 和 less 都要读清楚，两个意群之间稍作停顿。",
    "tip": "重音落在对比词上",
    "en": "Oceans are much bigger than seas.",
    "zh": "海洋比海大得多。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Coral reefs 珊瑚礁；本单元阅读：Festivals round the world（杂志文章）；社会情感：社交情感技能：拥抱其他文化；考试对接：Preliminary for Schools: Speaking Part 1 / Reading Part 4。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Coral reefs are home to many animals.",
    "zh": "珊瑚礁是许多动物的家。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Create a class encyclopaedia。考试对接：Preliminary for Schools: Speaking Part 1 / Reading Part 4。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Create a class encyclopaedia.",
    "zh": "制作一本班级百科全书。"
   },
   {
    "t": "🗣️ 开口说：介绍我的国家",
    "kid": "介绍一个国家或者一座城市：This is China. It is in Asia. People speak Chinese here. There is a long river in my country. 用上 who / which / where 加一句说明。",
    "tip": "先说哪里，再说语言",
    "en": "The river is longer than the other rivers in my country.",
    "zh": "这条河比我国其他河流都长。"
   },
   {
    "t": "⚠️ 易错提醒：fewer 和 less 别混",
    "kid": "fewer 后面跟可数名词复数：fewer cars、fewer tourists；less 后面跟不可数名词：less water、less time。最高级对应 the fewest 和 the least。",
    "tip": "fewer 数得清，less 数不清",
    "en": "There are fewer tourists here than in the city.",
    "zh": "这里的游客比城里少。"
   },
   {
    "t": "🧠 词汇巧记：大洲、国家、语言",
    "kid": "世界词：world 世界、continent 大洲、country 国家、ocean 海洋、sea 海、mountain 山、river 河、map 地图。语言词常带 -ese 或 -ish：Chinese、Portuguese、English、Spanish、French、German。",
    "tip": "语言词，多带 -ese / -ish",
    "en": "Portuguese and Spanish are different languages.",
    "zh": "葡萄牙语和西班牙语是不同的语言。"
   },
   {
    "t": "✍️ 小挑战：世界之最排行榜",
    "kid": "用 the most / the fewest / the best 说三句：China has the most people. Antarctica has the fewest tourists. I think Chinese food is the best! 再说一句比较级。",
    "tip": "最……说出来",
    "en": "China has more people than Portugal.",
    "zh": "中国的人口比葡萄牙多。"
   }
  ],
  "pu6-u3": [
   {
    "t": "📐 语法：动词 + 动名词 / 不定式",
    "kid": "有些动词后面跟 to do：need to do、want to do、decide to do；有些跟 doing：enjoy doing、fancy doing、keep doing。They need to sleep and play!（它们需要睡觉和玩耍。）",
    "tip": "need to do，enjoy doing",
    "en": "They need to sleep and play!",
    "zh": "它们需要睡觉和玩耍！"
   },
   {
    "t": "📐 语法：动名词作主语和宾语",
    "kid": "动名词（动词 + -ing）可以当名词用，能放在句首作主语：Shopping is great!（购物真棒！）She's keen on learning about tea.（她热衷于了解茶。）介词后面也要用 -ing。",
    "tip": "动词加 -ing，就能当名词",
    "en": "Shopping is great!",
    "zh": "购物真棒！"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：购物词 · 购物场景。本单元要会读会认的 6 个词：bargain 便宜货，减价品、price 价格、cash 现款，现金、dollars 美元、cents cent 的复数形式、discount 减价，折扣。",
    "tip": "会读、会认、会说",
    "en": "bargain",
    "zh": "便宜货，减价品"
   },
   {
    "t": "🔤 拼读：gerunds 发音",
    "kid": "动名词词尾 -ing 读 /ɪŋ/，舌根轻轻抬起：shopping、learning、swimming、reading。不要读成 /ɪn/，更不要把 g 单独读出来。",
    "tip": "-ing 读 /ɪŋ/，别读成 in",
    "en": "Learning about money is interesting.",
    "zh": "了解金钱的知识很有意思。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：The history of money 货币的历史；本单元阅读：Where's Wanda?（故事）；社会情感：社交情感技能：珍惜收到的礼物；考试对接：Preliminary for Schools: Speaking Part 3 / Reading Part 6。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Money has a long history, from shells to coins.",
    "zh": "货币有着漫长的历史，从贝壳到硬币。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Present tips on shopping。考试对接：Preliminary for Schools: Speaking Part 3 / Reading Part 6。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Present tips on shopping.",
    "zh": "做一份购物小贴士。"
   },
   {
    "t": "🗣️ 开口说：购物用语",
    "kid": "购物四句话：Can I help you? I'm looking for a T-shirt. How much is it? It's too expensive. 决定买就说：I'll take it!",
    "tip": "问价、说贵、决定买",
    "en": "I am looking for a T-shirt.",
    "zh": "我在找一件T恤。"
   },
   {
    "t": "⚠️ 易错提醒：介词后面用 -ing",
    "kid": "be keen on learning、be good at swimming、be interested in buying——介词 on / at / in 后面都要用动词的 -ing 形式。",
    "tip": "介词后面，动词加 -ing",
    "en": "She is keen on learning about prices.",
    "zh": "她热衷于了解价格。"
   },
   {
    "t": "🧠 词汇巧记：购物词成串",
    "kid": "shop 商店、store 店铺、supermarket 超市、market 市场、price 价格、cheap 便宜的、expensive 昂贵的、buy 买、sell 卖、pay 付款。",
    "tip": "买、卖、付款，价格有高低",
    "en": "I buy food at the market, not at the expensive store.",
    "zh": "我在市场买食物，不在那家贵的商店买。"
   },
   {
    "t": "✍️ 小挑战：购物情景剧",
    "kid": "和同桌演一段购物对话：Can I help you? — I'm looking for ... How much is it? — It's ... 结尾说一句：Shopping is fun, but it's too expensive!",
    "tip": "问、答、评三连",
    "en": "Shopping is fun, but this price is too high.",
    "zh": "购物很有趣，但这个价格太高了。"
   }
  ],
  "pu6-r1": [
   {
    "t": "🎯 复习聚焦：介词搭配、短答、关系从句、比较、动名词",
    "kid": "keen on / good at / interested in 后面跟固定介词；So did I / Nor do I 用来附和别人；who / which / where 给名词加说明；fewer / less 比分多少；动词-ing 可以当主语。",
    "tip": "搭配、短答、说明、比较、动名词",
    "en": "I am keen on learning, and so is my friend.",
    "zh": "我热爱学习，我朋友也是。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：learn 学习、understand 明白、remember 记住、forget 忘记、spell 拼写、question 问题、rule 规则、protect 保护、team 团队、volunteer 志愿者、kind 善良的、honest 诚实的、patient 耐心的、careful 小心的。",
    "tip": "会读、会认、会说",
    "en": "learn",
    "zh": "学习"
   },
   {
    "t": "🔤 拼读复习：辅音连缀、比较重音、-ing",
    "kid": "play、street、bring 里两个辅音一口气读；比较句重读对比词（LESS water than CAMELS）；-ing 读 /ɪŋ/（learning、reading）。",
    "tip": "连缀、重音、-ing",
    "en": "My friend is learning to play the guitar.",
    "zh": "我朋友正在学弹吉他。"
   },
   {
    "t": "⚠️ 易错提醒：less 配不可数，fewer 配复数",
    "kid": "less water 但 fewer books；So / Nor 的助动词要跟上句一致；动名词作主语当单数：Reading is fun.（不是 Reading are fun.）",
    "tip": "less 不可数，fewer 可数",
    "en": "Reading is more fun than watching TV.",
    "zh": "阅读比看电视更有趣。"
   },
   {
    "t": "🧠 综合小测：自我介绍升级版",
    "kid": "五句话：I am keen on music. I am good at English. I have a friend who lives near me. I read fewer books than my sister, but I learn more. So do I!",
    "tip": "五句话，把自己介绍清楚",
    "en": "I am good at English, and my friend is too.",
    "zh": "我擅长英语，我朋友也是。"
   }
  ],
  "pu6-u4": [
   {
    "t": "📐 语法：被动语态复习",
    "kid": "被动语态 = be + 过去分词：Singapore Airport was built to be fun.（新加坡机场建得很有趣。）现在完成时被动用 has / have been + 过去分词。要强调“东西被怎样”时用被动更好。",
    "tip": "be + 过去分词",
    "en": "Singapore Airport was built to be fun.",
    "zh": "新加坡机场建得很有趣。"
   },
   {
    "t": "📐 语法：短语动词与宾语",
    "kid": "短语动词如 put on、take off、turn on、pick up。宾语是名词，放中间或后面都行：He put on his trunks. = He put his trunks on. 宾语是代词，必须放中间：He put them on.（不能说 put on them）",
    "tip": "代词放中间：put them on",
    "en": "He put on his swimming trunks.",
    "zh": "他穿上了泳裤。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：乘飞机旅行 · 周边出行。本单元要会读会认的 24 个词：airport 机场、boarding pass 登机牌，登机证，登机卡（乘客登机前须出示的有效凭证、check-in 办理登机、入住等手续，报到，登记、departures 出发，离开，启程、arrivals 到达，抵达、duty-free 免税的，免关税的、gate 大门、take off 脱下，取下，拆下、land 陆地、exchange rate 汇率，兑换率，汇价、announcement 公告、security 保护措施，安全工作、hot air balloon 热气球、airship 飞艇，飞船、spaceport 宇航中心，航天发射场、ferry 渡船，摆渡、passport 护照、luggage 行李、tunnel 隧道，地道、tram <英>有轨电车、tour guide 导游、guide book 指南书，旅行指南、backpacker 背包旅行者，背包客、waiting room 等候室，候诊室。",
    "tip": "会读、会认、会说",
    "en": "airport",
    "zh": "机场"
   },
   {
    "t": "🔤 拼读：弱读形式",
    "kid": "英语小词常弱读：to → /tə/、for → /fə/、of → /əv/、and → /ən/、a → /ə/。弱读让句子节奏更自然，重音落在有实在意思的词上。",
    "tip": "小词轻读，实词重读",
    "en": "We went to the airport and got on the plane.",
    "zh": "我们去了机场，然后登上了飞机。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Women aviators 女飞行员 Amy Johnson；本单元阅读：How we got back from our holiday（科幻故事）；社会情感：社交情感技能：保持冷静；考试对接：Preliminary for Schools: Reading Part 2 / Listening Part 2。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Amy Johnson was a famous woman aviator.",
    "zh": "艾米·约翰逊是一位著名的女飞行员。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a travel guide。考试对接：Preliminary for Schools: Reading Part 2 / Listening Part 2。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Write a travel guide.",
    "zh": "写一本旅行指南。"
   },
   {
    "t": "🗣️ 开口说：机场值机",
    "kid": "在机场说的话：Here is my passport and my ticket. Where is the gate? I have one suitcase. The plane leaves at ten. 用 We are flying to ... 说说你要去哪儿。",
    "tip": "护照、机票、登机口",
    "en": "Where is the gate for the plane?",
    "zh": "飞机的登机口在哪里？"
   },
   {
    "t": "⚠️ 易错提醒：代词放中间",
    "kid": "turn it on、turn it off、put them on、take it off——代词一定插在短语动词中间；名词可以放两边：turn on the light = turn the light on。",
    "tip": "代词插中间，名词随意",
    "en": "It is hot, so I take my jacket off.",
    "zh": "天很热，所以我脱掉了外套。"
   },
   {
    "t": "🧠 词汇巧记：飞行词全家福",
    "kid": "airport 机场、plane 飞机、flight 航班、ticket 机票、passport 护照、suitcase 行李箱、luggage 行李、gate 登机口、seat 座位、pilot 飞行员。",
    "tip": "出门坐飞机，十词全齐",
    "en": "The pilot walked through the airport with his suitcase.",
    "zh": "飞行员提着行李箱穿过机场。"
   },
   {
    "t": "✍️ 小挑战：旅行小日记",
    "kid": "用被动语态和短语动词写三句：The airport was built in 2010. We put our luggage on the plane. The plane took off at ten.",
    "tip": "被建成、放上去、起飞",
    "en": "We put our suitcase on the plane and the plane took off.",
    "zh": "我们把行李箱放上飞机，飞机起飞了。"
   }
  ],
  "pu6-u5": [
   {
    "t": "📐 语法：一般过去时 vs 现在完成时",
    "kid": "ago、yesterday、last year 配一般过去时：Ten days ago, I borrowed some books. already、never、ever、just 配现在完成时：I have never felt so great! 时间短语决定时态。",
    "tip": "ago 配过去，never / already 配完成",
    "en": "Ten days ago, I borrowed some books.",
    "zh": "十天前，我借了一些书。"
   },
   {
    "t": "📐 语法：过去完成时",
    "kid": "说“过去的过去”，用 had + 过去分词：There were two essay questions that I hadn't seen!（有两道作文题我之前从没见过！）常和 already、never、before 连用。",
    "tip": "had + 过去分词 = 过去的过去",
    "en": "There were two essay questions that I hadn't seen!",
    "zh": "有两道作文题我以前从没见过！"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：教育 · 个人感受。本单元要会读会认的 9 个词：certificate 证明，证书、instructions 用法说明，操作指南、essay 短文，论说文、information 消息，资料，情报、level 水平、mark 分数、project 项目，计划、term 学期、test 测验。",
    "tip": "会读、会认、会说",
    "en": "certificate",
    "zh": "证明，证书"
   },
   {
    "t": "🔤 拼读：句子重音",
    "kid": "英语里实词（名词、动词、形容词）通常重读，小词（a、the、of、to）轻轻带过：I BORROWED some BOOKS ten DAYS AGO. 重音放在信息词上，听的人才抓得住重点。",
    "tip": "实词重读，小词轻读",
    "en": "I studied hard and passed the exam.",
    "zh": "我努力学习，通过了考试。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Education in the past 100 年前的学校；本单元阅读：My first camping trip（故事）；社会情感：社交情感技能：面对恐惧；考试对接：Preliminary for Schools: Reading Part 5 / Writing Part 2 (an article or a story)。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Schools were very different a hundred years ago.",
    "zh": "一百年前的学校非常不一样。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Do a quiz。考试对接：Preliminary for Schools: Reading Part 5 / Writing Part 2 (an article or a story)。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Do a quiz.",
    "zh": "做一次知识问答。"
   },
   {
    "t": "🗣️ 开口说：聊聊考试",
    "kid": "问感受：How was the exam? 回答：It was hard, but I passed. 用过去完成时说考前的事：I had studied a lot before the test. 老师说：You did very well!",
    "tip": "考完试，说过去",
    "en": "I had studied a lot before the exam.",
    "zh": "考试前我已经学了很多。"
   },
   {
    "t": "⚠️ 易错提醒：ago 别配完成时",
    "kid": "不能说 I have borrowed books ten days ago. 有 ago 就用过去式：I borrowed books ten days ago. 有 just / already / never 才用完成时。",
    "tip": "ago 用过去式，just / already 用完成时",
    "en": "I finished my homework an hour ago.",
    "zh": "我一小时前写完了作业。"
   },
   {
    "t": "🧠 词汇巧记：学习词一串",
    "kid": "school 学校、class 班级、lesson 课、teacher 老师、student 学生、learn 学习、study 学习、question 问题、answer 回答、essay 作文、mark 分数、exam 考试、textbook 课本、notebook 笔记本、library 图书馆。",
    "tip": "从学校到考试一条龙",
    "en": "I studied in the library and got a good mark.",
    "zh": "我在图书馆学习，得了一个好分数。"
   },
   {
    "t": "✍️ 小挑战：我的学习经历",
    "kid": "用三种时态各说一句：I borrowed a book yesterday. I have read three books this week. I had never read that book before.",
    "tip": "过去、完成、过去的过去",
    "en": "I had never read that book before yesterday.",
    "zh": "昨天之前我从没读过那本书。"
   }
  ],
  "pu6-u6": [
   {
    "t": "📐 语法：情态动词表推测",
    "kid": "猜东西是什么：很肯定用 must（It must be an old printer.），觉得不可能用 can't（It cannot be an ice-cream maker.），有点可能用 might。情态动词后面都跟动词原形。",
    "tip": "must 一定，can't 不可能，might 可能",
    "en": "It must be an old printer.",
    "zh": "那一定是一台旧打印机。"
   },
   {
    "t": "📐 语法：现在完成进行时",
    "kid": "说“从过去一直做到现在”，用 have / has been + 动词-ing：I have been working full-time for the last four years.（过去四年我一直在全职工作。）强调动作一直在持续。",
    "tip": "have been doing：一直在做",
    "en": "I have been working full-time for the last four years.",
    "zh": "过去四年我一直在全职工作。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：职业 · 工作。本单元要会读会认的 21 个词：architect 建筑师、programmer 程序员，程序设计员、postal worker 邮递员、hairdresser 美发师，理发师、actor 演员、librarian 图书馆馆长，图书馆管理员、scientist 科学家、sailor 水手、publisher 出版者，出版商，出版社、politician 从政者，政治家、full-time 全职的，全日制的，专职的、part-time 兼职的，非全日制的，部分时间的、unemployed 未被雇用的，失业的、colleague 同事，同僚、earn 赚得，挣钱、quit <美，非正式>停止，戒掉、career 职业，事业、salary 薪金，薪水、boss 上司，领导，领班、retire 退职，退休、staff 全体员工，全体雇员。",
    "tip": "会读、会认、会说",
    "en": "architect",
    "zh": "建筑师"
   },
   {
    "t": "🔤 拼读：词群的连读",
    "kid": "连读让英语顺起来：辅音结尾 + 元音开头要连起来，an old printer 读成“a-nold printer”，turn it off 读成“turn-it-off”。元音之间轻轻加 /j/ 或 /w/：I am → I-yam，go on → go-won。",
    "tip": "辅音接元音，连起来读",
    "en": "I have been working in an old office.",
    "zh": "我一直在一家旧办公室工作。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Economic sectors 产业链与服务；本单元阅读：The daydreamer（故事）；社会情感：社交情感技能：主动进取；考试对接：Preliminary for Schools: Listening Part 4 / Reading Part 6。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Different jobs help a city work well.",
    "zh": "各行各业让城市运转起来。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write about your dream job。考试对接：Preliminary for Schools: Listening Part 4 / Reading Part 6。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Write about your dream job.",
    "zh": "写一写你梦想的工作。"
   },
   {
    "t": "🗣️ 开口说：职业猜谜",
    "kid": "猜猜同学的理想职业：It must be a doctor — he helps sick people. It can't be a driver — drivers work on the road. 把你的理由说出来。",
    "tip": "must 猜肯定，can't 猜不可能",
    "en": "It must be a doctor. He helps sick people.",
    "zh": "那一定是医生。他帮助病人。"
   },
   {
    "t": "⚠️ 易错提醒：mustn't 不是“不可能”",
    "kid": "表示“一定不”的猜测用 can't：He can't be at home; the lights are off. mustn't 是“不许做”，别混：You mustn't run in the street.",
    "tip": "can't 不可能，mustn't 不许",
    "en": "He cannot be a cook — he never cooks!",
    "zh": "他不可能是厨师——他从不做饭！"
   },
   {
    "t": "🧠 词汇巧记：职业词尾巴",
    "kid": "doctor 医生、nurse 护士、driver 司机、writer 作家、scientist 科学家、artist 艺术家、pilot 飞行员、engineer 工程师、manager 经理。dream job 理想工作、full-time 全职、part-time 兼职、interview 面试。",
    "tip": "-ist / -er 常表示做这事的人",
    "en": "The writer has been working on a book for two years.",
    "zh": "这位作家两年来一直在写一本书。"
   },
   {
    "t": "✍️ 小挑战：我的工作小访谈",
    "kid": "用现在完成进行时说说你一直在做的事：I have been learning English for six years. 再猜同桌的理想工作：You must want to be a scientist!",
    "tip": "have been doing 说一直做某事",
    "en": "I have been learning English for six years.",
    "zh": "我学英语已经六年了。"
   }
  ],
  "pu6-r2": [
   {
    "t": "🎯 复习聚焦：被动、短语动词、完成与推测",
    "kid": "be + 过去分词说被动：The computer was made in China. 代词放短语动词中间：turn it on。have been doing 说一直在做；had done 说过去的过去；must / can't / might 猜可能性。",
    "tip": "被动、短语、完成、推测",
    "en": "The computer was repaired and it is working now.",
    "zh": "电脑修好了，现在能用了。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：computer 电脑、screen 屏幕、video 视频、magazine 杂志、environment 环境、recycle 回收利用、energy 能源、fresh 新鲜的、history 历史、future 未来、continue 继续、change 改变、become 变成、grow 生长。",
    "tip": "会读、会认、会说",
    "en": "computer",
    "zh": "电脑"
   },
   {
    "t": "🔤 拼读复习：弱读、连读、句子重音",
    "kid": "to / for / of / and 轻轻读；辅音接元音要连读（turn it on → turn-it-on）；实词重读，小词轻读（I BORROWED some BOOKS）。",
    "tip": "弱读、连读、重音",
    "en": "I turned on the computer and checked my email.",
    "zh": "我打开电脑，查看了电子邮件。"
   },
   {
    "t": "⚠️ 易错提醒：mustn't 不等于 can't",
    "kid": "mustn't 是“不许做”；can't 是“不可能”的猜测；must 是“一定”的猜测。had done 是过去的过去，别和 have done 混。",
    "tip": "can't 不可能，mustn't 不许",
    "en": "It cannot be Tom — he is at school.",
    "zh": "不可能是汤姆——他在学校。"
   },
   {
    "t": "🧠 综合小测：科技小侦探",
    "kid": "五句：Someone has downloaded the program. It was downloaded by my brother. He had finished it before dinner. He must be a computer fan. Turn it on and see!",
    "tip": "五句话，破一个小案",
    "en": "Someone has downloaded the program.",
    "zh": "有人下载了这个程序。"
   }
  ],
  "pu6-u7": [
   {
    "t": "📐 语法：间接引语",
    "kid": "转述别人的话叫间接引语，时态往往往后退一格：He said she could walk in a circle or go to jail.（他说她要么绕圈走，要么进监狱。）直接引语里的 can 变 could，am / is 变 was。",
    "tip": "转述时态退一格",
    "en": "He said she could walk in a circle or go to jail!",
    "zh": "他说她要么绕圈走，要么进监狱！"
   },
   {
    "t": "📐 语法：间接引语的疑问句",
    "kid": "转述疑问句用 asked + if / whether 或疑问词，后面用陈述语序：Luis asked Clara why her hair was wet.（路易斯问克拉拉为什么头发湿了。）Luis asked Dan if he could tell him the answer. 不能再把 is / did 提前。",
    "tip": "asked + 疑问词 + 陈述语序",
    "en": "Luis asked Clara why her hair was wet.",
    "zh": "路易斯问克拉拉为什么头发湿了。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：新闻报道 · 转述动词。本单元要会读会认的 20 个词：cucumber 黄瓜、pear 梨、spinach 菠菜、rice 米饭、cream 奶油，乳脂、interrupt 打断，打扰、starter 开胃菜、main course 主菜、tuna 金枪鱼、claim 声称，断言、demand 强烈要求、dessert 甜点、scream 尖叫、complain 诉说、whisper 耳语，低语，小声说、suggest 建议、curry 咖喱菜肴、coconut 椰子、ask 问、reply 回答，答复。",
    "tip": "会读、会认、会说",
    "en": "cucumber",
    "zh": "黄瓜"
   },
   {
    "t": "🔤 拼读：对比重音",
    "kid": "对比重音用来纠正信息：LUIS asked CLARA, not Dan. NOT my hair — HER hair! 想强调哪个词，就把哪个词读得又重又清楚。",
    "tip": "要纠正谁，就重读谁",
    "en": "Luis asked Clara, not Dan, about the news.",
    "zh": "路易斯问的是克拉拉，不是丹，关于那条新闻。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Forensic science 指纹的发明；本单元阅读：The hours（报纸文章）；社会情感：社交情感技能：诚实；考试对接：Preliminary for Schools: Reading Part 3 / Listening Part 2。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Fingerprints can help the police find the truth.",
    "zh": "指纹能帮助警方找到真相。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a news report。考试对接：Preliminary for Schools: Reading Part 3 / Listening Part 2。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Write a news report.",
    "zh": "写一篇新闻报道。"
   },
   {
    "t": "🗣️ 开口说：转述一句话",
    "kid": "转述时，is 变 was，can 变 could，人称也要跟着变：Sherlock says: 'The evidence is important.' → Sherlock said the evidence was important.",
    "tip": "is 变 was，can 变 could",
    "en": "The reporter said the story was important.",
    "zh": "记者说那条报道很重要。"
   },
   {
    "t": "⚠️ 易错提醒：间接引语别倒装",
    "kid": "问句转述后不能再倒装：She asked me where I lived.（不是 where did I live）转述是“陈述语序”。",
    "tip": "疑问词后面不用 did / is 提前",
    "en": "She asked me where I lived.",
    "zh": "她问我住在哪里。"
   },
   {
    "t": "🧠 词汇巧记：新闻词一串",
    "kid": "news 新闻、reporter 记者、story 故事、article 文章、police 警察、rule 规则、law 法律、crime 犯罪、witness 目击者、evidence 证据、safe 安全的、danger 危险、protect 保护、jail 监狱。",
    "tip": "记者、证据、警察、法律",
    "en": "The witness told the police about the crime.",
    "zh": "目击者向警方讲述了那起罪行。"
   },
   {
    "t": "✍️ 小挑战：当一次小记者",
    "kid": "采访同桌一个问题，再向全班转述：I asked Tom what his favourite news story was. Tom said he liked stories about animals.",
    "tip": "先采访，再转述",
    "en": "I asked Tom what his favourite news story was.",
    "zh": "我问汤姆他最喜欢哪条新闻。"
   }
  ],
  "pu6-u8": [
   {
    "t": "📐 语法：反身代词",
    "kid": "反身代词表示“……自己”：myself、yourself、himself、herself、itself、ourselves、yourselves、themselves。We really enjoyed ourselves!（我们玩得真开心！）My mum makes them herself.（我妈妈亲自做的。）",
    "tip": "自己做事，用 -self / -selves",
    "en": "We really enjoyed ourselves!",
    "zh": "我们玩得真开心！"
   },
   {
    "t": "📐 语法：too 和 enough",
    "kid": "too + 形容词 + to do 表示“太……而不能做”：They are too messy to hold in your hands.（它们太乱了，没法拿在手里。）形容词 + enough + to do 表示“足够……能做”：It is not sweet enough for me to want to drink.（不够甜，我不想喝。）",
    "tip": "too … to do 太而不能，enough to do 足够能",
    "en": "They are too messy to hold in your hands.",
    "zh": "它们太乱了，没法拿在手里。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：三道式套餐 · 描写食物。本单元要会读会认的 17 个词：junk food 垃圾食品、greasy 沾油脂的，油污的、treat myself 款待自己、convenient 方便的，便利的、chef 厨师，主厨、tasty 美味的、independent 自治的，独立的、nutrition 营养，滋养、table manners 餐桌礼仪、savoury 咸味的、dessert 甜点、main course 主菜、starter 开胃菜、creamy 含奶油的，含油脂的、cuisine 烹饪，风味、ingredients 原料，配料，成分、recipe 烹饪法，食谱。",
    "tip": "会读、会认、会说",
    "en": "greasy",
    "zh": "沾油脂的，油污的"
   },
   {
    "t": "🔤 拼读：语调",
    "kid": "语调能表达态度：列举东西时，前面几项用升调，最后一项用降调：I'd like soup ↗, salad ↗ and rice ↘. 说完一个完整意思时，句尾降调，表示“说完了”。",
    "tip": "列举先升后降",
    "en": "I would like some soup and some rice.",
    "zh": "我想要一些汤和米饭。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Food labels 学会看食品标签；本单元阅读：The girl who turned blue（剧本）；社会情感：社交情感技能：努力带来成功；考试对接：Preliminary for Schools: Listening Part 3 / Speaking Part 4。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "Reading food labels helps us choose healthy food.",
    "zh": "看食品标签能帮我们选择健康食物。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a café review。考试对接：Preliminary for Schools: Listening Part 3 / Speaking Part 4。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Write a café review.",
    "zh": "写一篇咖啡馆评论。"
   },
   {
    "t": "🗣️ 开口说：在餐馆点菜",
    "kid": "点菜四句话：I'd like some noodles, please. What's in the soup? Could we have the bill, please? 觉得好吃就说：It's delicious!",
    "tip": "点菜、问料、要账单",
    "en": "I would like some noodles, please.",
    "zh": "我想要一些面条，谢谢。"
   },
   {
    "t": "⚠️ 易错提醒：too … to do 里别加 not",
    "kid": "This soup is too hot to eat.（这汤太烫了，喝不了。）不能说 too hot to not eat。enough 放在形容词后面：hot enough，不是 enough hot。",
    "tip": "too 后不加 not，enough 放在形容词后",
    "en": "The soup is too hot to eat now.",
    "zh": "这汤现在太烫了，喝不了。"
   },
   {
    "t": "🧠 词汇巧记：中西美食",
    "kid": "dumpling 饺子、noodle 面条、soup 汤、rice 米饭、chicken 鸡肉、beef 牛肉、salad 沙拉、fruit 水果、vegetable 蔬菜、dessert 甜点。点菜：menu 菜单、waiter 服务员、bill 账单。",
    "tip": "好吃的东西，一样一样记",
    "en": "I ordered soup, chicken and rice from the menu.",
    "zh": "我照菜单点了汤、鸡肉和米饭。"
   },
   {
    "t": "✍️ 小挑战：餐馆点评",
    "kid": "用 too / enough 和反身代词点评：The waiter was friendly. The dessert was too sweet for me. I really enjoyed our meal!",
    "tip": "点评一句话，too / enough 用上",
    "en": "The dessert was too sweet for me.",
    "zh": "这道甜点对我来说太甜了。"
   }
  ],
  "pu6-u9": [
   {
    "t": "📐 语法：第一 / 第二条件句复习",
    "kid": "真实可能用第一条件句：If it is sunny this weekend, I will play football.（如果周末天晴，我就踢足球。）假想用第二条件句：If I had wings, I would fly to the moon.（如果我长了翅膀，我就飞到月球。）",
    "tip": "可能用 will，假想用 would",
    "en": "If it is sunny this weekend, I will play football and fly my kite.",
    "zh": "如果周末天晴，我就去踢足球、放风筝。"
   },
   {
    "t": "📐 语法：I wish …",
    "kid": "“要是……就好了”用 I wish + 过去式：I wish it was snowing today.（要是今天下雪就好了。）I wish I could talk to animals.（要是我能和动物说话就好了。）wish 后面的时态往过去退一格。",
    "tip": "I wish + 过去式：要是……就好了",
    "en": "I wish it was snowing today.",
    "zh": "要是今天下雪就好了。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：天气 · 天气形容词。本单元要会读会认的 15 个词：freezing 极冷的、snowy 下雪的、icy 冰冷的、dry 干的、mild 不严重的，轻微的、wet 湿的、humid 潮湿的，湿热的、cool 凉爽、typical 典型的，有代表性的、weather forecast 天气预报，天气预测、thunderstorm 雷雨，雷暴，雷雨交加、lightning 闪电、blizzard 暴风雪、drizzle 下毛毛雨，下蒙蒙细雨、breeze 微风，和风。",
    "tip": "会读、会认、会说",
    "en": "freezing",
    "zh": "极冷的"
   },
   {
    "t": "🔤 拼读：条件句的语调",
    "kid": "条件句前一半（if 从句）句尾稍升，后一半（主句）句尾下降：If it rains ↗, we will stay at home ↘. 让听的人知道“话还没说完”，最后再落定。",
    "tip": "if 句稍升，主句降",
    "en": "If it rains, we will stay at home.",
    "zh": "如果下雨，我们就待在家里。"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Wild weather 飓风的形成；本单元阅读：Lost in the hills（故事）；社会情感：社交情感技能：觉察决定对他人影响；考试对接：Preliminary for Schools: Reading Part 1 (an email) / Speaking Part 3。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": "A hurricane is a very strong storm with heavy rain and wind.",
    "zh": "飓风是夹着暴雨和狂风的强风暴。"
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Present a weather forecast。考试对接：Preliminary for Schools: Reading Part 1 (an email) / Speaking Part 3。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会",
    "en": "Present a weather forecast.",
    "zh": "做一次天气预报展示。"
   },
   {
    "t": "🗣️ 开口说：说说天气计划",
    "kid": "聊天气：It will be sunny tomorrow. If it rains, take your umbrella. I wish it was summer now! 用 if 说一个计划，用 wish 说一个心愿。",
    "tip": "if 说计划，wish 说心愿",
    "en": "If it rains, take your umbrella.",
    "zh": "如果下雨，带上你的雨伞。"
   },
   {
    "t": "⚠️ 易错提醒：wish 后面别用现在时",
    "kid": "I wish it was sunny.（不是 I wish it is sunny.）I wish I could fly.（不是 I wish I can fly.）wish 后面的动词要往过去退一格。",
    "tip": "wish 后面用过去式",
    "en": "I wish I could fly a plane.",
    "zh": "要是我会开飞机就好了。"
   },
   {
    "t": "🧠 词汇巧记：天气词加 y 变形容词",
    "kid": "rain → rainy、snow → snowy、wind → windy、cloud → cloudy、storm → stormy、fog → foggy。名词加 y 就成形容词：a rainy day 雨天、a stormy night 暴风雨之夜。",
    "tip": "名词加 y，变成天气形容词",
    "en": "It was a stormy night with heavy rain and lightning.",
    "zh": "那是一个暴雨倾盆、电闪雷鸣的夜晚。"
   },
   {
    "t": "✍️ 小挑战：天气心愿单",
    "kid": "用 I wish 和条件句写三句：I wish it would snow tomorrow. If it snows, we will make a snowman. If I were a weather reporter, I would work on TV.",
    "tip": "心愿 + 条件，一起说",
    "en": "If it snows tomorrow, we will make a snowman.",
    "zh": "如果明天下雪，我们就堆雪人。"
   }
  ],
  "pu6-r3": [
   {
    "t": "🎯 复习聚焦：转述、自己、程度、条件与愿望",
    "kid": "转述疑问句用 asked + 疑问词 + 陈述语序；反身代词 myself / ourselves；too ... to do 与 enough to do；if + will / would；I wish + 过去式。",
    "tip": "转述、自己、程度、条件、愿望",
    "en": "I wish I had enough money to buy it.",
    "zh": "要是有足够的钱买它就太好了。"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：money 钱、price 价格、choice 选择、chance 机会、journey 旅途、culture 文化、language 语言、foreign 外国的、abroad 国外、explain 解释、success 成功、review 复习、believe 相信、practice 练习。",
    "tip": "会读、会认、会说",
    "en": "money",
    "zh": "钱"
   },
   {
    "t": "🔤 拼读复习：语调、对比重音、词群连读",
    "kid": "列举时先升后降；纠正信息时重读对比词（NOT this one — THAT one）；辅音接元音连读（an old price → a-nold price）。",
    "tip": "语调、对比、连读",
    "en": "This price is high, but that one is higher.",
    "zh": "这个价格高，但那个更高。"
   },
   {
    "t": "⚠️ 易错提醒：间接引语不倒装，wish 用过去式",
    "kid": "She asked me where I bought it.（不是 where did I buy it）I wish it was cheaper.（不是 is cheaper）too expensive to buy，不是 too expensive to not buy。",
    "tip": "不倒装、用过去式",
    "en": "She asked me where I bought the product.",
    "zh": "她问我在哪里买的这个产品。"
   },
   {
    "t": "🧠 综合小测：购物情景对话",
    "kid": "五句：Can I help you? I'm looking for a cheap one. This one is too expensive. If I had more money, I would buy it. I wish I could!",
    "tip": "五句话，逛一次商店",
    "en": "This one is too expensive, so I will not buy it.",
    "zh": "这个太贵了，所以我不买。"
   }
  ]
 }
};

window.POWERUP_POINTS = POWERUP_POINTS;
