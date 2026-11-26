/* 以法文裝備名的固定詞序（部位 + 材質／套裝 + 詞綴）推測繁中譯名。
 * 只作為官方譯名（zhnames.js）的補充，不可覆蓋官方資料。 */
const norm = (s) => String(s || "").replace(/[\ue000-\uf8ff\u3400-\u9fff\uac00-\ud7af]/g, "").toLowerCase()
  .replace(/œ/g, "oe").replace(/æ/g, "ae").normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'").trim();

const SLOT = [
  ["boucle d'oreille", "耳環"], ["boucles d'oreilles", "耳環"],
  ["Longue épée", "長劍"], ["bâton magique", "法杖"], ["baton magique", "法杖"],
  ["casque", "頭盔"], ["heaume", "頭盔"], ["diademe", "頭冠"],
  ["capuche", "兜帽"], ["cagoule", "頭套"], ["masque", "面具"], ["chapeau", "帽"],
  ["plastron", "胸甲"], ["armure", "盔甲"], ["tunique", "束衣"], ["robe", "長袍"],
  ["sandales", "涼鞋"], ["jambieres", "護腿"], ["bottines", "短靴"], ["bottes", "靴子"],
  ["ceinture", "腰帶"], ["moufles", "連指手套"], ["gants", "手套"],
  ["bracelet", "手環"], ["anneau", "戒指"], ["bague", "指環"],
  ["collier", "項鍊"], ["amulette", "護符"], ["talisman", "聖物"],
  ["lanterne", "提燈"], ["carquois", "箭袋"], ["sceptre", "權杖"],
  ["grimoire", "魔法書"], ["arbalete", "十字弓"], ["arc", "弓"],
  ["pavois", "塔盾"], ["rondache", "圓盾"], ["bouclier", "盾牌"],
  ["dague", "匕首"], ["poignard", "短劍"], ["katana", "武士刀"],
  ["faucille", "鐮刀"], ["faux", "巨鐮"], ["hache", "斧"],
  ["marteau", "戰鎚"], ["espadon", "大劍"], ["epée", "劍"], ["epee", "劍"],
  ["poing", "拳套"], ["nodachi", "野太刀"], ["faulx", "巨鐮"],
  ["bandeau", "頭帶"], ["pendentif", "吊墜"], ["gantelet", "手甲"],
  ["diadème", "頭冠"], ["couronne", "王冠"], ["antenne", "觸角"],
  ["artefact", "聖物"], ["calice", "聖杯"], ["charme", "護符"],
  ["coquillage", "貝殼"], ["larme", "淚"], ["manteau", "斗篷"],
  ["noyau", "核心"], ["parchemin", "卷軸"], ["sablier", "沙漏"],
  ["rouage", "齒輪"], ["piece", "硬幣"], ["plume", "羽毛"],
  ["coeur", "心"], ["ecu", "盾"], ["essence", "精華"],
  ["fleur", "花"], ["croc", "牙"], ["crane", "頭骨"],
  ["harpon", "魚叉"], ["eteau", "旗"], ["goutte", "水滴"],
  ["boucle", "耳扣"], ["baton", "法杖"], ["cadeau", "禮物"],
  ["canard", "鴨"], ["carapace", "甲殼"], ["couteau", "小刀"],
  ["ecaille", "鱗甲"], ["patte", "爪"], ["trident", "三叉戟"],
  ["cordon", "繩"], ["chat", "貓"], ["serpe", "鐮刀"],
  ["catalyseur", "催化劑"], ["arbalete de poche", "袖珍十字弓"],
  ["dague cachee", "隱藏匕首"], ["serpe cachee", "隱藏鐮刀"],
  ["poing gauche", "左手拳套"], ["arme", "武器"],
  ["bouquet", "花束"], ["creuset", "坩堝"], ["fendoir", "剁刀"],
  ["fusil a pompe", "霰彈槍"], ["orbe", "寶珠"], ["hallebard", "長柄戟"],
  ["hallebarde", "長柄戟"], ["lame", "刀刃"], ["lance", "長槍"],
  ["spectre", "幽靈"], ["tromblon", "散彈槍"],
];

