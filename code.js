/* =========================================

   回答

========================================= */

const answers = {

    food: null,

    person: null,

    budget: null,

    area: null,

    mood: null,

    fukui: null

};

/* =========================================

   選択処理

========================================= */

document.querySelectorAll(".option").forEach(option => {

    option.addEventListener("click", function() {

        const question = this.dataset.question;

        const value = this.dataset.value;

        answers[question] = value;

        document

            .querySelectorAll(`[data-question="${question}"]`)

            .forEach(el => {

                el.classList.remove("selected");

            });

        this.classList.add("selected");

    });

});

/* =========================================

   店舗データ 50軒

========================================= */

const restaurants = [

/* ===== 福井駅 ===== */

{

    name: "福そば",

    area: "福井駅",

    station: true,

    foods: ["越前おろしそば", "ソースカツ丼"],

    budget: 1500,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "落ち着いた"],

    fukui: 10,

    description: "福井駅前で越前そばなどを楽しめる候補。",

    map: "https://www.google.com/maps/search/?api=1&query=福そば+福井駅"

},

{

    name: "福井市観光物産館 福福茶屋",

    area: "福井駅",

    station: true,

    foods: [

        "越前おろしそば",

        "ソースカツ丼",

        "海鮮",

        "越前ガニ"

    ],

    budget: 3000,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "落ち着いた"],

    fukui: 10,

    description: "福井名物を幅広く味わえる福井駅周辺の候補。",

    map: "https://www.google.com/maps/search/?api=1&query=福福茶屋+福井"

},

{

    name: "おそばだうどんだ越前",

    area: "福井駅",

    station: true,

    foods: ["越前おろしそば", "ソースカツ丼"],

    budget: 1500,

    people: ["一人", "友達", "家族"],

    moods: ["気軽"],

    fukui: 10,

    description: "福井駅周辺でそばや福井名物を気軽に楽しめる候補。",

    map: "https://www.google.com/maps/search/?api=1&query=おそばだうどんだ越前+福井"

},

{

    name: "熟成とんかつ 天膳 ハピリン店",

    area: "福井駅",

    station: true,

    foods: ["ソースカツ丼"],

    budget: 2000,

    people: ["一人", "友達", "家族"],

    moods: ["気軽"],

    fukui: 9,

    description: "福井駅直結のハピリン内でとんかつやソースカツ丼を楽しめる候補。",

    map: "https://www.google.com/maps/search/?api=1&query=熟成とんかつ+天膳+ハピリン店"

},

{

    name: "蟹と海鮮ぼんた くるふ福井駅前店",

    area: "福井駅",

    station: true,

    foods: ["越前ガニ", "海鮮"],

    budget: 6000,

    people: ["デート", "友達", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 10,

    description: "福井駅前で蟹や海鮮を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=蟹と海鮮ぼんた+くるふ福井駅前店"

},

{

    name: "魚河岸直営いけす海鮮 ろ組",

    area: "福井駅",

    station: true,

    foods: ["海鮮", "寿司"],

    budget: 6000,

    people: ["デート", "友達", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 9,

    description: "福井駅周辺で魚介料理を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=魚河岸直営いけす海鮮+ろ組"

},

{

    name: "やきとりの名門 秋吉 福井駅前店",

    area: "福井駅",

    station: true,

    foods: ["焼き鳥"],

    budget: 3000,

    people: ["一人", "友達"],

    moods: ["気軽", "にぎやか"],

    fukui: 8,

    description: "福井で焼き鳥を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=秋吉+福井駅前店"

},

{

    name: "味美家",

    area: "福井駅",

    station: true,

    foods: ["海鮮", "越前おろしそば", "ソースカツ丼"],

    budget: 4000,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "にぎやか"],

    fukui: 9,

    description: "福井駅周辺で郷土料理などを楽しめる候補。",

    map: "https://www.google.com/maps/search/?api=1&query=味美家+福井駅"

},

{

    name: "や台ずし 福井駅前町",

    area: "福井駅",

    station: true,

    foods: ["寿司", "海鮮"],

    budget: 4000,

    people: ["友達", "家族"],

    moods: ["にぎやか", "気軽"],

    fukui: 6,

    description: "福井駅周辺で寿司や海鮮を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=や台ずし+福井駅前町"

},

{

    name: "翠翔 福井駅前店",

    area: "福井駅",

    station: true,

    foods: ["焼き鳥"],

    budget: 5000,

    people: ["デート", "友達", "家族"],

    moods: ["おしゃれ", "にぎやか"],

    fukui: 7,

    description: "福井駅前で地鶏料理などを楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=翠翔+福井駅前店"

},

/* ===== 福井市 ===== */

{

    name: "ヨーロッパ軒 総本店",

    area: "福井市",

    station: false,

    foods: ["ソースカツ丼"],

    budget: 1500,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "にぎやか"],

    fukui: 10,

    description: "福井名物ソースカツ丼を代表する老舗。",

    map: "https://www.google.com/maps/search/?api=1&query=ヨーロッパ軒+総本店"

},

