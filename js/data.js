/* Facts transcribed from the official site jigokumushi.com (menu revised 2026-10-01; news and closure dates checked 2026-11-25; crowd forecast checked 2026-12-02). */
window.SITE_DATA = {
  // [no, category, servings('1'|'12'|'2'|''), price, pieces(0 = n/a), recommended]
  menu: [
    [1,'set','1',2100,0],[2,'set','1',2100,0],[3,'set','2',2500,0],[4,'set','12',2800,0],[5,'set','1',1250,0],
    [6,'veg','12',700,0],[7,'veg','12',700,0],[8,'veg','12',600,0],[9,'sea','12',1150,0],[10,'sea','12',5000,0],
    [11,'sea','12',3000,0],[12,'sea','12',2800,0],[13,'sea','12',950,0],[14,'sea','12',2300,0],[15,'sea','1',1000,0],
    [16,'sea','12',950,3],[17,'sea','1',1250,0],[18,'sea','1',1100,0],[19,'meat','12',3000,0],[20,'meat','12',1600,0],
    [21,'meat','12',1150,0],[22,'rice','12',650,0],[23,'dim','12',650,0],[24,'dim','12',600,0],[25,'meat','12',1450,0],
    [26,'veg','2',400,0],[27,'dim','2',800,2],[28,'dim','2',250,2],[29,'veg','1',550,1],[30,'rice','1',500,0],
    [31,'rice','1',250,0],[32,'dim','2',700,2],[33,'rice','1',800,0],[34,'meat','1',1700,0],[35,'rice','1',1300,0],
    [36,'rice','1',1100,0],[37,'rice','1',500,0],[38,'dim','2',550,0],[39,'dim','',250,0,true],[40,'sweet','1',500,0],
    [41,'sweet','1',500,0],[42,'sweet','1',300,0],[43,'sweet','12',650,2],[44,'sweet','1',300,0],[45,'dim','1',150,1],
    [46,'dim','1',400,1],[47,'dim','1',350,1],[48,'set','12',1500,0],[49,'sea','12',700,0]
  ],
  // Japanese item names exactly as printed on the official menu
  menuJa: ['海鮮セット','肉セット','地獄蒸し玉手箱','よくばりセット（海鮮・肉・野菜）','魅惑のお一人様セット','旬の野菜セット（週替り）','彩り野菜ミックス','5種のきのこバター','あさりのバター蒸し','Bigズワイガニ','ズワイガニ','海鮮アラカルト','白身魚とカラフルポテト（明太マヨソース）','牡蠣づくし','大分県産プレミアム牡蠣','地獄蒸しエビ','サーモンのちゃんちゃん焼き（ラーメン付き）','サーモンのちゃんちゃん焼き','豊後牛しゃぶしゃぶ','大分県産豚しゃぶしゃぶ','大分県産豚肉と鶏肉のピリ辛地獄の麻辣ダレ','地獄蒸しそば オイスターソース添え','お肉屋さんの手作りシュウマイ','エビぎょうざ','おおいたウインナーミックス（椎茸・大葉・かぼす入り）','地獄蒸しざる豆腐','別府温泉ぶたまん','地獄蒸したまご','とうもろこし','鉄輪とりめし（竹皮包み）','竹皮包み白飯','豚肉ちまき','さつまいもときのこの醤油バターライス','おおいた和牛すき焼き風','地獄蒸し寄せ鍋','地獄のだんご汁','大分の郷土料理 地獄のやせうま','さつまあげ（おんせん県おおいた）','ずっととろけるチーズ','グルテンフリー カレーパン','グルテンフリー あんぱん','ふっくら揚げもち（しょうゆ味）','エッグタルト','小豆抹茶ロール','地獄蒸したまご','別府温泉ぶたまん','豚肉ちまき','大人も食べたいハッピープレート','地獄の辛子明太子入り焼売'],
  // Top 8: ranks 1–5 from shop order ranking Apr–Sep 2026 (Tamatebako, Hell-steamed eggs, Ohitorisama set, Corn, Meat set); ranks 6–8 carried over from prior Top 8 picks not already listed (Seafood set, Hell-steamed shrimp, Endlessly melting cheese).
  top: [3,28,5,29,2,1,16,39],
  cats: ['top','all','set','sea','meat','veg','dim','rice','sweet'],
  catKanji: {set:'膳',sea:'海',meat:'肉',veg:'菜',dim:'点',rice:'飯',sweet:'甘'},
  dressJa: ['ゴマドレ','梅しそ','バーニャカウダ','麻辣ソース','コチュジャンソース','西京みそドレ','焼肉のタレ','イタリアントマトソース'],
  dressColor: ['#b9a477','#a3471f','#e3d6a8','#5a1d14','#b8641f','#cdb58f','#2b1a10','#d0632b'],
  closedDays: ['2026-12-16','2027-01-20','2027-02-17','2027-03-17','2027-04-21','2027-05-19'],
  crowd: { year: 2026, month: 12, busy: [5,6,12,13,19,20,26,27,28,29], vbusy: [30,31], closed: [16] },
  news: ['2026-11-24','2026-11-20','2026-11-05','2026-11-02','2026-10-27','2026-10-21','2026-10-20','2026-10-01','2026-09-18','2026-09-17'],
  // bus: [exitKey, minutes, fare, stopKey, walkMin, lineCodes]
  bus: [
    ['west', 20, 330, 'kannawa', 0, ['2','5','7','41']],
    ['east', 30, 340, 'kannawa', 0, ['15','16','20','24','25']],
    ['east', 25, 0,  'kannawaOnsen', 4, ['60','61']]
  ],
  faqCount: 5,
  // Payment methods at the ticket machine — official news posts of 2023-06-01 (r_id=94) and 2024-06-28 (r_id=162)
  // brand: [en, ja, zh]  (null = same as en)
  pay: [
    ['card', [['JCB'],['VISA'],['Mastercard'],['American Express'],['Diners Club']]],
    ['emoney', [['@ic'],['WAON'],['nanaco'],['Rakuten Edy','楽天Edy','乐天Edy'],['iD'],['QUICPay'],['PiTaPa']]],
    ['qr', [['PayPay'],['d Barai','d払い','d払い'],['Merpay','メルペイ'],['LINE Pay'],['au PAY'],['Rakuten Pay','楽天ペイ','乐天Pay'],['Alipay','Alipay（支付宝）','支付宝 Alipay'],['WeChat Pay','WeChat Pay（微信支付）','微信支付 WeChat Pay']]],
    ['cash', [['@yen']]]
  ]
};