const SET = [
  ["dieu sans visage", "無面之神"], ["dragon lunaire", "月龍"],
  ["elfes dechues", "墮落精靈"], ["elfes dechus", "墮落精靈"],
  ["allium metal", "金屬紫紅球花"], ["faille corrompue", "腐化裂縫"],
  ["crocs brumeux", "迷霧尖牙"], ["loup rouge", "紅狼"],
  ["sombre elfe", "暗精靈"], ["sombre-elfe", "暗精靈"],
  ["elfe noir", "黑精靈"], ["elfes noirs", "黑精靈"],
  ["bois ancien", "遠古森林"], ["bois sombres", "暗林"],
  ["cuivre granuleux", "粗粒銅"], ["onyx pur", "純淨黑瑪瑙"], ["onyx impur", "不純黑瑪瑙"],
  ["fer-acier", "鋼鐵"], ["feu follet", "鬼火"],
  ["amethyste", "紫水晶"], ["onyx", "黑瑪瑙"], ["cuivre", "銅"], ["fer", "鐵"],
  ["bauxite", "鋁土礦"], ["ferraille", "廢鐵"], ["granite", "花崗岩"],
  ["andesite", "安山岩"], ["pierre", "石"], ["argent", "銀"], ["azurite", "石青"],
  ["ecume", "浪沫"], ["toile", "蛛網"], ["dard", "蜂針"],
  ["necromancien", "死靈法師"], ["faucheuse", "死神"], ["heraut", "傳令官"],
  ["champion", "冠軍"], ["gardien", "守護者"], ["protecteur", "守護者"],
  ["voleur", "盜賊"], ["spectral", "幽靈"], ["luminescent", "發光"],
  ["gluant", "凝膠"], ["occulte", "神祕"], ["dechu", "墮落"],
  ["ninja", "忍者"], ["magicien", "魔法師"], ["sorcier", "巫師"],
  ["animiste", "薩滿"], ["ika", "伊卡"], ["colosse", "巨像"],
  ["sylve", "森靈"], ["marin", "海洋"], ["elfes", "精靈"],
  ["chasseur", "獵人"], ["assassin", "刺客"], ["archer", "遊俠"],
  ["guerrier", "戰士"], ["mage", "法師"], ["chaman", "薩滿"],
  ["martial", "武術"], ["debutant", "新手"], ["bois", "森林"],
  ["amour", "愛"], ["noel", "聖誕"], ["halloween", "萬聖節"],
  ["squelette", "骷髏"], ["squelettique", "骷髏"], ["wythedge", "棘木"], ["guerre", "戰爭"],
  ["racine", "根源"], ["esprit", "靈魂"], ["nuage", "雲"],
  ["animistes", "薩滿"], ["berserker", "狂戰士"],
  ["pretresse", "女祭司"], ["druide", "德魯伊"], ["gondoliers", "貢多拉船夫"],
  ["lanternes", "燈籠"], ["marais", "沼澤"], ["naiades", "水精靈"],
  ["nephentes", "豬籠草"], ["ondins", "水精靈"], ["bastion", "堡壘"],
  ["grizzli", "灰熊"], ["harponneur", "魚叉手"], ["requin", "鯊魚"],
  ["goblinne", "哥布林"], ["goblin", "哥布林"], ["ecaille", "鱗片"],
  ["encre bleue", "藍墨水"], ["acamiel", "阿卡米爾"], ["grivemar", "格里夫馬"],
  ["morveth", "莫爾維斯"], ["yofel", "約費爾"], ["kaelor", "卡埃洛"],
  ["marome", "馬羅姆"], ["taran", "塔蘭"], ["urbus", "烏爾布斯"],
  ["taureaux", "公牛"], ["critique", "暴擊"], ["acacia", "金合歡"],
  ["araignee", "蜘蛛"], ["loup", "狼"], ["epousailles", "婚禮"],
  ["leviathan", "利維坦"], ["nectar", "花蜜"], ["sanglier", "野豬"],
  ["bouleau", "樺木"], ["mielleux", "蜜色"], ["runique", "符文"],
  ["sans nom", "無名"], ["corrompu", "腐化"], ["corrompus", "腐化"],
  ["corrompue", "腐化"], ["glace", "冰霜"], ["glacee", "冰霜"],
  ["gelatineuse", "膠質"], ["sombre", "暗"], ["aigle", "鷹"],
  ["serpent", "蛇"], ["scorpion", "蠍"], ["crabe", "蟹"],
  ["renard", "狐狸"], ["ours", "熊"], ["sang", "血"],
  ["pierre", "石"], ["or", "金"], ["zircon", "鋯石"],
  ["topaze", "黃玉"], ["saphir", "藍寶石"], ["rubis", "紅寶石"],
  ["volee", "被盜"], ["soldat", "士兵"], ["contrebandier", "走私者"],
  ["fallen", "墮落者"], ["reine", "女王"], ["bandit", "強盜"],
  ["peau d'ours", "熊皮"], ["necrotique", "死靈"], ["necrotiques", "死靈"],
  ["cave lumineuse", "發光洞穴"], ["bois casse", "斷木"],
  ["narax", "納拉克斯"], ["etoile eclatante", "燦星"],
  ["oeil vigilant", "警戒之眼"], ["gemme ailee", "飛翼寶石"],
  ["lune bleue", "藍月"], ["crane fantome", "幽靈頭骨"],
  ["cristal vert", "綠水晶"], ["flocon glace", "冰霜雪花"],
  ["soleil dore", "金太陽"], ["goutte de sang", "血滴"],
  ["maree noire", "黑潮"], ["rafales", "狂風"], ["velindra", "維琳德拉"],
  ["annee lunaire", "月年"], ["chat", "貓"], ["aragorn", "阿拉岡"],
  ["solstice", "夏至"], ["rovia", "羅維亞"], ["etheree", "乙太"],
  ["rouge", "紅"], ["galiath", "加利亞斯"], ["cieux", "天空"],
  ["nephente", "豬籠草"], ["petite flamme", "火焰"],
  ["petite goutte", "水滴"], ["petite terre", "大地"],
  ["ferocite", "兇猛"], ["taurus", "金牛"], ["kazor", "卡佐爾"],
  ["lumineuse", "發光"], ["casse", "破碎"], ["malin", "邪惡"],
  ["tribu", "部落"], ["dechus", "墮落"], ["crocs des bois", "森林尖牙"],
  ["cave lumineuse", "發光洞穴"], ["cave luminescente", "發光洞穴"],
  ["asterios", "阿斯特里奧斯"], ["oceiros", "奧塞羅斯"], ["yuleck", "尤勒克"],
  ["krampus", "坎普斯"], ["runimiel", "魯尼米爾"], ["cristal", "水晶"],
  ["etoile", "星辰"], ["gemme", "寶石"], ["flocon", "雪花"],
  ["soleil", "太陽"], ["oeil", "眼睛"], ["goutte", "水滴"],
  ["fer d'acier", "鋼鐵"], ["bois pique", "刺木"],
  ["abeille traqueuse", "追蹤蜂"], ["ames errantes", "遊魂"],
  ["sorcier puissant", "強大巫師"], ["heraut agile", "敏捷傳令官"],
  ["heraut feronce", "兇猛傳令官"], ["heraut feroce", "兇猛傳令官"],
  ["revenants", "亡靈"], ["necropole", "墓城"], ["cendre", "灰燼"],
  ["rayures", "條紋"], ["acier", "鋼"], ["albal", "阿爾巴爾"],
  ["meteores", "隕石"], ["tutoriel", "教程"], ["nodachi", "野太刀"],
  ["wythege", "棘木"], ["loups", "狼"], ["abeille", "蜜蜂"],
  ["chasse", "狩獵"], ["rang s", "S級"], ["fou", "瘋狂"],
  ["lanterne", "燈籠"], ["croc de kasaka", "卡薩卡之牙"],
  ["dunes", "沙丘"], ["labyrinthe", "迷宮"],
  ["parasite sanglant", "血腥寄生蟲"], ["boucher", "屠夫"],
  ["fleur", "花"], ["morts releves", "復活死者"], ["quatre bras", "四臂"],
  ["givreflamme", "冰焰"], ["archidemon", "大惡魔"], ["dard perçant", "穿刺蜂針"],
  ["dard percant", "穿刺蜂針"], ["dieux exterieurs", "外界諸神"],
  ["avarice", "貪婪"], ["brasiers jumeaux", "雙火炬"],
];