{

    name: "笏谷そば",

    area: "福井市",

    station: false,

    foods: ["越前おろしそば"],

    budget: 2000,

    people: ["一人", "友達", "家族"],

    moods: ["落ち着いた", "気軽"],

    fukui: 10,

    description: "福井市で越前そばを味わいたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=笏谷そば+福井"

},

{

    name: "蕎麦 やすたけ",

    area: "福井市",

    station: false,

    foods: ["越前おろしそば"],

    budget: 2000,

    people: ["一人", "友達", "家族"],

    moods: ["落ち着いた"],

    fukui: 10,

    description: "福井市で手打ちそばを楽しみたい人向けの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=蕎麦+やすたけ+福井"

},

{

    name: "手打ち蕎麦 ふじ田や",

    area: "福井市",

    station: false,

    foods: ["越前おろしそば", "ソースカツ丼"],

    budget: 2500,

    people: ["一人", "友達", "家族"],

    moods: ["落ち着いた"],

    fukui: 10,

    description: "手打ちそばや福井名物を楽しめる候補。",

    map: "https://www.google.com/maps/search/?api=1&query=手打ち蕎麦+ふじ田や+福井"

},

{

    name: "福の井 一乃松",

    area: "福井市",

    station: false,

    foods: ["海鮮", "寿司"],

    budget: 10000,

    people: ["デート", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 9,

    description: "落ち着いた雰囲気で特別な食事を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=福の井+一乃松"

},

{

    name: "寿司政",

    area: "福井市",

    station: false,

    foods: ["寿司", "海鮮"],

    budget: 8000,

    people: ["デート", "家族"],

    moods: ["落ち着いた"],

    fukui: 8,

    description: "寿司や海鮮を落ち着いた雰囲気で楽しみたい人向け。",

    map: "https://www.google.com/maps/search/?api=1&query=寿司政+福井"

},

{

    name: "くずし割烹 ぼんた",

    area: "福井市",

    station: false,

    foods: ["海鮮"],

    budget: 6000,

    people: ["デート", "友達", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 8,

    description: "福井の食材を使った料理を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=くずし割烹+ぼんた+福井"

},

{

    name: "旬彩ダイニング 拓",

    area: "福井市",

    station: false,

    foods: ["海鮮"],

    budget: 5000,

    people: ["デート", "友達", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 7,

    description: "落ち着いた雰囲気で海鮮料理を楽しみたい人向け。",

    map: "https://www.google.com/maps/search/?api=1&query=旬彩ダイニング+拓+福井"

},

{

    name: "とんかつ・そば処 かつ義",

    area: "福井市",

    station: false,

    foods: ["ソースカツ丼", "越前おろしそば"],

    budget: 2000,

    people: ["一人", "友達", "家族"],

    moods: ["気軽"],

    fukui: 8,

    description: "福井名物のカツとそばを気軽に食べたい人向け。",

    map: "https://www.google.com/maps/search/?api=1&query=とんかつ+そば処+かつ義+福井"

},

{

    name: "越前そば 佐佳枝亭",

    area: "福井市",

    station: false,

    foods: ["越前おろしそば", "ソースカツ丼"],

    budget: 2000,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "落ち着いた"],

    fukui: 9,

    description: "越前そばと福井名物を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=越前そば+佐佳枝亭+福井"

},

{

    name: "ふくしん",

    area: "福井市",

    station: false,

    foods: ["ソースカツ丼"],

    budget: 1500,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "にぎやか"],

    fukui: 9,

    description: "福井市でソースカツ丼を食べたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=ふくしん+福井"

},

{

    name: "亀蔵",

    area: "福井市",

    station: false,

    foods: ["越前おろしそば"],

    budget: 2000,

    people: ["一人", "友達", "家族"],

    moods: ["落ち着いた", "気軽"],

    fukui: 9,

    description: "福井市でそばを楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=亀蔵+福井"

},

{

    name: "えんの樹",

    area: "福井市",

    station: false,

    foods: ["海鮮", "ソースカツ丼", "越前おろしそば"],

    budget: 5000,

    people: ["デート", "友達", "家族"],

    moods: ["落ち着いた", "にぎやか"],

    fukui: 8,

    description: "地元料理や魚料理を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=えんの樹+福井"

},

/* ===== 坂井市・三国 ===== */

{

    name: "海鮮処 三国港",

    area: "坂井市",

    station: false,

    foods: ["寿司", "海鮮"],

    budget: 3000,

    people: ["一人", "デート", "友達", "家族"],

    moods: ["気軽", "落ち着いた"],

    fukui: 10,

    description: "三国港周辺で地魚や寿司を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=海鮮処+三国港"

},

{

    name: "そば処 あおき",

    area: "坂井市",

    station: false,

    foods: ["越前おろしそば", "ソースカツ丼"],

    budget: 2000,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "落ち着いた"],

    fukui: 10,

    description: "越前そばやソースカツ丼を楽しみたい人向け。",

    map: "https://www.google.com/maps/search/?api=1&query=そば処+あおき+坂井市"

},

