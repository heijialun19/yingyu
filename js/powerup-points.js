/* ============================================================
   Power Up 知识点卡 v4（2026-12-16）
   · L1-L3：原卡不动（6 张/单元：手写语法讲解 + 词汇 + 拼读 + 拓展 …）
   · L4-L6：每个官方语法点单独一张（附例句）+ 本单元词汇 + 单元任务与考试
   · 自动生成自 _pu/build_v4_points.py（可重跑，幂等）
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
   }
  ]
 },
 "pu4": {
  "pu4-u0": [
   {
    "t": "📐 语法：复习 Level 3 全部语法",
    "kid": "新学年欢迎回来！把 Level 3 学过的自我介绍、have got、like 和过去式捡起来复习一遍，很快就能进入状态。",
    "tip": "本单元语法",
    "en": ""
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：主角人名 · 人物描写。本单元要会读会认的 8 个词：welcome 欢迎、friend 朋友、boy 男孩、girl 女孩、name 名字、happy 开心的、twin 双胞胎、family 家。",
    "tip": "会读、会认、会说",
    "en": "welcome",
    "zh": "欢迎"
   }
  ],
  "pu4-u1": [
   {
    "t": "📐 语法：might/may 表推测",
    "kid": "猜事情用 might 或 may：It might be hot.（可能很热）You may need boots.（你可能需要靴子）。不定代词一族要记牢：everywhere 到处、somewhere 某处、anywhere 任何处、nowhere 无处；人用 everyone / someone / anyone / no-one，物用 everything / something / anything / nothing。",
    "tip": "本单元语法",
    "en": "It might be hot."
   },
   {
    "t": "📐 语法：不定代词 everywhere/somewhere/anywhe",
    "kid": "本单元的语法点：不定代词 everywhere/somewhere/anywhere/nowhere、everyone/someone/anyone/no-one、everything/something/anything/nothing",
    "tip": "本单元语法"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：月份与序数词 · 旅程。本单元要会读会认的 14 个词：month 月份、year 年、first 首先、last 最后的、next 下一个、trip 旅程、travel 旅行、journey 旅途、ticket 票、map 地图、warm 温暖、cool 凉爽、hot 热、raincoat 雨衣。",
    "tip": "会读、会认、会说",
    "en": "month",
    "zh": "月份"
   },
   {
    "t": "🔤 拼读：月份词的重音",
    "kid": "本单元的拼读/语音点是 月份词的重音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "month"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：What's the climate like? 气候与气候带 · The Arabian Desert；本单元阅读：The lion of the Seas（儿童百科条目）；社会情感：文化意识；考试对接：A2 Reading and Writing。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Plan a trip with a friend。考试对接：A2 Reading and Writing。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu4-u2": [
   {
    "t": "📐 语法：一般过去时复习：规则与不规则动词 + ago",
    "kid": "说「多久以前」把 ago 放在时间后面：three days ago 三天前。too 表示太多（带贬义）：There is too much pollution.；enough 表示足够：There is not enough ice. 过去式不规则变化要背：go→went、sleep→slept。",
    "tip": "本单元语法",
    "en": "We got here three days ago."
   },
   {
    "t": "📐 语法：too 和 enough",
    "kid": "本单元的语法点：too 和 enough（There is too much pollution. / There is not enough ice.）",
    "tip": "本单元语法",
    "en": "There is too much pollution."
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：自然界 · 动物。本单元要会读会认的 16 个词：earth 地球、sky 天空、star 星星、moon 月亮、sun 太阳、tree 树、flower 花、river 河、mountain 大山、sea 大海、panda 熊猫、tiger 老虎、lion 狮子、elephant 大象、bird 小鸟、fish 鱼。",
    "tip": "会读、会认、会说",
    "en": "earth",
    "zh": "地球"
   },
   {
    "t": "🔤 拼读：silent e 不发音的 e",
    "kid": "本单元的拼读/语音点是 silent e 不发音的 e。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "earth"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Save our world 濒危动物 · Animals in Australia；本单元阅读：When Dad lost his glasses（诗歌）；社会情感：系统思维 · 欣赏相互依存；考试对接：A2 Listening。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Make an explorer's expedition diary。考试对接：A2 Listening。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu4-u3": [
   {
    "t": "📐 语法：现在完成时表经历",
    "kid": "问「你有没有做过某事」用 Have you ever …?：Have you ever won a race? 已经做完了用 already：I have already taken 100 photos. 还没做用 yet（放句尾）：I have not seen the pyramids yet. 刚刚做完用 just：We have just finished in Brazil.",
    "tip": "本单元语法",
    "en": "Have you ever won a competition?"
   },
   {
    "t": "📐 语法：现在完成时 + just/already/yet",
    "kid": "本单元的语法点：现在完成时 + just/already/yet（I have already taken more than 100 photos. / I have not seen the pyramids yet.）",
    "tip": "本单元语法"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：比赛 · 音乐与节日。本单元要会读会认的 12 个词：race 比赛、winner 获胜者、music 音乐、song 歌曲、dance 跳舞、sing 唱歌、game 游戏、win 赢、party 聚会、play 玩、photo 照片、year 年。",
    "tip": "会读、会认、会说",
    "en": "race",
    "zh": "比赛"
   },
   {
    "t": "🔤 拼读：b 和 v 的辨音",
    "kid": "本单元的拼读/语音点是 b 和 v 的辨音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "race"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Making music history 乐器的历史 · Brazilian carnival music；本单元阅读：The local football hero（真实故事）；社会情感：创意思维；考试对接：A2 Listening。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Have a quiz party。考试对接：A2 Listening。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu4-u4": [
   {
    "t": "📐 语法：过去进行时",
    "kid": "过去某一刻正在做的事用 was/were + 动词-ing：I was looking for my ticket when it started to rain. 「从过去某点持续到现在」用 since（起点）或 for（时长）：since I was a teenager / for 22 years。",
    "tip": "本单元语法",
    "en": "We were waiting at the bus stop when it started to rain."
   },
   {
    "t": "📐 语法：现在完成时 + since/for",
    "kid": "本单元的语法点：现在完成时 + since/for（I have worked in restaurants since I was a teenager.）",
    "tip": "本单元语法"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：提供/承诺/请求的动词 · 报时。本单元要会读会认的 14 个词：o'clock 点钟、hour 小时、minute 分钟、today 今天、tonight 今晚、tomorrow 明天、yesterday 昨天、now 现在、early 早、late 晚、day 天、week 星期、wait 等待、look 看。",
    "tip": "会读、会认、会说",
    "en": "o'clock",
    "zh": "点钟"
   },
   {
    "t": "🔤 拼读：ee 的多种拼法",
    "kid": "本单元的拼读/语音点是 ee 的多种拼法。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "o'clock"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Time zones 时区 · New Year celebrations around the world；本单元阅读：The legend of Mother Mountain（传说）；社会情感：数字素养 · 欣赏相互依存；考试对接：A2 Listening。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a chain story。考试对接：A2 Listening。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu4-u5": [
   {
    "t": "📐 语法：will/won't",
    "kid": "天气预报用 will：It will snow tonight. 否定 won't。说「因为」用 because（接原因），说「所以」用 so（接结果）：We did not go skiing because it was foggy. / It was foggy, so we did not ski.",
    "tip": "本单元语法",
    "en": "We will not go outside today."
   },
   {
    "t": "📐 语法：连词 so 和 because",
    "kid": "本单元的语法点：连词 so 和 because（We did not go skiing because it was foggy. / We could not see very well, so it was not safe to ski.）",
    "tip": "本单元语法",
    "en": "We did not go skiing because it was foggy."
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：季节与天气 · 冬季。本单元要会读会认的 16 个词：weather 天气、snow 雪、rain 雨、wind 风、cloud 云、hot 热、cold 冷、warm 温暖、cool 凉爽、sunny 晴朗的、rainy 下雨的、windy 刮风的、snowy 下雪的、cloudy 多云的、raincoat 雨衣、umbrella 雨伞。",
    "tip": "会读、会认、会说",
    "en": "weather",
    "zh": "天气"
   },
   {
    "t": "🔤 拼读：-er / -ar / -or 结尾复习",
    "kid": "本单元的拼读/语音点是 -er / -ar / -or 结尾复习。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "weather"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Spring, summer, autumn, winter 四季成因 · Climate in Argentina；本单元阅读：Tomás and the snowman（真实故事）；社会情感：创意思维；考试对接：A2 Speaking。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Prepare a TV weather report。考试对接：A2 Speaking。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu4-u6": [
   {
    "t": "📐 语法：反义疑问句",
    "kid": "反义疑问句：前面肯定后面就否定，前面否定后面就肯定——You are a mechanic, aren't you? / You cannot fix robots, can you? 回应别人用短问句：I have got a problem. — Have you?",
    "tip": "本单元语法",
    "en": "You are a mechanic, aren't you?"
   },
   {
    "t": "📐 语法：短问句",
    "kid": "本单元的语法点：短问句（I have got a problem. — Have you? / I cannot find my mobile phone. — Can't you?）",
    "tip": "本单元语法"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：职业 · 职场。本单元要会读会认的 14 个词：job 工作、work 工作、doctor 医生、nurse 护士、teacher 老师、driver 司机、farmer 农民、worker 工人、cook 厨师、pilot 飞行员、scientist 科学家、police 警察、robot 机器人、computer 电脑。",
    "tip": "会读、会认、会说",
    "en": "job",
    "zh": "工作"
   },
   {
    "t": "🔤 拼读：复合名词的重音",
    "kid": "本单元的拼读/语音点是 复合名词的重音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "job"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Inventions and robotics 发明与机器人 · South Korean inventions；本单元阅读：Buddie has fun（科幻故事）；社会情感：情感发展 · 数字素养；考试对接：A2 Reading and Writing。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Prepare for a job interview。考试对接：A2 Reading and Writing。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu4-u7": [
   {
    "t": "📐 语法：过去分词 seen/found/driven/ridden/ta",
    "kid": "过去分词是完成时和被动语态的积木：seen、found、taken、broken…。说「被用来做某事」用 be used to do 或 be used for doing：They were used to bury the kings. / It is used for teaching people.",
    "tip": "本单元语法"
   },
   {
    "t": "📐 语法：be used for/to",
    "kid": "本单元的语法点：be used for/to（They were used to bury the Egyptian kings. / They are used for teaching people about the Ancient Egyptians.）",
    "tip": "本单元语法",
    "en": "They were used to bury the Egyptian kings."
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：家中物品 · 描写物品的形容词。本单元要会读会认的 16 个词：home 家、house 房子、door 门、window 窗户、table 桌子、sofa 沙发、lamp 台灯、kitchen 厨房、bedroom 卧室、chair 椅子、bed 床、big 大的、small 小的、new 新的、round 圆的、black 黑色。",
    "tip": "会读、会认、会说",
    "en": "home",
    "zh": "家"
   },
   {
    "t": "🔤 拼读：j 的拼法",
    "kid": "本单元的拼读/语音点是 j 的拼法。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "home"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Time machines 物品的演化 · The pyramids of Ancient Egypt；本单元阅读：The boy king（历史小说）；社会情感：社会责任；考试对接：A2 Reading and Writing。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Make a poster about a household object。考试对接：A2 Reading and Writing。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu4-u8": [
   {
    "t": "📐 语法：will 和 going to",
    "kid": "打算做的事用 be going to：We are going to have a special visitor. 预测用 will：Some people think we will live on Mars. 三种过去时（一般 / 进行 / 完成）按场景选，讲故事时尤其要分清。",
    "tip": "本单元语法",
    "en": "We are going to have a special visitor."
   },
   {
    "t": "📐 语法：过去时态总复习",
    "kid": "本单元的语法点：过去时态总复习",
    "tip": "本单元语法"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：太空 · 冒险词汇。本单元要会读会认的 14 个词：star 星星、moon 月亮、sky 天空、earth 地球、sun 太阳、plane 飞机、ship 轮船、boat 小船、light 轻的、high 高的、far 远的、first 首先、photo 照片、game 游戏。",
    "tip": "会读、会认、会说",
    "en": "star",
    "zh": "星星"
   },
   {
    "t": "🔤 拼读：s + 辅音连缀",
    "kid": "本单元的拼读/语音点是 s + 辅音连缀。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "star"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Preparing for Mars 火星探索 · The International Space Station；本单元阅读：My space blog（博客）；社会情感：想象替代未来；考试对接：A2 Reading and Writing。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a space mission report。考试对接：A2 Reading and Writing。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu4-u9": [
   {
    "t": "📐 语法：It smells/tastes/looks/feels/sou",
    "kid": "闻起来 / 尝起来 / 看起来像什么用感官动词 + like：It smells like carrot cake. / It looked like a nest. 「让某人觉得怎么样」用 make + 人 + 形容词：The smell is making me hungry.",
    "tip": "本单元语法",
    "en": "It felt like dry grass."
   },
   {
    "t": "📐 语法：make somebody + adjective",
    "kid": "本单元的语法点：make somebody + adjective（The smell is making me hungry.）",
    "tip": "本单元语法",
    "en": "The smell is making me hungry."
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：三餐与零食 · 烹饪。本单元要会读会认的 14 个词：breakfast 早餐、lunch 午餐、dinner 晚餐、rice 米饭、bread 面包、egg 鸡蛋、milk 牛奶、cake 蛋糕、sweet 甜的、chocolate 巧克力、biscuit 饼干、cook 厨师、eat 吃、drink 喝。",
    "tip": "会读、会认、会说",
    "en": "breakfast",
    "zh": "早餐"
   },
   {
    "t": "🔤 拼读：sh 的拼法",
    "kid": "本单元的拼读/语音点是 sh 的拼法。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "breakfast"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：How chocolate is made 巧克力生产 · Traditional food in the UK；本单元阅读：The gingerbread girl's adventure（童话改编）；社会情感：情感发展 · 欣赏文化多样性；考试对接：A2 Reading and Writing。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Invent a new recipe。考试对接：A2 Reading and Writing。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu4-r1": [
   {
    "t": "🎯 语法聚焦：复习：enjoy+doing、序数词、最高级初步",
    "kid": "先看例句：Science is interesting, but math is hard. —— 它用的就是本单元核心「复习：enjoy+doing、序数词、最高级初步」。本单元任务里就会反复用到：A2 Flyers 收官练 + A2 Key 入门题。",
    "tip": "复习：enjoy+doing、序数词、最高级初步",
    "en": "Science is interesting, but math is hard.",
    "zh": "复习 1-3"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：English 英语、math 数学、science 科学、homework 作业、subject 学科、hour 小时、minute 分钟、quarter 一刻钟、whale 鲸鱼、dolphin 海豚、shark 鲨鱼、octopus 章鱼、sea 大海、island 岛。",
    "tip": "会读、会认、会说",
    "en": "English",
    "zh": "英语"
   },
   {
    "t": "🔤 拼读词族：sh（如 English / shark）",
    "kid": "English、shark 都属于 sh 词族——同一组字母读同一个音。点开词卡上的拼读行，跟着读三遍，见词就能读。",
    "tip": "sh 词族",
    "en": "English",
    "zh": "拼读词族"
   },
   {
    "t": "📝 A2 Flyers → A2 Key · Key Reading & Writing Part 4（完形填空）",
    "kid": "本单元任务：A2 Flyers 收官练 + A2 Key 入门题。 学完这些词和句型，A2 Flyers → A2 Key 的「Key Reading & Writing Part 4（完形填空）」你就有把握了——考的就是它们。",
    "tip": "Key Reading & Writing Part 4（完形填空）",
    "en": "math",
    "zh": "考试重点词"
   },
   {
    "t": "🧠 记忆加速",
    "kid": "English：England 英格兰 + -ish 表「某国的」 ｜ math：math 是 mathematics 的缩写，来自希腊语 manthanein（学习）——数学就是「学习」的学问 ｜ science：science 来自拉丁 scire（知道）——science 就是「知道的东西」。conscious（有意识的）同根",
    "tip": "词库记忆法",
    "en": "English / math / science",
    "zh": "记忆加速"
   }
  ],
  "pu4-r2": [
   {
    "t": "🎯 语法聚焦：复习：will、have to、性格形容词",
    "kid": "先看例句：It rained for two hours last night. —— 它用的就是本单元核心「复习：will、have to、性格形容词」。本单元任务里就会反复用到：A2 Key 题型练：Reading Part 2。",
    "tip": "复习：will、have to、性格形容词",
    "en": "It rained for two hours last night.",
    "zh": "复习 4-6"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：spring 春天、summer 夏天、autumn 秋天、season 季节、storm 暴风雨、temperature 温度、raincoat 雨衣、umbrella 雨伞、wash 洗、cook 厨师、kitchen 厨房、clock 钟、kind 善良的、honest 诚实的。",
    "tip": "会读、会认、会说",
    "en": "spring",
    "zh": "春天"
   },
   {
    "t": "🔤 拼读词族：er（如 summer / temperature）",
    "kid": "summer、temperature 都属于 er 词族——同一组字母读同一个音。点开词卡上的拼读行，跟着读三遍，见词就能读。",
    "tip": "er 词族",
    "en": "summer",
    "zh": "拼读词族"
   },
   {
    "t": "📝 A2 Flyers → A2 Key · Key Listening Part 2（听对话填空）",
    "kid": "本单元任务：A2 Key 题型练：Reading Part 2。 学完这些词和句型，A2 Flyers → A2 Key 的「Key Listening Part 2（听对话填空）」你就有把握了——考的就是它们。",
    "tip": "Key Listening Part 2（听对话填空）",
    "en": "summer",
    "zh": "考试重点词"
   },
   {
    "t": "🧠 记忆加速",
    "kid": "spring：spring 原意是「跳/涌出」——草木从土里「跳」出来 ｜ summer：summer 夏天——太热了，太阳在头顶猛晒 ｜ autumn：autumn 来自拉丁 autumnus（n 不发音）",
    "tip": "词库记忆法",
    "en": "spring / summer / autumn",
    "zh": "记忆加速"
   }
  ],
  "pu4-r3": [
   {
    "t": "🎯 语法聚焦：复习：How much、be going to、媒体与艺术词",
    "kid": "先看例句：The shopping list has ten things on it. —— 它用的就是本单元核心「复习：How much、be going to、媒体与艺术词」。本单元任务里就会反复用到：A2 Key 模拟题：Listening Part 2。",
    "tip": "复习：How much、be going to、媒体与艺术词",
    "en": "The shopping list has ten things on it.",
    "zh": "复习 7-9"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：money 钱、price 价格、expensive 昂贵的、market 市场、size 尺码、travel 旅行、ticket 票、beach 海滩、photo 照片、TV 电视、phone 电话、piano 钢琴、concert 音乐会、cartoon 动画片。",
    "tip": "会读、会认、会说",
    "en": "money",
    "zh": "钱"
   },
   {
    "t": "🔤 语音拼读：money",
    "kid": "点开本单元词卡的拼读行，按音节把 money 读准，再连读整词。",
    "tip": "见词能读",
    "en": "money",
    "zh": "拼读示范词"
   },
   {
    "t": "📝 A2 Flyers → A2 Key · Key Speaking Part 2（图片讨论）",
    "kid": "本单元任务：A2 Key 模拟题：Listening Part 2。 学完这些词和句型，A2 Flyers → A2 Key 的「Key Speaking Part 2（图片讨论）」你就有把握了——考的就是它们。",
    "tip": "Key Speaking Part 2（图片讨论）",
    "en": "price",
    "zh": "考试重点词"
   },
   {
    "t": "🧠 记忆加速",
    "kid": "money：money 钱——来自拉丁 Moneta（铸钱女神）！ ｜ price：price 来自拉丁 pretium（价值）——precious（珍贵的）同根 ｜ expensive：expensive = ex-（出）+ pens（付）+ -ive：要「付出去」很多的",
    "tip": "词库记忆法",
    "en": "money / price / expensive",
    "zh": "记忆加速"
   }
  ]
 },
 "pu5": {
  "pu5-u1": [
   {
    "t": "📐 语法：比较级形容词、副词与 as … as",
    "kid": "比较级：more expensive than（比…更贵）、fits better（更合身）；同级比较 as … as：It is not as heavy as the grey jacket. 时刻表类的将来用一般现在时：The show starts at one o'clock tomorrow.",
    "tip": "本单元语法",
    "en": "The blue jacket is more expensive than the grey jacket, but it fits better."
   },
   {
    "t": "📐 语法：一般现在时表将来",
    "kid": "本单元的语法点：一般现在时表将来（What time does the fashion show start tomorrow?）",
    "tip": "本单元语法",
    "en": "What time does the fashion show start tomorrow?"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：衣服 · 衣服部件。本单元要会读会认的 16 个词：shirt 衬衫、T-shirt T恤、dress 连衣裙、skirt 短裙、pants 裤子、shorts 短裤、coat 大衣、sweater 毛衣、jacket 夹克、hat 帽子、cap 鸭舌帽、shoe 鞋、sock 袜子、clothes 衣服、scarf 围巾、glove 手套。",
    "tip": "会读、会认、会说",
    "en": "shirt",
    "zh": "衬衫"
   },
   {
    "t": "🔤 拼读：复数 s 的发音",
    "kid": "本单元的拼读/语音点是 复数 s 的发音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "shirt"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Clothes throughout history 服饰的过去、现在与未来；本单元阅读：King Canute's day on the beach（面对挫折的故事）；社会情感：情感发展 · 探索解决方案；考试对接：A2 Key for Schools: Reading and Writing Part 1 / Listening Part 1。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Plan a fashion show。考试对接：A2 Key for Schools: Reading and Writing Part 1 / Listening Part 1。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu5-u2": [
   {
    "t": "📐 语法：第一条件句",
    "kid": "恒真条件用零条件句：If you press this button, it turns on.（按就亮，永远成立）将来可能发生用第一条件句：If something breaks, a robot will fix it.——if 从句用现在时，主句用 will。",
    "tip": "本单元语法",
    "en": "If something breaks, a robot will fix it."
   },
   {
    "t": "📐 语法：零条件句",
    "kid": "本单元的语法点：零条件句（If you press this button, it turns on.）",
    "tip": "本单元语法",
    "en": "If you press this button, it turns on."
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：科技 · 使用电脑的动词。本单元要会读会认的 12 个词：computer 电脑、robot 机器人、phone 电话、screen 屏幕、email 电子邮件、game 游戏、TV 电视、photo 照片、write 写、draw 画画、read 读书、play 玩。",
    "tip": "会读、会认、会说",
    "en": "computer",
    "zh": "电脑"
   },
   {
    "t": "🔤 拼读：双音节词的音节重音",
    "kid": "本单元的拼读/语音点是 双音节词的音节重音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "computer"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：How to make an app 什么是应用、怎么做一个；本单元阅读：The Tech Times（关于嫉妒的报纸文章）；社会情感：创意思维 · 沟通；考试对接：A2 Key for Schools: Speaking Part 1 / Reading and Writing Part 2。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Invent a piece of technology for a home of the future。考试对接：A2 Key for Schools: Speaking Part 1 / Reading and Writing Part 2。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu5-u3": [
   {
    "t": "📐 语法：一般现在时被动语态",
    "kid": "被动语态 = be + 过去分词，说「由谁决定」：The hosts are decided by the World Rugby Council. 提议三件套：Shall we watch…? / I think we should ask Mum. / Maybe we could look online.",
    "tip": "本单元语法",
    "en": "The hosts are decided by the World Rugby Council."
   },
   {
    "t": "📐 语法：shall/could/should 提议",
    "kid": "本单元的语法点：shall/could/should 提议（Shall we watch the wheelchair rugby? / I think we should ask Mum and Dad.）",
    "tip": "本单元语法",
    "en": "Shall we watch the wheelchair rugby?"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：运动 · 运动动作、人物与装备。本单元要会读会认的 16 个词：football 足球、basketball 篮球、ping-pong 乒乓球、baseball 棒球、swim 游泳、run 跑、jump 跳、skate 滑冰、ski 滑雪、ride 骑、race 比赛、win 赢、winner 获胜者、exercise 锻炼、climb 爬、throw 扔。",
    "tip": "会读、会认、会说",
    "en": "football",
    "zh": "足球"
   },
   {
    "t": "🔤 拼读：元音发音",
    "kid": "本单元的拼读/语音点是 元音发音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "football"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Practice makes perfect 运动员赛前怎么训练吃睡；本单元阅读：The Spartan Princess（关于坚持的漫画）；社会情感：创意思维；考试对接：A2 Key for Schools: Listening Part 2 / Reading and Writing Part 5。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Create a news report about a sporting event。考试对接：A2 Key for Schools: Listening Part 2 / Reading and Writing Part 5。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu5-u4": [
   {
    "t": "📐 语法：现在完成时 + how long/for/since",
    "kid": "问「持续多久了」用 How long + 现在完成时：How long has your arm been sore? 回答用 for（时长）或 since（起点）：for three days / since yesterday。已安排好的将来用现在进行时：I am seeing the doctor again.",
    "tip": "本单元语法",
    "en": "How long has your arm been sore?"
   },
   {
    "t": "📐 语法：现在进行时表将来",
    "kid": "本单元的语法点：现在进行时表将来（I am seeing the doctor again.）",
    "tip": "本单元语法"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：事故与疾病 · 健康与医药。本单元要会读会认的 16 个词：doctor 医生、nurse 护士、hospital 医院、medicine 药、hurt 受伤、head 头、tooth 牙齿、ear 耳朵、eye 眼睛、sick 生病的、rest 休息、safe 安全的、danger 危险、help 帮助、arm 手臂、well 好/井。",
    "tip": "会读、会认、会说",
    "en": "doctor",
    "zh": "医生"
   },
   {
    "t": "🔤 拼读：句子重音",
    "kid": "本单元的拼读/语音点是 句子重音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "doctor"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Making lives better 科学如何改善生活；本单元阅读：The £20,000 adventure（关于情绪的故事）；社会情感：情感发展 · 学会学习；考试对接：A2 Key for Schools: Reading and Writing Part 4 / Listening Part 4。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Make a wellness diary。考试对接：A2 Key for Schools: Reading and Writing Part 4 / Listening Part 4。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu5-u5": [
   {
    "t": "📐 语法：prefer、would prefer 和 would rath",
    "kid": "「更喜欢」三兄弟：I prefer eating salad.（prefer + doing）/ I would prefer to have salmon. / I would rather have steak. 过去被动：Pizza was first made in Italy. / The cookies were invented by Ruth Wakefield.",
    "tip": "本单元语法"
   },
   {
    "t": "📐 语法：一般过去时被动语态",
    "kid": "本单元的语法点：一般过去时被动语态（Pizza was first made in southern Italy! / Chocolate-chip cookies were invented by Ruth Wakefield!）",
    "tip": "本单元语法",
    "en": "Pizza was first made in southern Italy!"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：烹饪食材 · 烹饪动作与装备。本单元要会读会认的 16 个词：rice 米饭、noodle 面条、egg 鸡蛋、bread 面包、cake 蛋糕、milk 牛奶、cook 厨师、make 制作、eat 吃、drink 喝、delicious 美味的、fruit 水果、vegetable 蔬菜、sweet 甜的、chicken 鸡肉、beef 牛肉。",
    "tip": "会读、会认、会说",
    "en": "rice",
    "zh": "米饭"
   },
   {
    "t": "🔤 拼读：动词过去式结尾的发音",
    "kid": "本单元的拼读/语音点是 动词过去式结尾的发音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "rice"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Healthy eating 为什么有些食物对健康有益；本单元阅读：A very interesting week in the life of Juana Sánchez（关于情绪管理的日记）；社会情感：情感发展 · 系统思维；考试对接：A2 Key for Schools: Listening Part 5 / Reading and Writing Part 7。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Present a traditional food or dish。考试对接：A2 Key for Schools: Listening Part 5 / Reading and Writing Part 7。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu5-u6": [
   {
    "t": "📐 语法：a few/a little/a lot of/lots of",
    "kid": "数量词分家：可数用 a few（a few toy cars）、不可数用 a little（a little water）、大量用 lots of。环保提议用反义疑问收尾：We could be more friendly, could we not? / We should not throw plastic here, should we?",
    "tip": "本单元语法",
    "en": "There are a lot of old clothes in this box."
   },
   {
    "t": "📐 语法：反义疑问句",
    "kid": "本单元的语法点：反义疑问句（We could be more environmentally friendly, could we not? / We should not throw plastic into the wrong bin, should we?）",
    "tip": "本单元语法",
    "en": "We could be more environmentally friendly, could we not?"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：家 · 环境。本单元要会读会认的 16 个词：tree 树、flower 花、water 水、air 空气、rubbish 垃圾、earth 地球、home 家、house 房子、garden 花园、plant 植物、save 拯救、green 绿色、bird 小鸟、fish 鱼、duck 鸭子、grass 草。",
    "tip": "会读、会认、会说",
    "en": "tree",
    "zh": "树"
   },
   {
    "t": "🔤 拼读：schwa 弱央元音",
    "kid": "本单元的拼读/语音点是 schwa 弱央元音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "tree"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Ecosystems 城市里的动物家园；本单元阅读：The fall of a Mayan city（保护环境的故事）；社会情感：推动积极改变 · 系统思维；考试对接：A2 Key for Schools: Speaking Part 2 / Reading and Writing Part 6。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Discover how schools could be more environmentally friendly。考试对接：A2 Key for Schools: Speaking Part 2 / Reading and Writing Part 6。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu5-u7": [
   {
    "t": "📐 语法：have to/don't have to/needn't/mu",
    "kid": "「必须」两兄弟：have to（外界要求）/ must（自己强烈觉得）：I really must study. 不必 = needn't，禁止 = mustn't。「如此…以至于」：I felt so scared that I wanted to go home! / I took such a deep breath that everyone heard it!",
    "tip": "本单元语法",
    "en": "You need not worry — you have studied a lot."
   },
   {
    "t": "📐 语法：so … that / such … that",
    "kid": "本单元的语法点：so … that / such … that（I felt so scared that I wanted to go home!）",
    "tip": "本单元语法"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：感受与情绪 · 身心健康。本单元要会读会认的 14 个词：happy 开心的、sad 难过的、angry 生气的、tired 累的、excited 兴奋的、afraid 害怕的、smile 微笑、cry 哭、laugh 笑、feel 感觉、brave 勇敢的、kind 善良的、friend 朋友、family 家。",
    "tip": "会读、会认、会说",
    "en": "happy",
    "zh": "开心的"
   },
   {
    "t": "🔤 拼读：/b/ /v/ /w/ 辨音",
    "kid": "本单元的拼读/语音点是 /b/ /v/ /w/ 辨音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "happy"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Emotional awareness 同理心与情绪表达；本单元阅读：The cowboy who cried wolf（诚实的故事）；社会情感：情感发展；考试对接：A2 Key for Schools: Reading and Writing Part 3 / Listening Part 3。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Make a feelings chart。考试对接：A2 Key for Schools: Reading and Writing Part 3 / Listening Part 3。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu5-u8": [
   {
    "t": "📐 语法：间接疑问句",
    "kid": "客气地问长句用间接疑问句（陈述语序）：Could you tell us what that big building is, please? 说「过去的习惯」用 used to：People did not use to have running water. They used to collect water from the well.",
    "tip": "本单元语法",
    "en": "Could you tell us what that big building is, please?"
   },
   {
    "t": "📐 语法：used to / didn't use to",
    "kid": "本单元的语法点：used to / didn't use to（People didn't use to have running water in their kitchens.）",
    "tip": "本单元语法",
    "en": "People didn't use to have running water in their kitchens."
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：城市游览 · 拜访新地方。本单元要会读会认的 16 个词：city 城市、park 公园、zoo 动物园、shop 商店、supermarket 超市、hospital 医院、library 图书馆、cinema 电影院、museum 博物馆、hotel 旅馆、restaurant 餐馆、street 街道、road 马路、bridge 桥、building 大楼、station 车站。",
    "tip": "会读、会认、会说",
    "en": "city",
    "zh": "城市"
   },
   {
    "t": "🔤 拼读：疑问句的语调",
    "kid": "本单元的拼读/语音点是 疑问句的语调。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "city"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Responsible tourism 假期如何爱护景点；本单元阅读：The case of the Butterfly Diamond（管理压力的故事）；社会情感：创意思维 · 社会责任；考试对接：A2 Key for Schools: Reading and Writing Part 4 / B1 Preliminary for Schools: Reading Part 6。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Plan a city visit。考试对接：A2 Key for Schools: Reading and Writing Part 4 / B1 Preliminary for Schools: Reading Part 6。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu5-u9": [
   {
    "t": "📐 语法：have / get something done",
    "kid": "「让别人做好某事」用 have / get something done：We are having the costumes made.（我们正在找人做戏服）假想句用第二条件句（过去式 + would）：If I had 250 million euros, I would give lots of it to charity.",
    "tip": "本单元语法",
    "en": "We are having the costumes made."
   },
   {
    "t": "📐 语法：第二条件句",
    "kid": "本单元的语法点：第二条件句（If I had €250 million, I would give lots of it to charity.）",
    "tip": "本单元语法",
    "en": "If I had €250 million, I would give lots of it to charity."
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：影视类型 · 电视。本单元要会读会认的 12 个词：TV 电视、film 电影、cartoon 动画片、story 故事、music 音乐、song 歌曲、star 星星、photo 照片、dance 跳舞、sing 唱歌、game 游戏、book 书。",
    "tip": "会读、会认、会说",
    "en": "TV",
    "zh": "电视"
   },
   {
    "t": "🔤 拼读：单词重音",
    "kid": "本单元的拼读/语音点是 单词重音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "TV"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Special effects 电影特效怎么做；本单元阅读：Lost in the Rainforest（环保电影脚本）；社会情感：创意思维；考试对接：A2 Key for Schools: Reading and Writing Part 7 / B1 Preliminary for Schools: Writing Part 1。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Plan and record an interview with a celebrity。考试对接：A2 Key for Schools: Reading and Writing Part 7 / B1 Preliminary for Schools: Writing Part 1。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu5-r1": [
   {
    "t": "🎯 语法聚焦：复习：must/mustn't、描述事物、How often",
    "kid": "先看例句：Rubbish in the sea is bad for fish and whales. —— 它用的就是本单元核心「复习：must/mustn't、描述事物、How often」。本单元任务里就会反复用到：A2 Key 题型练：Reading Part 3。",
    "tip": "复习：must/mustn't、描述事物、How often",
    "en": "Rubbish in the sea is bad for fish and whales.",
    "zh": "复习 1-3"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：earth 地球、space 太空、plant 植物、air 空气、environment 环境、pollution 污染、rubbish 垃圾、recycle 回收利用、energy 能源、shape 形状、round 圆的、heavy 重的、health 健康、exercise 锻炼。",
    "tip": "会读、会认、会说",
    "en": "earth",
    "zh": "地球"
   },
   {
    "t": "🔤 语音拼读：earth",
    "kid": "点开本单元词卡的拼读行，按音节把 earth 读准，再连读整词。",
    "tip": "见词能读",
    "en": "earth",
    "zh": "拼读示范词"
   },
   {
    "t": "📝 A2 Key for Schools · Reading & Writing Part 7（看图写短文）",
    "kid": "本单元任务：A2 Key 题型练：Reading Part 3。 学完这些词和句型，A2 Key for Schools 的「Reading & Writing Part 7（看图写短文）」你就有把握了——考的就是它们。",
    "tip": "Reading & Writing Part 7（看图写短文）",
    "en": "space",
    "zh": "考试重点词"
   },
   {
    "t": "🧠 记忆加速",
    "kid": "earth：earth 地球——泥土/大地 ｜ space：space 来自拉丁 spatium（空间） ｜ plant：plant 来自拉丁 planta（脚掌/插枝）——plant 原是「插进土里的枝」",
    "tip": "词库记忆法",
    "en": "earth / space / plant",
    "zh": "记忆加速"
   }
  ],
  "pu5-r2": [
   {
    "t": "🎯 语法聚焦：复习：祈使指路、play the+乐器、邮件格式",
    "kid": "先看例句：A square has four sides, but a circle has none. —— 它用的就是本单元核心「复习：祈使指路、play the+乐器、邮件格式」。本单元任务里就会反复用到：A2 Key 题型练：Writing Part 6 便条。",
    "tip": "复习：祈使指路、play the+乐器、邮件格式",
    "en": "A square has four sides, but a circle has none.",
    "zh": "复习 4-6"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：map 地图、south 南方、direction 方向、left 左边、right 右边、piano 钢琴、guitar 吉他、violin 小提琴、song 歌曲、concert 音乐会、phone 电话、email 电子邮件、video 视频、news 新闻。",
    "tip": "会读、会认、会说",
    "en": "map",
    "zh": "地图"
   },
   {
    "t": "🔤 语音拼读：map",
    "kid": "点开本单元词卡的拼读行，按音节把 map 读准，再连读整词。",
    "tip": "见词能读",
    "en": "map",
    "zh": "拼读词族"
   },
   {
    "t": "📝 A2 Key for Schools · Listening Part 2（听对话填空）",
    "kid": "本单元任务：A2 Key 题型练：Writing Part 6 便条。 学完这些词和句型，A2 Key for Schools 的「Listening Part 2（听对话填空）」你就有把握了——考的就是它们。",
    "tip": "Listening Part 2（听对话填空）",
    "en": "south",
    "zh": "考试重点词"
   },
   {
    "t": "🧠 记忆加速",
    "kid": "map：map 是 mappa（布）的缩写——古人把世界画在布上 ｜ south：south 和 sun 同源——南边是太阳多、暖和的方向 ｜ direction：direction = di-（分开）+ reg（直）+ -ion：「指引着直走」。reg- = 直/王：correct 正确、regal 帝王的",
    "tip": "词库记忆法",
    "en": "map / south / direction",
    "zh": "记忆加速"
   }
  ],
  "pu5-r3": [
   {
    "t": "🎯 语法聚焦：复习：want to be、both/however、国家与语言",
    "kid": "先看例句：My goal is to pass the exam this year. —— 它用的就是本单元核心「复习：want to be、both/however、国家与语言」。本单元任务里就会反复用到：A2 Key 模拟题：Speaking Part 2。",
    "tip": "复习：want to be、both/however、国家与语言",
    "en": "My goal is to pass the exam this year.",
    "zh": "复习 7-9"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：job 工作、dream 梦想、goal 目标、success 成功、effort 努力、college 大学、festival 节日、Christmas 圣诞节、present 礼物、celebrate 庆祝、country 国家、language 语言、flag 旗帜、friendship 友谊。",
    "tip": "会读、会认、会说",
    "en": "job",
    "zh": "工作"
   },
   {
    "t": "🔤 语音拼读：job",
    "kid": "点开本单元词卡的拼读行，按音节把 job 读准，再连读整词。",
    "tip": "见词能读",
    "en": "job",
    "zh": "拼读示范词"
   },
   {
    "t": "📝 A2 Key for Schools · Speaking Part 2（图片讨论）",
    "kid": "本单元任务：A2 Key 模拟题：Speaking Part 2。 学完这些词和句型，A2 Key for Schools 的「Speaking Part 2（图片讨论）」你就有把握了——考的就是它们。",
    "tip": "Speaking Part 2（图片讨论）",
    "en": "dream",
    "zh": "考试重点词"
   },
   {
    "t": "🧠 记忆加速",
    "kid": "job：job 的原意是「一块/一项工作」——job 就是「一件活儿」 ｜ dream：dream 原意是「欢乐/音乐」——后来才指「梦」 ｜ goal：goal 原是「终点线」（古英语 gal 界限）",
    "tip": "词库记忆法",
    "en": "job / dream / goal",
    "zh": "记忆加速"
   }
  ]
 },
 "pu6": {
  "pu6-u1": [
   {
    "t": "📐 语法：形容词 + 介词",
    "kid": "形容词配固定介词：interested in（对…感兴趣）、keen on（热衷于）、perfect for（正适合）。附和别人的肯定用 So have we!（我们也是！）否定用 Nor do I.（我也不）。",
    "tip": "本单元语法",
    "en": "It is perfect for people who are keen on music."
   },
   {
    "t": "📐 语法：so 和 nor 的短答",
    "kid": "本单元的语法点：so 和 nor 的短答（I had lots of fun! So did we! / I don't know. Nor do I.）",
    "tip": "本单元语法"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：音乐 · 描写性格的形容词。本单元要会读会认的 14 个词：music 音乐、sing 唱歌、song 歌曲、dance 跳舞、piano 钢琴、guitar 吉他、drum 鼓、concert 音乐会、band 乐队、violin 小提琴、brave 勇敢的、friend 朋友、happy 开心的、play 玩。",
    "tip": "会读、会认、会说",
    "en": "music",
    "zh": "音乐"
   },
   {
    "t": "🔤 拼读：辅音连缀的连读",
    "kid": "本单元的拼读/语音点是 辅音连缀的连读。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "music"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Eighteenth-century music 贝多芬与莫扎特；本单元阅读：The Concert（日记）；社会情感：社交情感技能：自信；考试对接：Preliminary for Schools: Reading Part 1 / Listening Part 1。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a concert review。考试对接：Preliminary for Schools: Reading Part 1 / Listening Part 1。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu6-u2": [
   {
    "t": "📐 语法：关系从句",
    "kid": "关系从句给名词加说明：My cousins who live in Portugal speak Portuguese.（住在葡萄牙的表亲）比数量：可数用 fewer、不可数用 less——People can drink less water than camels. 最高级 the most / the fewest / the best。",
    "tip": "本单元语法",
    "en": "My cousins who live in Portugal speak Portuguese."
   },
   {
    "t": "📐 语法：more … than, fewer … than, less ",
    "kid": "本单元的语法点：more … than, fewer … than, less … than, the most, the fewest, the best, the worst（People can drink less water than camels.）",
    "tip": "本单元语法",
    "en": "People can drink less water than camels."
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：大洲、语言与文化 · 我们周围的地方。本单元要会读会认的 16 个词：world 世界、country 国家、China 中国、ocean 海洋、sea 大海、mountain 大山、river 河、city 城市、map 地图、language 语言、flag 旗帜、earth 地球、fish 鱼、bird 小鸟、tree 树、flower 花。",
    "tip": "会读、会认、会说",
    "en": "world",
    "zh": "世界"
   },
   {
    "t": "🔤 拼读：比较结构的重音",
    "kid": "本单元的拼读/语音点是 比较结构的重音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "world"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Coral reefs 珊瑚礁；本单元阅读：Festivals round the world（杂志文章）；社会情感：社交情感技能：拥抱其他文化；考试对接：Preliminary for Schools: Speaking Part 1 / Reading Part 4。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Create a class encyclopaedia。考试对接：Preliminary for Schools: Speaking Part 1 / Reading Part 4。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu6-u3": [
   {
    "t": "📐 语法：动词+动名词、动词+不定式",
    "kid": "动词后面跟什么有讲究：need to do（要去做）、enjoy doing（喜欢做）、fancy doing（想要做吗——Do you fancy buying one?）动名词还能当主语：Shopping is great! / Learning about tea is fun.",
    "tip": "本单元语法",
    "en": "They need to sleep and play!"
   },
   {
    "t": "📐 语法：动名词作主语和宾语",
    "kid": "本单元的语法点：动名词作主语和宾语（Shopping is great! / She's keen on learning about tea.）",
    "tip": "本单元语法",
    "en": "Shopping is great!"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：购物词 · 购物场景。本单元要会读会认的 16 个词：money 钱、buy 买、sell 卖、shop 商店、store 店铺、supermarket 超市、market 市场、price 价格、cheap 便宜的、expensive 昂贵的、pay 付款、gift 礼物、clothes 衣服、book 书、game 游戏、sweet 甜的。",
    "tip": "会读、会认、会说",
    "en": "money",
    "zh": "钱"
   },
   {
    "t": "🔤 拼读：gerunds 发音",
    "kid": "本单元的拼读/语音点是 gerunds 发音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "money"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：The history of money 货币的历史；本单元阅读：Where's Wanda?（故事）；社会情感：社交情感技能：珍惜收到的礼物；考试对接：Preliminary for Schools: Speaking Part 3 / Reading Part 6。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Present tips on shopping。考试对接：Preliminary for Schools: Speaking Part 3 / Reading Part 6。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu6-u4": [
   {
    "t": "📐 语法：被动语态复习",
    "kid": "被动语态复习：一般过去 was built、现在完成 has been open。短语动词的宾语是代词时必须放中间：He put on his trunks. = He put them on.（不能说 put on them）",
    "tip": "本单元语法",
    "en": "Singapore Airport was built to be fun."
   },
   {
    "t": "📐 语法：短语动词与宾语",
    "kid": "本单元的语法点：短语动词与宾语（He put on his swimming trunks. / He put them on.）",
    "tip": "本单元语法",
    "en": "He put on his swimming trunks."
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：乘飞机旅行 · 周边出行。本单元要会读会认的 16 个词：plane 飞机、airport 机场、station 车站、bus 公交车、train 火车、taxi 出租车、ship 轮船、ticket 票、passport 护照、suitcase 行李箱、travel 旅行、trip 旅程、journey 旅途、road 马路、map 地图、photo 照片。",
    "tip": "会读、会认、会说",
    "en": "plane",
    "zh": "飞机"
   },
   {
    "t": "🔤 拼读：弱读形式",
    "kid": "本单元的拼读/语音点是 弱读形式。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "plane"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Women aviators 女飞行员 Amy Johnson；本单元阅读：How we got back from our holiday（科幻故事）；社会情感：社交情感技能：保持冷静；考试对接：Preliminary for Schools: Reading Part 2 / Listening Part 2。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a travel guide。考试对接：Preliminary for Schools: Reading Part 2 / Listening Part 2。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu6-u5": [
   {
    "t": "📐 语法：一般过去时与现在完成时的时间短语",
    "kid": "过去时和现在完成时的时间词不混用：Ten days ago, I borrowed…（ago 配过去式）I have never felt so great!（never/already 配完成时）。过去完成时 had done 表示「过去的过去」：I thought that I had never seen those questions.",
    "tip": "本单元语法",
    "en": "Ten days ago, I borrowed some books."
   },
   {
    "t": "📐 语法：过去完成时",
    "kid": "本单元的语法点：过去完成时（I thought that I could never get good marks. / There were two essay questions that I hadn't seen!）",
    "tip": "本单元语法",
    "en": "There were two essay questions that I hadn't seen!"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：教育 · 个人感受。本单元要会读会认的 16 个词：school 学校、class 班级、lesson 课、teacher 老师、student 学生、learn 学习、study 学习、read 读书、write 写、question 问题、answer 回答、homework 作业、test 测验、think 思考、know 知道、remember 记住。",
    "tip": "会读、会认、会说",
    "en": "school",
    "zh": "学校"
   },
   {
    "t": "🔤 拼读：句子重音",
    "kid": "本单元的拼读/语音点是 句子重音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "school"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Education in the past 100 年前的学校；本单元阅读：My first camping trip（故事）；社会情感：社交情感技能：面对恐惧；考试对接：Preliminary for Schools: Reading Part 5 / Writing Part 2 (an article or a story)。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Do a quiz。考试对接：Preliminary for Schools: Reading Part 5 / Writing Part 2 (an article or a story)。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu6-u6": [
   {
    "t": "📐 语法：情态动词表推测",
    "kid": "猜测东西是什么用情态动词：肯定的猜 must（It must be an old printer.）、否定的猜 can't（It cannot be an ice-cream maker.）、可能的猜 might。「一直做到现在」用现在完成进行时：I have been working full-time for four years.",
    "tip": "本单元语法",
    "en": "It must be an old printer."
   },
   {
    "t": "📐 语法：现在完成进行时",
    "kid": "本单元的语法点：现在完成进行时（I have been working full-time for the last four years.）",
    "tip": "本单元语法"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：职业 · 工作。本单元要会读会认的 16 个词：job 工作、work 工作、doctor 医生、nurse 护士、driver 司机、cook 厨师、farmer 农民、writer 作家、scientist 科学家、artist 画家、dream 梦想、success 成功、computer 电脑、phone 电话、team 团队、goal 目标。",
    "tip": "会读、会认、会说",
    "en": "job",
    "zh": "工作"
   },
   {
    "t": "🔤 拼读：词群的连读",
    "kid": "本单元的拼读/语音点是 词群的连读。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "job"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Economic sectors 产业链与服务；本单元阅读：The daydreamer（故事）；社会情感：社交情感技能：主动进取；考试对接：Preliminary for Schools: Listening Part 4 / Reading Part 6。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write about your dream job。考试对接：Preliminary for Schools: Listening Part 4 / Reading Part 6。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu6-u7": [
   {
    "t": "📐 语法：间接引语",
    "kid": "转述别人的话叫间接引语：动词往后退一格时态——He said she could walk in a circle. 疑问句转述用 asked + if / 疑问词 + 陈述语序：Luis asked Clara why her hair was wet. / Luis asked Dan if he could tell him the answer.",
    "tip": "本单元语法",
    "en": "He said she could walk in a circle or go to jail!"
   },
   {
    "t": "📐 语法：间接引语的疑问句",
    "kid": "本单元的语法点：间接引语的疑问句（Luis asked Clara why her hair was wet. / Luis asked Dan if he could tell him the answer.）",
    "tip": "本单元语法",
    "en": "Luis asked Clara why her hair was wet."
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：新闻报道 · 转述动词。本单元要会读会认的 14 个词：news 新闻、police 警察、rule 规则、law 法律、safe 安全的、danger 危险、help 帮助、protect 保护、team 团队、question 问题、answer 回答、speak 讲话、tell 告诉、ask 问。",
    "tip": "会读、会认、会说",
    "en": "news",
    "zh": "新闻"
   },
   {
    "t": "🔤 拼读：对比重音",
    "kid": "本单元的拼读/语音点是 对比重音。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "news"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Forensic science 指纹的发明；本单元阅读：The hours（报纸文章）；社会情感：社交情感技能：诚实；考试对接：Preliminary for Schools: Reading Part 3 / Listening Part 2。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a news report。考试对接：Preliminary for Schools: Reading Part 3 / Listening Part 2。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu6-u8": [
   {
    "t": "📐 语法：反身代词",
    "kid": "反身代词表示「自己」：We really enjoyed ourselves! / My mum makes them herself. too…to 表示「太…而不能」：They are too messy to hold. enough 表示「足够…能」：It is not sweet enough for me to drink.",
    "tip": "本单元语法",
    "en": "We really enjoyed ourselves!"
   },
   {
    "t": "📐 语法：too 和 enough",
    "kid": "本单元的语法点：too 和 enough（They are too messy to hold in your hands. / It is not sweet enough for me to want to drink.）",
    "tip": "本单元语法",
    "en": "They are too messy to hold in your hands."
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：三道式套餐 · 描写食物。本单元要会读会认的 16 个词：sweet 甜的、hot 热、delicious 美味的、dumpling 饺子、noodle 面条、soup 汤、chicken 鸡肉、beef 牛肉、fruit 水果、vegetable 蔬菜、cake 蛋糕、breakfast 早餐、lunch 午餐、dinner 晚餐、rice 米饭、bread 面包。",
    "tip": "会读、会认、会说",
    "en": "sweet",
    "zh": "甜的"
   },
   {
    "t": "🔤 拼读：语调",
    "kid": "本单元的拼读/语音点是 语调。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "sweet"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Food labels 学会看食品标签；本单元阅读：The girl who turned blue（剧本）；社会情感：社交情感技能：努力带来成功；考试对接：Preliminary for Schools: Listening Part 3 / Speaking Part 4。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Write a café review。考试对接：Preliminary for Schools: Listening Part 3 / Speaking Part 4。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu6-u9": [
   {
    "t": "📐 语法：第一/第二条件句复习",
    "kid": "条件句总复习：真实可能用一条件（If it is sunny, I will play football.）；假想用二条件（过去式 + would）。许愿用 I wish + 过去式：I wish it was snowing today.（可惜现在没下）I wish I could talk to animals.",
    "tip": "本单元语法",
    "en": "If it is sunny this weekend, I will play football and fly my kite."
   },
   {
    "t": "📐 语法：I wish …",
    "kid": "本单元的语法点：I wish …（I wish it was snowing today. / I wish I could talk to animals.）",
    "tip": "本单元语法"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：天气 · 天气形容词。本单元要会读会认的 16 个词：weather 天气、rain 雨、snow 雪、wind 风、cloud 云、storm 暴风雨、fog 雾、umbrella 雨伞、raincoat 雨衣、sunny 晴朗的、rainy 下雨的、ice 冰、cold 冷、warm 温暖、sky 天空、wind 风。",
    "tip": "会读、会认、会说",
    "en": "weather",
    "zh": "天气"
   },
   {
    "t": "🔤 拼读：条件句的语调",
    "kid": "本单元的拼读/语音点是 条件句的语调。点开词卡的拼读行，一个音一个音拼出来，拼对再连读整词，见词就能读。",
    "tip": "见词能读",
    "en": "weather"
   },
   {
    "t": "🌍 这一单元还学什么",
    "kid": "跨学科：Wild weather 飓风的形成；本单元阅读：Lost in the hills（故事）；社会情感：社交情感技能：觉察决定对他人影响；考试对接：Preliminary for Schools: Reading Part 1 (an email) / Speaking Part 3。这些内容和本单元的词汇、语法是配套的，读一读、说一说就够了，不用背。",
    "tip": "跨学科与阅读",
    "en": ""
   },
   {
    "t": "🎯 单元任务与考试",
    "kid": "本单元任务（Mission）：Present a weather forecast。考试对接：Preliminary for Schools: Reading Part 1 (an email) / Speaking Part 3。学完这一单元，合上书用英语把这个任务说一遍——能说出来，才算真的学会。",
    "tip": "说得出才算会"
   }
  ],
  "pu6-r1": [
   {
    "t": "🎯 语法聚焦：复习：动名词主语、must/have to、品格形容词",
    "kid": "先看例句：I never forget my homework now. —— 它用的就是本单元核心「复习：动名词主语、must/have to、品格形容词」。本单元任务里就会反复用到：B1 Preliminary 题型练：Reading Part 3。",
    "tip": "复习：动名词主语、must/have to、品格形容词",
    "en": "I never forget my homework now.",
    "zh": "复习 1-3"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：learn 学习、understand 明白、remember 记住、forget 忘记、spell 拼写、question 问题、rule 规则、protect 保护、team 团队、volunteer 志愿者、kind 善良的、honest 诚实的、patient 耐心的、careful 小心的。",
    "tip": "会读、会认、会说",
    "en": "learn",
    "zh": "学习"
   },
   {
    "t": "🔤 语音拼读：learn",
    "kid": "点开本单元词卡的拼读行，按音节把 learn 读准，再连读整词。",
    "tip": "见词能读",
    "en": "learn",
    "zh": "拼读示范词"
   },
   {
    "t": "📝 B1 Preliminary for Schools · Listening Part 3（听独白判断）",
    "kid": "本单元任务：B1 Preliminary 题型练：Reading Part 3。 学完这些词和句型，B1 Preliminary for Schools 的「Listening Part 3（听独白判断）」你就有把握了——考的就是它们。",
    "tip": "Listening Part 3（听独白判断）",
    "en": "understand",
    "zh": "考试重点词"
   },
   {
    "t": "🧠 记忆加速",
    "kid": "learn：learn 和 lore（知识）同源：学到的就是 lore ｜ understand：understand = under + stand（置身其中）——「钻进去」才能理解 ｜ remember：remember = re-（再）+ member（= memor 记忆）：再回到记忆里。memory 同根",
    "tip": "词库记忆法",
    "en": "learn / understand / remember",
    "zh": "记忆加速"
   }
  ],
  "pu6-r2": [
   {
    "t": "🎯 语法聚焦：复习：比较级论证、should/ought to、used to",
    "kid": "先看例句：Recycling is better than throwing things away. —— 它用的就是本单元核心「复习：比较级论证、should/ought to、used to」。本单元任务里就会反复用到：B1 Preliminary 题型练：Writing Part 2 短文。",
    "tip": "复习：比较级论证、should/ought to、used to",
    "en": "Recycling is better than throwing things away.",
    "zh": "复习 4-6"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：computer 电脑、screen 屏幕、video 视频、magazine 杂志、environment 环境、recycle 回收利用、energy 能源、fresh 新鲜的、history 历史、future 未来、continue 继续、change 改变、become 变成、grow 生长。",
    "tip": "会读、会认、会说",
    "en": "computer",
    "zh": "电脑"
   },
   {
    "t": "🔤 语音拼读：computer",
    "kid": "点开本单元词卡的拼读行，按音节把 computer 读准，再连读整词。",
    "tip": "见词能读",
    "en": "computer",
    "zh": "拼读示范词"
   },
   {
    "t": "📝 B1 Preliminary for Schools · Speaking Part 3（图片描述）",
    "kid": "本单元任务：B1 Preliminary 题型练：Writing Part 2 短文。 学完这些词和句型，B1 Preliminary for Schools 的「Speaking Part 3（图片描述）」你就有把握了——考的就是它们。",
    "tip": "Speaking Part 3（图片描述）",
    "en": "screen",
    "zh": "考试重点词"
   },
   {
    "t": "🧠 记忆加速",
    "kid": "computer：computer = compute（计算）+ -er（机器）：计算的机器。compute = com + putare ｜ screen：screen 来自法语 escren（屏风） ｜ video：video 来自拉丁 videre（看）——video 就是「看的」",
    "tip": "词库记忆法",
    "en": "computer / screen / video",
    "zh": "记忆加速"
   }
  ],
  "pu6-r3": [
   {
    "t": "🎯 语法聚焦：复习：if 条件句、ever/never、目标句型",
    "kid": "先看例句：They say practice makes perfect. —— 它用的就是本单元核心「复习：if 条件句、ever/never、目标句型」。本单元任务里就会反复用到：B1 Preliminary 模拟题：Speaking Part 3-4。",
    "tip": "复习：if 条件句、ever/never、目标句型",
    "en": "They say practice makes perfect.",
    "zh": "复习 7-9"
   },
   {
    "t": "📚 本单元词汇",
    "kid": "教材话题：本单元主题。本单元要会读会认的 14 个词：money 钱、price 价格、choice 选择、chance 机会、journey 旅途、culture 文化、language 语言、foreign 外国的、abroad 国外、explain 解释、success 成功、review 复习、believe 相信、practice 练习。",
    "tip": "会读、会认、会说",
    "en": "money",
    "zh": "钱"
   },
   {
    "t": "🔤 语音拼读：money",
    "kid": "点开本单元词卡的拼读行，按音节把 money 读准，再连读整词。",
    "tip": "见词能读",
    "en": "money",
    "zh": "拼读示范词"
   },
   {
    "t": "📝 B1 Preliminary for Schools · Speaking Part 4（话题讨论）",
    "kid": "本单元任务：B1 Preliminary 模拟题：Speaking Part 3-4。 学完这些词和句型，B1 Preliminary for Schools 的「Speaking Part 4（话题讨论）」你就有把握了——考的就是它们。",
    "tip": "Speaking Part 4（话题讨论）",
    "en": "price",
    "zh": "考试重点词"
   },
   {
    "t": "🧠 记忆加速",
    "kid": "money：money 钱——来自拉丁 Moneta（铸钱女神）！ ｜ price：price 来自拉丁 pretium（价值）——precious（珍贵的）同根 ｜ choice：choice 和 choose 同根：choose 选、choice 选择",
    "tip": "词库记忆法",
    "en": "money / price / choice",
    "zh": "记忆加速"
   }
  ]
 }
};

window.POWERUP_POINTS = POWERUP_POINTS;