const VARIANT = {
  "attentif": "警覺", "attentive": "警覺", "attentifs": "警覺", "attentives": "警覺",
  "chasseur": "狩獵", "chasseuse": "狩獵", "chasseurs": "狩獵", "chasseuses": "狩獵",
  "furtif": "隱匿", "furtive": "隱匿", "furtifs": "隱匿", "furtives": "隱匿",
  "martial": "武術", "martiale": "武術", "martiaux": "武術", "martiales": "武術",
  "mystique": "神秘", "mystiques": "神秘", "tenace": "堅韌", "tenaces": "堅韌",
  "ancien": "遠古", "anciens": "遠古", "ancienne": "遠古", "anciennes": "遠古",
  "pur": "純淨", "pure": "純淨", "impur": "不純", "impure": "不純",
  "basique": "基礎", "tactique": "戰術", "double": "雙", "longue": "長",
  "noir": "黑", "noirs": "黑", "noire": "黑", "noires": "黑",
  "gauche": "左", "droite": "右", "dechue": "墮落", "dechet": "墮落",
  "occulte": "神祕", "spectral": "幽靈", "spectrale": "幽靈", "spectraux": "幽靈",
  "luminescent": "發光", "luminescente": "發光", "gluant": "凝膠", "gluante": "凝膠",
  "renforce": "強化", "renforcee": "強化", "simple": "簡易",
  "abordable": "平價", "abordables": "平價", "novice": "新手", "novices": "新手",
  "granuleux": "粗粒", "cachee": "隱藏", "leger": "輕量", "legere": "輕量",
  "lourd": "重型", "lourde": "重型", "noyee": "溺水", "ecrasee": "碾碎",
  "enflamme": "燃燒", "pieux": "神聖", "sauvage": "野性", "gelatineux": "膠質",
  "glacial": "冰霜", "glaciale": "冰霜", "ceinture": "腰帶",
  "t1": "T1", "t2": "T2", "t3": "T3", "pvp": "PvP", "test": "測試",
  "eleve": "高級", "elite": "精英", "glace": "冰霜", "glacee": "冰霜",
  "en": "", "au": "", "aux": "", "et": "", "de": "", "du": "", "des": "",
  "la": "", "le": "", "les": "", "d": "", "l": "", "un": "", "une": "",
  "simples": "簡易", "superieur": "高級", "superieure": "高級",
  "superieurs": "高級", "superieures": "高級", "eleve": "高級", "elite": "精英",
  "ravageuse": "掠奪", "ravageuses": "掠奪", "ravageur": "掠奪", "ravageurs": "掠奪",
  "tisseuse": "編織", "mielleuse": "蜜色", "terne": "黯淡",
  "dore": "金色", "doree": "金色", "ailee": "飛翼", "ailes": "翼",
  "eclate": "燦爛", "vigilant": "警戒", "fantome": "幽靈",
  "lumineuse": "發光", "lumineux": "發光", "etheree": "乙太",
  "perso": "角色", "temporaire": "暫時", "invisible": "隱形",
  "dechues": "墮落", "lustree": "光亮", "lustre": "光亮",
  "antique": "古董", "ancien": "遠古", "petit": "小", "petite": "小",
  "sylvestre": "森林", "foresterie": "森林", "brumeux": "迷霧",
  "hivernal": "冬季", "hivernale": "冬季", "putride": "腐爛",
  "maudit": "受詛咒", "maudite": "受詛咒", "hurlant": "嘶吼", "hurlante": "嘶吼",
  "fantomatique": "幽靈", "bestial": "野獸", "obscur": "黑暗",
  "entrait": "訓練", "entrainement": "訓練", "d": "", "l": "",
  "vert": "綠", "damnee": "受譴責", "mediocre": "普通",
  "obscur": "黑暗", "puissant": "強大", "infernal": "地獄",
  "terrifiante": "恐怖", "crepusculaire": "黃昏", "macabre": "陰森",
  "assassine": "刺客", "ecarlate": "猩紅", "rouille": "生鏽",
  "dextre": "右手", "senestre": "左手", "ecorchee": "剝皮",
  "necromancienne": "死靈", "perçant": "穿刺", "percant": "穿刺",
  "a": "", "b": "", "c": "",
};