{

    name: "越前蟹の坊",

    area: "坂井市",

    station: false,

    foods: ["越前ガニ", "海鮮"],

    budget: 10000,

    people: ["デート", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 10,

    description: "三国エリアで蟹や海鮮を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=越前蟹の坊"

},

{

    name: "盛安",

    area: "坂井市",

    station: false,

    foods: ["越前おろしそば", "ソースカツ丼"],

    budget: 2000,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "落ち着いた"],

    fukui: 10,

    description: "三国エリアでそばやソースカツ丼を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=盛安+三国"

},

{

    name: "川喜",

    area: "坂井市",

    station: false,

    foods: ["越前ガニ", "海鮮"],

    budget: 30000,

    people: ["デート", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 10,

    description: "三国エリアで蟹料理を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=川喜+三国"

},

{

    name: "望洋樓",

    area: "坂井市",

    station: false,

    foods: ["越前ガニ", "海鮮"],

    budget: 30000,

    people: ["デート", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 10,

    description: "三国港周辺で特別な海鮮料理を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=望洋樓+三国"

},

{

    name: "やまに水産",

    area: "坂井市",

    station: false,

    foods: ["越前ガニ", "海鮮"],

    budget: 10000,

    people: ["デート", "家族", "友達"],

    moods: ["気軽", "にぎやか"],

    fukui: 10,

    description: "東尋坊周辺で海鮮や蟹を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=やまに水産+東尋坊"

},

{

    name: "海のレストラン おおとく",

    area: "坂井市",

    station: false,

    foods: ["海鮮"],

    budget: 5000,

    people: ["デート", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 9,

    description: "三国エリアで海を眺めながら海の幸を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=海のレストラン+おおとく"

},

{

    name: "みくに隠居処",

    area: "坂井市",

    station: false,

    foods: ["海鮮"],

    budget: 5000,

    people: ["デート", "友達", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 9,

    description: "三国の食材を使った料理を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=みくに隠居処"

},

/* ===== 越前市 ===== */

{

    name: "ヨコガワ分店",

    area: "越前市",

    station: false,

    foods: ["ボルガライス"],

    budget: 1500,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "にぎやか"],

    fukui: 10,

    description: "越前市のご当地グルメ、ボルガライスの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=ヨコガワ分店+越前市"

},

{

    name: "御清水庵",

    area: "越前市",

    station: false,

    foods: ["越前おろしそば"],

    budget: 1500,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "落ち着いた"],

    fukui: 10,

    description: "越前市で越前おろしそばを楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=御清水庵+越前市"

},

{

    name: "そば蔵 谷川",

    area: "越前市",

    station: false,

    foods: ["越前おろしそば"],

    budget: 2000,

    people: ["一人", "友達", "家族"],

    moods: ["落ち着いた"],

    fukui: 10,

    description: "越前市でそばをしっかり味わいたい人向け。",

    map: "https://www.google.com/maps/search/?api=1&query=そば蔵+谷川+越前市"

},

{

    name: "越前めん処 江戸屋",

    area: "越前市",

    station: false,

    foods: ["ボルガライス", "越前おろしそば"],

    budget: 2000,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "落ち着いた"],

    fukui: 10,

    description: "越前市でボルガライスとそばを楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=越前めん処+江戸屋"

},

{

    name: "ジャムハウス",

    area: "越前市",

    station: false,

    foods: ["ボルガライス"],

    budget: 1500,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "にぎやか"],

    fukui: 10,

    description: "ボルガライス発祥店の一つとして紹介されている候補。",

    map: "https://www.google.com/maps/search/?api=1&query=ジャムハウス+越前市"

},

