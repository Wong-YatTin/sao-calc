/* 自動產生，請勿直接編輯；重新產生： node build-equipment-patch.mjs */
window.SAO_EQUIPMENT_PATCH_META = {
  "date": "2026-12-12",
  "label": "12/12/2026",
  "source": "https://saominecraft.com/tw/news/l-evenement-de-noel-est-arrive-sur-l-aincrad#ar-s2",
  "note": "平衡調整（12 月 4 日以來）。新聞只列改動行，其餘行沿用原始 data/equipment.json；原始數值與新聞「舊值」完全吻合，所以每行都設 reset：true，唔累積 2026-11-29 overlay。",
  "history": [
    "2026-11-29",
    "2026-12-12"
  ]
};
/* 逐個版本嘅累積 overlay：原始 → 第一版 → 第二版… */
window.SAO_EQUIPMENT_PATCH_STAGES = [
  {
    "date": "2026-11-29",
    "label": "???? 29/11/2026",
    "source": "https://saominecraft.com/fr/news/patch-note-accessoires-reorganises-correctifs-et-fin-du-black-friday",
    "note": "Accessory/artifact rebalance from the 2026-11-29 patch note. Original equipment files are preserved; this is a derived overlay keyed by item key.",
    "overlay": {
      "ACCESSOIRES_AMULETTES_P1:AMULETTE_OCCULTE1_P1": {
        "lore": [
          "௜ Niveau Minimum : 10",
          "ᎏ Santé : +5",
          "ᎉ Hâte d’aptitude : +4%",
          "Gravée du sceau du Cercle, elle éveille",
          "les sens aux énergies cachées d'Aincrad"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §610",
          "§f",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+5",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +4%",
          "§f",
          "§7 Gravée du sceau du Cercle, elle éveille",
          "§7 les sens aux énergies cachées d'Aincrad",
          "§f",
          "§f᎟ Set Néophyte de l'Ombre",
          "§8[2] -0.6/s Santé",
          "§8     -50% Soins Reçus",
          "§8[3] -0.6/s Santé",
          "§8[4] -0.6/s Santé",
          "§8[5] -0.6/s Santé",
          "§8[6] -0.6/s Santé",
          "§8[7] -0.6/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P1:AMULETTE_BANDIT_P1": {
        "lore": [
          "௜ Niveau Minimum : 5",
          "౑Stamina Max : +0.5",
          "ᎉ Hâte d’aptitude : +1%",
          "Une amulette subtilisée",
          "d'un coffre mal gardé,",
          "butin d'un bandit audacieux"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §65",
          "§f",
          "§f౑§eStamina Max §f: §f+0.5",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +1%",
          "§f",
          "§7 Une amulette subtilisée",
          "§7 d'un coffre mal gardé,",
          "§7 butin d'un bandit audacieux",
          "§f",
          "§f᎟ Set du Bandit",
          "§8[2] +1 Santé",
          "§8     +2% Puissance Critique",
          "§8[3] +0.5 Dégâts d'Attaque",
          "§8[4] +1% Chance Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ANNEAUX_P1:ANNEAU_HALLOWEEN_P1": {
        "lore": [
          "௜ Niveau Minimum : 10",
          "ᎎ Défense : +2",
          "ᎏ Santé : +3",
          "Ꭴ Mana Max : +1",
          "౑Stamina Max : +1",
          "ᎋ Chance Critique : +2%",
          "Ꭼ Chance Critique de Compétence  : +2%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §610",
          "§f",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+3",
          "§fᎤ §bMana Max §f: §f+1",
          "§f౑§eStamina Max §f: §f+1",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +2%",
          "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: +2%",
          "§f",
          "§7 La signature est écrite",
          "§7 avec du sang. Il confère",
          "§7 une puissance démoniaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P1:BRACELET_GLACIAL_P1": {
        "lore": [
          "௜ Niveau Minimum : 8",
          "᎕ Dégâts de Compétence: +2%",
          "ᎉ Hâte d’aptitude : +3%",
          "ᎍ Réduction de Dégâts : +2%",
          "ᎏ Santé : +3",
          "Taillé dans un cristal gelé,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §68",
          "§f",
          "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: §f+2%",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +3%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: §f+2%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +3",
          "§f",
          "§7 Taillé dans un cristal gelé,",
          "§7 il garde le froid éternel",
          "§7 du golem de glace",
          "§f",
          "§f᎟ Set du Golem de Glace",
          "§8[2] +5% Chance de Blocage",
          "§8[3] +3% Hâte d'Aptitude",
          "§8     +0.1 Santé/s",
          "§8[4] +1 Défense",
          "§8     +2 Santé",
          "§8     +2% Dégâts Compétence"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P1:BRACELET_ELITE_P1": {
        "lore": [
          "௜ Niveau Minimum : 3",
          "ᎉ Hâte d’aptitude : +1%",
          "Un bracelet de ronces vivaces,",
          "issu d'un Tréant d'élite ;",
          "il aiguise la précision",
          "᎟ Set du Tréant Élite"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §63",
          "§f",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +1%",
          "§f",
          "§7 Un bracelet de ronces vivaces,",
          "§7 issu d'un Tréant d'élite ;",
          "§7 il aiguise la précision",
          "§f",
          "§f᎟ Set du Tréant Élite",
          "§8[2] +0.5% Chance Critique",
          "§8[3] +2% Vitesse de Déplacement",
          "§8[4] +5% Dégâts Projectile"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_GANTS_P1:GANTS_LOUP_P1": {
        "lore": [
          "௜ Niveau Minimum : 5",
          "ᎋ Chance Critique : +2%",
          "᎐ Vol de vie : +2.5%",
          "Une paire de gants en",
          "peau de loup, à l'aura néfaste"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §65",
          "§f",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +2%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §f+2.5%",
          "§f",
          "§7 Une paire de gants en",
          "§7 peau de loup, à l'aura néfaste",
          "§7 qui inspire la soif de sang",
          "§f",
          "§f᎟ Set Loup Faiblard",
          "§8[2] +0.5% Puissance Critique",
          "§8[3] +5% Vitesse de Déplacement",
          "§8[4] +0.25 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:BAGUE_NARAX_P1": {
        "lore": [
          "௜ Niveau Minimum : 6",
          "Ꭻ Dégâts Critiques de Compétence : +2%",
          "᎕ Dégâts de Compétence: +1%",
          "ᎎ Défense : +2",
          "ᎈ Dégâts d’attaque : 1",
          "La bague du faucheur d'os Narax,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §66",
          "§f",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+2%",
          "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: §f+1%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 1",
          "§f",
          "§7 La bague du faucheur d'os Narax,",
          "§7 où sommeille encore l'écho",
          "§7 de ses sorts les plus tranchants",
          "§f",
          "§f᎟ Set du Squelette Standard",
          "§8[2] +5% Hâte d'Aptitude",
          "§8[3] +0.05 Santé/s",
          "§8[4] +2% Réduction de Dégâts"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:CEINTURE_FAILLE_CORROMPUE_P1": {
        "lore": [
          "௜ Niveau Minimum : 13",
          "ᎈ Dégâts d’attaque : 2",
          "ᎊ Vitesse d’attaque : 0.05/s",
          "᎕ Dégâts de Compétence: -5%",
          "᎒ Vitesse de Déplacement : +5%",
          "ᎌ Dégâts Critiques : +5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §613",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f2",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.05/s",
          "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: §c-5%",
          "§f᎒ §eVitesse de Déplacement §f: §f+5%",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +5%",
          "§f",
          "§7 Forgée près d’une faille",
          "§7 corrompue, cette ceinture diffuse",
          "§7 une force sombre et insatiable"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:CEINTURE_CERFS_P1": {
        "lore": [
          "௜ Niveau Minimum : 7",
          "ᎏ Santé : +2",
          "౏Soins Bonus : +0.5",
          "᎒ Vitesse de Déplacement : +0.01",
          "Une ceinture faite à base",
          "de peaux de cerfs"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §67",
          "§f",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+2",
          "§a౏§2Soins Bonus §f: §f+0.5",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Une ceinture faite à base",
          "§7 de peaux de cerfs",
          "§f",
          "§f᎟ Set du Cerf Paisible",
          "§8[2] +1 Soins Bonus",
          "§8[3] +2 Mana max"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:MANTEAU_GELATINEUX_P1": {
        "lore": [
          "௜ Niveau Minimum : 7",
          "ᎏ Santé : +3",
          "౏Soins Bonus : +1",
          "᎒ Vitesse de Déplacement : +0.01",
          "Un manteau gélatineux",
          "repêché dans les égouts"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §67",
          "§f",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+3",
          "§a౏§2Soins Bonus §f: §f+1",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Un manteau gélatineux",
          "§7 repêché dans les égouts",
          "§7 du château ; étrangement vivant",
          "§f",
          "§f᎟ Set du Petit Slime",
          "§8[2] +2 Santé",
          "§8[3] +0.05 Santé/s",
          "§8     +0.05 Mana/s",
          "§8     +0.05 Stamina/s",
          "§8[4] +5% Hâte d'Aptitude"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:MASQUE_FAILLE_CORROMPUE_P1": {
        "lore": [
          "௜ Niveau Minimum : 13",
          "᎓ Dégâts Physiques: -3%",
          "᎕ Dégâts Magiques: +5%",
          "Ꭴ Mana Max : +2",
          "Ꭻ Dégâts Critiques de Compétence : +5%",
          "Forgée près d’une faille"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §613",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §c-3%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+5%",
          "§fᎤ §bMana Max §f: §f+2",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +5%",
          "§f",
          "§7 Forgée près d’une faille",
          "§7 corrompue, ce masque diffuse",
          "§7 une force mystique et agressive"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:NOYAU_GALIATH_P1": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "᎓ Dégâts Physiques: +3.5%",
          "᎕ Dégâts Magiques: +3.5%",
          "᎔ Dégâts de Projectile: +3.5%",
          "ᎎ Défense : +4",
          "ᎏ Santé : +15"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +3.5%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +3.5%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: +3.5%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: +4",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +15",
          "§f",
          "§7 Le cœur de Galiath : il brille",
          "§7 encore du bleu de sa charge,",
          "§7 comme s'il attendait un combat."
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:PATTE_ARAIGNEE_P1": {
        "lore": [
          "௜ Niveau Minimum : 7",
          "᎔ Dégâts de Projectile: +2%",
          "Ꭲ Esquive: +2.5%",
          "᎓ Dégâts d’Arme: +2%",
          "La patte d'une araignée géante,",
          "vive et imprévisible,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §67",
          "§f",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+2%",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+2.5%",
          "§f᎓ §x§F§F§5§7§3§3Dégâts d’Arme§f: +2%",
          "§f",
          "§7 La patte d'une araignée géante,",
          "§7 vive et imprévisible,",
          "§7 elle esquive autant qu'elle pique",
          "§f",
          "§f᎟ Set de l'Araignée",
          "§8[2] +2.5% Vitesse de Déplacement",
          "§8[3] +0.025 Vitesse d'Attaque",
          "§8[4] +2.5% Chance d'Ésquive",
          "§8[5] +0.25 Dégâts d'Attaque",
          "§8     +1% Chance Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:PIECE_BANDIT_P1": {
        "lore": [
          "௜ Niveau Minimum : 5",
          "Ꭲ Esquive: +1%",
          "Une pièce raflée dans une bourse,",
          "porte-bonheur d'un voleur",
          "à la main leste",
          "᎟ Set du Bandit"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §65",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +1%",
          "§f",
          "§f",
          "§7 Une pièce raflée dans une bourse,",
          "§7 porte-bonheur d'un voleur",
          "§7 à la main leste",
          "§f",
          "§f᎟ Set du Bandit",
          "§8[2] +1 Santé",
          "§8     +2% Puissance Critique",
          "§8[3] +0.5 Dégâts d'Attaque",
          "§8[4] +1% Chance Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P2:AMULETTE_OCCULTE2_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎏ Santé : +5",
          "ᎉ Hâte d’aptitude : +10%",
          "Imprégnée du sang d'un rituel d'éveil,",
          "elle lie son porteur à l'ombre d'Aincrad"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+5",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +10%",
          "§f",
          "§7 Imprégnée du sang d'un rituel d'éveil,",
          "§7 elle lie son porteur à l'ombre d'Aincrad",
          "§f",
          "§f᎟ Set Néophyte de l'Ombre",
          "§8[2] -0.6/s Santé",
          "§8     -50% Soins Reçus",
          "§8[3] -0.6/s Santé",
          "§8[4] -0.6/s Santé",
          "§8[5] -0.6/s Santé",
          "§8[6] -0.6/s Santé",
          "§8[7] -0.6/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P2:COLLIER_TAUREAU_P2": {
        "lore": [
          "௜ Niveau Minimum : 11",
          "ᎉ Hâte d’aptitude : +1.5%",
          "ᎏ Santé : +5",
          "Collier fabriqué par",
          "des ficelles de chêne et",
          "des cornes de taureaux"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §611",
          "§f",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +1.5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +5",
          "§f",
          "§7 Collier fabriqué par",
          "§7 des ficelles de chêne et",
          "§7 des cornes de taureaux",
          "§f",
          "§f᎟ Set du Taureau Féroce",
          "§8[2] +1% Chance Critique",
          "§8[3] +0.25 Dégâts d'Attaque",
          "§8[4] +5% Puissance Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ANNEAUX_P2:ANNEAU_HARPIE_VERT_P2": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "Ꭱ Chance de Blocage: +5%",
          "ᎏ Santé : +8",
          "ᎎ Défense : +5",
          "Un anneau léger sculpté",
          "dans une serre de Harpie des"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§fᎡ §x§9§C§A§C§B§4Chance de Blocage§f: §f+5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+8",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: +5",
          "§f",
          "§7 Un anneau léger sculpté",
          "§7 dans une serre de Harpie des",
          "§7 Forêts. Sa couleur",
          "§7 verte semble se fondre",
          "§7 parfaitement dans le feuillage",
          "§f",
          "§f᎟ Set des Harpies de Terre",
          "§8[2] +1 Défense",
          "§8[3] +2 Défense",
          "§8     +5% Hâte d'Aptitude",
          "§8     +1 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ANNEAUX_P2:ANNEAU_SANS_NOM_P2": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "ᎊ Vitesse d’attaque : 0.05/s",
          "ᎍ Réduction des Dégâts de Chute : +15%",
          "Ꭲ Esquive: +7%",
          "Ꭲ Réduction du délai d’Esquive : +10%",
          "ᎋ Chance Critique : +1%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.05/s",
          "§x§A§D§D§8§E§6ᎍ Réduction des Dégâts de Chute §f: §f+15%",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+7%",
          "§fᎢ §x§9§C§A§4§F§4Réduction du délai d’Esquive §f: §f+10%",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +1%",
          "§f",
          "§7 Un anneau dont nul ne connaît",
          "§7 l'origine ; léger et insaisissable,",
          "§7 il déjoue coups et chutes"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P2:BRACELET_MIELLEUX_P2": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "ᎏ Santé : +5",
          "౏Soins Bonus : +2.5",
          "Forgé avec de nombreux",
          "matériaux obtenu des abeilles"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +5",
          "§a౏§2Soins Bonus §f: +2.5",
          "§f",
          "§7 Forgé avec de nombreux",
          "§7 matériaux obtenu des abeilles",
          "§f",
          "§f᎟ Set de la Ruche",
          "§8[2] +1 Mana max",
          "§8[3] +5% Vitesse de Déplacement",
          "§8[4] +1 Soins Bonus",
          "§8[5] +0.05 Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P2:BRACELET_ASTERIOS_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎈ Dégâts d’attaque : 5",
          "ᎌ Dégâts Critiques : +1%",
          "ᎎ Défense : -7",
          "౑Stamina Max : +2",
          "ᎉ Hâte d’aptitude : +3%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f5",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+1%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §c-7",
          "§f౑§eStamina Max §f: §f+2",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +3%",
          "§f",
          "§7 Un bracelet forgé à l’image",
          "§7 de la férocité d’Asterios,",
          "§7 sa rage y est impregnée."
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P2:BRACELET_LOUPROUGE_P2": {
        "lore": [
          "௜ Niveau Minimum : 11",
          "Ꭲ Esquive: +5%",
          "Une lourde bande de cuir",
          "teintée du rouge de la meute",
          "᎟ Set du Loup des Montagnes"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §611",
          "§f",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+5%",
          "§f",
          "§7 Une lourde bande de cuir",
          "§7 teintée du rouge de la meute",
          "§f",
          "§f᎟ Set du Loup des Montagnes",
          "§8[2] +0.5 Dégat d'Attaque",
          "§8[3] +5% Chance d'Esquive",
          "§8[4] +1% Chance Critique",
          "§8[5] +1 Dégat d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_GANTS_P2:GANTS_LOUP2_P2": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "ᎈ Dégâts d’attaque : 2.5",
          "ᎋ Chance Critique : +3.5%",
          "᎐ Vol de vie : +6%",
          "Une paire de gants évolué"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 2.5",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +3.5%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +6%",
          "§f",
          "§7 Une paire de gants évolué",
          "§7 de celle des loups, son aura",
          "§7 inspire encore plus la violence",
          "§f",
          "§f᎟ Set du Loup des Montagnes",
          "§8[2] +0.5 Dégat d'Attaque",
          "§8[3] +5% Chance d'Esquive",
          "§8[4] +1% Chance Critique",
          "§8[5] +1 Dégat d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_GANTS_P2:GANTS_URBUS_P2": {
        "lore": [
          "௜ Niveau Minimum : 13",
          "Ꭲ Esquive: +5%",
          "ᎏ Santé : +2",
          "ᎋ Chance Critique : +1%",
          "Des gants d'artisan, cousus",
          "a la mode d'Urbus"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §613",
          "§f",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+2",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +1%",
          "§f",
          "§7 Des gants d'artisan, cousus",
          "§7 a la mode d'Urbus",
          "§f",
          "§f᎟ Set d'Urbus",
          "§8[2] +0.2 Santé/s",
          "§8     +0.2 Mana/s",
          "§8     +0.2 Stamina/s",
          "§8[3] +2% Dégâts Physique",
          "§8     +2% Dégâts Projectile",
          "§8     +2% Dégâts Magique",
          "§8     +2% Dégâts Compétence",
          "§8[4] +10% Hâte d'Aptitude"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:BOUCLE_OREILLE_BAUXITE_P2": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "Ꭻ Dégâts Critiques de Compétence : +2%",
          "᎕ Dégâts Magiques: +2%",
          "Ꭴ Mana Max : +2",
          "᎒ Vitesse de Déplacement : +0.01",
          "Des gemmes polies issues"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+2%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+2%",
          "§fᎤ §bMana Max §f: §f+2",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Des gemmes polies issues",
          "§7 du coeur de la bauxite.",
          "§7 Elles scientillent d'un rouge",
          "§7 intense qui semble battre au",
          "§7 rythme du coeur de celui qui",
          "§7 les porte"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:BOUCLIER_MAGNUS_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎈ Dégâts d’attaque : -5",
          "ᎎ Défense : +5",
          "ᎍ Réduction de Dégâts : +5%",
          "Ꭱ Chance de Blocage: +2.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §c-5",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+5",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: §f+5%",
          "§fᎡ §x§9§C§A§C§B§4Chance de Blocage§f: §f+2.5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+10",
          "§cᎏ Régénération Santé §f: §f+0.2/s",
          "§f᎒ §eVitesse de Déplacement §f: §c-5%",
          "§f",
          "§7 Forgé dans les ténèbres par",
          "§7 le légendaire Magnus, ce bouclier",
          "§7 absorbe les coups avec une force",
          "§7 surnaturelle. Son poids immense",
          "§7 ralentit son porteur mais offre",
          "§7 une protection inégalée"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:CHAPEAU_TAURUS_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "Ꭼ Chance Critique de Compétence  : +7.5%",
          "Ꭻ Dégâts Critiques de Compétence : +7.5%",
          "Ꭴ Mana Max : +20",
          "᎕ Dégâts Magiques: +10%",
          "Artefact légendaire enchanté"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: §f+7.5%",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+7.5%",
          "§fᎤ §bMana Max §f: §f+20",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +10%",
          "§f",
          "§7 Artefact légendaire enchanté",
          "§7 par la magie de Taurus,",
          "§7 cet artefact a évolué pour",
          "§7 correspondre au roi Taurus"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:MASQUE_CORROMPU_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎌ Dégâts Critiques : +3%",
          "Ꭻ Dégâts Critiques de Compétence : +3%",
          "᎓ Dégâts d’Arme: +3%",
          "ᎈ Dégâts d’attaque : 5",
          "ᎏ Santé : -20",
          "᎕ Dégâts de Compétence: +3%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+3%",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +3%",
          "§f᎓ §x§F§F§5§7§3§3Dégâts d’Arme§f: +3%",
          "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: +3%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: -20",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
          "§f",
          "§7 Ce masque corrompu,",
          "§7 par une force mystérieuse,",
          "§7 offre un puissant pouvoir",
          "§7 pour un sacrifice important",
          "§f",
          "§f᎟ Set Faible Corruption",
          "§8[2] +10% Hâte d'Aptitude",
          "§8[3] +5% Vitesse de Déplacement",
          "§8[4] +10% Chance d’Ésquive"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:PARCHEMIN_OCCULTE_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "Ꭻ Dégâts Critiques de Compétence : +6%",
          "᎕ Dégâts Magiques: +4%",
          "Ꭴ Mana Max : +3",
          "᎒ Vitesse de Déplacement : +0.01"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+6%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+4%",
          "§fᎤ §bMana Max §f: §f+3",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Arraché lors du dernier rite du Cercle,",
          "§7 il murmure les serments des membres disparus",
          "§f",
          "§f᎟ Set Néophyte de l'Ombre",
          "§8[2] -0.6/s Santé",
          "§8     -50% Soins Reçus",
          "§8[3] -0.6/s Santé",
          "§8[4] -0.6/s Santé",
          "§8[5] -0.6/s Santé",
          "§8[6] -0.6/s Santé",
          "§8[7] -0.6/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:PIECE_ONYX_PUR_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎌ Dégâts Critiques : +3%",
          "ᎎ Défense : +3",
          "ᎏ Santé : +15",
          "ᎈ Dégâts d’attaque : 3",
          "Une pièce lumineuse comme celle d'une"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +3%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+3",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 3",
          "§f",
          "§7 Une pièce lumineuse comme celle d'une",
          "§7 onyx pur et éclatante, forgé au palier 2",
          "§f",
          "§f᎟ Set Onyx Pur",
          "§8[2] +5.5% Vitesse de Déplacement",
          "§8[3] +0.6 Mana/s",
          "§8     +0.6 Stamina/s",
          "§8[4] +7% Dégâts Magique",
          "§8     +7% Dégâts Physique",
          "§8     +7% Dégâts Projectile",
          "§8[5] +25 Santé",
          "§8     +10 Défense"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:POIGNARD_OCCULTE_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎈ Dégâts d’attaque : 4",
          "ᎌ Dégâts Critiques : +3%",
          "᎓ Dégâts Physiques: +2%",
          "౑Stamina Max : +1",
          "᎒ Vitesse de Déplacement : +0.01"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f4",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+3%",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §f+2%",
          "§f౑§eStamina Max §f: §f+1",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Trempé dans le sang versé lors des rites d'initiation,",
          "§7 son tranchant n'obéit qu'à la volonté du Cercle",
          "§f",
          "§f᎟ Set Néophyte de l'Ombre",
          "§8[2] -0.6/s Santé",
          "§8     -50% Soins Reçus",
          "§8[3] -0.6/s Santé",
          "§8[4] -0.6/s Santé",
          "§8[5] -0.6/s Santé",
          "§8[6] -0.6/s Santé",
          "§8[7] -0.6/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:SABLIER_OCCULTE_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎊ Vitesse d’attaque : 0.05/s",
          "Ꭴ Mana Max : +2",
          "Ꭴ Régénération Mana : +0.1/s",
          "౏Soins Bonus : +2",
          "᎒ Vitesse de Déplacement : +0.01"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.05/s",
          "§fᎤ §bMana Max §f: §f+2",
          "§fᎤ §9Régénération Mana §f: §f+0.1/s",
          "§a౏§2Soins Bonus §f: §f+2",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Le sable en son sein s'est figé lors du dernier rite,",
          "§7 le temps n'a plus d'emprise sur son porteur",
          "§f",
          "§f᎟ Set Néophyte de l'Ombre",
          "§8[2] -0.6/s Santé",
          "§8     -50% Soins Reçus",
          "§8[3] -0.6/s Santé",
          "§8[4] -0.6/s Santé",
          "§8[5] -0.6/s Santé",
          "§8[6] -0.6/s Santé",
          "§8[7] -0.6/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:TALISMAN_TAURUS_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "Ꭱ Puissance de Blocage: +10%",
          "Ꭱ Chance de Blocage: +10%",
          "ᎏ Santé : +50",
          "ᎎ Défense : +15",
          "Artefact légendaire enchanté"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎡ §x§9§C§A§C§B§4Puissance de Blocage§f: §f+10%",
          "§fᎡ §x§9§C§A§C§B§4Chance de Blocage§f: §f+10%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+50",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: +15",
          "§f",
          "§7 Artefact légendaire enchanté",
          "§7 par la magie de Taurus,",
          "§7 cet artefact a évolué pour",
          "§7 correspondre au roi Taurus"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P3:AMULETTE_DRAGONCORRUPTION_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "Ꭻ Dégâts Critiques de Compétence : +10%",
          "᎕ Dégâts Magiques: +10%",
          "᎖ Vampirisme des sorts : -1%",
          "ᎉ Hâte d’aptitude : +10%",
          "Un héritage mythique d'un dragon"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +10%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+10%",
          "§f᎖ §x§7§0§2§9§6§3Vampirisme des sorts §f: -1%",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +10%",
          "§f",
          "§7 Un héritage mythique d'un dragon",
          "§7 vaincu, dont la corruption le renforce"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P3:AMULETTE_OCCULTE_2_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "ᎊ Vitesse d’attaque : 0.3/s",
          "ᎉ Hâte d’aptitude : +5%",
          "ᎈ Dégâts d’attaque : 5",
          "ᎏ Santé : +10",
          "Amulette imprégné du sang et des"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.3/s",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +5%",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +10",
          "§f",
          "§7 Amulette imprégné du sang et des",
          "§7 ténèbres d'un rituel démoniaque",
          "§f",
          "§f᎟ Set Soldat de l'Ombre",
          "§8[2] -1.5/s Santé",
          "§8[3] -1.5/s Santé",
          "§8[4] -1.5/s Santé",
          "§8[5] -1.5/s Santé",
          "§8[6] -1.5/s Santé",
          "§8[7] -1.5/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P3:AMULETTE_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎌ Dégâts Critiques : +5%",
          "᎐ Vol de vie : -1%",
          "ᎎ Défense : +2.5",
          "Une amulette tenace et"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+5%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: -1%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: +2.5",
          "§f",
          "§7 Une amulette tenace et",
          "§7 robuste pour voler",
          "§7 facilement ses ennemis",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ANNEAUX_P3:ANNEAU_DRAGONCORRUPTION_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "ᎋ Chance Critique : +8%",
          "ᎌ Dégâts Critiques : +7.5%",
          "᎓ Dégâts Physiques: +8%",
          "᎔ Dégâts de Projectile: +8%",
          "᎐ Vol de vie : -1.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +8%",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §f+8%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+8%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §c-1.5%",
          "§f",
          "§7 Un trésor mythique d'un dragon",
          "§7 mort, dont la corruption le renforce"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ANNEAUX_P3:ANNEAU_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎋ Chance Critique : +7.5%",
          "ᎌ Dégâts Critiques : +7.5%",
          "Ꭲ Esquive: +2.5%",
          "Un anneau sculpté pour",
          "offrir une agilité et"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: §f+7.5%",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +2.5%",
          "§f",
          "§7 Un anneau sculpté pour",
          "§7 offrir une agilité et",
          "§7 aider à certaine manœuvres",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P3:BRACELET_CORRUPTION_2_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "᎔ Dégâts de Projectile: +10%",
          "ᎏ Santé : -40",
          "౑Stamina Max : +7",
          "Ꭲ Esquive: +3%",
          "౑Régénération Stamina : 0.6/s",
          "Un bracelet corrompu par l'entité"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+10%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §c-40",
          "§f౑§eStamina Max §f: §f+7",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +3%",
          "§f౑§eRégénération Stamina §f: 0.6/s",
          "§f",
          "§7 Un bracelet corrompu par l'entité",
          "§7 puissante qui submerge l'Aincrad",
          "§7 Il pousse à devenir traqueur",
          "§f",
          "§f᎟ Set Faible Corruption",
          "§8[2] +10% Hâte d'Aptitude",
          "§8[3] +5% Vitesse de Déplacement",
          "§8[4] +10% Chance d’Ésquive"
        ],
        "d": "2026-11-29"
      },
      "BRACELET:BRACELET_CORRUPTION2_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "᎔ Dégâts de Projectile: +10%",
          "ᎏ Santé : -40",
          "౑Stamina Max : +7",
          "Ꭲ Esquive: +3%",
          "౑Régénération Stamina : 0.6/s",
          "᎟ Set Faible Corruption"
        ],
        "tipLore": [
          "§7௜ Niveau Minimum : 18",
          "§7᎔ Dégâts de Projectile: +10%",
          "§7ᎏ Santé : -40",
          "§7౑Stamina Max : +7",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +3%",
          "§f౑§eRégénération Stamina §f: 0.6/s",
          "§7᎟ Set Faible Corruption"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P3:BRACELET_CORRUPTION_1_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "ᎉ Hâte d’aptitude : +5%",
          "ᎎ Défense : +10",
          "ᎏ Santé : -40",
          "౑Régénération Stamina : +0.6/s",
          "Un bracelet corrompu par l'entité"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +5%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: +10",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §c-40",
          "§f౑§eRégénération Stamina §f: §f+0.6/s",
          "§f",
          "§7 Un bracelet corrompu par l'entité",
          "§7 puissante qui submerge l'Aincrad",
          "§7 Il pousse à devenir indomptable",
          "§f",
          "§f᎟ Set Faible Corruption",
          "§8[2] +10% Hâte d'Aptitude",
          "§8[3] +5% Vitesse de Déplacement",
          "§8[4] +10% Chance d’Ésquive"
        ],
        "d": "2026-11-29"
      },
      "BRACELET:BRACELET_CORRUPTION_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "ᎉ Hâte d’aptitude : +5%",
          "ᎎ Défense : +10",
          "ᎏ Santé : -40",
          "౑Régénération Stamina : +0.6/s",
          "᎟ Set Faible Corruption"
        ],
        "tipLore": [
          "§7௜ Niveau Minimum : 18",
          "§7ᎉ Hâte d’aptitude : +5%",
          "§7ᎎ Défense : +10",
          "§7ᎏ Santé : -40",
          "§7౑Régénération Stamina : +0.6/s",
          "§7᎟ Set Faible Corruption"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P3:BRACELET_SPECTRAL_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎎ Défense : +2",
          "౑Régénération Stamina : 0.3/s",
          "Un Bracelet tenace et",
          "robuste pour échapper"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
          "§f౑§eRégénération Stamina §f: 0.3/s",
          "§f",
          "§7 Un Bracelet tenace et",
          "§7 robuste pour échapper",
          "§7 à ses ennemis",
          "§f",
          "§f᎟ Set Spectral",
          "§8[2] +6 Stamina max",
          "§8[3] +0.25/s Vitesse de Déplacement",
          "§8     +2.5% Chance Critique",
          "§8[4] +5 Dégâts d'Attaque",
          "§8     +10% Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P3:BRACELET_TOILE_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "᎕ Dégâts Magiques: +5%",
          "ᎎ Défense : +2",
          "Ꭻ Dégâts Critiques de Compétence : +4%",
          "Un Bracelet tenace et",
          "robuste pour enlacer"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+5%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +4%",
          "§f",
          "§7 Un Bracelet tenace et",
          "§7 robuste pour enlacer",
          "§7 et immobiliser ses ennemis",
          "§f",
          "§f᎟ Set de la Toile",
          "§8[2] +2% Hâte d'Aptitude",
          "§8     +0.2 Mana/s",
          "§8[3] +10 Max Mana",
          "§8     +2.5% Chance Critique de Compétence",
          "§8[4] +2.5% Chance Critique de Compétence",
          "§8     +4 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P3:BRACELET_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎎ Défense : +2",
          "౑Régénération Stamina : +0.3/s",
          "ᎌ Dégâts Critiques : +5%",
          "Ꭲ Esquive: +2.5%",
          "Un Bracelet tenace et",
          "robuste pour voler"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
          "§f౑§eRégénération Stamina §f: §f+0.3/s",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +5%",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +2.5%",
          "§f",
          "§7 Un Bracelet tenace et",
          "§7 robuste pour voler",
          "§7 facilement ses ennemis",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_GANTS_P3:GANTS_LOUP_1_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "ᎈ Dégâts d’attaque : 10",
          "ᎊ Vitesse d’attaque : 0.3/s",
          "᎐ Vol de vie : +2%",
          "᎖ Vampirisme des sorts : +1%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f10",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.3/s",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §f+2%",
          "§f᎖ §x§7§0§2§9§6§3Vampirisme des sorts §f: §f+1%",
          "§f",
          "§7 Une paire de gants si féroce",
          "§7 que même les loups les plus",
          "§7 sauvages en sont jaloux",
          "§f",
          "§f᎟ Set Loup Mineur",
          "§8[2] +0.5/s Vitesse de Déplacement",
          "§8     +5 Dégâts d'Attaque",
          "§8     -5 Stamina max",
          "§8     -10 Mana max",
          "§8[3] +0.2 Vitesse d'Attaque",
          "§8     +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_GANTS_P3:GANTS_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎋ Chance Critique : +7.5%",
          "ᎌ Dégâts Critiques : +7.5%",
          "ᎈ Dégâts d’attaque : 2.5",
          "Une paire de gants sculptés",
          "pour offrir une agilité et"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: §f+7.5%",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 2.5",
          "§f",
          "§7 Une paire de gants sculptés",
          "§7 pour offrir une agilité et",
          "§7 aider à certaine manœuvres",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_BRUMEUSES_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎊ Vitesse d’attaque : 0.2/s",
          "᎓ Dégâts Physiques: +3.5%",
          "ᎍ Réduction de Dégâts : -20%",
          "᎒ Vitesse de Déplacement : +7.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +3.5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
          "§f",
          "§7 Des bottes aussi intangibles",
          "§7 que ce qu'elle représentent"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_GOBLINE_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎈ Dégâts d’attaque : 5",
          "ᎍ Réduction de Dégâts : -20%",
          "ᎏ Santé : +5",
          "᎒ Vitesse de Déplacement : +5%",
          "Des bottes de nature assez"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f5",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+5",
          "§f᎒ §eVitesse de Déplacement §f: §f+5%",
          "§f",
          "§7 Des bottes de nature assez",
          "§7 malicieuses et guerrières"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_LUMINISCENTES_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎊ Vitesse d’attaque : 0.2/s",
          "᎔ Dégâts de Projectile: +6%",
          "ᎍ Réduction de Dégâts : -20%",
          "᎒ Vitesse de Déplacement : +10%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+6%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes tissées par",
          "§7 des matériaux intangibles",
          "§f",
          "§f᎟ Set Luminescent",
          "§8[2] +4 Dégâts d'Attaque",
          "§8[3] +2.5% Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +2.5% Dégâts de Projectile",
          "§8     +1.5% Chance Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_NOIRES_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "᎕ Dégâts Magiques: +5%",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +10",
          "Ꭴ Régénération Mana : 0.5/s"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: §f+10",
          "§fᎤ §9Régénération Mana §f: 0.5/s",
          "§f᎒ §eVitesse de Déplacement §f: §f+12.5%",
          "§f᎒ §x§F§F§E§9§8§2Vitesse Accroupie §f: §f+250",
          "§f",
          "§7 Des bottes noires incroyablement",
          "§7 légères et insufflées de magie",
          "§f",
          "§f᎟ Set de la Toile",
          "§8[2] +2% Hâte d'Aptitude",
          "§8     +0.2 Mana/s",
          "§8[3] +10 Max Mana",
          "§8     +2.5% Chance Critique de Compétence",
          "§8[4] +2.5% Chance Critique de Compétence",
          "§8     +4 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_OCCULTE_1_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "ᎊ Vitesse d’attaque : 0.2/s",
          "᎐ Vol de vie : +2.5%",
          "᎖ Vampirisme des sorts : +2.5%",
          "ᎍ Réduction de Dégâts : -10%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.2/s",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §f+2.5%",
          "§f᎖ §x§7§0§2§9§6§3Vampirisme des sorts §f: §f+2.5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -10%",
          "§f᎒ §eVitesse de Déplacement §f: §f+25%",
          "§f",
          "§7 Bottes qui respire...",
          "§f",
          "§f᎟ Set Soldat de l'Ombre",
          "§8[2] -1.5/s Santé",
          "§8[3] -1.5/s Santé",
          "§8[4] -1.5/s Santé",
          "§8[5] -1.5/s Santé",
          "§8[6] -1.5/s Santé",
          "§8[7] -1.5/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_ORCIENNES_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎈ Dégâts d’attaque : 7",
          "ᎍ Réduction de Dégâts : -20%",
          "ᎏ Santé : +15",
          "᎒ Vitesse de Déplacement : +7.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 7",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +15",
          "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
          "§f",
          "§7 Des bottes sadique, robustes et",
          "§7 très brutales, inspirant la peur",
          "§f",
          "§f᎟ Set de la Tribu",
          "§8[2] +10 Santé",
          "§8     +0.25 Santé/s",
          "§8[3] +2.5% Vol de Vie",
          "§8[4] +3% Dégâts Physiques"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SIMPLES_P3": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "᎓ Dégâts Physiques: -75%",
          "᎕ Dégâts Magiques: -75%",
          "᎔ Dégâts de Projectile: -75%",
          "᎒ Vitesse de Déplacement : +10%",
          "Des bottes plutôt simples,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes plutôt simples,",
          "§7 assez propres malgré tout"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SPECTRALES_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎌ Dégâts Critiques : +6%",
          "᎓ Dégâts Physiques: +5%",
          "ᎍ Réduction de Dégâts : -20%",
          "᎒ Vitesse de Déplacement : +10%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +6%",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes tissées par",
          "§7 des matériaux intangibles",
          "§f",
          "§f᎟ Set Spectral",
          "§8[2] +6 Stamina max",
          "§8[3] +0.25/s Vitesse de Déplacement",
          "§8     +2.5% Chance Critique",
          "§8[4] +5 Dégâts d'Attaque",
          "§8     +10% Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SUPERIEURES_P3": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "᎓ Dégâts Physiques: -75%",
          "᎕ Dégâts Magiques: -75%",
          "᎔ Dégâts de Projectile: -75%",
          "᎒ Vitesse de Déplacement : +20%",
          "Des bottes à leur version"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
          "§f᎒ §eVitesse de Déplacement §f: §f+20%",
          "§f",
          "§7 Des bottes à leur version",
          "§7 supérieure, offrant une",
          "§7 meilleure protection"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SYLVESTRES_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎊ Vitesse d’attaque : 0.2/s",
          "᎕ Dégâts Magiques: +4%",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +4",
          "౏Soins Bonus : +2"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+4%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: §f+4",
          "§a౏§2Soins Bonus §f: §f+2",
          "§f᎒ §eVitesse de Déplacement §f: §f+5%",
          "§f",
          "§7 Des bottes unis faiblement",
          "§7 par la nature qui les observent"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_CROCS_BRUMEUX_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎊ Vitesse d’attaque : 0.3/s",
          "᎓ Dégâts Physiques: +5%",
          "᎐ Vol de vie : +3%",
          "ᎍ Réduction de Dégâts : -20%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.3/s",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +5%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +3%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§f᎒ §eVitesse de Déplacement §f: §f+30%",
          "§f",
          "§7 Des bottes aussi mystérieuses",
          "§7 et énigmatiques que la brume",
          "§f",
          "§f᎟ Set Crocs Brumeux",
          "§8[2] +1% Vol de Vie",
          "§8[3] +5% Chance Critique",
          "§8     +2.5% Dégâts Critique",
          "§8[4] +5 Dégâts d'Attaque",
          "§8     +5% Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_AMETHYSTE_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "᎓ Dégâts Physiques: -25%",
          "᎕ Dégâts Magiques: -25%",
          "᎔ Dégâts de Projectile: -25%",
          "ᎏ Santé : +25"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §c-25%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §c-25%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §c-25%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+25",
          "§f᎒ §eVitesse de Déplacement §f: §f+25%",
          "§f",
          "§7 Des bottes aussi résitantes",
          "§7 que les gros éclats d'améthyste",
          "§f",
          "§f᎟ Set d'Améthyste",
          "§8[2] +4 Stamina max",
          "§8     +0.2 Stamina/s",
          "§8[3] +5% Chance de Parade",
          "§8     +2.5% Resistance au Recul",
          "§8[4] +3 Défense",
          "§8     +0.25 Santé/s",
          "§8     +10 Santé Max"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎊ Vitesse d’attaque : 0.1/s",
          "ᎌ Dégâts Critiques : +7.5%",
          "᎓ Dégâts Physiques: +2%",
          "ᎍ Réduction de Dégâts : -20%",
          "᎒ Vitesse de Déplacement : +12.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.1/s",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §f+2%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§f᎒ §eVitesse de Déplacement §f: §f+12.5%",
          "§f",
          "§7 Des bottes aussi intangibles",
          "§7 que ce qu'elle représentent",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_AVENTURIER_P3": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "᎓ Dégâts Physiques: -75%",
          "᎕ Dégâts Magiques: -75%",
          "᎔ Dégâts de Projectile: -75%",
          "᎒ Vitesse de Déplacement : +30%",
          "Des bottes pour les aventuriers,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
          "§f᎒ §eVitesse de Déplacement §f: §f+30%",
          "§f",
          "§7 Des bottes pour les aventuriers,",
          "§7 très utiles pour la marche"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_EXPLORATEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "᎓ Dégâts Physiques: -75%",
          "᎕ Dégâts Magiques: -75%",
          "᎔ Dégâts de Projectile: -75%",
          "᎒ Vitesse de Déplacement : +40%",
          "Des bottes pour les explorateurs,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
          "§f᎒ §eVitesse de Déplacement §f: §f+40%",
          "§f",
          "§7 Des bottes pour les explorateurs,",
          "§7 incroyables pour la marche"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_TOILE_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "᎕ Dégâts Magiques: +3.5%",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +6",
          "Ꭴ Régénération Mana : 0.3/s",
          "᎒ Vitesse de Déplacement : +10%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+3.5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: §f+6",
          "§fᎤ §9Régénération Mana §f: 0.3/s",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes de la faction",
          "§7 de la toile, dangereuse",
          "§7 tel une araignée",
          "§f",
          "§f᎟ Set de la Toile",
          "§8[2] +2% Hâte d'Aptitude",
          "§8     +0.2 Mana/s",
          "§8[3] +10 Max Mana",
          "§8     +2.5% Chance Critique de Compétence",
          "§8[4] +2.5% Chance Critique de Compétence",
          "§8     +4 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_TRIBU_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎈ Dégâts d’attaque : 8",
          "᎐ Vol de vie : +3.5%",
          "ᎍ Réduction de Dégâts : -20%",
          "ᎏ Santé : +15"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 8",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +3.5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes à l'esprit tribal,",
          "§7 aussi violentes que la terreur",
          "§f",
          "§f᎟ Set de la Tribu",
          "§8[2] +10 Santé",
          "§8     +0.25 Santé/s",
          "§8[3] +2.5% Vol de Vie",
          "§8[4] +3% Dégâts Physiques"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_BOIS_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +5",
          "౏Soins Bonus : +5",
          "᎒ Vitesse de Déplacement : +7.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: +5",
          "§a౏§2Soins Bonus §f: +5",
          "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
          "§f",
          "§7 Des bottes liées par",
          "§7 les bois et la nature"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_BOIS_SOMBRES_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎊ Vitesse d’attaque : 0.2/s",
          "᎕ Dégâts Magiques: +4%",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +6",
          "౏Soins Bonus : +3"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+4%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: §f+6",
          "§a౏§2Soins Bonus §f: §f+3",
          "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
          "§f",
          "§7 Des bottes unis faiblement",
          "§7 par la nature qui les observent",
          "§f",
          "§f᎟ Set des Bois Sombres",
          "§8[2] +0.1/s Vitesse de Déplacement",
          "§8     +2 Dégâts de Soin",
          "§8[3] +5% Dégâts Magiques",
          "§8[4] +20% Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_CROCS_BOIS_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +8",
          "౏Soins Bonus : +6",
          "᎒ Vitesse de Déplacement : +10%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: +8",
          "§a౏§2Soins Bonus §f: +6",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes aussi sauvage",
          "§7 que les bois qui les entourent",
          "§f",
          "§f᎟ Set Crocs des Bois",
          "§8[2] +0.8 Mana/s",
          "§8     +8 Max Mana",
          "§8[3] +6% Hâte d'Aptitude",
          "§8[4] +6 Dégâts de Soin"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_PIONNER_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "᎓ Dégâts Physiques: -50%",
          "᎕ Dégâts Magiques: -50%",
          "᎔ Dégâts de Projectile: -50%",
          "᎒ Vitesse de Déplacement : +50%",
          "Des bottes pour les pionniers,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -50%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -50%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -50%",
          "§f᎒ §eVitesse de Déplacement §f: §f+50%",
          "§f",
          "§7 Des bottes pour les pionniers,",
          "§7 excellentes pour la marche"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_TOILE_ARAIGNEE_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "᎕ Dégâts Magiques: +2.5%",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +8",
          "᎒ Vitesse de Déplacement : +7.5%",
          "Des bottes faite en"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+2.5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: +8",
          "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
          "§f",
          "§7 Des bottes faite en",
          "§7 grandes toiles d'araignée"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:CEINTURE_TRIBU_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "᎓ Dégâts Physiques: +5%",
          "ᎏ Santé : +15",
          "౑Stamina Max : -2",
          "౑Régénération Stamina : 0.5/s"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
          "§f౑§eStamina Max §f: -2",
          "§f౑§eRégénération Stamina §f: 0.5/s",
          "§f",
          "§7 Une ceinture appartenant à",
          "§7 une tribu violente",
          "§f",
          "§f᎟ Set de la Tribu",
          "§8[2] +10 Santé",
          "§8     +0.25 Santé/s",
          "§8[3] +2.5% Vol de Vie",
          "§8[4] +3% Dégâts Physiques"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:GRIMOIRE_OCCULTE_1_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "᎕ Dégâts Magiques: +15%",
          "Ꭴ Mana Max : +5",
          "Ꭴ Régénération Mana : 0.5/s",
          "Grimoire offreusement démoniaque",
          "qui contrôle les magies occultes"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +15%",
          "§fᎤ §bMana Max §f: §f+5",
          "§fᎤ §9Régénération Mana §f: 0.5/s",
          "§f",
          "§7 Grimoire offreusement démoniaque",
          "§7 qui contrôle les magies occultes",
          "§f",
          "§f᎟ Set Soldat de l'Ombre",
          "§8[2] -1.5/s Santé",
          "§8[3] -1.5/s Santé",
          "§8[4] -1.5/s Santé",
          "§8[5] -1.5/s Santé",
          "§8[6] -1.5/s Santé",
          "§8[7] -1.5/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:MANTEAU_CROCS_BRUMEUX_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "ᎊ Vitesse d’attaque : 0.3/s",
          "ᎏ Santé : +15",
          "౑Stamina Max : +3",
          "౑Régénération Stamina : -0.3/s"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.3/s",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
          "§f౑§eStamina Max §f: §f+3",
          "§f౑§eRégénération Stamina §f: -0.3/s",
          "§f",
          "§7 Un manteau brumeux assez",
          "§7 confortable et élégant",
          "§f",
          "§f᎟ Set Crocs Brumeux",
          "§8[2] +1% Vol de Vie",
          "§8[3] +5% Chance Critique",
          "§8     +2.5% Dégâts Critique",
          "§8[4] +5 Dégâts d'Attaque",
          "§8     +5% Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:MANTEAU_CROCS_BOIS_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "᎕ Dégâts Magiques: -2.5%",
          "ᎏ Santé : +10",
          "Ꭴ Mana Max : +8",
          "౏Soins Bonus : +5"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -2.5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+10",
          "§fᎤ §bMana Max §f: +8",
          "§a౏§2Soins Bonus §f: +5",
          "§f",
          "§7 Un manteau sauvage des bois",
          "§7 et assez confortable et chaud",
          "§f",
          "§f᎟ Set Crocs des Bois",
          "§8[2] +0.8 Mana/s",
          "§8     +8 Max Mana",
          "§8[3] +6% Hâte d'Aptitude",
          "§8[4] +6 Dégâts de Soin"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:MASQUE_TOILE_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎊ Vitesse d’attaque : -0.2/s",
          "Ꭴ Mana Max : +15",
          "Ꭴ Régénération Mana : 1.2/s",
          "Un masque de la faction",
          "de la toile, aussi"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: -0.2/s",
          "§fᎤ §bMana Max §f: +15",
          "§fᎤ §9Régénération Mana §f: 1.2/s",
          "§f",
          "§7 Un masque de la faction",
          "§7 de la toile, aussi",
          "§7 imprevisble qu'elle",
          "§f",
          "§f᎟ Set de la Toile",
          "§8[2] +2% Hâte d'Aptitude",
          "§8     +0.2 Mana/s",
          "§8[3] +10 Max Mana",
          "§8     +2.5% Chance Critique de Compétence",
          "§8[4] +2.5% Chance Critique de Compétence",
          "§8     +4 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:MASQUE_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "ᎌ Dégâts Critiques : +7.5%",
          "᎐ Vol de vie : +1%",
          "Ꭲ Esquive: +5%",
          "ᎏ Santé : +5",
          "ᎈ Dégâts d’attaque : 5"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +1%",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +5",
          "§f᎒ §eVitesse de Déplacement §f: §f+5%",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
          "§f",
          "§7 Un masque discret et mystérieux,",
          "§7 idéal pour camoufler son identité",
          "§7 en tant que voleur",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:ORBE_GOBLINNE_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "᎕ Dégâts Magiques: +5%",
          "ᎏ Santé : +20",
          "Ꭴ Mana Max : -5",
          "Ꭴ Régénération Mana : +0.8/s"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+20",
          "§fᎤ §bMana Max §f: -5",
          "§fᎤ §9Régénération Mana §f: §f+0.8/s",
          "§f",
          "§7 Une orbe puissante et",
          "§7 aussi maléfique que ses",
          "§7 petits monstres verts",
          "§f",
          "§f᎟ Set de la Petite Tribu",
          "§8[2] +5 Santé",
          "§8     +0.15 Santé/s",
          "§8[3] +1.5% Vampirisme",
          "§8[4] +5% Dégâts Magiques"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:TALISMAN_TOILE_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "ᎊ Vitesse d’attaque : 0.1/s",
          "Ꭻ Dégâts Critiques de Compétence : +5%",
          "ᎏ Santé : +15",
          "᎕ Dégâts Magiques: +2%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.1/s",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +15",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +2%",
          "§f",
          "§7 Un talisman de la faction",
          "§7 de la toile, aussi",
          "§7 puissant qu'elle",
          "§f",
          "§f᎟ Set de la Toile",
          "§8[2] +2% Hâte d'Aptitude",
          "§8     +0.2 Mana/s",
          "§8[3] +10 Max Mana",
          "§8     +2.5% Chance Critique de Compétence",
          "§8[4] +2.5% Chance Critique de Compétence",
          "§8     +4 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      }
    }
  },
  {
    "date": "2026-12-12",
    "label": "12/12/2026",
    "source": "https://saominecraft.com/tw/news/l-evenement-de-noel-est-arrive-sur-l-aincrad#ar-s2",
    "note": "平衡調整（12 月 4 日以來）。新聞只列改動行，其餘行沿用原始 data/equipment.json；原始數值與新聞「舊值」完全吻合，所以每行都設 reset：true，唔累積 2026-11-29 overlay。",
    "overlay": {
      "ACCESSOIRES_AMULETTES_P1:AMULETTE_OCCULTE1_P1": {
        "lore": [
          "௜ Niveau Minimum : 10",
          "ᎏ Santé : +5",
          "ᎉ Hâte d’aptitude : +4%",
          "Gravée du sceau du Cercle, elle éveille",
          "les sens aux énergies cachées d'Aincrad"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §610",
          "§f",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+5",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +4%",
          "§f",
          "§7 Gravée du sceau du Cercle, elle éveille",
          "§7 les sens aux énergies cachées d'Aincrad",
          "§f",
          "§f᎟ Set Néophyte de l'Ombre",
          "§8[2] -0.6/s Santé",
          "§8     -50% Soins Reçus",
          "§8[3] -0.6/s Santé",
          "§8[4] -0.6/s Santé",
          "§8[5] -0.6/s Santé",
          "§8[6] -0.6/s Santé",
          "§8[7] -0.6/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P1:AMULETTE_BANDIT_P1": {
        "lore": [
          "௜ Niveau Minimum : 5",
          "౑Stamina Max : +0.5",
          "ᎉ Hâte d’aptitude : +1%",
          "Une amulette subtilisée",
          "d'un coffre mal gardé,",
          "butin d'un bandit audacieux"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §65",
          "§f",
          "§f౑§eStamina Max §f: §f+0.5",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +1%",
          "§f",
          "§7 Une amulette subtilisée",
          "§7 d'un coffre mal gardé,",
          "§7 butin d'un bandit audacieux",
          "§f",
          "§f᎟ Set du Bandit",
          "§8[2] +1 Santé",
          "§8     +2% Puissance Critique",
          "§8[3] +0.5 Dégâts d'Attaque",
          "§8[4] +1% Chance Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ANNEAUX_P1:ANNEAU_HALLOWEEN_P1": {
        "lore": [
          "௜ Niveau Minimum : 10",
          "ᎎ Défense : +2",
          "ᎏ Santé : +3",
          "Ꭴ Mana Max : +1",
          "౑Stamina Max : +1",
          "ᎋ Chance Critique : +2%",
          "Ꭼ Chance Critique de Compétence  : +2%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §610",
          "§f",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+3",
          "§fᎤ §bMana Max §f: §f+1",
          "§f౑§eStamina Max §f: §f+1",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +2%",
          "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: +2%",
          "§f",
          "§7 La signature est écrite",
          "§7 avec du sang. Il confère",
          "§7 une puissance démoniaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P1:BRACELET_GLACIAL_P1": {
        "lore": [
          "௜ Niveau Minimum : 8",
          "᎕ Dégâts de Compétence: +2%",
          "ᎉ Hâte d’aptitude : +3%",
          "ᎍ Réduction de Dégâts : +2%",
          "ᎏ Santé : +3",
          "Taillé dans un cristal gelé,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §68",
          "§f",
          "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: §f+2%",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +3%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: §f+2%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +3",
          "§f",
          "§7 Taillé dans un cristal gelé,",
          "§7 il garde le froid éternel",
          "§7 du golem de glace",
          "§f",
          "§f᎟ Set du Golem de Glace",
          "§8[2] +5% Chance de Blocage",
          "§8[3] +3% Hâte d'Aptitude",
          "§8     +0.1 Santé/s",
          "§8[4] +1 Défense",
          "§8     +2 Santé",
          "§8     +2% Dégâts Compétence"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P1:BRACELET_ELITE_P1": {
        "lore": [
          "௜ Niveau Minimum : 3",
          "ᎉ Hâte d’aptitude : +1%",
          "Un bracelet de ronces vivaces,",
          "issu d'un Tréant d'élite ;",
          "il aiguise la précision",
          "᎟ Set du Tréant Élite"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §63",
          "§f",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +1%",
          "§f",
          "§7 Un bracelet de ronces vivaces,",
          "§7 issu d'un Tréant d'élite ;",
          "§7 il aiguise la précision",
          "§f",
          "§f᎟ Set du Tréant Élite",
          "§8[2] +0.5% Chance Critique",
          "§8[3] +2% Vitesse de Déplacement",
          "§8[4] +5% Dégâts Projectile"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_GANTS_P1:GANTS_LOUP_P1": {
        "lore": [
          "௜ Niveau Minimum : 5",
          "ᎋ Chance Critique : +2%",
          "᎐ Vol de vie : +2.5%",
          "Une paire de gants en",
          "peau de loup, à l'aura néfaste"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §65",
          "§f",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +2%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §f+2.5%",
          "§f",
          "§7 Une paire de gants en",
          "§7 peau de loup, à l'aura néfaste",
          "§7 qui inspire la soif de sang",
          "§f",
          "§f᎟ Set Loup Faiblard",
          "§8[2] +0.5% Puissance Critique",
          "§8[3] +5% Vitesse de Déplacement",
          "§8[4] +0.25 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:BAGUE_NARAX_P1": {
        "lore": [
          "௜ Niveau Minimum : 6",
          "Ꭻ Dégâts Critiques de Compétence : +2%",
          "᎕ Dégâts de Compétence: +1%",
          "ᎎ Défense : +2",
          "ᎈ Dégâts d’attaque : 1",
          "La bague du faucheur d'os Narax,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §66",
          "§f",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+2%",
          "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: §f+1%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 1",
          "§f",
          "§7 La bague du faucheur d'os Narax,",
          "§7 où sommeille encore l'écho",
          "§7 de ses sorts les plus tranchants",
          "§f",
          "§f᎟ Set du Squelette Standard",
          "§8[2] +5% Hâte d'Aptitude",
          "§8[3] +0.05 Santé/s",
          "§8[4] +2% Réduction de Dégâts"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:CEINTURE_FAILLE_CORROMPUE_P1": {
        "lore": [
          "௜ Niveau Minimum : 13",
          "ᎈ Dégâts d’attaque : 2",
          "ᎊ Vitesse d’attaque : 0.05/s",
          "᎕ Dégâts de Compétence: -5%",
          "᎒ Vitesse de Déplacement : +5%",
          "ᎌ Dégâts Critiques : +5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §613",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f2",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.05/s",
          "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: §c-5%",
          "§f᎒ §eVitesse de Déplacement §f: §f+5%",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +5%",
          "§f",
          "§7 Forgée près d’une faille",
          "§7 corrompue, cette ceinture diffuse",
          "§7 une force sombre et insatiable"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:CEINTURE_CERFS_P1": {
        "lore": [
          "௜ Niveau Minimum : 7",
          "ᎏ Santé : +2",
          "౏Soins Bonus : +0.5",
          "᎒ Vitesse de Déplacement : +0.01",
          "Une ceinture faite à base",
          "de peaux de cerfs"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §67",
          "§f",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+2",
          "§a౏§2Soins Bonus §f: §f+0.5",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Une ceinture faite à base",
          "§7 de peaux de cerfs",
          "§f",
          "§f᎟ Set du Cerf Paisible",
          "§8[2] +1 Soins Bonus",
          "§8[3] +2 Mana max"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:MANTEAU_GELATINEUX_P1": {
        "lore": [
          "௜ Niveau Minimum : 7",
          "ᎏ Santé : +3",
          "౏Soins Bonus : +1",
          "᎒ Vitesse de Déplacement : +0.01",
          "Un manteau gélatineux",
          "repêché dans les égouts"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §67",
          "§f",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+3",
          "§a౏§2Soins Bonus §f: §f+1",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Un manteau gélatineux",
          "§7 repêché dans les égouts",
          "§7 du château ; étrangement vivant",
          "§f",
          "§f᎟ Set du Petit Slime",
          "§8[2] +2 Santé",
          "§8[3] +0.05 Santé/s",
          "§8     +0.05 Mana/s",
          "§8     +0.05 Stamina/s",
          "§8[4] +5% Hâte d'Aptitude"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:MASQUE_FAILLE_CORROMPUE_P1": {
        "lore": [
          "௜ Niveau Minimum : 13",
          "᎓ Dégâts Physiques: -3%",
          "᎕ Dégâts Magiques: +5%",
          "Ꭴ Mana Max : +2",
          "Ꭻ Dégâts Critiques de Compétence : +5%",
          "Forgée près d’une faille"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §613",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §c-3%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+5%",
          "§fᎤ §bMana Max §f: §f+2",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +5%",
          "§f",
          "§7 Forgée près d’une faille",
          "§7 corrompue, ce masque diffuse",
          "§7 une force mystique et agressive"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:NOYAU_GALIATH_P1": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "᎓ Dégâts Physiques: +3.5%",
          "᎕ Dégâts Magiques: +3.5%",
          "᎔ Dégâts de Projectile: +3.5%",
          "ᎎ Défense : +4",
          "ᎏ Santé : +15"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +3.5%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +3.5%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: +3.5%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: +4",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +15",
          "§f",
          "§7 Le cœur de Galiath : il brille",
          "§7 encore du bleu de sa charge,",
          "§7 comme s'il attendait un combat."
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:PATTE_ARAIGNEE_P1": {
        "lore": [
          "௜ Niveau Minimum : 7",
          "᎔ Dégâts de Projectile: +2%",
          "Ꭲ Esquive: +2.5%",
          "᎓ Dégâts d’Arme: +2%",
          "La patte d'une araignée géante,",
          "vive et imprévisible,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §67",
          "§f",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+2%",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+2.5%",
          "§f᎓ §x§F§F§5§7§3§3Dégâts d’Arme§f: +2%",
          "§f",
          "§7 La patte d'une araignée géante,",
          "§7 vive et imprévisible,",
          "§7 elle esquive autant qu'elle pique",
          "§f",
          "§f᎟ Set de l'Araignée",
          "§8[2] +2.5% Vitesse de Déplacement",
          "§8[3] +0.025 Vitesse d'Attaque",
          "§8[4] +2.5% Chance d'Ésquive",
          "§8[5] +0.25 Dégâts d'Attaque",
          "§8     +1% Chance Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P1:PIECE_BANDIT_P1": {
        "lore": [
          "௜ Niveau Minimum : 5",
          "Ꭲ Esquive: +1%",
          "Une pièce raflée dans une bourse,",
          "porte-bonheur d'un voleur",
          "à la main leste",
          "᎟ Set du Bandit"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §65",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +1%",
          "§f",
          "§f",
          "§7 Une pièce raflée dans une bourse,",
          "§7 porte-bonheur d'un voleur",
          "§7 à la main leste",
          "§f",
          "§f᎟ Set du Bandit",
          "§8[2] +1 Santé",
          "§8     +2% Puissance Critique",
          "§8[3] +0.5 Dégâts d'Attaque",
          "§8[4] +1% Chance Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P2:AMULETTE_OCCULTE2_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎏ Santé : +5",
          "ᎉ Hâte d’aptitude : +10%",
          "Imprégnée du sang d'un rituel d'éveil,",
          "elle lie son porteur à l'ombre d'Aincrad"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+5",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +10%",
          "§f",
          "§7 Imprégnée du sang d'un rituel d'éveil,",
          "§7 elle lie son porteur à l'ombre d'Aincrad",
          "§f",
          "§f᎟ Set Néophyte de l'Ombre",
          "§8[2] -0.6/s Santé",
          "§8     -50% Soins Reçus",
          "§8[3] -0.6/s Santé",
          "§8[4] -0.6/s Santé",
          "§8[5] -0.6/s Santé",
          "§8[6] -0.6/s Santé",
          "§8[7] -0.6/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P2:COLLIER_TAUREAU_P2": {
        "lore": [
          "௜ Niveau Minimum : 11",
          "ᎉ Hâte d’aptitude : +1.5%",
          "ᎏ Santé : +5",
          "Collier fabriqué par",
          "des ficelles de chêne et",
          "des cornes de taureaux"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §611",
          "§f",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +1.5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +5",
          "§f",
          "§7 Collier fabriqué par",
          "§7 des ficelles de chêne et",
          "§7 des cornes de taureaux",
          "§f",
          "§f᎟ Set du Taureau Féroce",
          "§8[2] +1% Chance Critique",
          "§8[3] +0.25 Dégâts d'Attaque",
          "§8[4] +5% Puissance Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ANNEAUX_P2:ANNEAU_HARPIE_VERT_P2": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "Ꭱ Chance de Blocage: +5%",
          "ᎏ Santé : +8",
          "ᎎ Défense : +5",
          "Un anneau léger sculpté",
          "dans une serre de Harpie des"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§fᎡ §x§9§C§A§C§B§4Chance de Blocage§f: §f+5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+8",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: +5",
          "§f",
          "§7 Un anneau léger sculpté",
          "§7 dans une serre de Harpie des",
          "§7 Forêts. Sa couleur",
          "§7 verte semble se fondre",
          "§7 parfaitement dans le feuillage",
          "§f",
          "§f᎟ Set des Harpies de Terre",
          "§8[2] +1 Défense",
          "§8[3] +2 Défense",
          "§8     +5% Hâte d'Aptitude",
          "§8     +1 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ANNEAUX_P2:ANNEAU_SANS_NOM_P2": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "ᎊ Vitesse d’attaque : 0.05/s",
          "ᎍ Réduction des Dégâts de Chute : +15%",
          "Ꭲ Esquive: +7%",
          "Ꭲ Réduction du délai d’Esquive : +10%",
          "ᎋ Chance Critique : +1%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.05/s",
          "§x§A§D§D§8§E§6ᎍ Réduction des Dégâts de Chute §f: §f+15%",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+7%",
          "§fᎢ §x§9§C§A§4§F§4Réduction du délai d’Esquive §f: §f+10%",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +1%",
          "§f",
          "§7 Un anneau dont nul ne connaît",
          "§7 l'origine ; léger et insaisissable,",
          "§7 il déjoue coups et chutes"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P2:BRACELET_MIELLEUX_P2": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "ᎏ Santé : +5",
          "౏Soins Bonus : +2.5",
          "Forgé avec de nombreux",
          "matériaux obtenu des abeilles"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +5",
          "§a౏§2Soins Bonus §f: +2.5",
          "§f",
          "§7 Forgé avec de nombreux",
          "§7 matériaux obtenu des abeilles",
          "§f",
          "§f᎟ Set de la Ruche",
          "§8[2] +1 Mana max",
          "§8[3] +5% Vitesse de Déplacement",
          "§8[4] +1 Soins Bonus",
          "§8[5] +0.05 Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P2:BRACELET_ASTERIOS_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎈ Dégâts d’attaque : 5",
          "ᎌ Dégâts Critiques : +1%",
          "ᎎ Défense : -7",
          "౑Stamina Max : +2",
          "ᎉ Hâte d’aptitude : +3%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f5",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+1%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §c-7",
          "§f౑§eStamina Max §f: §f+2",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +3%",
          "§f",
          "§7 Un bracelet forgé à l’image",
          "§7 de la férocité d’Asterios,",
          "§7 sa rage y est impregnée."
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P2:BRACELET_LOUPROUGE_P2": {
        "lore": [
          "௜ Niveau Minimum : 11",
          "Ꭲ Esquive: +5%",
          "Une lourde bande de cuir",
          "teintée du rouge de la meute",
          "᎟ Set du Loup des Montagnes"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §611",
          "§f",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+5%",
          "§f",
          "§7 Une lourde bande de cuir",
          "§7 teintée du rouge de la meute",
          "§f",
          "§f᎟ Set du Loup des Montagnes",
          "§8[2] +0.5 Dégat d'Attaque",
          "§8[3] +5% Chance d'Esquive",
          "§8[4] +1% Chance Critique",
          "§8[5] +1 Dégat d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_GANTS_P2:GANTS_LOUP2_P2": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "ᎈ Dégâts d’attaque : 2.5",
          "ᎋ Chance Critique : +3.5%",
          "᎐ Vol de vie : +6%",
          "Une paire de gants évolué"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 2.5",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +3.5%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +6%",
          "§f",
          "§7 Une paire de gants évolué",
          "§7 de celle des loups, son aura",
          "§7 inspire encore plus la violence",
          "§f",
          "§f᎟ Set du Loup des Montagnes",
          "§8[2] +0.5 Dégat d'Attaque",
          "§8[3] +5% Chance d'Esquive",
          "§8[4] +1% Chance Critique",
          "§8[5] +1 Dégat d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_GANTS_P2:GANTS_URBUS_P2": {
        "lore": [
          "௜ Niveau Minimum : 13",
          "Ꭲ Esquive: +5%",
          "ᎏ Santé : +2",
          "ᎋ Chance Critique : +1%",
          "Des gants d'artisan, cousus",
          "a la mode d'Urbus"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §613",
          "§f",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+2",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +1%",
          "§f",
          "§7 Des gants d'artisan, cousus",
          "§7 a la mode d'Urbus",
          "§f",
          "§f᎟ Set d'Urbus",
          "§8[2] +0.2 Santé/s",
          "§8     +0.2 Mana/s",
          "§8     +0.2 Stamina/s",
          "§8[3] +2% Dégâts Physique",
          "§8     +2% Dégâts Projectile",
          "§8     +2% Dégâts Magique",
          "§8     +2% Dégâts Compétence",
          "§8[4] +10% Hâte d'Aptitude"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:BOUCLE_OREILLE_BAUXITE_P2": {
        "lore": [
          "௜ Niveau Minimum : 12",
          "Ꭻ Dégâts Critiques de Compétence : +2%",
          "᎕ Dégâts Magiques: +2%",
          "Ꭴ Mana Max : +2",
          "᎒ Vitesse de Déplacement : +0.01",
          "Des gemmes polies issues"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §612",
          "§f",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+2%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+2%",
          "§fᎤ §bMana Max §f: §f+2",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Des gemmes polies issues",
          "§7 du coeur de la bauxite.",
          "§7 Elles scientillent d'un rouge",
          "§7 intense qui semble battre au",
          "§7 rythme du coeur de celui qui",
          "§7 les porte"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:BOUCLIER_MAGNUS_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎈ Dégâts d’attaque : -5",
          "ᎎ Défense : +5",
          "ᎍ Réduction de Dégâts : +5%",
          "Ꭱ Chance de Blocage: +2.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §c-5",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+5",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: §f+5%",
          "§fᎡ §x§9§C§A§C§B§4Chance de Blocage§f: §f+2.5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+10",
          "§cᎏ Régénération Santé §f: §f+0.2/s",
          "§f᎒ §eVitesse de Déplacement §f: §c-5%",
          "§f",
          "§7 Forgé dans les ténèbres par",
          "§7 le légendaire Magnus, ce bouclier",
          "§7 absorbe les coups avec une force",
          "§7 surnaturelle. Son poids immense",
          "§7 ralentit son porteur mais offre",
          "§7 une protection inégalée"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:CHAPEAU_TAURUS_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "Ꭼ Chance Critique de Compétence  : +7.5%",
          "Ꭻ Dégâts Critiques de Compétence : +7.5%",
          "Ꭴ Mana Max : +20",
          "᎕ Dégâts Magiques: +10%",
          "Artefact légendaire enchanté"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: §f+7.5%",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+7.5%",
          "§fᎤ §bMana Max §f: §f+20",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +10%",
          "§f",
          "§7 Artefact légendaire enchanté",
          "§7 par la magie de Taurus,",
          "§7 cet artefact a évolué pour",
          "§7 correspondre au roi Taurus"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:MASQUE_CORROMPU_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎌ Dégâts Critiques : +3%",
          "Ꭻ Dégâts Critiques de Compétence : +3%",
          "᎓ Dégâts d’Arme: +3%",
          "ᎈ Dégâts d’attaque : 5",
          "ᎏ Santé : -20",
          "᎕ Dégâts de Compétence: +3%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+3%",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +3%",
          "§f᎓ §x§F§F§5§7§3§3Dégâts d’Arme§f: +3%",
          "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: +3%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: -20",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
          "§f",
          "§7 Ce masque corrompu,",
          "§7 par une force mystérieuse,",
          "§7 offre un puissant pouvoir",
          "§7 pour un sacrifice important",
          "§f",
          "§f᎟ Set Faible Corruption",
          "§8[2] +10% Hâte d'Aptitude",
          "§8[3] +5% Vitesse de Déplacement",
          "§8[4] +10% Chance d’Ésquive"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:PARCHEMIN_OCCULTE_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "Ꭻ Dégâts Critiques de Compétence : +6%",
          "᎕ Dégâts Magiques: +4%",
          "Ꭴ Mana Max : +3",
          "᎒ Vitesse de Déplacement : +0.01"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+6%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+4%",
          "§fᎤ §bMana Max §f: §f+3",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Arraché lors du dernier rite du Cercle,",
          "§7 il murmure les serments des membres disparus",
          "§f",
          "§f᎟ Set Néophyte de l'Ombre",
          "§8[2] -0.6/s Santé",
          "§8     -50% Soins Reçus",
          "§8[3] -0.6/s Santé",
          "§8[4] -0.6/s Santé",
          "§8[5] -0.6/s Santé",
          "§8[6] -0.6/s Santé",
          "§8[7] -0.6/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:PIECE_ONYX_PUR_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎌ Dégâts Critiques : +3%",
          "ᎎ Défense : +3",
          "ᎏ Santé : +15",
          "ᎈ Dégâts d’attaque : 3",
          "Une pièce lumineuse comme celle d'une"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +3%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+3",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 3",
          "§f",
          "§7 Une pièce lumineuse comme celle d'une",
          "§7 onyx pur et éclatante, forgé au palier 2",
          "§f",
          "§f᎟ Set Onyx Pur",
          "§8[2] +5.5% Vitesse de Déplacement",
          "§8[3] +0.6 Mana/s",
          "§8     +0.6 Stamina/s",
          "§8[4] +7% Dégâts Magique",
          "§8     +7% Dégâts Physique",
          "§8     +7% Dégâts Projectile",
          "§8[5] +25 Santé",
          "§8     +10 Défense"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:POIGNARD_OCCULTE_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎈ Dégâts d’attaque : 4",
          "ᎌ Dégâts Critiques : +3%",
          "᎓ Dégâts Physiques: +2%",
          "౑Stamina Max : +1",
          "᎒ Vitesse de Déplacement : +0.01"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f4",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+3%",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §f+2%",
          "§f౑§eStamina Max §f: §f+1",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Trempé dans le sang versé lors des rites d'initiation,",
          "§7 son tranchant n'obéit qu'à la volonté du Cercle",
          "§f",
          "§f᎟ Set Néophyte de l'Ombre",
          "§8[2] -0.6/s Santé",
          "§8     -50% Soins Reçus",
          "§8[3] -0.6/s Santé",
          "§8[4] -0.6/s Santé",
          "§8[5] -0.6/s Santé",
          "§8[6] -0.6/s Santé",
          "§8[7] -0.6/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:SABLIER_OCCULTE_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "ᎊ Vitesse d’attaque : 0.05/s",
          "Ꭴ Mana Max : +2",
          "Ꭴ Régénération Mana : +0.1/s",
          "౏Soins Bonus : +2",
          "᎒ Vitesse de Déplacement : +0.01"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.05/s",
          "§fᎤ §bMana Max §f: §f+2",
          "§fᎤ §9Régénération Mana §f: §f+0.1/s",
          "§a౏§2Soins Bonus §f: §f+2",
          "§f᎒ §eVitesse de Déplacement §f: +0.01",
          "§f",
          "§7 Le sable en son sein s'est figé lors du dernier rite,",
          "§7 le temps n'a plus d'emprise sur son porteur",
          "§f",
          "§f᎟ Set Néophyte de l'Ombre",
          "§8[2] -0.6/s Santé",
          "§8     -50% Soins Reçus",
          "§8[3] -0.6/s Santé",
          "§8[4] -0.6/s Santé",
          "§8[5] -0.6/s Santé",
          "§8[6] -0.6/s Santé",
          "§8[7] -0.6/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P2:TALISMAN_TAURUS_P2": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "Ꭱ Puissance de Blocage: +10%",
          "Ꭱ Chance de Blocage: +10%",
          "ᎏ Santé : +50",
          "ᎎ Défense : +15",
          "Artefact légendaire enchanté"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§fᎡ §x§9§C§A§C§B§4Puissance de Blocage§f: §f+10%",
          "§fᎡ §x§9§C§A§C§B§4Chance de Blocage§f: §f+10%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+50",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: +15",
          "§f",
          "§7 Artefact légendaire enchanté",
          "§7 par la magie de Taurus,",
          "§7 cet artefact a évolué pour",
          "§7 correspondre au roi Taurus"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P3:AMULETTE_DRAGONCORRUPTION_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "Ꭻ Dégâts Critiques de Compétence : +10%",
          "᎕ Dégâts Magiques: +10%",
          "᎖ Vampirisme des sorts : -1%",
          "ᎉ Hâte d’aptitude : +10%",
          "Un héritage mythique d'un dragon"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +10%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+10%",
          "§f᎖ §x§7§0§2§9§6§3Vampirisme des sorts §f: -1%",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +10%",
          "§f",
          "§7 Un héritage mythique d'un dragon",
          "§7 vaincu, dont la corruption le renforce"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P3:AMULETTE_OCCULTE_2_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "ᎊ Vitesse d’attaque : 0.3/s",
          "ᎉ Hâte d’aptitude : +5%",
          "ᎈ Dégâts d’attaque : 5",
          "ᎏ Santé : +10",
          "Amulette imprégné du sang et des"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.3/s",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +5%",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +10",
          "§f",
          "§7 Amulette imprégné du sang et des",
          "§7 ténèbres d'un rituel démoniaque",
          "§f",
          "§f᎟ Set Soldat de l'Ombre",
          "§8[2] -1.5/s Santé",
          "§8[3] -1.5/s Santé",
          "§8[4] -1.5/s Santé",
          "§8[5] -1.5/s Santé",
          "§8[6] -1.5/s Santé",
          "§8[7] -1.5/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_AMULETTES_P3:AMULETTE_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎌ Dégâts Critiques : +5%",
          "᎐ Vol de vie : -1%",
          "ᎎ Défense : +2.5",
          "Une amulette tenace et"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+5%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: -1%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: +2.5",
          "§f",
          "§7 Une amulette tenace et",
          "§7 robuste pour voler",
          "§7 facilement ses ennemis",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ANNEAUX_P3:ANNEAU_DRAGONCORRUPTION_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "ᎋ Chance Critique : +7.5%",
          "ᎌ Dégâts Critiques : +7.5%",
          "᎓ Dégâts Physiques: +8%",
          "᎔ Dégâts de Projectile: +8%",
          "᎐ Vol de vie : -1.5%",
          "Ꭼ Chance Critique de Compétence  : +3%",
          "᎕ Dégâts Magiques: +10%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +7.5%",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §f+8%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+8%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §c-1.5%",
          "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: +3%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +10%",
          "§f",
          "§7 Un trésor mythique d'un dragon",
          "§7 mort, dont la corruption le renforce"
        ],
        "d": "2026-12-12"
      },
      "ACCESSOIRES_ANNEAUX_P3:ANNEAU_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎋ Chance Critique : +7.5%",
          "ᎌ Dégâts Critiques : +7.5%",
          "Ꭲ Esquive: +2.5%",
          "Un anneau sculpté pour",
          "offrir une agilité et"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: §f+7.5%",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +2.5%",
          "§f",
          "§7 Un anneau sculpté pour",
          "§7 offrir une agilité et",
          "§7 aider à certaine manœuvres",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P3:BRACELET_CORRUPTION_2_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "᎔ Dégâts de Projectile: +10%",
          "ᎏ Santé : -40",
          "౑Stamina Max : +7",
          "Ꭲ Esquive: +3%",
          "౑Régénération Stamina : 0.6/s",
          "Un bracelet corrompu par l'entité"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+10%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §c-40",
          "§f౑§eStamina Max §f: §f+7",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +3%",
          "§f౑§eRégénération Stamina §f: 0.6/s",
          "§f",
          "§7 Un bracelet corrompu par l'entité",
          "§7 puissante qui submerge l'Aincrad",
          "§7 Il pousse à devenir traqueur",
          "§f",
          "§f᎟ Set Faible Corruption",
          "§8[2] +10% Hâte d'Aptitude",
          "§8[3] +5% Vitesse de Déplacement",
          "§8[4] +10% Chance d’Ésquive"
        ],
        "d": "2026-11-29"
      },
      "BRACELET:BRACELET_CORRUPTION2_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "᎔ Dégâts de Projectile: +10%",
          "ᎏ Santé : -40",
          "౑Stamina Max : +7",
          "Ꭲ Esquive: +3%",
          "౑Régénération Stamina : 0.6/s",
          "᎟ Set Faible Corruption"
        ],
        "tipLore": [
          "§7௜ Niveau Minimum : 18",
          "§7᎔ Dégâts de Projectile: +10%",
          "§7ᎏ Santé : -40",
          "§7౑Stamina Max : +7",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +3%",
          "§f౑§eRégénération Stamina §f: 0.6/s",
          "§7᎟ Set Faible Corruption"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P3:BRACELET_CORRUPTION_1_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "ᎉ Hâte d’aptitude : +5%",
          "ᎎ Défense : +10",
          "ᎏ Santé : -40",
          "౑Régénération Stamina : +0.6/s",
          "Un bracelet corrompu par l'entité"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +5%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: +10",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §c-40",
          "§f౑§eRégénération Stamina §f: §f+0.6/s",
          "§f",
          "§7 Un bracelet corrompu par l'entité",
          "§7 puissante qui submerge l'Aincrad",
          "§7 Il pousse à devenir indomptable",
          "§f",
          "§f᎟ Set Faible Corruption",
          "§8[2] +10% Hâte d'Aptitude",
          "§8[3] +5% Vitesse de Déplacement",
          "§8[4] +10% Chance d’Ésquive"
        ],
        "d": "2026-11-29"
      },
      "BRACELET:BRACELET_CORRUPTION_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "ᎉ Hâte d’aptitude : +5%",
          "ᎎ Défense : +10",
          "ᎏ Santé : -40",
          "౑Régénération Stamina : +0.6/s",
          "᎟ Set Faible Corruption"
        ],
        "tipLore": [
          "§7௜ Niveau Minimum : 18",
          "§7ᎉ Hâte d’aptitude : +5%",
          "§7ᎎ Défense : +10",
          "§7ᎏ Santé : -40",
          "§7౑Régénération Stamina : +0.6/s",
          "§7᎟ Set Faible Corruption"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P3:BRACELET_SPECTRAL_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎎ Défense : +2",
          "౑Régénération Stamina : 0.3/s",
          "Un Bracelet tenace et",
          "robuste pour échapper"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
          "§f౑§eRégénération Stamina §f: 0.3/s",
          "§f",
          "§7 Un Bracelet tenace et",
          "§7 robuste pour échapper",
          "§7 à ses ennemis",
          "§f",
          "§f᎟ Set Spectral",
          "§8[2] +6 Stamina max",
          "§8[3] +0.25/s Vitesse de Déplacement",
          "§8     +2.5% Chance Critique",
          "§8[4] +5 Dégâts d'Attaque",
          "§8     +10% Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P3:BRACELET_TOILE_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "᎕ Dégâts Magiques: +5%",
          "ᎎ Défense : +2",
          "Ꭻ Dégâts Critiques de Compétence : +4%",
          "Un Bracelet tenace et",
          "robuste pour enlacer"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+5%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +4%",
          "§f",
          "§7 Un Bracelet tenace et",
          "§7 robuste pour enlacer",
          "§7 et immobiliser ses ennemis",
          "§f",
          "§f᎟ Set de la Toile",
          "§8[2] +2% Hâte d'Aptitude",
          "§8     +0.2 Mana/s",
          "§8[3] +10 Max Mana",
          "§8     +2.5% Chance Critique de Compétence",
          "§8[4] +2.5% Chance Critique de Compétence",
          "§8     +4 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_BRACELETS_P3:BRACELET_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎎ Défense : +2",
          "౑Régénération Stamina : +0.3/s",
          "ᎌ Dégâts Critiques : +5%",
          "Ꭲ Esquive: +2.5%",
          "Un Bracelet tenace et",
          "robuste pour voler"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
          "§f౑§eRégénération Stamina §f: §f+0.3/s",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +5%",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +2.5%",
          "§f",
          "§7 Un Bracelet tenace et",
          "§7 robuste pour voler",
          "§7 facilement ses ennemis",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_GANTS_P3:GANTS_LOUP_1_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "ᎈ Dégâts d’attaque : 5",
          "ᎊ Vitesse d’attaque : 0.1/s",
          "᎐ Vol de vie : +2%",
          "᎖ Vampirisme des sorts : +1%",
          "᎒ Vitesse de Déplacement : +3.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.1/s",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §f+2%",
          "§f᎖ §x§7§0§2§9§6§3Vampirisme des sorts §f: §f+1%",
          "§f᎒ §eVitesse de Déplacement §f: §f+3.5%",
          "§f",
          "§7 Une paire de gants si féroce",
          "§7 que même les loups les plus",
          "§7 sauvages en sont jaloux",
          "§f",
          "§f᎟ Set Loup Mineur",
          "§8[2] +0.5/s Vitesse de Déplacement",
          "§8     +5 Dégâts d'Attaque",
          "§8     -5 Stamina max",
          "§8     -10 Mana max",
          "§8[3] +0.2 Vitesse d'Attaque",
          "§8     +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-12-12"
      },
      "ACCESSOIRES_GANTS_P3:GANTS_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎋ Chance Critique : +7.5%",
          "ᎌ Dégâts Critiques : +7.5%",
          "ᎈ Dégâts d’attaque : 2.5",
          "Une paire de gants sculptés",
          "pour offrir une agilité et"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: §f+7.5%",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 2.5",
          "§f",
          "§7 Une paire de gants sculptés",
          "§7 pour offrir une agilité et",
          "§7 aider à certaine manœuvres",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_BRUMEUSES_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎊ Vitesse d’attaque : 0.2/s",
          "᎓ Dégâts Physiques: +3.5%",
          "ᎍ Réduction de Dégâts : -20%",
          "᎒ Vitesse de Déplacement : +7.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +3.5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
          "§f",
          "§7 Des bottes aussi intangibles",
          "§7 que ce qu'elle représentent"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_GOBLINE_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎈ Dégâts d’attaque : 5",
          "ᎍ Réduction de Dégâts : -20%",
          "ᎏ Santé : +5",
          "᎒ Vitesse de Déplacement : +5%",
          "Des bottes de nature assez"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f5",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+5",
          "§f᎒ §eVitesse de Déplacement §f: §f+5%",
          "§f",
          "§7 Des bottes de nature assez",
          "§7 malicieuses et guerrières"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_LUMINISCENTES_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎊ Vitesse d’attaque : 0.2/s",
          "᎔ Dégâts de Projectile: +6%",
          "ᎍ Réduction de Dégâts : -20%",
          "᎒ Vitesse de Déplacement : +10%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+6%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes tissées par",
          "§7 des matériaux intangibles",
          "§f",
          "§f᎟ Set Luminescent",
          "§8[2] +4 Dégâts d'Attaque",
          "§8[3] +2.5% Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +2.5% Dégâts de Projectile",
          "§8     +1.5% Chance Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_NOIRES_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "Ꭼ Chance Critique de Compétence  : +10%",
          "᎕ Dégâts Magiques: +10%",
          "ᎍ Réduction de Dégâts : -10%",
          "Ꭴ Mana Max : +10",
          "Ꭴ Régénération Mana : +0.35/s"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: §f+10%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +10%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -10%",
          "§fᎤ §bMana Max §f: §f+10",
          "§fᎤ §9Régénération Mana §f: §f+0.35/s",
          "§f᎒ §eVitesse de Déplacement §f: §f+12.5%",
          "§f᎒ §x§F§F§E§9§8§2Vitesse Accroupie §f: §f+250",
          "§f",
          "§7 Des bottes noires incroyablement",
          "§7 légères et insufflées de magie",
          "§f",
          "§f᎟ Set de la Toile",
          "§8[2] +2% Hâte d'Aptitude",
          "§8     +0.2 Mana/s",
          "§8[3] +10 Max Mana",
          "§8     +2.5% Chance Critique de Compétence",
          "§8[4] +2.5% Chance Critique de Compétence",
          "§8     +4 Dégâts d'Attaque"
        ],
        "d": "2026-12-12"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_OCCULTE_1_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "ᎊ Vitesse d’attaque : 0.2/s",
          "᎐ Vol de vie : +2.5%",
          "᎖ Vampirisme des sorts : +2.5%",
          "ᎍ Réduction de Dégâts : -10%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.2/s",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §f+2.5%",
          "§f᎖ §x§7§0§2§9§6§3Vampirisme des sorts §f: §f+2.5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -10%",
          "§f᎒ §eVitesse de Déplacement §f: §f+25%",
          "§f",
          "§7 Bottes qui respire...",
          "§f",
          "§f᎟ Set Soldat de l'Ombre",
          "§8[2] -1.5/s Santé",
          "§8[3] -1.5/s Santé",
          "§8[4] -1.5/s Santé",
          "§8[5] -1.5/s Santé",
          "§8[6] -1.5/s Santé",
          "§8[7] -1.5/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_ORCIENNES_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎈ Dégâts d’attaque : 7",
          "ᎍ Réduction de Dégâts : -20%",
          "ᎏ Santé : +15",
          "᎒ Vitesse de Déplacement : +7.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 7",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +15",
          "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
          "§f",
          "§7 Des bottes sadique, robustes et",
          "§7 très brutales, inspirant la peur",
          "§f",
          "§f᎟ Set de la Tribu",
          "§8[2] +10 Santé",
          "§8     +0.25 Santé/s",
          "§8[3] +2.5% Vol de Vie",
          "§8[4] +3% Dégâts Physiques"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SIMPLES_P3": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "᎓ Dégâts Physiques: -75%",
          "᎕ Dégâts Magiques: -75%",
          "᎔ Dégâts de Projectile: -75%",
          "᎒ Vitesse de Déplacement : +10%",
          "Des bottes plutôt simples,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes plutôt simples,",
          "§7 assez propres malgré tout"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SPECTRALES_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎌ Dégâts Critiques : +6%",
          "᎓ Dégâts Physiques: +5%",
          "ᎍ Réduction de Dégâts : -20%",
          "᎒ Vitesse de Déplacement : +10%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +6%",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes tissées par",
          "§7 des matériaux intangibles",
          "§f",
          "§f᎟ Set Spectral",
          "§8[2] +6 Stamina max",
          "§8[3] +0.25/s Vitesse de Déplacement",
          "§8     +2.5% Chance Critique",
          "§8[4] +5 Dégâts d'Attaque",
          "§8     +10% Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SUPERIEURES_P3": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "᎓ Dégâts Physiques: -75%",
          "᎕ Dégâts Magiques: -75%",
          "᎔ Dégâts de Projectile: -75%",
          "᎒ Vitesse de Déplacement : +20%",
          "Des bottes à leur version"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
          "§f᎒ §eVitesse de Déplacement §f: §f+20%",
          "§f",
          "§7 Des bottes à leur version",
          "§7 supérieure, offrant une",
          "§7 meilleure protection"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SYLVESTRES_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎊ Vitesse d’attaque : 0.2/s",
          "᎕ Dégâts Magiques: +4%",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +4",
          "౏Soins Bonus : +2"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+4%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: §f+4",
          "§a౏§2Soins Bonus §f: §f+2",
          "§f᎒ §eVitesse de Déplacement §f: §f+5%",
          "§f",
          "§7 Des bottes unis faiblement",
          "§7 par la nature qui les observent"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_CROCS_BRUMEUX_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎊ Vitesse d’attaque : 0.3/s",
          "᎓ Dégâts Physiques: +5%",
          "᎐ Vol de vie : +3%",
          "ᎍ Réduction de Dégâts : -20%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.3/s",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +5%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +3%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§f᎒ §eVitesse de Déplacement §f: §f+30%",
          "§f",
          "§7 Des bottes aussi mystérieuses",
          "§7 et énigmatiques que la brume",
          "§f",
          "§f᎟ Set Crocs Brumeux",
          "§8[2] +1% Vol de Vie",
          "§8[3] +5% Chance Critique",
          "§8     +2.5% Dégâts Critique",
          "§8[4] +5 Dégâts d'Attaque",
          "§8     +5% Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_AMETHYSTE_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "᎓ Dégâts Physiques: -25%",
          "᎕ Dégâts Magiques: -25%",
          "᎔ Dégâts de Projectile: -25%",
          "ᎏ Santé : +25"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §c-25%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §c-25%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §c-25%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+25",
          "§f᎒ §eVitesse de Déplacement §f: §f+25%",
          "§f",
          "§7 Des bottes aussi résitantes",
          "§7 que les gros éclats d'améthyste",
          "§f",
          "§f᎟ Set d'Améthyste",
          "§8[2] +4 Stamina max",
          "§8     +0.2 Stamina/s",
          "§8[3] +5% Chance de Parade",
          "§8     +2.5% Resistance au Recul",
          "§8[4] +3 Défense",
          "§8     +0.25 Santé/s",
          "§8     +10 Santé Max"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎊ Vitesse d’attaque : 0.1/s",
          "ᎌ Dégâts Critiques : +7.5%",
          "᎓ Dégâts Physiques: +2%",
          "ᎍ Réduction de Dégâts : -20%",
          "᎒ Vitesse de Déplacement : +12.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.1/s",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §f+2%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§f᎒ §eVitesse de Déplacement §f: §f+12.5%",
          "§f",
          "§7 Des bottes aussi intangibles",
          "§7 que ce qu'elle représentent",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_AVENTURIER_P3": {
        "lore": [
          "௜ Niveau Minimum : 14",
          "᎓ Dégâts Physiques: -75%",
          "᎕ Dégâts Magiques: -75%",
          "᎔ Dégâts de Projectile: -75%",
          "᎒ Vitesse de Déplacement : +30%",
          "Des bottes pour les aventuriers,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §614",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
          "§f᎒ §eVitesse de Déplacement §f: §f+30%",
          "§f",
          "§7 Des bottes pour les aventuriers,",
          "§7 très utiles pour la marche"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_EXPLORATEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "᎓ Dégâts Physiques: -75%",
          "᎕ Dégâts Magiques: -75%",
          "᎔ Dégâts de Projectile: -75%",
          "᎒ Vitesse de Déplacement : +40%",
          "Des bottes pour les explorateurs,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
          "§f᎒ §eVitesse de Déplacement §f: §f+40%",
          "§f",
          "§7 Des bottes pour les explorateurs,",
          "§7 incroyables pour la marche"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_TOILE_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "᎕ Dégâts Magiques: +3.5%",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +6",
          "Ꭴ Régénération Mana : 0.3/s",
          "᎒ Vitesse de Déplacement : +10%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+3.5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: §f+6",
          "§fᎤ §9Régénération Mana §f: 0.3/s",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes de la faction",
          "§7 de la toile, dangereuse",
          "§7 tel une araignée",
          "§f",
          "§f᎟ Set de la Toile",
          "§8[2] +2% Hâte d'Aptitude",
          "§8     +0.2 Mana/s",
          "§8[3] +10 Max Mana",
          "§8     +2.5% Chance Critique de Compétence",
          "§8[4] +2.5% Chance Critique de Compétence",
          "§8     +4 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_TRIBU_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎈ Dégâts d’attaque : 8",
          "᎐ Vol de vie : +3.5%",
          "ᎍ Réduction de Dégâts : -20%",
          "ᎏ Santé : +15"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 8",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +3.5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes à l'esprit tribal,",
          "§7 aussi violentes que la terreur",
          "§f",
          "§f᎟ Set de la Tribu",
          "§8[2] +10 Santé",
          "§8     +0.25 Santé/s",
          "§8[3] +2.5% Vol de Vie",
          "§8[4] +3% Dégâts Physiques"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_BOIS_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +5",
          "౏Soins Bonus : +5",
          "᎒ Vitesse de Déplacement : +7.5%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: +5",
          "§a౏§2Soins Bonus §f: +5",
          "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
          "§f",
          "§7 Des bottes liées par",
          "§7 les bois et la nature"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_BOIS_SOMBRES_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎊ Vitesse d’attaque : 0.2/s",
          "᎕ Dégâts Magiques: +4%",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +6",
          "౏Soins Bonus : +3"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+4%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: §f+6",
          "§a౏§2Soins Bonus §f: §f+3",
          "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
          "§f",
          "§7 Des bottes unis faiblement",
          "§7 par la nature qui les observent",
          "§f",
          "§f᎟ Set des Bois Sombres",
          "§8[2] +0.1/s Vitesse de Déplacement",
          "§8     +2 Dégâts de Soin",
          "§8[3] +5% Dégâts Magiques",
          "§8[4] +20% Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_CROCS_BOIS_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +8",
          "౏Soins Bonus : +6",
          "᎒ Vitesse de Déplacement : +10%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: +8",
          "§a౏§2Soins Bonus §f: +6",
          "§f᎒ §eVitesse de Déplacement §f: §f+10%",
          "§f",
          "§7 Des bottes aussi sauvage",
          "§7 que les bois qui les entourent",
          "§f",
          "§f᎟ Set Crocs des Bois",
          "§8[2] +0.8 Mana/s",
          "§8     +8 Max Mana",
          "§8[3] +6% Hâte d'Aptitude",
          "§8[4] +6 Dégâts de Soin"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_PIONNER_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "᎓ Dégâts Physiques: -50%",
          "᎕ Dégâts Magiques: -50%",
          "᎔ Dégâts de Projectile: -50%",
          "᎒ Vitesse de Déplacement : +50%",
          "Des bottes pour les pionniers,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -50%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -50%",
          "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -50%",
          "§f᎒ §eVitesse de Déplacement §f: §f+50%",
          "§f",
          "§7 Des bottes pour les pionniers,",
          "§7 excellentes pour la marche"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:BOTTES_TOILE_ARAIGNEE_P3": {
        "lore": [
          "௜ Niveau Minimum : 15",
          "᎕ Dégâts Magiques: +2.5%",
          "ᎍ Réduction de Dégâts : -20%",
          "Ꭴ Mana Max : +8",
          "᎒ Vitesse de Déplacement : +7.5%",
          "Des bottes faite en"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §615",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+2.5%",
          "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
          "§fᎤ §bMana Max §f: +8",
          "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
          "§f",
          "§7 Des bottes faite en",
          "§7 grandes toiles d'araignée"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:CEINTURE_TRIBU_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "᎓ Dégâts Physiques: +5%",
          "ᎏ Santé : +15",
          "౑Stamina Max : -2",
          "౑Régénération Stamina : 0.5/s"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
          "§f౑§eStamina Max §f: -2",
          "§f౑§eRégénération Stamina §f: 0.5/s",
          "§f",
          "§7 Une ceinture appartenant à",
          "§7 une tribu violente",
          "§f",
          "§f᎟ Set de la Tribu",
          "§8[2] +10 Santé",
          "§8     +0.25 Santé/s",
          "§8[3] +2.5% Vol de Vie",
          "§8[4] +3% Dégâts Physiques"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:GRIMOIRE_OCCULTE_1_P3": {
        "lore": [
          "௜ Niveau Minimum : 18",
          "᎕ Dégâts Magiques: +15%",
          "Ꭴ Mana Max : +5",
          "Ꭴ Régénération Mana : 0.5/s",
          "Grimoire offreusement démoniaque",
          "qui contrôle les magies occultes"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §618",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +15%",
          "§fᎤ §bMana Max §f: §f+5",
          "§fᎤ §9Régénération Mana §f: 0.5/s",
          "§f",
          "§7 Grimoire offreusement démoniaque",
          "§7 qui contrôle les magies occultes",
          "§f",
          "§f᎟ Set Soldat de l'Ombre",
          "§8[2] -1.5/s Santé",
          "§8[3] -1.5/s Santé",
          "§8[4] -1.5/s Santé",
          "§8[5] -1.5/s Santé",
          "§8[6] -1.5/s Santé",
          "§8[7] -1.5/s Santé"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:MANTEAU_CROCS_BRUMEUX_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "ᎊ Vitesse d’attaque : 0.3/s",
          "ᎏ Santé : +15",
          "౑Stamina Max : +3",
          "౑Régénération Stamina : -0.3/s"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.3/s",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
          "§f౑§eStamina Max §f: §f+3",
          "§f౑§eRégénération Stamina §f: -0.3/s",
          "§f",
          "§7 Un manteau brumeux assez",
          "§7 confortable et élégant",
          "§f",
          "§f᎟ Set Crocs Brumeux",
          "§8[2] +1% Vol de Vie",
          "§8[3] +5% Chance Critique",
          "§8     +2.5% Dégâts Critique",
          "§8[4] +5 Dégâts d'Attaque",
          "§8     +5% Vitesse d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:MANTEAU_CROCS_BOIS_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "᎕ Dégâts Magiques: -2.5%",
          "ᎏ Santé : +10",
          "Ꭴ Mana Max : +8",
          "౏Soins Bonus : +5"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -2.5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+10",
          "§fᎤ §bMana Max §f: +8",
          "§a౏§2Soins Bonus §f: +5",
          "§f",
          "§7 Un manteau sauvage des bois",
          "§7 et assez confortable et chaud",
          "§f",
          "§f᎟ Set Crocs des Bois",
          "§8[2] +0.8 Mana/s",
          "§8     +8 Max Mana",
          "§8[3] +6% Hâte d'Aptitude",
          "§8[4] +6 Dégâts de Soin"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:MASQUE_TOILE_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎊ Vitesse d’attaque : -0.2/s",
          "Ꭴ Mana Max : +15",
          "Ꭴ Régénération Mana : 1.2/s",
          "Un masque de la faction",
          "de la toile, aussi"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: -0.2/s",
          "§fᎤ §bMana Max §f: +15",
          "§fᎤ §9Régénération Mana §f: 1.2/s",
          "§f",
          "§7 Un masque de la faction",
          "§7 de la toile, aussi",
          "§7 imprevisble qu'elle",
          "§f",
          "§f᎟ Set de la Toile",
          "§8[2] +2% Hâte d'Aptitude",
          "§8     +0.2 Mana/s",
          "§8[3] +10 Max Mana",
          "§8     +2.5% Chance Critique de Compétence",
          "§8[4] +2.5% Chance Critique de Compétence",
          "§8     +4 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:MASQUE_VOLEUR_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "ᎌ Dégâts Critiques : +7.5%",
          "᎐ Vol de vie : +1%",
          "Ꭲ Esquive: +5%",
          "ᎏ Santé : +5",
          "ᎈ Dégâts d’attaque : 5"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
          "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +1%",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: +5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +5",
          "§f᎒ §eVitesse de Déplacement §f: §f+5%",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
          "§f",
          "§7 Un masque discret et mystérieux,",
          "§7 idéal pour camoufler son identité",
          "§7 en tant que voleur",
          "§f",
          "§f᎟ Set du Voleur",
          "§8[2] +2 Dégâts d'Attaque",
          "§8[3] +0.5/s Vitesse de Déplacement",
          "§8     +10% Vitesse d'Attaque",
          "§8[4] +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-11-29"
      },
      "ACCESSOIRES_ARTEFACTS_P3:ORBE_GOBLINNE_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "Ꭼ Chance Critique de Compétence  : +5%",
          "᎕ Dégâts Magiques: +10%",
          "ᎏ Santé : +20",
          "Ꭴ Mana Max : +5",
          "Ꭴ Régénération Mana : +0.8/s"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: §f+5%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +10%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+20",
          "§fᎤ §bMana Max §f: +5",
          "§fᎤ §9Régénération Mana §f: §f+0.8/s",
          "§f",
          "§7 Une orbe puissante et",
          "§7 aussi maléfique que ses",
          "§7 petits monstres verts",
          "§f",
          "§f᎟ Set de la Petite Tribu",
          "§8[2] +5 Santé",
          "§8     +0.15 Santé/s",
          "§8[3] +1.5% Vampirisme",
          "§8[4] +5% Dégâts Magiques"
        ],
        "d": "2026-12-12"
      },
      "ACCESSOIRES_ARTEFACTS_P3:TALISMAN_TOILE_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "ᎊ Vitesse d’attaque : 0.1/s",
          "Ꭻ Dégâts Critiques de Compétence : +5%",
          "ᎏ Santé : +15",
          "᎕ Dégâts Magiques: +2%"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.1/s",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +5%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: +15",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +2%",
          "§f",
          "§7 Un talisman de la faction",
          "§7 de la toile, aussi",
          "§7 puissant qu'elle",
          "§f",
          "§f᎟ Set de la Toile",
          "§8[2] +2% Hâte d'Aptitude",
          "§8     +0.2 Mana/s",
          "§8[3] +10 Max Mana",
          "§8     +2.5% Chance Critique de Compétence",
          "§8[4] +2.5% Chance Critique de Compétence",
          "§8     +4 Dégâts d'Attaque"
        ],
        "d": "2026-11-29"
      },
      "CATALYST_MAGE_GRIMOIRE_P3:MAGE_CATALYSEUR_BOIS_ANCIEN_P3": {
        "lore": [
          "௔ Classe : Mage",
          "௜ Niveau Minimum : 19",
          "ᎉ Hâte d’aptitude : +3.8%",
          "Ꭴ Régénération Mana : +1.5/s",
          "᎒ Vitesse de Déplacement : +0.015",
          "Un catalyseur ancestral, taillé",
          "dans un bois millénaire et"
        ],
        "tipLore": [
          "§f",
          "§f௔ §7Classe : §6Mage",
          "§f௜ §7Niveau Minimum : §619",
          "§f",
          "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: §f+3.8%",
          "§fᎤ §9Régénération Mana §f: §f+1.5/s",
          "§f᎒ §eVitesse de Déplacement §f: +0.015",
          "§f",
          "§7 Un catalyseur ancestral, taillé",
          "§7 dans un bois millénaire et",
          "§7 imprégné de magie sylvestre."
        ],
        "d": "2026-12-12"
      },
      "ACCESSOIRES_AMULETTES_P3:AMULETTE_GOBLINNE_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "ᎈ Dégâts d’attaque : 5",
          "᎕ Dégâts Magiques: +8%",
          "ᎎ Défense : +2",
          "Ꭴ Mana Max : -6",
          "Une amulette tenace et"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +8%",
          "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
          "§fᎤ §bMana Max §f: §c-6",
          "§f",
          "§7 Une amulette tenace et",
          "§7 robuste pour détruire",
          "§7 ses ennemis à la mort",
          "§f",
          "§f᎟ Set de la Petite Tribu",
          "§8[2] +5 Santé",
          "§8     +0.15 Santé/s",
          "§8[3] +1.5% Vampirisme",
          "§8[4] +5% Dégâts Magiques"
        ],
        "d": "2026-12-12"
      },
      "ACCESSOIRES_ARTEFACTS_P3:COUTEAU_LOUP_1_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "ᎈ Dégâts d’attaque : 5",
          "ᎊ Vitesse d’attaque : 0.1/s",
          "Ꭲ Esquive: +5%",
          "᎒ Vitesse de Déplacement : +5%",
          "Un couteau en dent de loup"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.1/s",
          "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+5%",
          "§f᎒ §eVitesse de Déplacement §f: §f+5%",
          "§f",
          "§7 Un couteau en dent de loup",
          "§7 tranchante et précise",
          "§f",
          "§f᎟ Set Loup Mineur",
          "§8[2] +0.5/s Vitesse de Déplacement",
          "§8     +5 Dégâts d'Attaque",
          "§8     -5 Stamina max",
          "§8     -10 Mana max",
          "§8[3] +0.2 Vitesse d'Attaque",
          "§8     +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-12-12"
      },
      "ACCESSOIRES_ARTEFACTS_P3:CRANE_LOUP_1_P3": {
        "lore": [
          "௜ Niveau Minimum : 17",
          "ᎈ Dégâts d’attaque : 5",
          "ᎊ Vitesse d’attaque : 0.1/s",
          "ᎌ Dégâts Critiques : +7.5%",
          "Ꭻ Dégâts Critiques de Compétence : +7.5%",
          "Un crâne de loup imposant,"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §617",
          "§f",
          "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f5",
          "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.1/s",
          "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
          "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+7.5%",
          "§f",
          "§7 Un crâne de loup imposant,",
          "§7 symbole de puissance",
          "§f",
          "§f᎟ Set Loup Mineur",
          "§8[2] +0.5/s Vitesse de Déplacement",
          "§8     +5 Dégâts d'Attaque",
          "§8     -5 Stamina max",
          "§8     -10 Mana max",
          "§8[3] +0.2 Vitesse d'Attaque",
          "§8     +7.5% Chance Critique",
          "§8     +7.5% Dégâts Critique"
        ],
        "d": "2026-12-12"
      },
      "ACCESSOIRES_GANTS_P3:GANTS_GOBLIN_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "Ꭼ Chance Critique de Compétence  : +6%",
          "᎕ Dégâts Magiques: +7%",
          "ᎏ Santé : +15",
          "Une paire de gants sculptés",
          "pour servir la tribu"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: §f+6%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +7%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
          "§f",
          "§7 Une paire de gants sculptés",
          "§7 pour servir la tribu",
          "§7 féroce des gobelins",
          "§f",
          "§f᎟ Set de la Petite Tribu",
          "§8[2] +5 Santé",
          "§8     +0.15 Santé/s",
          "§8[3] +1.5% Vampirisme",
          "§8[4] +5% Dégâts Magiques"
        ],
        "d": "2026-12-12"
      },
      "ACCESSOIRES_ANNEAUX_P3:BAGUE_GOBLINNE_P3": {
        "lore": [
          "௜ Niveau Minimum : 16",
          "Ꭼ Chance Critique de Compétence  : +5%",
          "᎕ Dégâts Magiques: +8%",
          "ᎏ Santé : +15",
          "Une bague sculptée",
          "pour servir la tribu"
        ],
        "tipLore": [
          "§f",
          "§f௜ §7Niveau Minimum : §616",
          "§f",
          "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: +5%",
          "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +8%",
          "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
          "§f",
          "§7 Une bague sculptée",
          "§7 pour servir la tribu",
          "§7 féroce des gobelins",
          "§f",
          "§f᎟ Set de la Petite Tribu",
          "§8[2] +5 Santé",
          "§8     +0.15 Santé/s",
          "§8[3] +1.5% Vampirisme",
          "§8[4] +5% Dégâts Magiques"
        ],
        "d": "2026-12-12"
      }
    }
  }
];
window.SAO_EQUIPMENT_PATCH = {
  "ACCESSOIRES_AMULETTES_P1:AMULETTE_OCCULTE1_P1": {
    "lore": [
      "௜ Niveau Minimum : 10",
      "ᎏ Santé : +5",
      "ᎉ Hâte d’aptitude : +4%",
      "Gravée du sceau du Cercle, elle éveille",
      "les sens aux énergies cachées d'Aincrad"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §610",
      "§f",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+5",
      "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +4%",
      "§f",
      "§7 Gravée du sceau du Cercle, elle éveille",
      "§7 les sens aux énergies cachées d'Aincrad",
      "§f",
      "§f᎟ Set Néophyte de l'Ombre",
      "§8[2] -0.6/s Santé",
      "§8     -50% Soins Reçus",
      "§8[3] -0.6/s Santé",
      "§8[4] -0.6/s Santé",
      "§8[5] -0.6/s Santé",
      "§8[6] -0.6/s Santé",
      "§8[7] -0.6/s Santé"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_AMULETTES_P1:AMULETTE_BANDIT_P1": {
    "lore": [
      "௜ Niveau Minimum : 5",
      "౑Stamina Max : +0.5",
      "ᎉ Hâte d’aptitude : +1%",
      "Une amulette subtilisée",
      "d'un coffre mal gardé,",
      "butin d'un bandit audacieux"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §65",
      "§f",
      "§f౑§eStamina Max §f: §f+0.5",
      "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +1%",
      "§f",
      "§7 Une amulette subtilisée",
      "§7 d'un coffre mal gardé,",
      "§7 butin d'un bandit audacieux",
      "§f",
      "§f᎟ Set du Bandit",
      "§8[2] +1 Santé",
      "§8     +2% Puissance Critique",
      "§8[3] +0.5 Dégâts d'Attaque",
      "§8[4] +1% Chance Critique"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ANNEAUX_P1:ANNEAU_HALLOWEEN_P1": {
    "lore": [
      "௜ Niveau Minimum : 10",
      "ᎎ Défense : +2",
      "ᎏ Santé : +3",
      "Ꭴ Mana Max : +1",
      "౑Stamina Max : +1",
      "ᎋ Chance Critique : +2%",
      "Ꭼ Chance Critique de Compétence  : +2%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §610",
      "§f",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+3",
      "§fᎤ §bMana Max §f: §f+1",
      "§f౑§eStamina Max §f: §f+1",
      "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +2%",
      "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: +2%",
      "§f",
      "§7 La signature est écrite",
      "§7 avec du sang. Il confère",
      "§7 une puissance démoniaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_BRACELETS_P1:BRACELET_GLACIAL_P1": {
    "lore": [
      "௜ Niveau Minimum : 8",
      "᎕ Dégâts de Compétence: +2%",
      "ᎉ Hâte d’aptitude : +3%",
      "ᎍ Réduction de Dégâts : +2%",
      "ᎏ Santé : +3",
      "Taillé dans un cristal gelé,"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §68",
      "§f",
      "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: §f+2%",
      "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +3%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: §f+2%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: +3",
      "§f",
      "§7 Taillé dans un cristal gelé,",
      "§7 il garde le froid éternel",
      "§7 du golem de glace",
      "§f",
      "§f᎟ Set du Golem de Glace",
      "§8[2] +5% Chance de Blocage",
      "§8[3] +3% Hâte d'Aptitude",
      "§8     +0.1 Santé/s",
      "§8[4] +1 Défense",
      "§8     +2 Santé",
      "§8     +2% Dégâts Compétence"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_BRACELETS_P1:BRACELET_ELITE_P1": {
    "lore": [
      "௜ Niveau Minimum : 3",
      "ᎉ Hâte d’aptitude : +1%",
      "Un bracelet de ronces vivaces,",
      "issu d'un Tréant d'élite ;",
      "il aiguise la précision",
      "᎟ Set du Tréant Élite"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §63",
      "§f",
      "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +1%",
      "§f",
      "§7 Un bracelet de ronces vivaces,",
      "§7 issu d'un Tréant d'élite ;",
      "§7 il aiguise la précision",
      "§f",
      "§f᎟ Set du Tréant Élite",
      "§8[2] +0.5% Chance Critique",
      "§8[3] +2% Vitesse de Déplacement",
      "§8[4] +5% Dégâts Projectile"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_GANTS_P1:GANTS_LOUP_P1": {
    "lore": [
      "௜ Niveau Minimum : 5",
      "ᎋ Chance Critique : +2%",
      "᎐ Vol de vie : +2.5%",
      "Une paire de gants en",
      "peau de loup, à l'aura néfaste"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §65",
      "§f",
      "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +2%",
      "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §f+2.5%",
      "§f",
      "§7 Une paire de gants en",
      "§7 peau de loup, à l'aura néfaste",
      "§7 qui inspire la soif de sang",
      "§f",
      "§f᎟ Set Loup Faiblard",
      "§8[2] +0.5% Puissance Critique",
      "§8[3] +5% Vitesse de Déplacement",
      "§8[4] +0.25 Dégâts d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P1:BAGUE_NARAX_P1": {
    "lore": [
      "௜ Niveau Minimum : 6",
      "Ꭻ Dégâts Critiques de Compétence : +2%",
      "᎕ Dégâts de Compétence: +1%",
      "ᎎ Défense : +2",
      "ᎈ Dégâts d’attaque : 1",
      "La bague du faucheur d'os Narax,"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §66",
      "§f",
      "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+2%",
      "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: §f+1%",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 1",
      "§f",
      "§7 La bague du faucheur d'os Narax,",
      "§7 où sommeille encore l'écho",
      "§7 de ses sorts les plus tranchants",
      "§f",
      "§f᎟ Set du Squelette Standard",
      "§8[2] +5% Hâte d'Aptitude",
      "§8[3] +0.05 Santé/s",
      "§8[4] +2% Réduction de Dégâts"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P1:CEINTURE_FAILLE_CORROMPUE_P1": {
    "lore": [
      "௜ Niveau Minimum : 13",
      "ᎈ Dégâts d’attaque : 2",
      "ᎊ Vitesse d’attaque : 0.05/s",
      "᎕ Dégâts de Compétence: -5%",
      "᎒ Vitesse de Déplacement : +5%",
      "ᎌ Dégâts Critiques : +5%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §613",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f2",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.05/s",
      "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: §c-5%",
      "§f᎒ §eVitesse de Déplacement §f: §f+5%",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +5%",
      "§f",
      "§7 Forgée près d’une faille",
      "§7 corrompue, cette ceinture diffuse",
      "§7 une force sombre et insatiable"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P1:CEINTURE_CERFS_P1": {
    "lore": [
      "௜ Niveau Minimum : 7",
      "ᎏ Santé : +2",
      "౏Soins Bonus : +0.5",
      "᎒ Vitesse de Déplacement : +0.01",
      "Une ceinture faite à base",
      "de peaux de cerfs"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §67",
      "§f",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+2",
      "§a౏§2Soins Bonus §f: §f+0.5",
      "§f᎒ §eVitesse de Déplacement §f: +0.01",
      "§f",
      "§7 Une ceinture faite à base",
      "§7 de peaux de cerfs",
      "§f",
      "§f᎟ Set du Cerf Paisible",
      "§8[2] +1 Soins Bonus",
      "§8[3] +2 Mana max"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P1:MANTEAU_GELATINEUX_P1": {
    "lore": [
      "௜ Niveau Minimum : 7",
      "ᎏ Santé : +3",
      "౏Soins Bonus : +1",
      "᎒ Vitesse de Déplacement : +0.01",
      "Un manteau gélatineux",
      "repêché dans les égouts"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §67",
      "§f",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+3",
      "§a౏§2Soins Bonus §f: §f+1",
      "§f᎒ §eVitesse de Déplacement §f: +0.01",
      "§f",
      "§7 Un manteau gélatineux",
      "§7 repêché dans les égouts",
      "§7 du château ; étrangement vivant",
      "§f",
      "§f᎟ Set du Petit Slime",
      "§8[2] +2 Santé",
      "§8[3] +0.05 Santé/s",
      "§8     +0.05 Mana/s",
      "§8     +0.05 Stamina/s",
      "§8[4] +5% Hâte d'Aptitude"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P1:MASQUE_FAILLE_CORROMPUE_P1": {
    "lore": [
      "௜ Niveau Minimum : 13",
      "᎓ Dégâts Physiques: -3%",
      "᎕ Dégâts Magiques: +5%",
      "Ꭴ Mana Max : +2",
      "Ꭻ Dégâts Critiques de Compétence : +5%",
      "Forgée près d’une faille"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §613",
      "§f",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §c-3%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+5%",
      "§fᎤ §bMana Max §f: §f+2",
      "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +5%",
      "§f",
      "§7 Forgée près d’une faille",
      "§7 corrompue, ce masque diffuse",
      "§7 une force mystique et agressive"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P1:NOYAU_GALIATH_P1": {
    "lore": [
      "௜ Niveau Minimum : 12",
      "᎓ Dégâts Physiques: +3.5%",
      "᎕ Dégâts Magiques: +3.5%",
      "᎔ Dégâts de Projectile: +3.5%",
      "ᎎ Défense : +4",
      "ᎏ Santé : +15"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §612",
      "§f",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +3.5%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +3.5%",
      "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: +3.5%",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: +4",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: +15",
      "§f",
      "§7 Le cœur de Galiath : il brille",
      "§7 encore du bleu de sa charge,",
      "§7 comme s'il attendait un combat."
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P1:PATTE_ARAIGNEE_P1": {
    "lore": [
      "௜ Niveau Minimum : 7",
      "᎔ Dégâts de Projectile: +2%",
      "Ꭲ Esquive: +2.5%",
      "᎓ Dégâts d’Arme: +2%",
      "La patte d'une araignée géante,",
      "vive et imprévisible,"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §67",
      "§f",
      "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+2%",
      "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+2.5%",
      "§f᎓ §x§F§F§5§7§3§3Dégâts d’Arme§f: +2%",
      "§f",
      "§7 La patte d'une araignée géante,",
      "§7 vive et imprévisible,",
      "§7 elle esquive autant qu'elle pique",
      "§f",
      "§f᎟ Set de l'Araignée",
      "§8[2] +2.5% Vitesse de Déplacement",
      "§8[3] +0.025 Vitesse d'Attaque",
      "§8[4] +2.5% Chance d'Ésquive",
      "§8[5] +0.25 Dégâts d'Attaque",
      "§8     +1% Chance Critique"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P1:PIECE_BANDIT_P1": {
    "lore": [
      "௜ Niveau Minimum : 5",
      "Ꭲ Esquive: +1%",
      "Une pièce raflée dans une bourse,",
      "porte-bonheur d'un voleur",
      "à la main leste",
      "᎟ Set du Bandit"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §65",
      "§fᎢ §x§9§C§A§4§F§4Esquive§f: +1%",
      "§f",
      "§f",
      "§7 Une pièce raflée dans une bourse,",
      "§7 porte-bonheur d'un voleur",
      "§7 à la main leste",
      "§f",
      "§f᎟ Set du Bandit",
      "§8[2] +1 Santé",
      "§8     +2% Puissance Critique",
      "§8[3] +0.5 Dégâts d'Attaque",
      "§8[4] +1% Chance Critique"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_AMULETTES_P2:AMULETTE_OCCULTE2_P2": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "ᎏ Santé : +5",
      "ᎉ Hâte d’aptitude : +10%",
      "Imprégnée du sang d'un rituel d'éveil,",
      "elle lie son porteur à l'ombre d'Aincrad"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+5",
      "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +10%",
      "§f",
      "§7 Imprégnée du sang d'un rituel d'éveil,",
      "§7 elle lie son porteur à l'ombre d'Aincrad",
      "§f",
      "§f᎟ Set Néophyte de l'Ombre",
      "§8[2] -0.6/s Santé",
      "§8     -50% Soins Reçus",
      "§8[3] -0.6/s Santé",
      "§8[4] -0.6/s Santé",
      "§8[5] -0.6/s Santé",
      "§8[6] -0.6/s Santé",
      "§8[7] -0.6/s Santé"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_AMULETTES_P2:COLLIER_TAUREAU_P2": {
    "lore": [
      "௜ Niveau Minimum : 11",
      "ᎉ Hâte d’aptitude : +1.5%",
      "ᎏ Santé : +5",
      "Collier fabriqué par",
      "des ficelles de chêne et",
      "des cornes de taureaux"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §611",
      "§f",
      "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +1.5%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: +5",
      "§f",
      "§7 Collier fabriqué par",
      "§7 des ficelles de chêne et",
      "§7 des cornes de taureaux",
      "§f",
      "§f᎟ Set du Taureau Féroce",
      "§8[2] +1% Chance Critique",
      "§8[3] +0.25 Dégâts d'Attaque",
      "§8[4] +5% Puissance Critique"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ANNEAUX_P2:ANNEAU_HARPIE_VERT_P2": {
    "lore": [
      "௜ Niveau Minimum : 12",
      "Ꭱ Chance de Blocage: +5%",
      "ᎏ Santé : +8",
      "ᎎ Défense : +5",
      "Un anneau léger sculpté",
      "dans une serre de Harpie des"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §612",
      "§f",
      "§fᎡ §x§9§C§A§C§B§4Chance de Blocage§f: §f+5%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+8",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: +5",
      "§f",
      "§7 Un anneau léger sculpté",
      "§7 dans une serre de Harpie des",
      "§7 Forêts. Sa couleur",
      "§7 verte semble se fondre",
      "§7 parfaitement dans le feuillage",
      "§f",
      "§f᎟ Set des Harpies de Terre",
      "§8[2] +1 Défense",
      "§8[3] +2 Défense",
      "§8     +5% Hâte d'Aptitude",
      "§8     +1 Dégâts d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ANNEAUX_P2:ANNEAU_SANS_NOM_P2": {
    "lore": [
      "௜ Niveau Minimum : 12",
      "ᎊ Vitesse d’attaque : 0.05/s",
      "ᎍ Réduction des Dégâts de Chute : +15%",
      "Ꭲ Esquive: +7%",
      "Ꭲ Réduction du délai d’Esquive : +10%",
      "ᎋ Chance Critique : +1%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §612",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.05/s",
      "§x§A§D§D§8§E§6ᎍ Réduction des Dégâts de Chute §f: §f+15%",
      "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+7%",
      "§fᎢ §x§9§C§A§4§F§4Réduction du délai d’Esquive §f: §f+10%",
      "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +1%",
      "§f",
      "§7 Un anneau dont nul ne connaît",
      "§7 l'origine ; léger et insaisissable,",
      "§7 il déjoue coups et chutes"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_BRACELETS_P2:BRACELET_MIELLEUX_P2": {
    "lore": [
      "௜ Niveau Minimum : 12",
      "ᎏ Santé : +5",
      "౏Soins Bonus : +2.5",
      "Forgé avec de nombreux",
      "matériaux obtenu des abeilles"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §612",
      "§f",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: +5",
      "§a౏§2Soins Bonus §f: +2.5",
      "§f",
      "§7 Forgé avec de nombreux",
      "§7 matériaux obtenu des abeilles",
      "§f",
      "§f᎟ Set de la Ruche",
      "§8[2] +1 Mana max",
      "§8[3] +5% Vitesse de Déplacement",
      "§8[4] +1 Soins Bonus",
      "§8[5] +0.05 Vitesse d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_BRACELETS_P2:BRACELET_ASTERIOS_P2": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "ᎈ Dégâts d’attaque : 5",
      "ᎌ Dégâts Critiques : +1%",
      "ᎎ Défense : -7",
      "౑Stamina Max : +2",
      "ᎉ Hâte d’aptitude : +3%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f5",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+1%",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: §c-7",
      "§f౑§eStamina Max §f: §f+2",
      "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +3%",
      "§f",
      "§7 Un bracelet forgé à l’image",
      "§7 de la férocité d’Asterios,",
      "§7 sa rage y est impregnée."
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_BRACELETS_P2:BRACELET_LOUPROUGE_P2": {
    "lore": [
      "௜ Niveau Minimum : 11",
      "Ꭲ Esquive: +5%",
      "Une lourde bande de cuir",
      "teintée du rouge de la meute",
      "᎟ Set du Loup des Montagnes"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §611",
      "§f",
      "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+5%",
      "§f",
      "§7 Une lourde bande de cuir",
      "§7 teintée du rouge de la meute",
      "§f",
      "§f᎟ Set du Loup des Montagnes",
      "§8[2] +0.5 Dégat d'Attaque",
      "§8[3] +5% Chance d'Esquive",
      "§8[4] +1% Chance Critique",
      "§8[5] +1 Dégat d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_GANTS_P2:GANTS_LOUP2_P2": {
    "lore": [
      "௜ Niveau Minimum : 12",
      "ᎈ Dégâts d’attaque : 2.5",
      "ᎋ Chance Critique : +3.5%",
      "᎐ Vol de vie : +6%",
      "Une paire de gants évolué"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §612",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 2.5",
      "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +3.5%",
      "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +6%",
      "§f",
      "§7 Une paire de gants évolué",
      "§7 de celle des loups, son aura",
      "§7 inspire encore plus la violence",
      "§f",
      "§f᎟ Set du Loup des Montagnes",
      "§8[2] +0.5 Dégat d'Attaque",
      "§8[3] +5% Chance d'Esquive",
      "§8[4] +1% Chance Critique",
      "§8[5] +1 Dégat d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_GANTS_P2:GANTS_URBUS_P2": {
    "lore": [
      "௜ Niveau Minimum : 13",
      "Ꭲ Esquive: +5%",
      "ᎏ Santé : +2",
      "ᎋ Chance Critique : +1%",
      "Des gants d'artisan, cousus",
      "a la mode d'Urbus"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §613",
      "§f",
      "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+5%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+2",
      "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +1%",
      "§f",
      "§7 Des gants d'artisan, cousus",
      "§7 a la mode d'Urbus",
      "§f",
      "§f᎟ Set d'Urbus",
      "§8[2] +0.2 Santé/s",
      "§8     +0.2 Mana/s",
      "§8     +0.2 Stamina/s",
      "§8[3] +2% Dégâts Physique",
      "§8     +2% Dégâts Projectile",
      "§8     +2% Dégâts Magique",
      "§8     +2% Dégâts Compétence",
      "§8[4] +10% Hâte d'Aptitude"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P2:BOUCLE_OREILLE_BAUXITE_P2": {
    "lore": [
      "௜ Niveau Minimum : 12",
      "Ꭻ Dégâts Critiques de Compétence : +2%",
      "᎕ Dégâts Magiques: +2%",
      "Ꭴ Mana Max : +2",
      "᎒ Vitesse de Déplacement : +0.01",
      "Des gemmes polies issues"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §612",
      "§f",
      "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+2%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+2%",
      "§fᎤ §bMana Max §f: §f+2",
      "§f᎒ §eVitesse de Déplacement §f: +0.01",
      "§f",
      "§7 Des gemmes polies issues",
      "§7 du coeur de la bauxite.",
      "§7 Elles scientillent d'un rouge",
      "§7 intense qui semble battre au",
      "§7 rythme du coeur de celui qui",
      "§7 les porte"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P2:BOUCLIER_MAGNUS_P2": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "ᎈ Dégâts d’attaque : -5",
      "ᎎ Défense : +5",
      "ᎍ Réduction de Dégâts : +5%",
      "Ꭱ Chance de Blocage: +2.5%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §c-5",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+5",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: §f+5%",
      "§fᎡ §x§9§C§A§C§B§4Chance de Blocage§f: §f+2.5%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+10",
      "§cᎏ Régénération Santé §f: §f+0.2/s",
      "§f᎒ §eVitesse de Déplacement §f: §c-5%",
      "§f",
      "§7 Forgé dans les ténèbres par",
      "§7 le légendaire Magnus, ce bouclier",
      "§7 absorbe les coups avec une force",
      "§7 surnaturelle. Son poids immense",
      "§7 ralentit son porteur mais offre",
      "§7 une protection inégalée"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P2:CHAPEAU_TAURUS_P2": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "Ꭼ Chance Critique de Compétence  : +7.5%",
      "Ꭻ Dégâts Critiques de Compétence : +7.5%",
      "Ꭴ Mana Max : +20",
      "᎕ Dégâts Magiques: +10%",
      "Artefact légendaire enchanté"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: §f+7.5%",
      "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+7.5%",
      "§fᎤ §bMana Max §f: §f+20",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +10%",
      "§f",
      "§7 Artefact légendaire enchanté",
      "§7 par la magie de Taurus,",
      "§7 cet artefact a évolué pour",
      "§7 correspondre au roi Taurus"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P2:MASQUE_CORROMPU_P2": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "ᎌ Dégâts Critiques : +3%",
      "Ꭻ Dégâts Critiques de Compétence : +3%",
      "᎓ Dégâts d’Arme: +3%",
      "ᎈ Dégâts d’attaque : 5",
      "ᎏ Santé : -20",
      "᎕ Dégâts de Compétence: +3%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+3%",
      "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +3%",
      "§f᎓ §x§F§F§5§7§3§3Dégâts d’Arme§f: +3%",
      "§f᎕ §x§C§3§B§1§E§1Dégâts de Compétence§f: +3%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: -20",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
      "§f",
      "§7 Ce masque corrompu,",
      "§7 par une force mystérieuse,",
      "§7 offre un puissant pouvoir",
      "§7 pour un sacrifice important",
      "§f",
      "§f᎟ Set Faible Corruption",
      "§8[2] +10% Hâte d'Aptitude",
      "§8[3] +5% Vitesse de Déplacement",
      "§8[4] +10% Chance d’Ésquive"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P2:PARCHEMIN_OCCULTE_P2": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "Ꭻ Dégâts Critiques de Compétence : +6%",
      "᎕ Dégâts Magiques: +4%",
      "Ꭴ Mana Max : +3",
      "᎒ Vitesse de Déplacement : +0.01"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+6%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+4%",
      "§fᎤ §bMana Max §f: §f+3",
      "§f᎒ §eVitesse de Déplacement §f: +0.01",
      "§f",
      "§7 Arraché lors du dernier rite du Cercle,",
      "§7 il murmure les serments des membres disparus",
      "§f",
      "§f᎟ Set Néophyte de l'Ombre",
      "§8[2] -0.6/s Santé",
      "§8     -50% Soins Reçus",
      "§8[3] -0.6/s Santé",
      "§8[4] -0.6/s Santé",
      "§8[5] -0.6/s Santé",
      "§8[6] -0.6/s Santé",
      "§8[7] -0.6/s Santé"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P2:PIECE_ONYX_PUR_P2": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "ᎌ Dégâts Critiques : +3%",
      "ᎎ Défense : +3",
      "ᎏ Santé : +15",
      "ᎈ Dégâts d’attaque : 3",
      "Une pièce lumineuse comme celle d'une"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +3%",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+3",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 3",
      "§f",
      "§7 Une pièce lumineuse comme celle d'une",
      "§7 onyx pur et éclatante, forgé au palier 2",
      "§f",
      "§f᎟ Set Onyx Pur",
      "§8[2] +5.5% Vitesse de Déplacement",
      "§8[3] +0.6 Mana/s",
      "§8     +0.6 Stamina/s",
      "§8[4] +7% Dégâts Magique",
      "§8     +7% Dégâts Physique",
      "§8     +7% Dégâts Projectile",
      "§8[5] +25 Santé",
      "§8     +10 Défense"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P2:POIGNARD_OCCULTE_P2": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "ᎈ Dégâts d’attaque : 4",
      "ᎌ Dégâts Critiques : +3%",
      "᎓ Dégâts Physiques: +2%",
      "౑Stamina Max : +1",
      "᎒ Vitesse de Déplacement : +0.01"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f4",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+3%",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §f+2%",
      "§f౑§eStamina Max §f: §f+1",
      "§f᎒ §eVitesse de Déplacement §f: +0.01",
      "§f",
      "§7 Trempé dans le sang versé lors des rites d'initiation,",
      "§7 son tranchant n'obéit qu'à la volonté du Cercle",
      "§f",
      "§f᎟ Set Néophyte de l'Ombre",
      "§8[2] -0.6/s Santé",
      "§8     -50% Soins Reçus",
      "§8[3] -0.6/s Santé",
      "§8[4] -0.6/s Santé",
      "§8[5] -0.6/s Santé",
      "§8[6] -0.6/s Santé",
      "§8[7] -0.6/s Santé"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P2:SABLIER_OCCULTE_P2": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "ᎊ Vitesse d’attaque : 0.05/s",
      "Ꭴ Mana Max : +2",
      "Ꭴ Régénération Mana : +0.1/s",
      "౏Soins Bonus : +2",
      "᎒ Vitesse de Déplacement : +0.01"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.05/s",
      "§fᎤ §bMana Max §f: §f+2",
      "§fᎤ §9Régénération Mana §f: §f+0.1/s",
      "§a౏§2Soins Bonus §f: §f+2",
      "§f᎒ §eVitesse de Déplacement §f: +0.01",
      "§f",
      "§7 Le sable en son sein s'est figé lors du dernier rite,",
      "§7 le temps n'a plus d'emprise sur son porteur",
      "§f",
      "§f᎟ Set Néophyte de l'Ombre",
      "§8[2] -0.6/s Santé",
      "§8     -50% Soins Reçus",
      "§8[3] -0.6/s Santé",
      "§8[4] -0.6/s Santé",
      "§8[5] -0.6/s Santé",
      "§8[6] -0.6/s Santé",
      "§8[7] -0.6/s Santé"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P2:TALISMAN_TAURUS_P2": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "Ꭱ Puissance de Blocage: +10%",
      "Ꭱ Chance de Blocage: +10%",
      "ᎏ Santé : +50",
      "ᎎ Défense : +15",
      "Artefact légendaire enchanté"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§fᎡ §x§9§C§A§C§B§4Puissance de Blocage§f: §f+10%",
      "§fᎡ §x§9§C§A§C§B§4Chance de Blocage§f: §f+10%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+50",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: +15",
      "§f",
      "§7 Artefact légendaire enchanté",
      "§7 par la magie de Taurus,",
      "§7 cet artefact a évolué pour",
      "§7 correspondre au roi Taurus"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_AMULETTES_P3:AMULETTE_DRAGONCORRUPTION_P3": {
    "lore": [
      "௜ Niveau Minimum : 18",
      "Ꭻ Dégâts Critiques de Compétence : +10%",
      "᎕ Dégâts Magiques: +10%",
      "᎖ Vampirisme des sorts : -1%",
      "ᎉ Hâte d’aptitude : +10%",
      "Un héritage mythique d'un dragon"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §618",
      "§f",
      "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +10%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+10%",
      "§f᎖ §x§7§0§2§9§6§3Vampirisme des sorts §f: -1%",
      "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +10%",
      "§f",
      "§7 Un héritage mythique d'un dragon",
      "§7 vaincu, dont la corruption le renforce"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_AMULETTES_P3:AMULETTE_OCCULTE_2_P3": {
    "lore": [
      "௜ Niveau Minimum : 18",
      "ᎊ Vitesse d’attaque : 0.3/s",
      "ᎉ Hâte d’aptitude : +5%",
      "ᎈ Dégâts d’attaque : 5",
      "ᎏ Santé : +10",
      "Amulette imprégné du sang et des"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §618",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.3/s",
      "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +5%",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: +10",
      "§f",
      "§7 Amulette imprégné du sang et des",
      "§7 ténèbres d'un rituel démoniaque",
      "§f",
      "§f᎟ Set Soldat de l'Ombre",
      "§8[2] -1.5/s Santé",
      "§8[3] -1.5/s Santé",
      "§8[4] -1.5/s Santé",
      "§8[5] -1.5/s Santé",
      "§8[6] -1.5/s Santé",
      "§8[7] -1.5/s Santé"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_AMULETTES_P3:AMULETTE_VOLEUR_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "ᎌ Dégâts Critiques : +5%",
      "᎐ Vol de vie : -1%",
      "ᎎ Défense : +2.5",
      "Une amulette tenace et"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+5%",
      "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: -1%",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: +2.5",
      "§f",
      "§7 Une amulette tenace et",
      "§7 robuste pour voler",
      "§7 facilement ses ennemis",
      "§f",
      "§f᎟ Set du Voleur",
      "§8[2] +2 Dégâts d'Attaque",
      "§8[3] +0.5/s Vitesse de Déplacement",
      "§8     +10% Vitesse d'Attaque",
      "§8[4] +7.5% Chance Critique",
      "§8     +7.5% Dégâts Critique"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ANNEAUX_P3:ANNEAU_DRAGONCORRUPTION_P3": {
    "lore": [
      "௜ Niveau Minimum : 18",
      "ᎋ Chance Critique : +7.5%",
      "ᎌ Dégâts Critiques : +7.5%",
      "᎓ Dégâts Physiques: +8%",
      "᎔ Dégâts de Projectile: +8%",
      "᎐ Vol de vie : -1.5%",
      "Ꭼ Chance Critique de Compétence  : +3%",
      "᎕ Dégâts Magiques: +10%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §618",
      "§f",
      "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: +7.5%",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §f+8%",
      "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+8%",
      "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §c-1.5%",
      "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: +3%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +10%",
      "§f",
      "§7 Un trésor mythique d'un dragon",
      "§7 mort, dont la corruption le renforce"
    ],
    "d": "2026-12-12"
  },
  "ACCESSOIRES_ANNEAUX_P3:ANNEAU_VOLEUR_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "ᎋ Chance Critique : +7.5%",
      "ᎌ Dégâts Critiques : +7.5%",
      "Ꭲ Esquive: +2.5%",
      "Un anneau sculpté pour",
      "offrir une agilité et"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: §f+7.5%",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
      "§fᎢ §x§9§C§A§4§F§4Esquive§f: +2.5%",
      "§f",
      "§7 Un anneau sculpté pour",
      "§7 offrir une agilité et",
      "§7 aider à certaine manœuvres",
      "§f",
      "§f᎟ Set du Voleur",
      "§8[2] +2 Dégâts d'Attaque",
      "§8[3] +0.5/s Vitesse de Déplacement",
      "§8     +10% Vitesse d'Attaque",
      "§8[4] +7.5% Chance Critique",
      "§8     +7.5% Dégâts Critique"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_BRACELETS_P3:BRACELET_CORRUPTION_2_P3": {
    "lore": [
      "௜ Niveau Minimum : 18",
      "᎔ Dégâts de Projectile: +10%",
      "ᎏ Santé : -40",
      "౑Stamina Max : +7",
      "Ꭲ Esquive: +3%",
      "౑Régénération Stamina : 0.6/s",
      "Un bracelet corrompu par l'entité"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §618",
      "§f",
      "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+10%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §c-40",
      "§f౑§eStamina Max §f: §f+7",
      "§fᎢ §x§9§C§A§4§F§4Esquive§f: +3%",
      "§f౑§eRégénération Stamina §f: 0.6/s",
      "§f",
      "§7 Un bracelet corrompu par l'entité",
      "§7 puissante qui submerge l'Aincrad",
      "§7 Il pousse à devenir traqueur",
      "§f",
      "§f᎟ Set Faible Corruption",
      "§8[2] +10% Hâte d'Aptitude",
      "§8[3] +5% Vitesse de Déplacement",
      "§8[4] +10% Chance d’Ésquive"
    ],
    "d": "2026-11-29"
  },
  "BRACELET:BRACELET_CORRUPTION2_P3": {
    "lore": [
      "௜ Niveau Minimum : 18",
      "᎔ Dégâts de Projectile: +10%",
      "ᎏ Santé : -40",
      "౑Stamina Max : +7",
      "Ꭲ Esquive: +3%",
      "౑Régénération Stamina : 0.6/s",
      "᎟ Set Faible Corruption"
    ],
    "tipLore": [
      "§7௜ Niveau Minimum : 18",
      "§7᎔ Dégâts de Projectile: +10%",
      "§7ᎏ Santé : -40",
      "§7౑Stamina Max : +7",
      "§fᎢ §x§9§C§A§4§F§4Esquive§f: +3%",
      "§f౑§eRégénération Stamina §f: 0.6/s",
      "§7᎟ Set Faible Corruption"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_BRACELETS_P3:BRACELET_CORRUPTION_1_P3": {
    "lore": [
      "௜ Niveau Minimum : 18",
      "ᎉ Hâte d’aptitude : +5%",
      "ᎎ Défense : +10",
      "ᎏ Santé : -40",
      "౑Régénération Stamina : +0.6/s",
      "Un bracelet corrompu par l'entité"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §618",
      "§f",
      "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: +5%",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: +10",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §c-40",
      "§f౑§eRégénération Stamina §f: §f+0.6/s",
      "§f",
      "§7 Un bracelet corrompu par l'entité",
      "§7 puissante qui submerge l'Aincrad",
      "§7 Il pousse à devenir indomptable",
      "§f",
      "§f᎟ Set Faible Corruption",
      "§8[2] +10% Hâte d'Aptitude",
      "§8[3] +5% Vitesse de Déplacement",
      "§8[4] +10% Chance d’Ésquive"
    ],
    "d": "2026-11-29"
  },
  "BRACELET:BRACELET_CORRUPTION_P3": {
    "lore": [
      "௜ Niveau Minimum : 18",
      "ᎉ Hâte d’aptitude : +5%",
      "ᎎ Défense : +10",
      "ᎏ Santé : -40",
      "౑Régénération Stamina : +0.6/s",
      "᎟ Set Faible Corruption"
    ],
    "tipLore": [
      "§7௜ Niveau Minimum : 18",
      "§7ᎉ Hâte d’aptitude : +5%",
      "§7ᎎ Défense : +10",
      "§7ᎏ Santé : -40",
      "§7౑Régénération Stamina : +0.6/s",
      "§7᎟ Set Faible Corruption"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_BRACELETS_P3:BRACELET_SPECTRAL_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "ᎎ Défense : +2",
      "౑Régénération Stamina : 0.3/s",
      "Un Bracelet tenace et",
      "robuste pour échapper"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
      "§f౑§eRégénération Stamina §f: 0.3/s",
      "§f",
      "§7 Un Bracelet tenace et",
      "§7 robuste pour échapper",
      "§7 à ses ennemis",
      "§f",
      "§f᎟ Set Spectral",
      "§8[2] +6 Stamina max",
      "§8[3] +0.25/s Vitesse de Déplacement",
      "§8     +2.5% Chance Critique",
      "§8[4] +5 Dégâts d'Attaque",
      "§8     +10% Vitesse d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_BRACELETS_P3:BRACELET_TOILE_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "᎕ Dégâts Magiques: +5%",
      "ᎎ Défense : +2",
      "Ꭻ Dégâts Critiques de Compétence : +4%",
      "Un Bracelet tenace et",
      "robuste pour enlacer"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+5%",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
      "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +4%",
      "§f",
      "§7 Un Bracelet tenace et",
      "§7 robuste pour enlacer",
      "§7 et immobiliser ses ennemis",
      "§f",
      "§f᎟ Set de la Toile",
      "§8[2] +2% Hâte d'Aptitude",
      "§8     +0.2 Mana/s",
      "§8[3] +10 Max Mana",
      "§8     +2.5% Chance Critique de Compétence",
      "§8[4] +2.5% Chance Critique de Compétence",
      "§8     +4 Dégâts d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_BRACELETS_P3:BRACELET_VOLEUR_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "ᎎ Défense : +2",
      "౑Régénération Stamina : +0.3/s",
      "ᎌ Dégâts Critiques : +5%",
      "Ꭲ Esquive: +2.5%",
      "Un Bracelet tenace et",
      "robuste pour voler"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
      "§f౑§eRégénération Stamina §f: §f+0.3/s",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +5%",
      "§fᎢ §x§9§C§A§4§F§4Esquive§f: +2.5%",
      "§f",
      "§7 Un Bracelet tenace et",
      "§7 robuste pour voler",
      "§7 facilement ses ennemis",
      "§f",
      "§f᎟ Set du Voleur",
      "§8[2] +2 Dégâts d'Attaque",
      "§8[3] +0.5/s Vitesse de Déplacement",
      "§8     +10% Vitesse d'Attaque",
      "§8[4] +7.5% Chance Critique",
      "§8     +7.5% Dégâts Critique"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_GANTS_P3:GANTS_LOUP_1_P3": {
    "lore": [
      "௜ Niveau Minimum : 17",
      "ᎈ Dégâts d’attaque : 5",
      "ᎊ Vitesse d’attaque : 0.1/s",
      "᎐ Vol de vie : +2%",
      "᎖ Vampirisme des sorts : +1%",
      "᎒ Vitesse de Déplacement : +3.5%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §617",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.1/s",
      "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §f+2%",
      "§f᎖ §x§7§0§2§9§6§3Vampirisme des sorts §f: §f+1%",
      "§f᎒ §eVitesse de Déplacement §f: §f+3.5%",
      "§f",
      "§7 Une paire de gants si féroce",
      "§7 que même les loups les plus",
      "§7 sauvages en sont jaloux",
      "§f",
      "§f᎟ Set Loup Mineur",
      "§8[2] +0.5/s Vitesse de Déplacement",
      "§8     +5 Dégâts d'Attaque",
      "§8     -5 Stamina max",
      "§8     -10 Mana max",
      "§8[3] +0.2 Vitesse d'Attaque",
      "§8     +7.5% Chance Critique",
      "§8     +7.5% Dégâts Critique"
    ],
    "d": "2026-12-12"
  },
  "ACCESSOIRES_GANTS_P3:GANTS_VOLEUR_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "ᎋ Chance Critique : +7.5%",
      "ᎌ Dégâts Critiques : +7.5%",
      "ᎈ Dégâts d’attaque : 2.5",
      "Une paire de gants sculptés",
      "pour offrir une agilité et"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§fᎋ §x§F§B§E§7§C§6Chance Critique §f: §f+7.5%",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 2.5",
      "§f",
      "§7 Une paire de gants sculptés",
      "§7 pour offrir une agilité et",
      "§7 aider à certaine manœuvres",
      "§f",
      "§f᎟ Set du Voleur",
      "§8[2] +2 Dégâts d'Attaque",
      "§8[3] +0.5/s Vitesse de Déplacement",
      "§8     +10% Vitesse d'Attaque",
      "§8[4] +7.5% Chance Critique",
      "§8     +7.5% Dégâts Critique"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_BRUMEUSES_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "ᎊ Vitesse d’attaque : 0.2/s",
      "᎓ Dégâts Physiques: +3.5%",
      "ᎍ Réduction de Dégâts : -20%",
      "᎒ Vitesse de Déplacement : +7.5%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +3.5%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
      "§f",
      "§7 Des bottes aussi intangibles",
      "§7 que ce qu'elle représentent"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_GOBLINE_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "ᎈ Dégâts d’attaque : 5",
      "ᎍ Réduction de Dégâts : -20%",
      "ᎏ Santé : +5",
      "᎒ Vitesse de Déplacement : +5%",
      "Des bottes de nature assez"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f5",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+5",
      "§f᎒ §eVitesse de Déplacement §f: §f+5%",
      "§f",
      "§7 Des bottes de nature assez",
      "§7 malicieuses et guerrières"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_LUMINISCENTES_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "ᎊ Vitesse d’attaque : 0.2/s",
      "᎔ Dégâts de Projectile: +6%",
      "ᎍ Réduction de Dégâts : -20%",
      "᎒ Vitesse de Déplacement : +10%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
      "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §f+6%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§f᎒ §eVitesse de Déplacement §f: §f+10%",
      "§f",
      "§7 Des bottes tissées par",
      "§7 des matériaux intangibles",
      "§f",
      "§f᎟ Set Luminescent",
      "§8[2] +4 Dégâts d'Attaque",
      "§8[3] +2.5% Vitesse de Déplacement",
      "§8     +10% Vitesse d'Attaque",
      "§8[4] +2.5% Dégâts de Projectile",
      "§8     +1.5% Chance Critique"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_NOIRES_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "Ꭼ Chance Critique de Compétence  : +10%",
      "᎕ Dégâts Magiques: +10%",
      "ᎍ Réduction de Dégâts : -10%",
      "Ꭴ Mana Max : +10",
      "Ꭴ Régénération Mana : +0.35/s"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: §f+10%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +10%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -10%",
      "§fᎤ §bMana Max §f: §f+10",
      "§fᎤ §9Régénération Mana §f: §f+0.35/s",
      "§f᎒ §eVitesse de Déplacement §f: §f+12.5%",
      "§f᎒ §x§F§F§E§9§8§2Vitesse Accroupie §f: §f+250",
      "§f",
      "§7 Des bottes noires incroyablement",
      "§7 légères et insufflées de magie",
      "§f",
      "§f᎟ Set de la Toile",
      "§8[2] +2% Hâte d'Aptitude",
      "§8     +0.2 Mana/s",
      "§8[3] +10 Max Mana",
      "§8     +2.5% Chance Critique de Compétence",
      "§8[4] +2.5% Chance Critique de Compétence",
      "§8     +4 Dégâts d'Attaque"
    ],
    "d": "2026-12-12"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_OCCULTE_1_P3": {
    "lore": [
      "௜ Niveau Minimum : 18",
      "ᎊ Vitesse d’attaque : 0.2/s",
      "᎐ Vol de vie : +2.5%",
      "᎖ Vampirisme des sorts : +2.5%",
      "ᎍ Réduction de Dégâts : -10%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §618",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.2/s",
      "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: §f+2.5%",
      "§f᎖ §x§7§0§2§9§6§3Vampirisme des sorts §f: §f+2.5%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -10%",
      "§f᎒ §eVitesse de Déplacement §f: §f+25%",
      "§f",
      "§7 Bottes qui respire...",
      "§f",
      "§f᎟ Set Soldat de l'Ombre",
      "§8[2] -1.5/s Santé",
      "§8[3] -1.5/s Santé",
      "§8[4] -1.5/s Santé",
      "§8[5] -1.5/s Santé",
      "§8[6] -1.5/s Santé",
      "§8[7] -1.5/s Santé"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_ORCIENNES_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "ᎈ Dégâts d’attaque : 7",
      "ᎍ Réduction de Dégâts : -20%",
      "ᎏ Santé : +15",
      "᎒ Vitesse de Déplacement : +7.5%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 7",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: +15",
      "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
      "§f",
      "§7 Des bottes sadique, robustes et",
      "§7 très brutales, inspirant la peur",
      "§f",
      "§f᎟ Set de la Tribu",
      "§8[2] +10 Santé",
      "§8     +0.25 Santé/s",
      "§8[3] +2.5% Vol de Vie",
      "§8[4] +3% Dégâts Physiques"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SIMPLES_P3": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "᎓ Dégâts Physiques: -75%",
      "᎕ Dégâts Magiques: -75%",
      "᎔ Dégâts de Projectile: -75%",
      "᎒ Vitesse de Déplacement : +10%",
      "Des bottes plutôt simples,"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
      "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
      "§f᎒ §eVitesse de Déplacement §f: §f+10%",
      "§f",
      "§7 Des bottes plutôt simples,",
      "§7 assez propres malgré tout"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SPECTRALES_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "ᎌ Dégâts Critiques : +6%",
      "᎓ Dégâts Physiques: +5%",
      "ᎍ Réduction de Dégâts : -20%",
      "᎒ Vitesse de Déplacement : +10%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: +6%",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +5%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§f᎒ §eVitesse de Déplacement §f: §f+10%",
      "§f",
      "§7 Des bottes tissées par",
      "§7 des matériaux intangibles",
      "§f",
      "§f᎟ Set Spectral",
      "§8[2] +6 Stamina max",
      "§8[3] +0.25/s Vitesse de Déplacement",
      "§8     +2.5% Chance Critique",
      "§8[4] +5 Dégâts d'Attaque",
      "§8     +10% Vitesse d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SUPERIEURES_P3": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "᎓ Dégâts Physiques: -75%",
      "᎕ Dégâts Magiques: -75%",
      "᎔ Dégâts de Projectile: -75%",
      "᎒ Vitesse de Déplacement : +20%",
      "Des bottes à leur version"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
      "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
      "§f᎒ §eVitesse de Déplacement §f: §f+20%",
      "§f",
      "§7 Des bottes à leur version",
      "§7 supérieure, offrant une",
      "§7 meilleure protection"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_SYLVESTRES_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "ᎊ Vitesse d’attaque : 0.2/s",
      "᎕ Dégâts Magiques: +4%",
      "ᎍ Réduction de Dégâts : -20%",
      "Ꭴ Mana Max : +4",
      "౏Soins Bonus : +2"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+4%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§fᎤ §bMana Max §f: §f+4",
      "§a౏§2Soins Bonus §f: §f+2",
      "§f᎒ §eVitesse de Déplacement §f: §f+5%",
      "§f",
      "§7 Des bottes unis faiblement",
      "§7 par la nature qui les observent"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_CROCS_BRUMEUX_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "ᎊ Vitesse d’attaque : 0.3/s",
      "᎓ Dégâts Physiques: +5%",
      "᎐ Vol de vie : +3%",
      "ᎍ Réduction de Dégâts : -20%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.3/s",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +5%",
      "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +3%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§f᎒ §eVitesse de Déplacement §f: §f+30%",
      "§f",
      "§7 Des bottes aussi mystérieuses",
      "§7 et énigmatiques que la brume",
      "§f",
      "§f᎟ Set Crocs Brumeux",
      "§8[2] +1% Vol de Vie",
      "§8[3] +5% Chance Critique",
      "§8     +2.5% Dégâts Critique",
      "§8[4] +5 Dégâts d'Attaque",
      "§8     +5% Vitesse d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_AMETHYSTE_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "᎓ Dégâts Physiques: -25%",
      "᎕ Dégâts Magiques: -25%",
      "᎔ Dégâts de Projectile: -25%",
      "ᎏ Santé : +25"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §c-25%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §c-25%",
      "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: §c-25%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+25",
      "§f᎒ §eVitesse de Déplacement §f: §f+25%",
      "§f",
      "§7 Des bottes aussi résitantes",
      "§7 que les gros éclats d'améthyste",
      "§f",
      "§f᎟ Set d'Améthyste",
      "§8[2] +4 Stamina max",
      "§8     +0.2 Stamina/s",
      "§8[3] +5% Chance de Parade",
      "§8     +2.5% Resistance au Recul",
      "§8[4] +3 Défense",
      "§8     +0.25 Santé/s",
      "§8     +10 Santé Max"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_VOLEUR_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "ᎊ Vitesse d’attaque : 0.1/s",
      "ᎌ Dégâts Critiques : +7.5%",
      "᎓ Dégâts Physiques: +2%",
      "ᎍ Réduction de Dégâts : -20%",
      "᎒ Vitesse de Déplacement : +12.5%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.1/s",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: §f+2%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§f᎒ §eVitesse de Déplacement §f: §f+12.5%",
      "§f",
      "§7 Des bottes aussi intangibles",
      "§7 que ce qu'elle représentent",
      "§f",
      "§f᎟ Set du Voleur",
      "§8[2] +2 Dégâts d'Attaque",
      "§8[3] +0.5/s Vitesse de Déplacement",
      "§8     +10% Vitesse d'Attaque",
      "§8[4] +7.5% Chance Critique",
      "§8     +7.5% Dégâts Critique"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_AVENTURIER_P3": {
    "lore": [
      "௜ Niveau Minimum : 14",
      "᎓ Dégâts Physiques: -75%",
      "᎕ Dégâts Magiques: -75%",
      "᎔ Dégâts de Projectile: -75%",
      "᎒ Vitesse de Déplacement : +30%",
      "Des bottes pour les aventuriers,"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §614",
      "§f",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
      "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
      "§f᎒ §eVitesse de Déplacement §f: §f+30%",
      "§f",
      "§7 Des bottes pour les aventuriers,",
      "§7 très utiles pour la marche"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_EXPLORATEUR_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "᎓ Dégâts Physiques: -75%",
      "᎕ Dégâts Magiques: -75%",
      "᎔ Dégâts de Projectile: -75%",
      "᎒ Vitesse de Déplacement : +40%",
      "Des bottes pour les explorateurs,"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -75%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -75%",
      "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -75%",
      "§f᎒ §eVitesse de Déplacement §f: §f+40%",
      "§f",
      "§7 Des bottes pour les explorateurs,",
      "§7 incroyables pour la marche"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_TOILE_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "᎕ Dégâts Magiques: +3.5%",
      "ᎍ Réduction de Dégâts : -20%",
      "Ꭴ Mana Max : +6",
      "Ꭴ Régénération Mana : 0.3/s",
      "᎒ Vitesse de Déplacement : +10%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+3.5%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§fᎤ §bMana Max §f: §f+6",
      "§fᎤ §9Régénération Mana §f: 0.3/s",
      "§f᎒ §eVitesse de Déplacement §f: §f+10%",
      "§f",
      "§7 Des bottes de la faction",
      "§7 de la toile, dangereuse",
      "§7 tel une araignée",
      "§f",
      "§f᎟ Set de la Toile",
      "§8[2] +2% Hâte d'Aptitude",
      "§8     +0.2 Mana/s",
      "§8[3] +10 Max Mana",
      "§8     +2.5% Chance Critique de Compétence",
      "§8[4] +2.5% Chance Critique de Compétence",
      "§8     +4 Dégâts d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_TRIBU_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "ᎈ Dégâts d’attaque : 8",
      "᎐ Vol de vie : +3.5%",
      "ᎍ Réduction de Dégâts : -20%",
      "ᎏ Santé : +15"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 8",
      "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +3.5%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
      "§f᎒ §eVitesse de Déplacement §f: §f+10%",
      "§f",
      "§7 Des bottes à l'esprit tribal,",
      "§7 aussi violentes que la terreur",
      "§f",
      "§f᎟ Set de la Tribu",
      "§8[2] +10 Santé",
      "§8     +0.25 Santé/s",
      "§8[3] +2.5% Vol de Vie",
      "§8[4] +3% Dégâts Physiques"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_BOIS_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "ᎍ Réduction de Dégâts : -20%",
      "Ꭴ Mana Max : +5",
      "౏Soins Bonus : +5",
      "᎒ Vitesse de Déplacement : +7.5%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§fᎤ §bMana Max §f: +5",
      "§a౏§2Soins Bonus §f: +5",
      "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
      "§f",
      "§7 Des bottes liées par",
      "§7 les bois et la nature"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_BOIS_SOMBRES_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "ᎊ Vitesse d’attaque : 0.2/s",
      "᎕ Dégâts Magiques: +4%",
      "ᎍ Réduction de Dégâts : -20%",
      "Ꭴ Mana Max : +6",
      "౏Soins Bonus : +3"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: §f0.2/s",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+4%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§fᎤ §bMana Max §f: §f+6",
      "§a౏§2Soins Bonus §f: §f+3",
      "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
      "§f",
      "§7 Des bottes unis faiblement",
      "§7 par la nature qui les observent",
      "§f",
      "§f᎟ Set des Bois Sombres",
      "§8[2] +0.1/s Vitesse de Déplacement",
      "§8     +2 Dégâts de Soin",
      "§8[3] +5% Dégâts Magiques",
      "§8[4] +20% Vitesse d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_CROCS_BOIS_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "ᎍ Réduction de Dégâts : -20%",
      "Ꭴ Mana Max : +8",
      "౏Soins Bonus : +6",
      "᎒ Vitesse de Déplacement : +10%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§fᎤ §bMana Max §f: +8",
      "§a౏§2Soins Bonus §f: +6",
      "§f᎒ §eVitesse de Déplacement §f: §f+10%",
      "§f",
      "§7 Des bottes aussi sauvage",
      "§7 que les bois qui les entourent",
      "§f",
      "§f᎟ Set Crocs des Bois",
      "§8[2] +0.8 Mana/s",
      "§8     +8 Max Mana",
      "§8[3] +6% Hâte d'Aptitude",
      "§8[4] +6 Dégâts de Soin"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_PIONNER_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "᎓ Dégâts Physiques: -50%",
      "᎕ Dégâts Magiques: -50%",
      "᎔ Dégâts de Projectile: -50%",
      "᎒ Vitesse de Déplacement : +50%",
      "Des bottes pour les pionniers,"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: -50%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -50%",
      "§f᎔ §x§F§F§5§7§3§3Dégâts de Projectile§f: -50%",
      "§f᎒ §eVitesse de Déplacement §f: §f+50%",
      "§f",
      "§7 Des bottes pour les pionniers,",
      "§7 excellentes pour la marche"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:BOTTES_TOILE_ARAIGNEE_P3": {
    "lore": [
      "௜ Niveau Minimum : 15",
      "᎕ Dégâts Magiques: +2.5%",
      "ᎍ Réduction de Dégâts : -20%",
      "Ꭴ Mana Max : +8",
      "᎒ Vitesse de Déplacement : +7.5%",
      "Des bottes faite en"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §615",
      "§f",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: §f+2.5%",
      "§fᎍ §x§C§F§C§F§C§4Réduction de Dégâts §f: -20%",
      "§fᎤ §bMana Max §f: +8",
      "§f᎒ §eVitesse de Déplacement §f: §f+7.5%",
      "§f",
      "§7 Des bottes faite en",
      "§7 grandes toiles d'araignée"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:CEINTURE_TRIBU_P3": {
    "lore": [
      "௜ Niveau Minimum : 17",
      "᎓ Dégâts Physiques: +5%",
      "ᎏ Santé : +15",
      "౑Stamina Max : -2",
      "౑Régénération Stamina : 0.5/s"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §617",
      "§f",
      "§f᎓ §x§F§A§A§0§A§0Dégâts Physiques§f: +5%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
      "§f౑§eStamina Max §f: -2",
      "§f౑§eRégénération Stamina §f: 0.5/s",
      "§f",
      "§7 Une ceinture appartenant à",
      "§7 une tribu violente",
      "§f",
      "§f᎟ Set de la Tribu",
      "§8[2] +10 Santé",
      "§8     +0.25 Santé/s",
      "§8[3] +2.5% Vol de Vie",
      "§8[4] +3% Dégâts Physiques"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:GRIMOIRE_OCCULTE_1_P3": {
    "lore": [
      "௜ Niveau Minimum : 18",
      "᎕ Dégâts Magiques: +15%",
      "Ꭴ Mana Max : +5",
      "Ꭴ Régénération Mana : 0.5/s",
      "Grimoire offreusement démoniaque",
      "qui contrôle les magies occultes"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §618",
      "§f",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +15%",
      "§fᎤ §bMana Max §f: §f+5",
      "§fᎤ §9Régénération Mana §f: 0.5/s",
      "§f",
      "§7 Grimoire offreusement démoniaque",
      "§7 qui contrôle les magies occultes",
      "§f",
      "§f᎟ Set Soldat de l'Ombre",
      "§8[2] -1.5/s Santé",
      "§8[3] -1.5/s Santé",
      "§8[4] -1.5/s Santé",
      "§8[5] -1.5/s Santé",
      "§8[6] -1.5/s Santé",
      "§8[7] -1.5/s Santé"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:MANTEAU_CROCS_BRUMEUX_P3": {
    "lore": [
      "௜ Niveau Minimum : 17",
      "ᎊ Vitesse d’attaque : 0.3/s",
      "ᎏ Santé : +15",
      "౑Stamina Max : +3",
      "౑Régénération Stamina : -0.3/s"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §617",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.3/s",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
      "§f౑§eStamina Max §f: §f+3",
      "§f౑§eRégénération Stamina §f: -0.3/s",
      "§f",
      "§7 Un manteau brumeux assez",
      "§7 confortable et élégant",
      "§f",
      "§f᎟ Set Crocs Brumeux",
      "§8[2] +1% Vol de Vie",
      "§8[3] +5% Chance Critique",
      "§8     +2.5% Dégâts Critique",
      "§8[4] +5 Dégâts d'Attaque",
      "§8     +5% Vitesse d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:MANTEAU_CROCS_BOIS_P3": {
    "lore": [
      "௜ Niveau Minimum : 17",
      "᎕ Dégâts Magiques: -2.5%",
      "ᎏ Santé : +10",
      "Ꭴ Mana Max : +8",
      "౏Soins Bonus : +5"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §617",
      "§f",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: -2.5%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+10",
      "§fᎤ §bMana Max §f: +8",
      "§a౏§2Soins Bonus §f: +5",
      "§f",
      "§7 Un manteau sauvage des bois",
      "§7 et assez confortable et chaud",
      "§f",
      "§f᎟ Set Crocs des Bois",
      "§8[2] +0.8 Mana/s",
      "§8     +8 Max Mana",
      "§8[3] +6% Hâte d'Aptitude",
      "§8[4] +6 Dégâts de Soin"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:MASQUE_TOILE_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "ᎊ Vitesse d’attaque : -0.2/s",
      "Ꭴ Mana Max : +15",
      "Ꭴ Régénération Mana : 1.2/s",
      "Un masque de la faction",
      "de la toile, aussi"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: -0.2/s",
      "§fᎤ §bMana Max §f: +15",
      "§fᎤ §9Régénération Mana §f: 1.2/s",
      "§f",
      "§7 Un masque de la faction",
      "§7 de la toile, aussi",
      "§7 imprevisble qu'elle",
      "§f",
      "§f᎟ Set de la Toile",
      "§8[2] +2% Hâte d'Aptitude",
      "§8     +0.2 Mana/s",
      "§8[3] +10 Max Mana",
      "§8     +2.5% Chance Critique de Compétence",
      "§8[4] +2.5% Chance Critique de Compétence",
      "§8     +4 Dégâts d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:MASQUE_VOLEUR_P3": {
    "lore": [
      "௜ Niveau Minimum : 17",
      "ᎌ Dégâts Critiques : +7.5%",
      "᎐ Vol de vie : +1%",
      "Ꭲ Esquive: +5%",
      "ᎏ Santé : +5",
      "ᎈ Dégâts d’attaque : 5"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §617",
      "§f",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
      "§f᎐ §x§8§0§0§0§0§0Vol de vie §f: +1%",
      "§fᎢ §x§9§C§A§4§F§4Esquive§f: +5%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: +5",
      "§f᎒ §eVitesse de Déplacement §f: §f+5%",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
      "§f",
      "§7 Un masque discret et mystérieux,",
      "§7 idéal pour camoufler son identité",
      "§7 en tant que voleur",
      "§f",
      "§f᎟ Set du Voleur",
      "§8[2] +2 Dégâts d'Attaque",
      "§8[3] +0.5/s Vitesse de Déplacement",
      "§8     +10% Vitesse d'Attaque",
      "§8[4] +7.5% Chance Critique",
      "§8     +7.5% Dégâts Critique"
    ],
    "d": "2026-11-29"
  },
  "ACCESSOIRES_ARTEFACTS_P3:ORBE_GOBLINNE_P3": {
    "lore": [
      "௜ Niveau Minimum : 17",
      "Ꭼ Chance Critique de Compétence  : +5%",
      "᎕ Dégâts Magiques: +10%",
      "ᎏ Santé : +20",
      "Ꭴ Mana Max : +5",
      "Ꭴ Régénération Mana : +0.8/s"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §617",
      "§f",
      "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: §f+5%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +10%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+20",
      "§fᎤ §bMana Max §f: +5",
      "§fᎤ §9Régénération Mana §f: §f+0.8/s",
      "§f",
      "§7 Une orbe puissante et",
      "§7 aussi maléfique que ses",
      "§7 petits monstres verts",
      "§f",
      "§f᎟ Set de la Petite Tribu",
      "§8[2] +5 Santé",
      "§8     +0.15 Santé/s",
      "§8[3] +1.5% Vampirisme",
      "§8[4] +5% Dégâts Magiques"
    ],
    "d": "2026-12-12"
  },
  "ACCESSOIRES_ARTEFACTS_P3:TALISMAN_TOILE_P3": {
    "lore": [
      "௜ Niveau Minimum : 17",
      "ᎊ Vitesse d’attaque : 0.1/s",
      "Ꭻ Dégâts Critiques de Compétence : +5%",
      "ᎏ Santé : +15",
      "᎕ Dégâts Magiques: +2%"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §617",
      "§f",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.1/s",
      "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: +5%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: +15",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +2%",
      "§f",
      "§7 Un talisman de la faction",
      "§7 de la toile, aussi",
      "§7 puissant qu'elle",
      "§f",
      "§f᎟ Set de la Toile",
      "§8[2] +2% Hâte d'Aptitude",
      "§8     +0.2 Mana/s",
      "§8[3] +10 Max Mana",
      "§8     +2.5% Chance Critique de Compétence",
      "§8[4] +2.5% Chance Critique de Compétence",
      "§8     +4 Dégâts d'Attaque"
    ],
    "d": "2026-11-29"
  },
  "CATALYST_MAGE_GRIMOIRE_P3:MAGE_CATALYSEUR_BOIS_ANCIEN_P3": {
    "lore": [
      "௔ Classe : Mage",
      "௜ Niveau Minimum : 19",
      "ᎉ Hâte d’aptitude : +3.8%",
      "Ꭴ Régénération Mana : +1.5/s",
      "᎒ Vitesse de Déplacement : +0.015",
      "Un catalyseur ancestral, taillé",
      "dans un bois millénaire et"
    ],
    "tipLore": [
      "§f",
      "§f௔ §7Classe : §6Mage",
      "§f௜ §7Niveau Minimum : §619",
      "§f",
      "§fᎉ §x§6§4§9§5§E§DHâte d’aptitude §f: §f+3.8%",
      "§fᎤ §9Régénération Mana §f: §f+1.5/s",
      "§f᎒ §eVitesse de Déplacement §f: +0.015",
      "§f",
      "§7 Un catalyseur ancestral, taillé",
      "§7 dans un bois millénaire et",
      "§7 imprégné de magie sylvestre."
    ],
    "d": "2026-12-12"
  },
  "ACCESSOIRES_AMULETTES_P3:AMULETTE_GOBLINNE_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "ᎈ Dégâts d’attaque : 5",
      "᎕ Dégâts Magiques: +8%",
      "ᎎ Défense : +2",
      "Ꭴ Mana Max : -6",
      "Une amulette tenace et"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +8%",
      "§fᎎ §x§C§F§C§F§C§4Défense §f: §f+2",
      "§fᎤ §bMana Max §f: §c-6",
      "§f",
      "§7 Une amulette tenace et",
      "§7 robuste pour détruire",
      "§7 ses ennemis à la mort",
      "§f",
      "§f᎟ Set de la Petite Tribu",
      "§8[2] +5 Santé",
      "§8     +0.15 Santé/s",
      "§8[3] +1.5% Vampirisme",
      "§8[4] +5% Dégâts Magiques"
    ],
    "d": "2026-12-12"
  },
  "ACCESSOIRES_ARTEFACTS_P3:COUTEAU_LOUP_1_P3": {
    "lore": [
      "௜ Niveau Minimum : 17",
      "ᎈ Dégâts d’attaque : 5",
      "ᎊ Vitesse d’attaque : 0.1/s",
      "Ꭲ Esquive: +5%",
      "᎒ Vitesse de Déplacement : +5%",
      "Un couteau en dent de loup"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §617",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: 5",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.1/s",
      "§fᎢ §x§9§C§A§4§F§4Esquive§f: §f+5%",
      "§f᎒ §eVitesse de Déplacement §f: §f+5%",
      "§f",
      "§7 Un couteau en dent de loup",
      "§7 tranchante et précise",
      "§f",
      "§f᎟ Set Loup Mineur",
      "§8[2] +0.5/s Vitesse de Déplacement",
      "§8     +5 Dégâts d'Attaque",
      "§8     -5 Stamina max",
      "§8     -10 Mana max",
      "§8[3] +0.2 Vitesse d'Attaque",
      "§8     +7.5% Chance Critique",
      "§8     +7.5% Dégâts Critique"
    ],
    "d": "2026-12-12"
  },
  "ACCESSOIRES_ARTEFACTS_P3:CRANE_LOUP_1_P3": {
    "lore": [
      "௜ Niveau Minimum : 17",
      "ᎈ Dégâts d’attaque : 5",
      "ᎊ Vitesse d’attaque : 0.1/s",
      "ᎌ Dégâts Critiques : +7.5%",
      "Ꭻ Dégâts Critiques de Compétence : +7.5%",
      "Un crâne de loup imposant,"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §617",
      "§f",
      "§fᎈ §x§A§E§C§6§C§FDégâts d’attaque §f: §f5",
      "§fᎊ §x§A§E§C§6§C§FVitesse d’attaque §f: 0.1/s",
      "§fᎌ §x§F§B§E§7§C§6Dégâts Critiques §f: §f+7.5%",
      "§fᎫ §x§E§C§A§C§E§CDégâts Critiques de Compétence §f: §f+7.5%",
      "§f",
      "§7 Un crâne de loup imposant,",
      "§7 symbole de puissance",
      "§f",
      "§f᎟ Set Loup Mineur",
      "§8[2] +0.5/s Vitesse de Déplacement",
      "§8     +5 Dégâts d'Attaque",
      "§8     -5 Stamina max",
      "§8     -10 Mana max",
      "§8[3] +0.2 Vitesse d'Attaque",
      "§8     +7.5% Chance Critique",
      "§8     +7.5% Dégâts Critique"
    ],
    "d": "2026-12-12"
  },
  "ACCESSOIRES_GANTS_P3:GANTS_GOBLIN_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "Ꭼ Chance Critique de Compétence  : +6%",
      "᎕ Dégâts Magiques: +7%",
      "ᎏ Santé : +15",
      "Une paire de gants sculptés",
      "pour servir la tribu"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: §f+6%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +7%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
      "§f",
      "§7 Une paire de gants sculptés",
      "§7 pour servir la tribu",
      "§7 féroce des gobelins",
      "§f",
      "§f᎟ Set de la Petite Tribu",
      "§8[2] +5 Santé",
      "§8     +0.15 Santé/s",
      "§8[3] +1.5% Vampirisme",
      "§8[4] +5% Dégâts Magiques"
    ],
    "d": "2026-12-12"
  },
  "ACCESSOIRES_ANNEAUX_P3:BAGUE_GOBLINNE_P3": {
    "lore": [
      "௜ Niveau Minimum : 16",
      "Ꭼ Chance Critique de Compétence  : +5%",
      "᎕ Dégâts Magiques: +8%",
      "ᎏ Santé : +15",
      "Une bague sculptée",
      "pour servir la tribu"
    ],
    "tipLore": [
      "§f",
      "§f௜ §7Niveau Minimum : §616",
      "§f",
      "§fᎬ §x§E§C§A§C§E§CChance Critique de Compétence  §f: +5%",
      "§f᎕ §x§F§F§5§7§F§FDégâts Magiques§f: +8%",
      "§fᎏ §x§D§2§2§B§2§BSanté §f: §f+15",
      "§f",
      "§7 Une bague sculptée",
      "§7 pour servir la tribu",
      "§7 féroce des gobelins",
      "§f",
      "§f᎟ Set de la Petite Tribu",
      "§8[2] +5 Santé",
      "§8     +0.15 Santé/s",
      "§8[3] +1.5% Vampirisme",
      "§8[4] +5% Dégâts Magiques"
    ],
    "d": "2026-12-12"
  }
};