const PREP = /^(?:de la |des |du |de l'|d'|de |en |aux |au )/;
const sortLen = (a, b) => norm(b[0]).length - norm(a[0]).length;
const SET_MAP = Object.fromEntries(SET.map(([p, zh]) => [norm(p), zh]));

export function translate(raw) {
  const s = String(raw || "").trim();
  if (!s) return null;
  let n = norm(s);

  let slot = null, rest = null;
  const leading = [];
  for (let attempt = 0; attempt < 3; attempt++) {
    for (const [pat, zh] of [...SLOT].sort(sortLen)) {
      const p = norm(pat);
      if (n === p) return leading.join("") + zh;   // 單獨部位名
      if (n.startsWith(p + " ")) { slot = zh; rest = n.slice(p.length + 1); break; }
    }
    if (slot) break;
    // 少數名稱把詞綴放在部位前，例如「Simple Ceinture」
    const sp = n.indexOf(" ");
    if (sp < 0 || !VARIANT[n.slice(0, sp)]) break;
    leading.push(VARIANT[n.slice(0, sp)]);
    n = n.slice(sp + 1);
  }
  if (!slot) return null;

  rest = rest.replace(PREP, "").trim();
  let setZh = "";
  for (const [pat, zh] of [...SET].sort(sortLen)) {
    const p = norm(pat);
    if (rest === p) { setZh = zh; rest = ""; break; }
    if (rest.startsWith(p + " ")) { setZh = zh; rest = rest.slice(p.length + 1).trim(); break; }
  }

  const words = rest ? rest.split(/\s+/).flatMap((w) =>
    /^[dl]'/.test(w) ? [w.slice(0, 1), w.slice(2)] : [w]) : [];
  const mods = [];
  for (const w of words) {
    // 複合字（例如 "1" / "2"）與未知詞直接放棄
    if (VARIANT[w] != null) { if (VARIANT[w]) mods.push(VARIANT[w]); continue; }
    if (SET_MAP[w]) { setZh += SET_MAP[w]; continue; }
    return null;
  }
  return leading.join("") + mods.join("") + setZh + slot;
}