{

    name: "リスボン・エイト",

    area: "越前市",

    station: false,

    foods: ["ボルガライス"],

    budget: 1500,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "にぎやか"],

    fukui: 10,

    description: "ボリュームのあるボルガライスを楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=リスボン・エイト+越前市"

},

{

    name: "越前そばと珈琲 HAMA庵",

    area: "越前市",

    station: false,

    foods: ["ボルガライス", "越前おろしそば"],

    budget: 2500,

    people: ["デート", "友達", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 10,

    description: "ボルガライスやそばをカフェ風の空間で楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=越前そばと珈琲+HAMA庵"

},

{

    name: "とんかつ味処 くら",

    area: "越前市",

    station: false,

    foods: ["ソースカツ丼"],

    budget: 2000,

    people: ["一人", "友達", "家族"],

    moods: ["気軽"],

    fukui: 9,

    description: "ソースカツ丼やとんかつを楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=とんかつ味処+くら+越前市"

},

{

    name: "てっぺい",

    area: "越前市",

    station: false,

    foods: ["ボルガライス"],

    budget: 1500,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "にぎやか"],

    fukui: 9,

    description: "越前市でボルガライスを探すときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=てっぺい+越前市"

},

/* ===== 敦賀 ===== */

{

    name: "日本海さかな街",

    area: "敦賀市",

    station: false,

    foods: ["海鮮", "寿司"],

    budget: 3000,

    people: ["一人", "デート", "友達", "家族"],

    moods: ["にぎやか", "気軽"],

    fukui: 9,

    description: "敦賀で海鮮や寿司などを幅広く楽しみたい人向け。",

    map: "https://www.google.com/maps/search/?api=1&query=日本海さかな街+敦賀"

},

{

    name: "まるさん屋 敦賀駅前",

    area: "敦賀市",

    station: true,

    foods: ["海鮮", "寿司"],

    budget: 5000,

    people: ["デート", "友達", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 8,

    description: "敦賀駅周辺で海鮮料理を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=まるさん屋+敦賀駅前"

},

{

    name: "魚三",

    area: "敦賀市",

    station: false,

    foods: ["海鮮", "寿司"],

    budget: 5000,

    people: ["デート", "友達", "家族"],

    moods: ["落ち着いた"],

    fukui: 9,

    description: "敦賀の海鮮を味わいたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=魚三+敦賀"

},

{

    name: "大衆割烹 善甚",

    area: "敦賀市",

    station: false,

    foods: ["海鮮"],

    budget: 5000,

    people: ["友達", "家族", "デート"],

    moods: ["落ち着いた", "にぎやか"],

    fukui: 8,

    description: "敦賀で魚料理や地元料理を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=大衆割烹+善甚+敦賀"

},

{

    name: "敦賀魚河岸海鮮丼 うお吟",

    area: "敦賀市",

    station: false,

    foods: ["海鮮"],

    budget: 3000,

    people: ["一人", "デート", "友達", "家族"],

    moods: ["気軽", "落ち着いた"],

    fukui: 10,

    description: "敦賀で海鮮丼を食べたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=敦賀魚河岸海鮮丼+うお吟"

},

{

    name: "敦賀 海食 うお貞",

    area: "敦賀市",

    station: false,

    foods: ["海鮮", "越前ガニ"],

    budget: 7000,

    people: ["デート", "家族"],

    moods: ["落ち着いた", "おしゃれ"],

    fukui: 10,

    description: "敦賀で海の幸や蟹料理を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=敦賀+海食+うお貞"

},

{

    name: "中華そば 一力",

    area: "敦賀市",

    station: false,

    foods: ["なんでも"],

    budget: 1500,

    people: ["一人", "友達", "家族"],

    moods: ["気軽", "にぎやか"],

    fukui: 8,

    description: "敦賀のご当地グルメとして知られる中華そばを楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=中華そば+一力+敦賀"

},

{

    name: "池田屋ごんちゃん",

    area: "敦賀市",

    station: false,

    foods: ["なんでも"],

    budget: 1500,

    people: ["一人", "友達"],

    moods: ["気軽", "にぎやか"],

    fukui: 8,

    description: "敦賀でご当地ラーメン系の食事を探すときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=池田屋ごんちゃん+敦賀"

},

/* ===== その他の福井県内 ===== */

{

    name: "越前がに・旬のお料理 らでん",

    area: "福井市",

    station: false,

    foods: ["越前ガニ", "海鮮"],

    budget: 10000,

    people: ["デート", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 10,

    description: "越前がにや旬の魚介、福井野菜などを楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=越前がに+旬のお料理+らでん"

},

{

    name: "魚と地酒 たら福",

    area: "福井市",

    station: false,

    foods: ["海鮮"],

    budget: 5000,

    people: ["友達", "デート", "家族"],

    moods: ["にぎやか", "落ち着いた"],

    fukui: 8,

    description: "魚料理と地酒を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=魚と地酒+たら福+福井"

},

{

    name: "ANTIQUE",

    area: "福井市",

    station: false,

    foods: ["海鮮"],

    budget: 5000,

    people: ["デート", "友達"],

    moods: ["おしゃれ"],

    fukui: 7,

    description: "福井の食材を使った料理をカジュアルに楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=ANTIQUE+福井"

},

{

    name: "割烹寿し おとり",

    area: "美浜町",

    station: false,

    foods: ["寿司", "海鮮"],

    budget: 5000,

    people: ["デート", "家族", "友達"],

    moods: ["落ち着いた"],

    fukui: 9,

    description: "海鮮丼や寿司など地元食材を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=割烹寿し+おとり+美浜町"

},

{

    name: "鮨 十兵衛",

    area: "福井市",

    station: false,

    foods: ["寿司", "海鮮"],

    budget: 20000,

    people: ["デート", "家族"],

    moods: ["おしゃれ", "落ち着いた"],

    fukui: 9,

    description: "特別な日に寿司を楽しみたいときの候補。",

    map: "https://www.google.com/maps/search/?api=1&query=鮨+十兵衛+福井"

}

];

/* =========================================

   自由入力解析

========================================= */

function analyzeFreeText(text) {

    if (!text) return;

    const t = text.toLowerCase();

    /* 食べ物 */

    if (

        t.includes("そば") ||

        t.includes("蕎麦") ||

        t.includes("おろしそば")

    ) {

        answers.food = "越前おろしそば";

    }

    else if (

        t.includes("ソースカツ") ||

        t.includes("ソースかつ") ||

        t.includes("カツ丼") ||

        t.includes("かつ丼")

    ) {

        answers.food = "ソースカツ丼";

    }

    else if (

        t.includes("海鮮") ||

        t.includes("刺身") ||

        t.includes("魚") ||

        t.includes("海の幸")

    ) {

        answers.food = "海鮮";

    }

    else if (

        t.includes("カニ") ||

        t.includes("蟹") ||

        t.includes("越前がに") ||

        t.includes("越前ガニ")

    ) {

        answers.food = "越前ガニ";

    }

    else if (

        t.includes("寿司") ||

        t.includes("すし")

    ) {

        answers.food = "寿司";

    }

    else if (

        t.includes("焼き鳥") ||

        t.includes("やきとり")

    ) {

        answers.food = "焼き鳥";

    }

    else if (

        t.includes("ボルガライス") ||

        t.includes("ボルガ")

    ) {

        answers.food = "ボルガライス";

    }

    /* 誰と */

    if (

        t.includes("彼女") ||

        t.includes("彼氏") ||

        t.includes("デート") ||

        t.includes("恋人")

    ) {

        answers.person = "デート";

    }

    else if (

        t.includes("家族") ||

        t.includes("子供") ||

        t.includes("こども")

    ) {

        answers.person = "家族";

    }

    else if (

        t.includes("友達") ||

        t.includes("友人")

    ) {

        answers.person = "友達";

    }

    else if (

        t.includes("一人") ||

        t.includes("ひとり")

    ) {

        answers.person = "一人";

    }

    /* エリア */

    if (

        t.includes("福井駅") ||

        t.includes("駅前")

    ) {

        answers.area = "福井駅";

    }

    else if (

        t.includes("三国") ||

        t.includes("坂井")

    ) {

        answers.area = "坂井市";

    }

    else if (

        t.includes("越前市") ||

        t.includes("武生")

    ) {

        answers.area = "越前市";

    }

    else if (

        t.includes("敦賀")

    ) {

        answers.area = "敦賀市";

    }

    else if (

        t.includes("福井市")

    ) {

        answers.area = "福井市";

    }

    /* 予算 */

    if (

        t.includes("1000円") ||

        t.includes("千円")

    ) {

        answers.budget = "1000";

    }

    else if (

        t.includes("2000円") ||

        t.includes("2千円")

    ) {

        answers.budget = "2000";

    }

    else if (

        t.includes("5000円") ||

        t.includes("5千円")

    ) {

        answers.budget = "5000";

    }

    else if (

        t.includes("10000円") ||

        t.includes("1万円") ||

        t.includes("一万円")

    ) {

        answers.budget = "10000";

    }

    else if (

        t.includes("2万円") ||

        t.includes("20000円") ||

        t.includes("3万円") ||

        t.includes("30000円")

    ) {

        answers.budget = "30000";

    }

    /* 雰囲気 */

    if (

        t.includes("おしゃれ") ||

        t.includes("デート")

    ) {

        answers.mood = "おしゃれ";

    }

    else if (

        t.includes("落ち着")

    ) {

        answers.mood = "落ち着いた";

    }

    else if (

        t.includes("にぎやか") ||

        t.includes("賑やか")

    ) {

        answers.mood = "にぎやか";

    }

    else if (

        t.includes("気軽") ||

        t.includes("カジュアル")

    ) {

        answers.mood = "気軽";

    }

    /* 福井らしさ */

    if (

        t.includes("福井らしい") ||

        t.includes("福井名物") ||

        t.includes("ご当地") ||

        t.includes("福井の名物")

    ) {

        answers.fukui = "強く";

    }

}
