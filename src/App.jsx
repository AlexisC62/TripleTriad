import { useState, useEffect, useCallback, useRef } from "react";

// ═══════════════════════════════════════════════════
// CARD DATABASE
// ═══════════════════════════════════════════════════
const ALL_CARDS = [
  {id:1,name:"Geezard",top:1,right:4,bottom:1,left:5,level:1,element:null,color:"#4a9e6b"},
  {id:2,name:"Funguar",top:5,right:1,bottom:1,left:3,level:1,element:null,color:"#8b5e9e"},
  {id:3,name:"Bite Bug",top:1,right:5,bottom:3,left:5,level:1,element:null,color:"#5e8b9e"},
  {id:4,name:"Red Bat",top:6,right:2,bottom:2,left:1,level:1,element:null,color:"#c0392b"},
  {id:5,name:"Blobra",top:2,right:3,bottom:5,left:4,level:1,element:null,color:"#2980b9"},
  {id:6,name:"Gayla",top:2,right:2,bottom:4,left:6,level:1,element:"thunder",color:"#f1c40f"},
  {id:7,name:"Gesper",top:1,right:5,bottom:4,left:4,level:1,element:null,color:"#e67e22"},
  {id:8,name:"Fastitocalon",top:3,right:5,bottom:5,left:2,level:1,element:"earth",color:"#795548"},
  {id:9,name:"Blood Soul",top:2,right:6,bottom:2,left:6,level:1,element:null,color:"#9b2335"},
  {id:10,name:"Caterchipillar",top:4,right:3,bottom:6,left:5,level:1,element:null,color:"#558b2f"},
  {id:11,name:"Cockatrice",top:2,right:7,bottom:6,left:1,level:2,element:"thunder",color:"#8bc34a"},
  {id:12,name:"Grat",top:7,right:1,bottom:5,left:3,level:2,element:null,color:"#1a6b3c"},
  {id:13,name:"Buel",top:6,right:3,bottom:2,left:7,level:2,element:null,color:"#37474f"},
  {id:14,name:"Mesmerize",top:5,right:4,bottom:6,left:3,level:2,element:null,color:"#4db6ac"},
  {id:15,name:"Glacial Eye",top:6,right:3,bottom:4,left:6,level:2,element:"ice",color:"#81d4fa"},
  {id:16,name:"Belhelmel",top:3,right:3,bottom:4,left:8,level:2,element:null,color:"#e53935"},
  {id:17,name:"Thrustaevis",top:5,right:5,bottom:3,left:8,level:2,element:"wind",color:"#aed581"},
  {id:18,name:"Anacondaur",top:5,right:7,bottom:6,left:3,level:2,element:"poison",color:"#6a1e6b"},
  {id:19,name:"Creeps",top:5,right:5,bottom:8,left:3,level:2,element:"thunder",color:"#ffd54f"},
  {id:20,name:"Grendel",top:4,right:8,bottom:5,left:4,level:2,element:"thunder",color:"#1565c0"},
  {id:21,name:"Jelleye",top:3,right:8,bottom:5,left:5,level:3,element:null,color:"#ab47bc"},
  {id:22,name:"Grand Mantis",top:7,right:5,bottom:2,left:6,level:3,element:null,color:"#2e7d32"},
  {id:23,name:"Forbidden",top:6,right:2,bottom:9,left:5,level:3,element:"dark",color:"#424242"},
  {id:24,name:"Armadodo",top:6,right:6,bottom:6,left:6,level:3,element:"earth",color:"#8d6e63"},
  {id:25,name:"Tri-Face",top:9,right:3,bottom:2,left:8,level:3,element:"poison",color:"#880e4f"},
  {id:26,name:"Fastitocalon-F",top:8,right:5,bottom:5,left:3,level:3,element:"earth",color:"#5d4037"},
  {id:27,name:"Snow Lion",top:8,right:3,bottom:5,left:5,level:3,element:"ice",color:"#b3e5fc"},
  {id:28,name:"Ochu",top:5,right:3,bottom:8,left:6,level:3,element:null,color:"#33691e"},
  {id:29,name:"SAM08G",top:5,right:4,bottom:6,left:8,level:3,element:"fire",color:"#bf360c"},
  {id:30,name:"Death Claw",top:4,right:2,bottom:4,left:8,level:3,element:"fire",color:"#d84315"},
  {id:31,name:"Cactuar",top:6,right:3,bottom:2,left:6,level:4,element:null,color:"#aed581"},
  {id:32,name:"Tonberry",top:3,right:4,bottom:6,left:4,level:4,element:null,color:"#78909c"},
  {id:33,name:"Abyss Worm",top:7,right:3,bottom:5,left:5,level:4,element:"earth",color:"#4e342e"},
  {id:34,name:"Turtapod",top:2,right:7,bottom:3,left:8,level:4,element:null,color:"#a5d6a7"},
  {id:35,name:"Vysage",top:6,right:5,bottom:5,left:5,level:4,element:null,color:"#b0bec5"},
  {id:36,name:"T-Rexaur",top:4,right:7,bottom:6,left:4,level:4,element:null,color:"#546e7a"},
  {id:37,name:"Bomb",top:2,right:3,bottom:8,left:7,level:4,element:"fire",color:"#ff7043"},
  {id:38,name:"Blitz",top:1,right:7,bottom:6,left:7,level:4,element:"thunder",color:"#ffca28"},
  {id:39,name:"Wendigo",top:7,right:8,bottom:5,left:2,level:4,element:null,color:"#5e35b1"},
  {id:40,name:"Torama",top:7,right:4,bottom:4,left:7,level:4,element:null,color:"#f57f17"},
  {id:41,name:"Imp",top:3,right:8,bottom:8,left:3,level:5,element:null,color:"#7e57c2"},
  {id:42,name:"Blue Dragon",top:6,right:3,bottom:2,left:9,level:5,element:"poison",color:"#283593"},
  {id:43,name:"Adamantoise",top:4,right:9,bottom:4,left:4,level:5,element:"earth",color:"#37474f"},
  {id:44,name:"Hexadragon",top:7,right:3,bottom:8,left:5,level:5,element:"fire",color:"#b71c1c"},
  {id:45,name:"Iron Giant",top:6,right:4,bottom:9,left:4,level:5,element:null,color:"#607d8b"},
  {id:46,name:"Behemoth",top:3,right:5,bottom:6,left:9,level:5,element:null,color:"#4a148c"},
  {id:47,name:"Chimera",top:7,right:6,bottom:6,left:5,level:5,element:"water",color:"#006064"},
  {id:48,name:"PuPu",top:3,right:1,bottom:10,left:1,level:5,element:null,color:"#e1f5fe"},
  {id:49,name:"Elastoid",top:6,right:2,bottom:8,left:8,level:5,element:null,color:"#795548"},
  {id:50,name:"GIM47N",top:4,right:7,bottom:5,left:7,level:5,element:null,color:"#9e9e9e"},
  {id:51,name:"Malboro",top:9,right:2,bottom:3,left:8,level:6,element:"poison",color:"#33691e"},
  {id:52,name:"Ruby Dragon",top:7,right:8,bottom:4,left:5,level:6,element:"fire",color:"#c62828"},
  {id:53,name:"Elnoyle",top:5,right:6,bottom:3,left:10,level:6,element:null,color:"#4527a0"},
  {id:54,name:"Tonberry King",top:4,right:6,bottom:4,left:8,level:6,element:null,color:"#37474f"},
  {id:55,name:"Wedge, Biggs",top:6,right:2,bottom:7,left:7,level:6,element:null,color:"#5d4037"},
  {id:56,name:"Fujin, Raijin",top:2,right:1,bottom:6,left:10,level:6,element:null,color:"#4e342e"},
  {id:57,name:"Elvoret",top:5,right:3,bottom:8,left:8,level:6,element:"wind",color:"#1b5e20"},
  {id:58,name:"X-ATM092",top:4,right:9,bottom:4,left:8,level:6,element:null,color:"#455a64"},
  {id:59,name:"Granaldo",top:7,right:5,bottom:2,left:9,level:6,element:null,color:"#6a1e6b"},
  {id:60,name:"Gerogero",top:1,right:3,bottom:8,left:10,level:6,element:"poison",color:"#2e7d32"},
  {id:61,name:"Iguion",top:8,right:2,bottom:2,left:8,level:7,element:null,color:"#4caf50"},
  {id:62,name:"Abadon",top:6,right:5,bottom:8,left:5,level:7,element:"dark",color:"#212121"},
  {id:63,name:"Trauma",top:4,right:6,bottom:8,left:6,level:7,element:null,color:"#880e4f"},
  {id:64,name:"Oilboyle",top:1,right:8,bottom:8,left:4,level:7,element:null,color:"#455a64"},
  {id:65,name:"Shumi Tribe",top:6,right:4,bottom:5,left:9,level:7,element:null,color:"#795548"},
  {id:66,name:"Krysta",top:4,right:8,bottom:4,left:8,level:7,element:"holy",color:"#fff9c4"},
  {id:67,name:"Propagator",top:8,right:8,bottom:4,left:4,level:7,element:null,color:"#b71c1c"},
  {id:68,name:"Jumbo Cactuar",top:8,right:4,bottom:8,left:4,level:7,element:null,color:"#8bc34a"},
  {id:69,name:"Tri-Point",top:8,right:8,bottom:5,left:5,level:7,element:"thunder",color:"#0d47a1"},
  {id:70,name:"Gargantua",top:6,right:8,bottom:5,left:6,level:7,element:null,color:"#4e342e"},
  {id:71,name:"Mobile Type 8",top:8,right:5,bottom:3,left:8,level:8,element:null,color:"#546e7a"},
  {id:72,name:"Sphinxara",top:8,right:2,bottom:8,left:5,level:8,element:null,color:"#f9a825"},
  {id:73,name:"Tiamat",top:8,right:4,bottom:4,left:8,level:8,element:"dark",color:"#4527a0"},
  {id:74,name:"BGH251F2",top:5,right:5,bottom:8,left:8,level:8,element:null,color:"#455a64"},
  {id:75,name:"Red Giant",top:6,right:6,bottom:5,left:9,level:8,element:"fire",color:"#b71c1c"},
  {id:76,name:"Catoblepas",top:1,right:9,bottom:6,left:8,level:8,element:"earth",color:"#4e342e"},
  {id:77,name:"Ultima Weapon",top:7,right:8,bottom:7,left:6,level:8,element:null,color:"#1a237e"},
  {id:78,name:"Chubby Chocobo",top:4,right:8,bottom:4,left:9,level:8,element:null,color:"#f9a825"},
  {id:79,name:"Angelo",top:7,right:8,bottom:4,left:6,level:8,element:null,color:"#8d6e63"},
  {id:80,name:"Gilgamesh",top:3,right:6,bottom:7,left:9,level:8,element:null,color:"#f57f17"},
  {id:81,name:"MiniMog",top:9,right:2,bottom:3,left:7,level:9,element:null,color:"#e91e63"},
  {id:82,name:"Chicobo",top:9,right:3,bottom:2,left:7,level:9,element:null,color:"#fdd835"},
  {id:83,name:"Quezacotl",top:2,right:4,bottom:9,left:9,level:9,element:"thunder",color:"#ffd600"},
  {id:84,name:"Shiva",top:6,right:4,bottom:9,left:7,level:9,element:"ice",color:"#80d8ff"},
  {id:85,name:"Ifrit",top:9,right:8,bottom:5,left:2,level:9,element:"fire",color:"#ff6d00"},
  {id:86,name:"Siren",top:8,right:9,bottom:2,left:8,level:9,element:"dark",color:"#7c4dff"},
  {id:87,name:"Sacred",top:5,right:9,bottom:6,left:9,level:9,element:"earth",color:"#6d4c41"},
  {id:88,name:"Minotaur",top:9,right:9,bottom:5,left:5,level:9,element:"earth",color:"#5d4037"},
  {id:89,name:"Carbuncle",top:8,right:4,bottom:4,left:8,level:9,element:"holy",color:"#e91e63"},
  {id:90,name:"Diablos",top:5,right:3,bottom:8,left:10,level:9,element:"dark",color:"#4a148c"},
  {id:91,name:"Leviathan",top:7,right:7,bottom:9,left:5,level:9,element:"water",color:"#01579b"},
  {id:92,name:"Odin",top:8,right:5,bottom:9,left:5,level:9,element:null,color:"#4e342e"},
  {id:93,name:"Pandemona",top:10,right:7,bottom:1,left:7,level:9,element:"wind",color:"#006064"},
  {id:94,name:"Cerberus",top:7,right:6,bottom:6,left:10,level:9,element:"thunder",color:"#b0bec5"},
  {id:95,name:"Alexander",top:9,right:2,bottom:9,left:2,level:9,element:"holy",color:"#f5f5f5"},
  {id:96,name:"Phoenix",top:7,right:3,bottom:10,left:7,level:9,element:"fire",color:"#ff6f00"},
  {id:97,name:"Bahamut",top:10,right:8,bottom:2,left:6,level:9,element:null,color:"#311b92"},
  {id:98,name:"Doomtrain",top:3,right:10,bottom:1,left:10,level:9,element:"poison",color:"#263238"},
  {id:99,name:"Eden",top:4,right:4,bottom:10,left:10,level:9,element:null,color:"#006064"},
  {id:100,name:"Ward",top:10,right:8,bottom:5,left:5,level:10,element:null,color:"#37474f"},
  {id:101,name:"Kiros",top:6,right:10,bottom:6,left:6,level:10,element:null,color:"#1a237e"},
  {id:102,name:"Laguna",top:2,right:9,bottom:10,left:4,level:10,element:null,color:"#1565c0"},
  {id:103,name:"Selphie",top:10,right:4,bottom:8,left:2,level:10,element:null,color:"#f48fb1"},
  {id:104,name:"Quistis",top:9,right:2,bottom:6,left:9,level:10,element:null,color:"#80cbc4"},
  {id:105,name:"Irvine",top:2,right:10,bottom:6,left:6,level:10,element:null,color:"#ffb74d"},
  {id:106,name:"Zell",top:8,right:6,bottom:5,left:10,level:10,element:null,color:"#ff8a65"},
  {id:107,name:"Rinoa",top:4,right:9,bottom:10,left:4,level:10,element:null,color:"#90caf9"},
  {id:108,name:"Edea",top:10,right:3,bottom:3,left:10,level:10,element:null,color:"#ce93d8"},
  {id:109,name:"Seifer",top:6,right:10,bottom:9,left:4,level:10,element:null,color:"#ef9a9a"},
  {id:110,name:"Squall",top:9,right:10,bottom:1,left:9,level:10,element:null,color:"#90a4ae"},
];

const ELEM={fire:"🔥",ice:"❄️",thunder:"⚡",earth:"🌍",poison:"☠️",wind:"🌀",water:"💧",holy:"✨",dark:"🌑"};
const BOARD_ELEMENTS=["fire","ice","thunder","earth","poison","wind","water","holy","dark"];

// ═══════════════════════════════════════════════════
// EXTENSIONS
// ═══════════════════════════════════════════════════
const EXTENSIONS = [
  {
    id: "all",
    name: "Toutes les extensions",
    short: "TOUT",
    color: "#c8a832",
    icon: "✦",
    cardIds: null, // null = pas de filtre
    description: "Toutes les cartes disponibles.",
    released: true,
  },
  {
    id: "base",
    name: "Jeu de Base",
    short: "BASE",
    color: "#c8a832",
    icon: "🃏",
    cardIds: ALL_CARDS.map(c=>c.id), // cartes 1–110
    description: "Les 110 cartes originales du Triple Triad de Final Fantasy VIII.",
    released: true,
  },
  {
    id: "ext1",
    name: "Extension 1",
    short: "EXT.1",
    color: "#5b8fd4",
    icon: "🔮",
    cardIds: [], // à remplir lors de la sortie
    description: "Prochainement — nouveaux adversaires, nouvelles cartes.",
    released: false,
  },
  {
    id: "ext2",
    name: "Extension 2",
    short: "EXT.2",
    color: "#ce93d8",
    icon: "⚡",
    cardIds: [],
    description: "Prochainement — cartes légendaires et éléments rares.",
    released: false,
  },
];

// ═══════════════════════════════════════════════════
// GAME MODES
// ═══════════════════════════════════════════════════
const GAME_MODES = [
  {
    id:"classic",
    name:"Classique",
    icon:"⚔️",
    color:"#c8a832",
    short:"Le mode de base. Capturez les cartes adverses en comparant les valeurs adjacentes.",
    rules:`<b>Règle de base :</b> Chaque joueur place ses cartes à tour de rôle sur le plateau 3×3. Lorsqu'une carte est posée à côté d'une carte adverse, si la valeur du côté opposé est supérieure, la carte ennemie est capturée et change de camp. Le joueur avec le plus de cartes (main + plateau) à la fin gagne.<br/><br/>Les cartes non obtenues peuvent être remportées en victoire.`,
    noReward:false,
  },
  {
    id:"libre",
    name:"Libre",
    icon:"👁️",
    color:"#4fc3f7",
    short:"Les mains des deux joueurs sont visibles. Aucune récompense en fin de partie.",
    rules:`<b>Règle Libre :</b> Les cartes de l'adversaire sont visibles face visible dès le début. Cela permet d'anticiper et de planifier sa stratégie de façon optimale.<br/><br/><b>⚠ Aucune récompense</b> n'est accordée en mode Libre.`,
    noReward:true,
  },
  {
    id:"sudden_death",
    name:"Mort Subite",
    icon:"💀",
    color:"#ef5350",
    short:"3 manches. Manche gagnée = +2 cartes. Manche perdue = -1 carte. Manche à égalité = manche bonus immédiate.",
    rules:`<b>Règle Mort Subite :</b> Les deux joueurs s'affrontent lors de <b>3 manches consécutives</b>. Chaque manche a ses propres enjeux :<br/><br/><b>✓ Manche gagnée</b> : vous récupérez <b>2 cartes</b> tirées aléatoirement dans la collection de votre adversaire (niveau 2+).<br/><br/><b>✗ Manche perdue</b> : vous perdez <b>1 carte</b> de votre collection (les cartes de niveau 1 sont protégées).<br/><br/><b>— Manche à égalité</b> : une manche supplémentaire est jouée immédiatement pour désigner un vainqueur de cette manche.<br/><br/>Les cartes perdues peuvent être regagnées en battant les bons adversaires.`,
    noReward:false,
    suddenDeath:true,
  },
  {
    id:"elemental",
    name:"Élémentaire",
    icon:"🌟",
    color:"#aed581",
    short:"Des éléments sont placés sur les cases. Une carte sur sa case élément gagne +1 à toutes ses valeurs (affiché en vert).",
    rules:`<b>Règle Élémentaire :</b> Avant la partie, chaque case du plateau reçoit un élément aléatoire. Lorsqu'une carte possédant cet élément est posée sur la case correspondante, toutes ses valeurs sont augmentées de <b>+1</b> pour les captures — la nouvelle valeur s'affiche en vert sur la carte.<br/><br/>Construisez votre deck en tenant compte des éléments pour maximiser vos captures !`,
    noReward:false,
  },
  {
    id:"plus",
    name:"Plus",
    icon:"➕",
    color:"#ce93d8",
    short:"Déclenchez un 'Plus' si deux sommes adjacentes avec une carte adverse sont identiques.",
    rules:`<b>Règle Plus :</b> Lorsque vous posez une carte, calculez la somme de votre valeur + la valeur opposée de chaque voisin. Si <b>deux ou plusieurs sommes sont identiques</b> et qu'au moins une carte adverse est impliquée, toutes les cartes adverses concernées sont capturées simultanément — qu'elles soient plus fortes ou non. Les cartes retournées peuvent enchaîner des captures en combo.<br/><br/>Exemple : Leviathan (gauche:5, haut:7) entre Odin (droite:8) et une carte (bas:8) → sommes 5+8=13 et 7+6=13 → <b>Plus déclenché !</b>`,
    noReward:false,
  },
  {
    id:"same",
    name:"Identique",
    icon:"🔁",
    color:"#ff8a65",
    short:"Si deux valeurs que vous opposez sont identiques aux valeurs adverses correspondantes, les cartes sont capturées.",
    rules:`<b>Règle Identique :</b> Lorsque vous posez une carte, si <b>deux valeurs adjacentes ou plus</b> sont exactement égales aux valeurs qui leur font face sur les cartes voisines, et qu'au moins une carte adverse est impliquée, toutes les cartes adverses concernées sont capturées — même si leurs valeurs sont supérieures. Les cartes retournées peuvent enchaîner des captures en combo.<br/><br/>Exemple : Vous posez une carte avec gauche:7 et droite:4. La carte à gauche a droite:7, la carte à droite a gauche:4 → <b>Identique déclenché !</b>`,
    noReward:false,
  },
  {
    id:"random",
    name:"Aléatoire",
    icon:"🎲",
    color:"#78909c",
    short:"Votre deck est tiré aléatoirement parmi vos cartes. Aucun choix possible.",
    rules:`<b>Règle Aléatoire :</b> Vous ne choisissez pas votre deck. 5 cartes sont tirées aléatoirement parmi toute votre collection et vous sont imposées pour la partie.<br/><br/>La chance est votre seule alliée. Évitez de propager cette règle !`,
    noReward:false,
  },
  {
    id:"multi",
    name:"Multijoueur",
    icon:"🌐",
    color:"#26c6da",
    short:"Jouez contre un autre joueur en réseau local. Chacun joue sur son propre écran.",
    rules:`<b>Mode Multijoueur :</b> Affrontez un autre joueur humain via votre réseau local (Wi-Fi ou câble).<br/><br/><b>Comment jouer :</b> Un joueur héberge la partie (bouton <b>Héberger</b>) et partage l'adresse IP affichée. L'autre joueur rejoint via <b>Rejoindre</b> en saisissant cette adresse.<br/><br/>Chaque joueur joue depuis son propre écran avec son propre deck. Les cartes jouées sont synchronisées en temps réel.<br/><br/><b>⚠</b> Les deux joueurs doivent être sur le même réseau local. Aucune récompense de collection n'est attribuée en mode multijoueur.`,
    noReward:true,
    isMulti:true,
  },
];

// ═══════════════════════════════════════════════════
// OPPONENTS
// ═══════════════════════════════════════════════════
// randomDeck:true → le deck de 5 est tiré aléatoirement parmi les deckIds à chaque duel
const OPPONENTS = [
  {id:1,name:"Aria",title:"La Tisseuse d'Étoiles",desc:"Archiviste céleste aux cartes de bas niveau. Parfaite pour débuter.",difficulty:1,color:"#7ecef4",emoji:"🌟",randomDeck:true,deckIds:[1,3,5,7,9,2,4,6,8,10],reward:[11,12,13,14,15,16,17,18,19,20]},
  {id:2,name:"Corvus",title:"Le Forgeron des Abysses",desc:"Artisan sombre aux cartes intermédiaires. Stratégique et légèrement imprévisible.",difficulty:2,color:"#e57373",emoji:"🔨",randomDeck:true,deckIds:[21,22,23,24,25,36,37,38,39,40],reward:[21,22,23,24,25,36,37,38,39,40]},
  {id:3,name:"Solène",title:"La Gardienne des Marées",desc:"Sirène exilée défensive. Ses cartes élémentaires sont redoutables.",difficulty:2,color:"#4fc3f7",emoji:"🌊",randomDeck:true,deckIds:[31,32,33,34,35,26,27,28,29,30],reward:[31,32,33,34,35,26,27,28,29,30]},
  {id:4,name:"Zéphyr",title:"L'Enfant du Vent Maudit",desc:"Vagabond portant une malédiction ancienne. Rapide, agressif, difficile à lire.",difficulty:3,color:"#aed581",emoji:"💨",randomDeck:true,deckIds:[41,42,43,44,45,46,47,48,49,50],reward:[41,42,43,44,45,46,47,48,49,50]},
  {id:5,name:"Morrigan",title:"La Sorcière de l'Aube Noire",desc:"Gardienne des portes entre les mondes. Ses cartes de haut niveau sont redoutables.",difficulty:4,color:"#ce93d8",emoji:"🔮",randomDeck:true,deckIds:[51,52,53,54,55,56,57,58,59,60],reward:[51,52,53,54,55,56,57,58,59,60]},
  {id:6,name:"Vespera",title:"La Chasseresse Crépusculaire",desc:"Rôdeuse des terres oubliées, elle traque les âmes perdues à la lisière du monde. Chaque partie contre elle est une embuscade.",difficulty:4,color:"#ff8a65",emoji:"🌘",randomDeck:true,deckIds:[61,62,63,64,65,71,72,73,74,75],reward:[61,62,63,64,65,71,72,73,74,75]},
  {id:7,name:"Solarius",title:"Le Gardien des Ruines Célestes",desc:"Ancien colosse gardant les archives d'une civilisation disparue. Implacable, méthodique, sans pitié.",difficulty:4,color:"#b0bec5",emoji:"🏛️",randomDeck:true,deckIds:[66,67,68,69,70,76,77,78,79,80],reward:[66,67,68,69,70,76,77,78,79,80]},
  {id:8,name:"Kronos",title:"Le Dévoreur du Temps",desc:"Entité hors du temps jouant pour l'éternité. Seuls les maîtres peuvent l'affronter.",difficulty:5,color:"#ffcc02",emoji:"⏳",randomDeck:true,deckIds:[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99],reward:[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99]},
  {
    id:9,name:"Némésis",title:"L'Ombre Ultime",
    desc:"La menace finale. Règle TOTALE : aucune récompense en cas de victoire — mais défaite = vous perdez toutes vos cartes de niveau 2+. Un défi pur.",
    difficulty:5,color:"#ef5350",emoji:"💀",
    randomDeck:true,
    deckIds:[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110],
    reward:[],
    totalRule:true,
  },
  {
    id:10,name:"L'Absolu",title:"L'Incarnation du Chaos",
    desc:"Une entité sans origine ni fin. Son deck contient les 110 cartes du monde — chaque partie est unique.",
    difficulty:null,color:"#78909c",emoji:"∞",
    randomDeck:true,
    deckIds:Array.from({length:110},(_,i)=>i+1),
    reward:Array.from({length:91},(_,i)=>i+10),
  },
];

// ═══════════════════════════════════════════════════
// LEVELING SYSTEM
// ═══════════════════════════════════════════════════
const MAX_LEVEL = 50;

// XP requis pour passer au niveau suivant : base 100, progression quadratique
// Niveau 1→2 : 100xp, 2→3 : 150xp, ... formule : Math.floor(100 * level * 1.25)
function xpForLevel(level){
  if(level>=MAX_LEVEL) return Infinity;
  return Math.floor(100 * Math.pow(level, 1.35));
}
// XP total cumulé pour atteindre un niveau donné
function totalXpForLevel(level){
  let total=0;
  for(let i=1;i<level;i++) total+=xpForLevel(i);
  return total;
}

// XP gagné par partie selon difficulté + résultat
function xpGained(difficulty, won, tie){
  const base = difficulty===null ? 80 : difficulty * 20; // L'Absolu = diff nulle → 80 base
  if(tie) return Math.floor(base * 0.5);
  if(won) return base;
  return Math.floor(base * 0.25); // défaite = 25%
}

// Récompenses par niveau — carte ou null
// Cartes spéciales : Quistis(104) lvl10, Selphie(103) lvl20, Zell(106) lvl30, Rinoa(107) lvl40, Squall(110) lvl50
const LEVEL_REWARDS = Array.from({length:MAX_LEVEL},(_,i)=>{
  const lvl=i+1;
  if(lvl===10) return {type:"card",cardId:104};  // Quistis
  if(lvl===20) return {type:"card",cardId:103};  // Selphie
  if(lvl===25) return {type:"card",cardId:105};  // Irvine
  if(lvl===30) return {type:"card",cardId:106};  // Zell
  if(lvl===40) return {type:"card",cardId:107};  // Rinoa
  if(lvl===50) return {type:"card",cardId:110};  // Squall
  // Paliers intermédiaires : cartes aléatoires parmi niveaux cohérents
  if(lvl%5===0) return {type:"card",cardId:null,pool:"milestone"}; // palier sans carte fixe
  return null; // pas de récompense
});

const STARTER_IDS=ALL_CARDS.filter(c=>c.level===1).map(c=>c.id);

const DEFAULT_PROFILE={
  name:"Joueur",
  title:"Novice des Plateaux",
  phrase:"Chaque carte est une histoire.",
  portrait:"🎴",
  frame:"default",
};

const DEFAULT_STATS={
  gamesPlayed:0, wins:0, losses:0, ties:0,
  cardsPlayed:0,
  capturesTotal:0,
  elementalCaptures:0,
  comboCaptures:0,
  modeCount:{},
  modeWins:{},
  oppCount:{},
  favoriteCardId:null,
  cardPlayCount:{},
  nemesisWins:0,
  specialDone:{},
};

function loadSave(){
  try{
    const r=localStorage.getItem("tt3");
    if(r){
      const s=JSON.parse(r);
      return{
        xp:0, playerLevel:1,
        profile:{...DEFAULT_PROFILE},
        stats:{...DEFAULT_STATS},
        unlockedCustom:[],   // tableau de clés de défis déverrouillés
        ...s,
        collection:[...new Set([...STARTER_IDS,...(s.collection||[])])],
        profile:{...DEFAULT_PROFILE,...(s.profile||{})},
        stats:{...DEFAULT_STATS,...(s.stats||{}),
          modeCount:{...DEFAULT_STATS.modeCount,...(s.stats?.modeCount||{})},
          modeWins:{...DEFAULT_STATS.modeWins,...(s.stats?.modeWins||{})},
          oppCount:{...DEFAULT_STATS.oppCount,...(s.stats?.oppCount||{})},
          cardPlayCount:{...DEFAULT_STATS.cardPlayCount,...(s.stats?.cardPlayCount||{})},
          specialDone:{...DEFAULT_STATS.specialDone,...(s.stats?.specialDone||{})},
        },
        unlockedCustom:s.unlockedCustom||[],
      };
    }
  }catch{}
  return{collection:[...STARTER_IDS],deck:[],xp:0,playerLevel:1,profile:{...DEFAULT_PROFILE},stats:{...DEFAULT_STATS},unlockedCustom:[]};
}
function writeSave(s){
  const safe={...s,collection:[...new Set([...STARTER_IDS,...(s.collection||[])])]};
  try{localStorage.setItem("tt3",JSON.stringify(safe));}catch{}
}

// ═══════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=0|Math.random()*(i+1);[b[i],b[j]]=[b[j],b[i]];}return b;}
function byId(id){return ALL_CARDS.find(c=>c.id===id);}

// ═══════════════════════════════════════════════════
// GAME LOGIC — resolve captures with elemental bonus
// ═══════════════════════════════════════════════════
function getEffectiveValues(card, cellElement, modeId) {
  let {top,right,bottom,left} = card;
  if(modeId==="elemental" && cellElement && card.element===cellElement){
    top=Math.min(top+1,10); right=Math.min(right+1,10);
    bottom=Math.min(bottom+1,10); left=Math.min(left+1,10);
  }
  return {top,right,bottom,left};
}

function resolveNormal(board,idx,card,owner,modeId,boardElements){
  const nb=[...board];
  const col=idx%3, caps=[];
  const ev=getEffectiveValues(card,boardElements[idx],modeId);
  const dirs=[{i:idx-3,d:"top",o:"bottom"},{i:idx+3,d:"bottom",o:"top"},{i:col>0?idx-1:-1,d:"left",o:"right"},{i:col<2?idx+1:-1,d:"right",o:"left"}];
  for(const{i,d,o}of dirs){
    if(i<0||i>8||!nb[i])continue;
    const n=nb[i];
    const nev=getEffectiveValues(n.card,boardElements[i],modeId);
    if(n.owner!==owner && ev[d]>nev[o]){nb[i]={...n,owner};caps.push(i);}
  }
  return{nb,caps};
}

// Plus rule: check if 2+ sums are equal, at least one enemy involved
function checkPlus(board,idx,card,owner,modeId,boardElements){
  const col=idx%3;
  const ev=getEffectiveValues(card,boardElements[idx],modeId);
  const dirs=[{i:idx-3,d:"top",o:"bottom"},{i:idx+3,d:"bottom",o:"top"},{i:col>0?idx-1:-1,d:"left",o:"right"},{i:col<2?idx+1:-1,d:"right",o:"left"}];
  const sums={};
  for(const{i,d,o}of dirs){
    if(i<0||i>8||!board[i])continue;
    const nev=getEffectiveValues(board[i].card,boardElements[i],modeId);
    const s=ev[d]+nev[o];
    if(!sums[s])sums[s]=[];
    sums[s].push(i);
  }
  const caps=[];
  for(const s of Object.keys(sums)){
    if(sums[s].length>=2){
      for(const i of sums[s]){
        if(board[i].owner!==owner&&!caps.includes(i))caps.push(i);
      }
    }
  }
  return caps;
}

// Same rule: check if 2+ facing values are identical, at least one enemy
function checkSame(board,idx,card,owner,modeId,boardElements){
  const col=idx%3;
  const ev=getEffectiveValues(card,boardElements[idx],modeId);
  const dirs=[{i:idx-3,d:"top",o:"bottom"},{i:idx+3,d:"bottom",o:"top"},{i:col>0?idx-1:-1,d:"left",o:"right"},{i:col<2?idx+1:-1,d:"right",o:"left"}];
  const matches=[];
  for(const{i,d,o}of dirs){
    if(i<0||i>8||!board[i])continue;
    const nev=getEffectiveValues(board[i].card,boardElements[i],modeId);
    if(ev[d]===nev[o])matches.push(i);
  }
  if(matches.length<2)return[];
  const caps=matches.filter(i=>board[i].owner!==owner);
  return caps.length>0?matches.filter(i=>board[i].owner!==owner):[];
}

// Combo: cascade captures from already-captured cells
function applyCombo(board,capturedIdxs,owner,modeId,boardElements,maxDepth=4){
  let current=[...board];
  let allCaps=[...capturedIdxs];
  let toProcess=[...capturedIdxs];
  for(let depth=0;depth<maxDepth;depth++){
    const newCaps=[];
    for(const idx of toProcess){
      const cell=current[idx];
      if(!cell||cell.owner!==owner)continue;
      const ev=getEffectiveValues(cell.card,boardElements[idx],modeId);
      const col=idx%3;
      const dirs=[{i:idx-3,d:"top",o:"bottom"},{i:idx+3,d:"bottom",o:"top"},{i:col>0?idx-1:-1,d:"left",o:"right"},{i:col<2?idx+1:-1,d:"right",o:"left"}];
      for(const{i,d,o}of dirs){
        if(i<0||i>8||!current[i])continue;
        const n=current[i];
        if(n.owner===owner||allCaps.includes(i))continue;
        const nev=getEffectiveValues(n.card,boardElements[i],modeId);
        if(ev[d]>nev[o]){current[i]={...n,owner};newCaps.push(i);allCaps.push(i);}
      }
    }
    if(newCaps.length===0)break;
    toProcess=newCaps;
  }
  return{nb:current,caps:allCaps};
}

function resolveAll(board,idx,card,owner,rules,boardElements){
  const modeId=rules.id;
  let nb=[...board];
  nb[idx]={card,owner};
  let specialCaps=[];

  // Plus
  if(modeId==="plus"){
    const pc=checkPlus(nb,idx,card,owner,modeId,boardElements);
    for(const i of pc){nb[i]={...nb[i],owner};}
    specialCaps=[...pc];
  }
  // Same
  if(modeId==="same"){
    const sc=checkSame(nb,idx,card,owner,modeId,boardElements);
    for(const i of sc){nb[i]={...nb[i],owner};}
    specialCaps=[...sc];
  }
  // Normal captures
  const{nb:nb2,caps:normalCaps}=resolveNormal(nb,idx,card,owner,modeId,boardElements);
  nb=nb2;
  let allCaps=[...new Set([...specialCaps,...normalCaps])];

  // Combo cascades from special caps
  if((modeId==="plus"||modeId==="same"||modeId==="combo")&&specialCaps.length>0){
    const{nb:nb3,caps:comboCaps}=applyCombo(nb,specialCaps,owner,modeId,boardElements);
    nb=nb3;
    allCaps=[...new Set([...allCaps,...comboCaps])];
  }
  return{nb,caps:allCaps};
}

function scores(board,ph,ah){
  let p=ph.length,a=ah.length;
  for(const c of board){if(!c)continue;if(c.owner==="player")p++;else a++;}
  return{p,a};
}

// ═══════════════════════════════════════════════════
// AI
// ═══════════════════════════════════════════════════
function aiPick(board,aiHand,rules,boardElements){
  let best=-Infinity,bc=null,bi=null;
  for(const card of aiHand){
    for(let i=0;i<9;i++){
      if(board[i])continue;
      const{nb,caps}=resolveAll(board,i,card,"ai",rules,boardElements);
      let sc=caps.length*10+Math.random()*3;
      // penalize exposed sides
      const col=i%3;
      const dirs=[{i2:i-3,d:"top",o:"bottom"},{i2:i+3,d:"bottom",o:"top"},{i2:col>0?i-1:-1,d:"left",o:"right"},{i2:col<2?i+1:-1,d:"right",o:"left"}];
      const ev=getEffectiveValues(card,boardElements[i],rules.id);
      for(const{i2,d,o}of dirs){
        if(i2<0||i2>8||nb[i2])continue;
        if(ev[d]<=4)sc-=2;
      }
      if(sc>best){best=sc;bc=card;bi=i;}
    }
  }
  return{card:bc,cell:bi};
}

// ═══════════════════════════════════════════════════
// STARS
// ═══════════════════════════════════════════════════
const STARS=Array.from({length:55},(_,i)=>({id:i,x:Math.random()*100,y:Math.random()*100,s:Math.random()>.8?2.5:1.5,o:Math.random()*.4+.1,dur:3+Math.random()*5,del:Math.random()*5}));
function StarsBg(){
  return <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0}}>{STARS.map(s=><div key={s.id} style={{position:"absolute",left:`${s.x}%`,top:`${s.y}%`,width:s.s,height:s.s,borderRadius:"50%",background:"#e8d48b",opacity:s.o,animation:`sf ${s.dur}s ease-in-out ${s.del}s infinite`}}/>)}</div>;
}

// ═══════════════════════════════════════════════════
// CARD COMPONENT
// ═══════════════════════════════════════════════════
function Card({card,owner,small,selected,faceDown,captured,dim,onClick,effectiveValues,specialHighlight}){
  const isP=owner==="player";
  const bc=isP?"#c8a832":"#5b8fd4";
  const w=small?72:98,h=small?92:124;
  // effectiveValues: {top,right,bottom,left} with potential +1 boosts
  const ev=effectiveValues||{top:card.top,right:card.right,bottom:card.bottom,left:card.left};
  const boosted={top:ev.top>card.top,right:ev.right>card.right,bottom:ev.bottom>card.bottom,left:ev.left>card.left};
  const anyBoost=boosted.top||boosted.right||boosted.bottom||boosted.left;
  const green=anyBoost||specialHighlight;
  return(
    <div onClick={onClick} style={{
      width:w,height:h,flexShrink:0,
      border:`2px solid ${selected?"#ffee00":captured?"#ff3333":green?"#4cff82":bc}`,
      borderRadius:7,
      background:faceDown?"linear-gradient(145deg,#0a0a0a,#181818)":isP?"linear-gradient(145deg,#1a120a,#2d1f0e 55%,#1a120a)":"linear-gradient(145deg,#0a0f1a,#0e1f2d 55%,#0a0f1a)",
      cursor:onClick?"pointer":"default",
      position:"relative",overflow:"hidden",
      boxShadow:selected?"0 0 18px #ffee00,0 0 6px #ffee00":captured?"0 0 18px #ff3333":green?"0 0 16px #4cff8266,0 0 6px #4cff8244":`0 0 8px ${bc}44`,
      transform:selected?"scale(1.1)":"scale(1)",
      transition:"transform .15s,box-shadow .15s,border-color .15s",
      opacity:dim?0.3:1,
      animation:captured?"capFlash .55s ease":"none",
    }}>
      {!faceDown&&<div style={{position:"absolute",top:0,left:0,right:0,height:3,background:bc,boxShadow:`0 0 6px ${bc}`,zIndex:2}}/>}
      {!faceDown&&<div style={{position:"absolute",top:0,bottom:0,left:0,width:2,background:bc+"99",zIndex:2}}/>}
      {green&&!faceDown&&<div style={{position:"absolute",inset:0,background:"rgba(76,255,130,.06)",zIndex:1,pointerEvents:"none"}}/>}
      {faceDown?(
        <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:small?26:34,opacity:.2}}>🃏</div>
      ):(
        <>
          {/* Values: show effective value, green if boosted, with +1 badge */}
          {["top","bottom","left","right"].map(pos=>{
            const eff=ev[pos], boost=boosted[pos];
            const dispVal=eff===10?"A":eff;
            return(
              <span key={pos} style={vStyle(small,pos,boost?"#4cff82":"#e8d48b",boost?"0 0 12px #4cff82,0 0 4px #4cff82":"0 0 8px #e8d48b")}>
                {boost&&!small?(
                  <span style={{position:"relative",display:"inline-block"}}>
                    {dispVal}
                    <span style={{position:"absolute",top:-8,right:-11,fontSize:7,color:"#4cff82",fontWeight:900,textShadow:"0 0 6px #4cff82",letterSpacing:0,lineHeight:1}}>+1</span>
                  </span>
                ):dispVal}
              </span>
            );
          })}
          {/* Art circle */}
          <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-55%)",width:small?38:52,height:small?48:64,borderRadius:5,background:`${card.color}2a`,border:`1px solid ${card.color}55`,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{width:small?26:36,height:small?26:36,borderRadius:"50%",background:`radial-gradient(circle at 35% 35%,${card.color}ee,${card.color}44)`,boxShadow:`0 0 10px ${card.color}88`}}/>
          </div>
          {/* Element icon — bottom-left */}
          {card.element&&(
            <div style={{position:"absolute",bottom:small?16:20,left:small?3:4,fontSize:small?15:19,lineHeight:1,zIndex:4,filter:"drop-shadow(0 1px 4px rgba(0,0,0,.95)) drop-shadow(0 0 6px rgba(0,0,0,.8))"}}>
              {ELEM[card.element]}
            </div>
          )}
          {/* Card name */}
          <div style={{position:"absolute",bottom:small?4:5,left:0,right:0,textAlign:"center",fontSize:small?6:7,color:"#d4b870",fontFamily:"'Cinzel',serif",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",padding:"0 5px"}}>{card.name}</div>
          {/* Level indicator */}
          <div style={{position:"absolute",top:5,right:4,display:"flex",flexDirection:"column",gap:2}}>
            {card.level>=5?(
              <div style={{
                width:small?14:18,height:small?14:18,borderRadius:"50%",
                background:card.level>=10?"#ffffff":card.level>=7?"#ff6b6b":"#ffd700",
                boxShadow:card.level>=10?"0 0 6px #ffffffcc,0 0 3px #ffe":card.level>=7?"0 0 5px #ff6b6baa,0 0 2px #ff6b6b":"0 0 5px #ffd700aa,0 0 2px #ffd700",
                display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:small?7:9,fontWeight:900,
                color:card.level>=10?"#222":card.level>=7?"#2a0000":"#2a1a00",
                fontFamily:"'Cinzel',serif",lineHeight:1,
              }}>{card.level}</div>
            ):(
              Array(card.level).fill(0).map((_,i)=>(
                <div key={i} style={{width:small?5:7,height:small?5:7,borderRadius:"50%",background:"#bbb",boxShadow:"0 0 3px #bbb8",opacity:1}}/>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
function vStyle(small,pos,color="#e8d48b",shadow="0 0 8px #e8d48b"){
  const base={position:"absolute",fontFamily:"'Cinzel',serif",fontWeight:"bold",fontSize:small?13:17,color,textShadow:shadow,zIndex:3,transition:"color .2s,text-shadow .2s"};
  if(pos==="top")return{...base,top:3,left:0,right:0,textAlign:"center"};
  if(pos==="bottom")return{...base,bottom:small?18:22,left:0,right:0,textAlign:"center"};
  if(pos==="left")return{...base,top:"50%",left:3,transform:"translateY(-50%)"};
  return{...base,top:"50%",right:3,transform:"translateY(-50%)"};
}

// ═══════════════════════════════════════════════════
// BOARD CELL — shows element overlay
// ═══════════════════════════════════════════════════
function Cell({card,owner,onClick,canPlace,captureAnim,cellElement,modeId,idx,specialCells}){
  const elemColor={fire:"#ff6d0033",ice:"#80d8ff33",thunder:"#ffd60033",earth:"#8d6e6333",poison:"#6a1e6b33",wind:"#aed58133",water:"#01579b33",holy:"#fff9c433",dark:"#21212133"};
  const elemBonus=!!(cellElement&&card&&card.element===cellElement&&modeId==="elemental");
  const special=!!(specialCells&&specialCells.includes(idx));
  // Compute effective values for display
  let effectiveValues=undefined;
  if(elemBonus&&card){
    effectiveValues={
      top:Math.min(card.top+1,10),right:Math.min(card.right+1,10),
      bottom:Math.min(card.bottom+1,10),left:Math.min(card.left+1,10),
    };
  }
  return(
    <div onClick={onClick} style={{
      width:108,height:136,
      background:canPlace?"rgba(200,168,50,.09)":cellElement?elemColor[cellElement]||"rgba(7,11,20,.8)":"rgba(7,11,20,.8)",
      border:`1px solid ${canPlace?"#c8a832":cellElement?"#ffffff22":"#2a3858"}`,
      borderRadius:9,
      display:"flex",alignItems:"center",justifyContent:"center",
      cursor:canPlace&&!card?"pointer":"default",
      transition:"background .2s,border .2s",
      boxShadow:canPlace?"0 0 12px #c8a83228 inset":"none",
      position:"relative",
    }}>
      {cellElement&&!card&&(
        <div style={{position:"absolute",top:4,left:0,right:0,textAlign:"center",fontSize:18,opacity:.55}}>{ELEM[cellElement]}</div>
      )}
      {cellElement&&card&&(
        <div style={{position:"absolute",top:2,left:0,right:0,textAlign:"center",fontSize:10,opacity:.35,zIndex:5}}>{ELEM[cellElement]}</div>
      )}
      {card?<Card card={card} owner={owner} captured={captureAnim} effectiveValues={effectiveValues} specialHighlight={special}/>
        :canPlace&&<div style={{width:30,height:30,borderRadius:"50%",border:"2px dashed #c8a83255",animation:"pulse 1.2s infinite"}}/>}
    </div>
  );
}

// ═══════════════════════════════════════════════════
// BUTTONS / NAV
// ═══════════════════════════════════════════════════
function Btn({children,onClick,ghost,danger}){
  const [h,setH]=useState(false);
  return <button onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} onClick={onClick} style={{
    padding:ghost?"10px 24px":"13px 40px",
    background:danger?(h?"rgba(80,10,10,.9)":"rgba(50,5,5,.8)"):ghost?(h?"rgba(30,42,65,.6)":"rgba(10,15,25,.5)"):(h?"linear-gradient(135deg,#2d1f00,#4a3200,#2d1f00)":"linear-gradient(135deg,#1a1200,#2d1f00,#1a1200)"),
    border:danger?"1px solid #ef5350":ghost?"1px solid #2a3550":"2px solid #c8a832",borderRadius:5,
    color:danger?(h?"#ff8a80":"#ef5350"):ghost?(h?"#8a9ab8":"#556070"):"#e8d48b",
    fontSize:ghost||danger?11:13,fontFamily:"'Cinzel',serif",letterSpacing:ghost||danger?2:3,
    cursor:"pointer",transition:"all .2s",
    boxShadow:(!ghost&&!danger&&h)?"0 0 28px #c8a83280":(!ghost&&danger&&h)?"0 0 20px #ef535044":"none",
  }}>{children}</button>;
}
function Diff({n}){
  if(!n) return <div style={{fontSize:10,color:"#78909c",letterSpacing:2,fontFamily:"'Cinzel',serif",fontWeight:700}}>???</div>;
  return <div style={{display:"flex",gap:3}}>{[1,2,3,4,5].map(i=><span key={i} style={{fontSize:10,opacity:i<=n?1:.18,color:n>=4?"#ff6b6b":n>=3?"#ffd700":"#c8a832"}}>★</span>)}</div>;
}
function Nav({setPage}){
  return(
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,display:"flex",alignItems:"center",gap:0,padding:"9px clamp(8px,3vw,18px)",background:"rgba(4,7,14,.96)",borderBottom:"1px solid #141e33",backdropFilter:"blur(8px)",overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
      {[["menu","✦ Menu"],["modeselect","⚔ Jouer"],["deckbuilder","🃏 Deck"],["collection","📖 Collection"],["histoire","📜 Histoire"],["defis","🏅 Défis"]].map(([p,l])=>(
        <button key={p} onClick={()=>setPage(p)} style={{background:"none",border:"none",color:"#7a8898",fontFamily:"'Cinzel',serif",fontSize:"clamp(9px,1.8vw,11px)",letterSpacing:1,cursor:"pointer",padding:"4px clamp(6px,1.5vw,10px)",transition:"color .2s",whiteSpace:"nowrap",flexShrink:0}}
          onMouseEnter={e=>e.target.style.color="#c8a832"} onMouseLeave={e=>e.target.style.color="#7a8898"}>{l}</button>
      ))}
      <div style={{flex:1,minWidth:8}}/>
      <button onClick={()=>setPage("profil")} style={{background:"none",border:"none",color:"#7a8898",fontFamily:"'Cinzel',serif",fontSize:"clamp(9px,1.8vw,11px)",letterSpacing:1,cursor:"pointer",padding:"4px clamp(6px,1.5vw,10px)",transition:"color .2s",whiteSpace:"nowrap",flexShrink:0}}
        onMouseEnter={e=>e.target.style.color="#c8a832"} onMouseLeave={e=>e.target.style.color="#7a8898"}>👤 Profil</button>
    </nav>
  );
}

// ═══════════════════════════════════════════════════
// APP
// ═══════════════════════════════════════════════════
export default function App(){
  const [save,setSave]=useState(loadSave);
  const saveRef=useRef(save);
  useEffect(()=>{saveRef.current=save;},[save]);
  const [page,setPage]=useState("menu");
  const [opponent,setOpponent]=useState(null);
  const [rules,setRules]=useState(null);
  const [gs,setGs]=useState(null);
  const [capAnims,setCapAnims]=useState([]);
  const [result,setResult]=useState(null);
  const [notif,setNotif]=useState(null);
  const [boardElems,setBoardElems]=useState(Array(9).fill(null));
  const [sdState,setSdState]=useState(null);
  const sdStateRef=useRef(null);
  const setSdStateSynced=(val)=>{sdStateRef.current=val;setSdState(val);};
  // Coin flip state: {opp, rules, pendingFirst: null|"player"|"ai"}
  const [coinCtx,setCoinCtx]=useState(null);


  useEffect(()=>writeSave(save),[save]);
  const notify=(msg,color="#c8a832")=>{setNotif({msg,color});setTimeout(()=>setNotif(null),3200);};

  // Notify when a new Histoire chapter unlocks
  const prevCollLen=useRef(save.collection.length);
  useEffect(()=>{
    const cur=save.collection.length;
    const prev=prevCollLen.current;
    if(cur>prev){
      // Find chapters that just became unlocked
      const newlyUnlocked=LORE_CHAPTERS.filter(ch=>ch.unlock>0&&ch.unlock<=cur&&ch.unlock>prev);
      if(newlyUnlocked.length>0){
        const ch=newlyUnlocked[newlyUnlocked.length-1];
        setTimeout(()=>notify(`📜 Histoire débloquée : "${ch.title}"`,ch.color),600);
      }
    }
    prevCollLen.current=cur;
  },[save.collection.length]);;

  // Called after coin flip resolves: launchGame with firstTurn="player"|"ai"
  const launchGame=(opp,selectedRules,firstTurn,sdStateInit)=>{
    if(save.deck.length<5){notify("Configurez un deck de 5 cartes !","#ff4444");return;}
    setOpponent(opp);
    setRules(selectedRules);
    const aiDeck=sdStateInit?.aiDeck||shuffle(opp.deckIds.map(byId).filter(Boolean)).slice(0,5);
    let phDeck;
    if(selectedRules.id==="random"){
      phDeck=shuffle(save.collection.map(byId).filter(Boolean)).slice(0,5);
    } else {
      phDeck=save.deck.map(byId).filter(Boolean).slice(0,5);
    }
    const elems=selectedRules.id==="elemental"
      ?Array(9).fill(null).map(()=>Math.random()<.7?BOARD_ELEMENTS[0|Math.random()*BOARD_ELEMENTS.length]:null)
      :Array(9).fill(null);
    setBoardElems(elems);
    if(selectedRules.id==="sudden_death"){
      const newSd=sdStateInit||{manche:1,aiDeck,pCum:0,aCum:0};
      setSdStateSynced({...newSd,aiDeck});
    } else {
      setSdStateSynced(null);
    }
    const mancheMsg=selectedRules.id==="sudden_death"
      ?`Manche ${sdStateInit?.manche||1}/3 — ${firstTurn==="player"?"Votre tour":"L'adversaire commence"}`
      :(firstTurn==="player"?"Sélectionnez une carte !":"L'adversaire ouvre la partie…");
    setGs({board:Array(9).fill(null),ph:phDeck,ah:aiDeck,turn:firstTurn,sel:null,msg:mancheMsg,aiThink:firstTurn==="ai",over:false,startTime:Date.now()});
    setCapAnims([]);
    setPage("game");
    if(firstTurn==="ai"){
      setTimeout(()=>doAiTurnRef.current&&doAiTurnRef.current(Array(9).fill(null),phDeck,aiDeck),1400);
    }
  };

  // startGame: go to coin flip first (unless SD manche continuation)
  const startGame=(opp,selectedRules,sdStateInit)=>{
    if(save.deck.length<5){notify("Configurez un deck de 5 cartes !","#ff4444");return;}
    if(selectedRules.isMulti){setPage("multi");return;}
    // SD continuation — no flip
    if(sdStateInit){launchGame(opp,selectedRules,"player",sdStateInit);return;}
    setCoinCtx({opp,rules:selectedRules});
    setPage("coinflip");
  };

  // ref so aiTurn callback can always call latest version
  const doAiTurnRef=useRef(null);

  const endGameRef=useRef(null);
  const placeCard=useCallback((idx)=>{
    if(!gs||gs.turn!=="player"||gs.aiThink||gs.over||!gs.sel||gs.board[idx])return;
    const{nb,caps}=resolveAll(gs.board,idx,gs.sel,"player",rules,boardElems);
    const newPh=gs.ph.filter(c=>c.id!==gs.sel.id);
    setCapAnims(caps);setTimeout(()=>setCapAnims([]),800);
    const filled=nb.filter(Boolean).length;
    // Track elemental captures
    const cardHasElemBoost=rules?.id==="elemental"&&boardElems[idx]&&gs.sel.element===boardElems[idx];
    const newElemCaps=(gs.elemCaptures||0)+(cardHasElemBoost&&caps.length>0?caps.length:0);
    // Track combo captures (Plus/Identique)
    const isCombo=rules?.id==="plus"||rules?.id==="same";
    const newComboCaps=(gs.comboCaptures||0)+(isCombo&&caps.length>=2?caps.length:0);
    // Track défis spéciaux per-placement
    let newSpecial={...(gs.specialFlags||{})};
    // sp_solene_elem : capturer une carte de Solène grâce à un boost élémentaire
    if(cardHasElemBoost && caps.length>0 && opponent?.id===3)
      newSpecial.sp_solene_elem=true;
    // sp_morrigan_plus2 : capturer 2+ cartes avec une seule carte contre Morrigan en mode Plus
    if(rules?.id==="plus" && caps.length>=2 && opponent?.id===5)
      newSpecial.sp_morrigan_plus2=true;
    // sp_ombre : capturer 3+ cartes en une pose via combo (Identique ou Plus)
    if((rules?.id==="same"||rules?.id==="plus") && caps.length>=3)
      newSpecial.sp_ombre=true;
    let msg="Carte placée.";
    if(caps.length){
      const special=(rules.id==="plus"||rules.id==="same")?" — combo !":"";
      msg=`Vous capturez ${caps.length} carte${caps.length>1?"s":""}${special}`;
    }
    if(filled===9){
      setGs(g=>({...g,board:nb,ph:newPh,sel:null,msg,aiThink:false,over:true,elemCaptures:newElemCaps,comboCaptures:newComboCaps,specialFlags:newSpecial}));
      setTimeout(()=>endGameRef.current&&endGameRef.current(nb,newPh,gs.ah,rules,opponent),600);
      return;
    }
    setGs(g=>({...g,board:nb,ph:newPh,sel:null,msg,turn:"ai",aiThink:true,elemCaptures:newElemCaps,comboCaptures:newComboCaps,specialFlags:newSpecial}));
    setTimeout(()=>doAiTurnRef.current&&doAiTurnRef.current(nb,newPh,gs.ah),1400);
  },[gs,rules,boardElems,opponent]);

  const doAiTurn=(board,ph,ah)=>{
    const{card,cell}=aiPick(board,ah,rules,boardElems);
    if(!card||cell===null)return;
    const{nb,caps}=resolveAll(board,cell,card,"ai",rules,boardElems);
    const newAh=ah.filter(c=>c.id!==card.id);
    setCapAnims(caps);setTimeout(()=>setCapAnims([]),800);
    const msg=caps.length?`L'adversaire capture ${caps.length} carte${caps.length>1?"s":""} !`:"L'adversaire joue.";
    const filled=nb.filter(Boolean).length;
    if(filled===9){
      setGs(g=>({...g,board:nb,ah:newAh,msg,aiThink:false,over:true}));
      setTimeout(()=>endGameRef.current&&endGameRef.current(nb,ph,newAh,rules,opponent),600);
      return;
    }
    setGs(g=>({...g,board:nb,ah:newAh,msg,aiThink:false,turn:"player"}));
    setTimeout(()=>setGs(g=>({...g,msg:"À vous de jouer !"})),900);
  };
  useEffect(()=>{doAiTurnRef.current=doAiTurn;});

  const endGame=(board,ph,ah,activeRules,opp)=>{
    const{p,a}=scores(board,ph,ah);
    const tie=p===a;
    const won=p>a;
    const currentSave=saveRef.current;

    // ─── STATS TRACKING UNIVERSEL ───
    // Appelé dans TOUS les chemins (sudden_death, noReward, totalRule, normal)
    const trackStats=(opts={})=>{
      setSave(s=>{
        const st={...s.stats};
        // Parties + résultats
        if(!opts.skipGameCount){
          st.gamesPlayed=(st.gamesPlayed||0)+1;
          if(won) st.wins=(st.wins||0)+1;
          else if(tie) st.ties=(st.ties||0)+1;
          else st.losses=(st.losses||0)+1;
          st.cardsPlayed=(st.cardsPlayed||0)+5;
        }
        // Mode count + wins
        st.modeCount={...st.modeCount};
        st.modeCount[activeRules.id]=(st.modeCount[activeRules.id]||0)+1;
        if(won){ st.modeWins={...st.modeWins}; st.modeWins[activeRules.id]=(st.modeWins[activeRules.id]||0)+1; }
        // Captures
        if(!opts.skipCaptures){
          const finalPlayerCaps=board.filter(c=>c&&c.owner==="player").length;
          const capsThisGame=Math.max(0,finalPlayerCaps-(ph.length));
          st.capturesTotal=(st.capturesTotal||0)+capsThisGame;
          st.elementalCaptures=(st.elementalCaptures||0)+(gs?.elemCaptures||0);
          st.comboCaptures=(st.comboCaptures||0)+(gs?.comboCaptures||0);
        }
        // Opp count
        if(opp){
          st.oppCount={...st.oppCount};
          const prev=st.oppCount[opp.id]||{played:0,won:0,lost:0,tied:0};
          st.oppCount[opp.id]={
            played:prev.played+1,
            won:prev.won+(won?1:0),
            lost:prev.lost+(!won&&!tie?1:0),
            tied:prev.tied+(tie?1:0),
          };
          if(opp.id===9&&won) st.nemesisWins=(st.nemesisWins||0)+1;
        }
        // Card play count
        const deckUsed=s.deck||[];
        st.cardPlayCount={...st.cardPlayCount};
        for(const id of deckUsed) st.cardPlayCount[id]=(st.cardPlayCount[id]||0)+1;
        const cpc=st.cardPlayCount;
        st.favoriteCardId=Object.keys(cpc).length?parseInt(Object.keys(cpc).reduce((a,b)=>cpc[a]>cpc[b]?a:b)):null;
        // currentStreak (victoires consécutives)
        if(won) st.currentStreak=(st.currentStreak||0)+1;
        else if(!tie) st.currentStreak=0;
        // ─── DÉFIS SPÉCIAUX ───
        st.specialDone={...st.specialDone};
        const playedCards=[...board.filter(c=>c&&c.owner==="player").map(c=>c.card),...ph];
        if(won && opp?.id===1){
          if(playedCards.every(c=>c.level===10)) st.specialDone.sp_aria_lv10=true;
        }
        if(won && opp?.id===10 && activeRules.id==="random") st.specialDone.sp_absolu_random=true;
        if(won && opp?.id===9){
          if(playedCards.length>0&&playedCards.every(c=>c.level===1)) st.specialDone.sp_nemesis_lv1=true;
        }
        if(won && opp?.id===8){
          const elapsed=(Date.now()-(gs?.startTime||Date.now()))/1000/60;
          if(elapsed<=5) st.specialDone.sp_kronos_5min=true;
        }
        if(opp?.id===7 && activeRules.id==="same"){
          const capsThisGame2=Math.max(0,board.filter(c=>c&&c.owner==="player").length-(ph.length));
          if(capsThisGame2>=2) st.specialDone.sp_solarius_same2=true;
        }
        if(won && opp?.id===4){
          if(s.deck.map(byId).filter(Boolean).every(c=>c.level===5)) st.specialDone.sp_zephyr_lv5=true;
        }
        // sp_vespera_sd : gagner la manche 3 de Mort Subite contre Vespera
        if(won && opp?.id===6 && activeRules.id==="sudden_death"){
          const cur=sdStateRef.current;
          if(cur?.manche===3) st.specialDone.sp_vespera_sd=true;
        }
        if(gs?.specialFlags?.sp_solene_elem) st.specialDone.sp_solene_elem=true;
        if(gs?.specialFlags?.sp_morrigan_plus2) st.specialDone.sp_morrigan_plus2=true;
        if(gs?.specialFlags?.sp_ombre) st.specialDone.sp_ombre=true;
        if(won){
          const playerPower=board.filter(c=>c&&c.owner==="player").reduce((sum,c)=>sum+c.card.top+c.card.right+c.card.bottom+c.card.left,0);
          const aiPower=board.filter(c=>c&&c.owner==="ai").reduce((sum,c)=>sum+c.card.top+c.card.right+c.card.bottom+c.card.left,0);
          if(playerPower>aiPower) st.specialDone.sp_celeste=true;
        }
        const allBeaten=[1,2,3,4,5,6,7,8,9,10].every(id=>(st.oppCount?.[id]?.won||0)>=1);
        if(allBeaten) st.specialDone.sp_inegalable=true;
        return{...s,stats:st};
      });
    };

    // ─── MORT SUBITE: per-manche rewards ───
    if(activeRules.id==="sudden_death"){
      const cur=sdStateRef.current||{manche:1,aiDeck:[],pCum:0,aCum:0};
      const mancheWon=won, mancheTie=tie;
      const newPCum=(cur.pCum||0)+p, newACum=(cur.aCum||0)+a;

      // Stats trackées à chaque manche
      trackStats({skipCaptures:false});

      let sdGained=[], sdLost=null;
      if(mancheWon){
        const oppPool=opp.deckIds.map(byId).filter(c=>c&&c.level>1&&!currentSave.collection.includes(c.id));
        sdGained=shuffle(oppPool).slice(0,2);
        if(sdGained.length){
          setSave(s=>({...s,collection:[...new Set([...s.collection,...sdGained.map(c=>c.id)])]}));
        }
      } else if(!mancheTie){
        const losable=currentSave.collection.filter(id=>{const c=byId(id);return c&&c.level>1;});
        if(losable.length){
          const lostId=losable[0|Math.random()*losable.length];
          sdLost=byId(lostId);
          setSave(s=>({...s,collection:s.collection.filter(id=>id!==lostId),deck:s.deck.filter(id=>id!==lostId)}));
        }
      }

      if(mancheTie){
        setTimeout(()=>{
          const phDeck=saveRef.current.deck.map(byId).filter(Boolean).slice(0,5);
          setGs({board:Array(9).fill(null),ph:phDeck,ah:cur.aiDeck,turn:"player",sel:null,
            msg:`Manche ${cur.manche}/3 — ÉGALITÉ ! Revanche immédiate`,aiThink:false,over:false});
          setCapAnims([]);setPage("game");
        },1900);
        setResult({sdInterlude:true,manche:cur.manche,p,a,pCum:cur.pCum||0,aCum:cur.aCum||0,mancheTie:true,isLast:false});
        setPage("result");return;
      }

      if(cur.manche<3){
        const nextManche=cur.manche+1;
        const nextSd={manche:nextManche,aiDeck:cur.aiDeck,pCum:newPCum,aCum:newACum};
        setSdStateSynced(nextSd);
        setTimeout(()=>{
          const phDeck=saveRef.current.deck.map(byId).filter(Boolean).slice(0,5);
          setGs({board:Array(9).fill(null),ph:phDeck,ah:cur.aiDeck,turn:"player",sel:null,
            msg:`Manche ${nextManche}/3 — Sélectionnez une carte !`,aiThink:false,over:false});
          setCapAnims([]);setPage("game");
        },2400);
        setResult({sdInterlude:true,manche:cur.manche,p,a,pCum:newPCum,aCum:newACum,mancheWon,sdGained,sdLost,isLast:false});
        setPage("result");return;
      }

      setResult({sdInterlude:true,manche:3,p,a,pCum:newPCum,aCum:newACum,mancheWon,sdGained,sdLost,isLast:true});
      setPage("result");return;
    }

    if(activeRules.noReward){
      trackStats();
      setResult({won,tie,p,a,newCard:null,noReward:true,opp});setPage("result");return;
    }

    // Total rule (Némésis)
    if(opp.totalRule){
      trackStats();
      if(won){
        const gainIds=(opp.reward||[]).filter(id=>!currentSave.collection.includes(id));
        const gained=gainIds.map(byId).filter(Boolean);
        if(gainIds.length) setSave(s=>({...s,collection:[...new Set([...s.collection,...gainIds])]}));
        setResult({won,tie,p,a,newCard:null,totalWin:gained,opp});
      } else if(!tie){
        const lostIds=currentSave.deck.filter(id=>{const c=byId(id);return c&&c.level>1;});
        const lostCards=lostIds.map(byId).filter(Boolean);
        setSave(s=>({...s,collection:s.collection.filter(id=>!lostIds.includes(id)),deck:s.deck.filter(id=>!lostIds.includes(id))}));
        setResult({won,tie,p,a,newCard:null,totalLoss:lostCards,opp});
      } else {
        setResult({won,tie,p,a,newCard:null,opp});
      }
      setPage("result");return;
    }

    // Normal reward
    let newCard=null;
    if(won&&opp){
      const unowned=opp.reward.filter(id=>!currentSave.collection.includes(id));
      if(unowned.length){
        const pick=unowned[0|Math.random()*unowned.length];
        newCard=byId(pick);
        setSave(s=>({...s,collection:[...s.collection,pick]}));
      }
    }

    trackStats();


    // ─── XP + LEVEL UP ───
    const earned=xpGained(opp?.difficulty??null,won,tie);
    let levelUps=[];
    setSave(s=>{
      if(s.playerLevel>=MAX_LEVEL) return{...s,xp:s.xp};
      let newXp=(s.xp||0)+earned;
      let newLevel=s.playerLevel||1;
      const levelsGained=[];
      while(newLevel<MAX_LEVEL && newXp>=xpForLevel(newLevel)){
        newXp-=xpForLevel(newLevel);
        newLevel++;
        levelsGained.push(newLevel);
      }
      levelUps=levelsGained;
      // Apply level reward cards
      let newCollection=[...s.collection];
      for(const lv of levelsGained){
        const rw=LEVEL_REWARDS[lv-1];
        if(rw?.type==="card"&&rw.cardId&&!newCollection.includes(rw.cardId)){
          newCollection.push(rw.cardId);
        }
      }
      return{...s,xp:newXp,playerLevel:newLevel,collection:newCollection};
    });
    // Notify level ups after state settles
    setTimeout(()=>{
      for(const lv of levelUps){
        const rw=LEVEL_REWARDS[lv-1];
        const cardName=rw?.type==="card"&&rw.cardId?` — carte obtenue : ${byId(rw.cardId)?.name||""}` :"";
        setTimeout(()=>notify(`⬆ NIVEAU ${lv} atteint !${cardName}`,"#4cff82"),200);
      }
    },800);

    setResult({won,tie,p,a,newCard,opp,xpEarned:earned,levelUps});setPage("result");
  };
  useEffect(()=>{endGameRef.current=endGame;});

  return(
    <div style={{minHeight:"100vh",background:"radial-gradient(ellipse at 20% 20%,#0d1525,#050810 60%,#090410)",fontFamily:"'Cinzel',serif",color:"#e8d48b",overflowX:"hidden",position:"relative"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Crimson+Text:ital,wght@0,400;1,400&display=swap');
        @keyframes sf{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes pulse{0%,100%{opacity:.35;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}
        @keyframes glow{0%,100%{text-shadow:0 0 10px #c8a832,0 0 22px #c8a83255}50%{text-shadow:0 0 28px #c8a832,0 0 55px #c8a83299}}
        @keyframes fi{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes capFlash{0%{filter:brightness(1)}25%{filter:brightness(3.5) saturate(2.5) hue-rotate(30deg)}65%{filter:brightness(1.4) saturate(1.4)}100%{filter:brightness(1)}}
        @keyframes revCard{from{transform:rotateY(90deg) scale(.8);opacity:0}to{transform:rotateY(0deg) scale(1);opacity:1}}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        @keyframes notif{from{opacity:0;transform:translateX(50px)}to{opacity:1;transform:translateX(0)}}
        @keyframes modalBg{from{opacity:0}to{opacity:1}}
        @keyframes modalIn{from{opacity:0;transform:scale(.72) translateY(28px)}to{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes coinSpin{0%{transform:rotateY(0deg)}100%{transform:rotateY(1800deg)}}
        @keyframes coinLand{0%{transform:rotateY(1800deg) scale(1.2)}100%{transform:rotateY(1800deg) scale(1)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes scalePop{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:scale(1)}}
        @keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
        *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
        html{font-size:16px}
        body{overflow-x:hidden}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#050810}::-webkit-scrollbar-thumb{background:#2e3a58;border-radius:4px}
        /* ── RESPONSIVE BOARD ── */
        .tt-board{display:grid;grid-template-columns:repeat(3,108px);gap:5px}
        .tt-cell{width:108px;height:136px}
        .tt-card{width:98px;height:124px}
        .tt-card-sm{width:72px;height:92px}
        .tt-hand{display:flex;gap:6px}
        @media(max-width:600px){
          .tt-board{grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;width:100%}
          .tt-cell{width:auto!important;height:auto!important;aspect-ratio:108/136}
          .tt-card{width:100%!important;height:100%!important}
          .tt-card-sm{width:clamp(52px,14vw,72px)!important;height:clamp(66px,18vw,92px)!important}
          .tt-hand{gap:3px;justify-content:center}
        }
        @media(max-width:400px){
          .tt-card-sm{width:clamp(44px,11vw,56px)!important;height:clamp(56px,14vw,72px)!important}
        }
      `}</style>
      <StarsBg/>
      {page!=="menu"&&<Nav setPage={setPage}/>}
      {page!=="menu"&&(()=>{
        const lv=save.playerLevel||1;
        const xp=save.xp||0;
        const needed=xpForLevel(lv);
        const pct=lv>=MAX_LEVEL?100:Math.round(xp/needed*100);
        const color=lv>=45?"#ffffff":lv>=35?"#ef5350":lv>=25?"#ff8a65":lv>=15?"#ffd700":lv>=5?"#4cff82":"#c8a832";
        return(
          <div onClick={()=>setPage("niveaux")} title="Voir la page Niveaux"
            style={{position:"fixed",top:36,left:0,right:0,zIndex:99,height:36,background:"rgba(4,7,14,.94)",borderBottom:"1px solid #141e33",cursor:"pointer",display:"flex",alignItems:"center",padding:"0 clamp(8px,3vw,18px)",gap:12,backdropFilter:"blur(8px)"}}
            onMouseEnter={e=>e.currentTarget.style.background="rgba(10,16,28,.98)"}
            onMouseLeave={e=>e.currentTarget.style.background="rgba(4,7,14,.94)"}>
            <span style={{fontSize:"clamp(9px,1.8vw,11px)",color,letterSpacing:2,whiteSpace:"nowrap",fontFamily:"'Cinzel',serif",fontWeight:700,minWidth:36,textShadow:`0 0 10px ${color}88`}}>NIV.{lv}</span>
            <div style={{flex:1,height:7,background:"#0d1628",borderRadius:4,overflow:"hidden",boxShadow:"inset 0 1px 3px rgba(0,0,0,.5)"}}>
              <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${color}66,${color})`,borderRadius:4,transition:"width .4s ease",boxShadow:`0 0 8px ${color}66`}}/>
            </div>
            <span style={{fontSize:"clamp(9px,1.8vw,11px)",color:"#7a8898",whiteSpace:"nowrap",fontFamily:"'Cinzel',serif",letterSpacing:1}}>{lv>=MAX_LEVEL?"✦ MAX ✦":`${xp} / ${needed} XP`}</span>
          </div>
        );
      })()}
      {notif&&<div style={{position:"fixed",top:18,right:18,zIndex:999,padding:"12px 20px",background:"rgba(8,12,22,.97)",border:`1px solid ${notif.color}`,borderRadius:6,color:notif.color,fontSize:12,fontFamily:"'Crimson Text',serif",boxShadow:`0 0 18px ${notif.color}44`,animation:"notif .4s ease"}}>{notif.msg}</div>}
      <div style={{paddingTop:page==="menu"?0:74}}>
        {page==="menu"&&<MenuPage setPage={setPage}/>}
        {page==="modeselect"&&<ModeSelectPage setPage={setPage} setRulesAndGo={(r)=>{setRules(r);if(r.isMulti){setPage("multi");}else{setPage("oppselect");}}}/>}
        {page==="oppselect"&&<OppSelectPage opponents={OPPONENTS} save={save} rules={rules} startGame={startGame} notify={notify}/>}
        {page==="coinflip"&&coinCtx&&<CoinFlipPage ctx={coinCtx} save={save} onResult={(firstTurn)=>{launchGame(coinCtx.opp,coinCtx.rules,firstTurn);}} setPage={setPage}/>}
        {page==="game"&&gs&&<GamePage gs={gs} setGs={setGs} opponent={opponent} rules={rules} placeCard={placeCard} capAnims={capAnims} boardElems={boardElems} sdState={sdState}/>}
        {page==="result"&&<ResultPage result={result} opponent={opponent} rules={rules} setPage={setPage} startGame={startGame} sdState={sdState} save={save}/>}
        {page==="deckbuilder"&&<DeckPage save={save} setSave={setSave} notify={notify}/>}
        {page==="collection"&&<CollPage save={save}/>}
        {page==="multi"&&<MultiPage save={save} setPage={setPage} notify={notify}/>}
        {page==="histoire"&&<HistoirePage save={save} setPage={setPage}/>}
        {page==="niveaux"&&<NiveauxPage save={save} setPage={setPage}/>}
        {page==="profil"&&<ProfilPage save={save} setSave={setSave} setPage={setPage}/>}
        {page==="defis"&&<DefisPage save={save} setSave={setSave} notify={notify} setPage={setPage}/>}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// MENU
// ═══════════════════════════════════════════════════
function MenuPage({setPage}){
  const [showAbout,setShowAbout]=useState(false);
  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:34,padding:24,animation:"fi .8s ease",position:"relative"}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:9,letterSpacing:7,color:"#8a7050",marginBottom:10}}>✦ ✦ ✦</div>
        <h1 style={{fontSize:"clamp(46px,8vw,78px)",fontWeight:900,margin:0,background:"linear-gradient(180deg,#f5e090,#c8a832 45%,#8a6a10)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",animation:"glow 2.5s ease-in-out infinite",letterSpacing:5}}>TRIPLE TRIAD</h1>
        <div style={{fontSize:9,letterSpacing:5,color:"#8a7050",marginTop:10}}>✦ JEU DE CARTES ✦</div>
      </div>
      <div style={{display:"flex",gap:8,opacity:.6}}>
        {ALL_CARDS.slice(106,110).map(c=><Card key={c.id} card={c} owner="player" small/>)}
      </div>
      <p style={{fontFamily:"'Crimson Text',serif",fontSize:15,color:"#c0a068",maxWidth:360,textAlign:"center",lineHeight:1.85,fontStyle:"italic",margin:0}}>
        Placez vos cartes sur le plateau 3×3 et capturez celles de l'adversaire en comparant les valeurs adjacentes.
      </p>
      <div style={{display:"flex",flexDirection:"column",gap:12,alignItems:"center"}}>
        <Btn onClick={()=>setPage("modeselect")}>⚔ JOUER</Btn>
        <div style={{display:"flex",gap:10}}>
          <Btn ghost onClick={()=>setPage("deckbuilder")}>🃏 DECK BUILDER</Btn>
          <Btn ghost onClick={()=>setPage("collection")}>📖 COLLECTION</Btn>
        </div>
        <Btn ghost onClick={()=>setPage("histoire")}>📜 HISTOIRE</Btn>
      </div>

      {/* Lien À propos — bas droite */}
      <div
        onClick={()=>setShowAbout(true)}
        style={{position:"fixed",bottom:18,right:20,cursor:"pointer",color:"#4a5568",fontSize:10,fontFamily:"'Cinzel',serif",letterSpacing:2,transition:"color .2s"}}
        onMouseEnter={e=>e.currentTarget.style.color="#c8a832"}
        onMouseLeave={e=>e.currentTarget.style.color="#4a5568"}>
        À PROPOS
      </div>

      {/* Modal À propos */}
      {showAbout&&(
        <div onClick={()=>setShowAbout(false)}
          style={{position:"fixed",inset:0,zIndex:500,background:"rgba(2,5,12,.88)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",animation:"modalBg .25s ease"}}>
          <div onClick={e=>e.stopPropagation()}
            style={{maxWidth:480,width:"90%",background:"linear-gradient(145deg,#0d1422,#111a2e,#0d1422)",border:"1px solid #c8a83244",borderRadius:14,padding:"36px 32px",animation:"modalIn .3s cubic-bezier(.34,1.56,.64,1)",position:"relative",boxShadow:"0 0 60px rgba(200,168,50,.12),0 0 120px rgba(0,0,0,.6)"}}>

            {/* Fermer */}
            <button onClick={()=>setShowAbout(false)}
              style={{position:"absolute",top:14,right:16,background:"none",border:"none",color:"#445060",fontSize:18,cursor:"pointer",padding:4,transition:"color .2s"}}
              onMouseEnter={e=>e.target.style.color="#c8a832"}
              onMouseLeave={e=>e.target.style.color="#445060"}>✕</button>

            {/* Titre */}
            <div style={{textAlign:"center",marginBottom:24}}>
              <div style={{fontSize:9,letterSpacing:6,color:"#8a7050",marginBottom:8}}>✦ ✦ ✦</div>
              <div style={{fontSize:20,fontWeight:900,color:"#c8a832",letterSpacing:4,fontFamily:"'Cinzel',serif"}}>À PROPOS</div>
            </div>

            {/* Contenu */}
            <div style={{display:"flex",flexDirection:"column",gap:16,fontFamily:"'Crimson Text',serif",fontSize:14,color:"#b8a070",lineHeight:1.85}}>
              <p style={{margin:0}}>
                Ce jeu est une reproduction fidèle du <strong style={{color:"#e8d48b"}}>Triple Triad</strong>, le mini-jeu de cartes emblématique de <strong style={{color:"#e8d48b"}}>Final Fantasy VIII</strong>. Le contenu est sensiblement le même, mais dans le jeu original vous profitez en plus de tout l'univers d'un <strong style={{color:"#e8d48b"}}>jeu de rôle japonais</strong> — une aventure, des personnages, une histoire qui rendent chaque carte encore plus significative.
              </p>
              <p style={{margin:0}}>
                Cette version a été <strong style={{color:"#e8d48b"}}>générée entièrement par intelligence artificielle</strong> — code, design, équilibrage, contenu narratif — et servira de <strong style={{color:"#e8d48b"}}>démonstration lors d'animations sur l'IA</strong>. Elle illustre ce qu'il est possible de construire avec les outils actuels, sans une seule ligne de code écrite manuellement.
              </p>
              <p style={{margin:0,fontStyle:"italic",color:"#9a8462"}}>
                On peut facilement passer de nombreuses heures à tout compléter — c'est le genre de mini-jeu dont on ne sort pas indemne. Si le concept vous plaît, lancez-vous dans <strong style={{color:"#c8a832",fontStyle:"normal"}}>Final Fantasy VIII</strong> — vous ne regretterez pas le voyage. 🎴
              </p>
            </div>

            {/* Séparateur + bouton fermer */}
            <div style={{marginTop:28,paddingTop:18,borderTop:"1px solid #1e2a45",textAlign:"center"}}>
              <button onClick={()=>setShowAbout(false)}
                style={{padding:"10px 32px",background:"linear-gradient(135deg,#1a1200,#2d1f00)",border:"2px solid #c8a832",borderRadius:5,color:"#e8d48b",fontFamily:"'Cinzel',serif",fontSize:11,letterSpacing:3,cursor:"pointer",transition:"all .2s"}}
                onMouseEnter={e=>{e.currentTarget.style.boxShadow="0 0 28px #c8a83280";}}
                onMouseLeave={e=>{e.currentTarget.style.boxShadow="none";}}>
                FERMER
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════
// MODE SELECT
// ═══════════════════════════════════════════════════
function ModeSelectPage({setRulesAndGo,setPage}){
  const [sel,setSel]=useState("classic");
  const mode=GAME_MODES.find(m=>m.id===sel);
  return(
    <div style={{minHeight:"100vh",padding:"28px 18px",display:"flex",flexDirection:"column",alignItems:"center",gap:22,animation:"fi .5s ease"}}>
      <h2 style={{fontSize:20,letterSpacing:4,margin:0,color:"#c8a832"}}>MODE DE JEU</h2>
      <div style={{display:"flex",gap:16,width:"100%",maxWidth:900,alignItems:"flex-start",flexWrap:"wrap"}}>
        {/* Mode list */}
        <div style={{display:"flex",flexDirection:"column",gap:6,minWidth:200,flex:"0 0 auto"}}>
          {GAME_MODES.map(m=>(
            <div key={m.id} onClick={()=>setSel(m.id)} style={{
              padding:"10px 16px",borderRadius:7,cursor:"pointer",
              background:sel===m.id?`linear-gradient(135deg,${m.color}18,${m.color}08)`:"rgba(8,12,20,.6)",
              border:`1px solid ${sel===m.id?m.color+"66":"#2a3858"}`,
              transition:"all .2s",
              boxShadow:sel===m.id?`0 0 14px ${m.color}22`:"none",
            }}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:16}}>{m.icon}</span>
                <div>
                  <div style={{fontSize:12,fontWeight:700,color:sel===m.id?m.color:"#8a7050",letterSpacing:1}}>{m.name}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Rule description */}
        {mode&&(
          <div style={{flex:1,minWidth:260,background:"rgba(8,12,20,.7)",border:`1px solid ${mode.color}33`,borderRadius:10,padding:"20px 22px",animation:"fi .3s ease"}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
              <span style={{fontSize:28}}>{mode.icon}</span>
              <div>
                <div style={{fontSize:17,fontWeight:700,color:mode.color,letterSpacing:2}}>{mode.name}</div>
                {mode.noReward&&<div style={{fontSize:9,color:"#ef5350",letterSpacing:1,marginTop:2}}>⚠ AUCUNE RÉCOMPENSE</div>}
              </div>
            </div>
            <p style={{fontFamily:"'Crimson Text',serif",fontSize:14,color:"#8a7858",lineHeight:1.75,margin:0}} dangerouslySetInnerHTML={{__html:mode.rules}}/>
          </div>
        )}
      </div>
      <div style={{display:"flex",gap:12}}>
        <Btn onClick={()=>setRulesAndGo(mode)}>CHOISIR L'ADVERSAIRE →</Btn>
        <Btn ghost onClick={()=>setPage("menu")}>RETOUR</Btn>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// OPPONENT SELECT
// ═══════════════════════════════════════════════════
function OppSelectPage({opponents,save,rules,startGame,notify}){
  const [hov,setHov]=useState(null);
  return(
    <div style={{minHeight:"100vh",padding:"28px 18px",display:"flex",flexDirection:"column",alignItems:"center",gap:24}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:9,letterSpacing:3,color:"#9a8462",marginBottom:6}}>MODE : {rules?.name?.toUpperCase()}</div>
        <h2 style={{fontSize:20,letterSpacing:4,margin:0,color:"#c8a832"}}>CHOISIR UN ADVERSAIRE</h2>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:14,width:"100%",maxWidth:860}}>
        {opponents.map(opp=>(
          <div key={opp.id}
            onMouseEnter={()=>setHov(opp.id)} onMouseLeave={()=>setHov(null)}
            onClick={()=>{if(save.deck.length<5){notify("Configurez un deck de 5 cartes d'abord !","#ff4444");return;}startGame(opp,rules);}}
            style={{
              background:hov===opp.id?"rgba(20,26,44,.95)":"rgba(9,13,22,.8)",
              border:`1px solid ${hov===opp.id?(opp.totalRule?"#ef535088":opp.color+"88"):"#2a3858"}`,
              borderRadius:10,padding:18,cursor:"pointer",transition:"all .25s",
              boxShadow:hov===opp.id?`0 0 22px ${opp.totalRule?"#ef535028":opp.color+"28"}`:"none",
              animation:"fi .5s ease",
              position:"relative",
            }}>
            {opp.totalRule&&(
              <div style={{position:"absolute",top:8,right:10,fontSize:8,color:"#ef5350",letterSpacing:1,border:"1px solid #ef535044",padding:"2px 6px",borderRadius:3}}>RÈGLE TOTALE</div>
            )}
            <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:9}}>
              <div style={{fontSize:30,width:50,height:50,background:`radial-gradient(circle,${opp.color}1a,transparent)`,border:`1px solid ${opp.color}33`,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center"}}>{opp.emoji}</div>
              <div>
                <div style={{fontSize:15,fontWeight:700,color:opp.color}}>{opp.name}</div>
                <div style={{fontSize:8,color:"#9a8462",letterSpacing:1,marginBottom:3}}>{opp.title}</div>
                <Diff n={opp.difficulty}/>
              </div>
            </div>
            <p style={{fontFamily:"'Crimson Text',serif",fontSize:13,color:"#b8a070",margin:0,lineHeight:1.65,fontStyle:"italic"}}>{opp.desc}</p>
            {!opp.totalRule&&(
              <div style={{marginTop:9,fontSize:9,color:"#8a7050",letterSpacing:.8}}>
                RÉCOMPENSES : {opp.reward.slice(0,3).map(id=>byId(id)?.name).filter(Boolean).join(", ")}…
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function GamePage({gs,setGs,opponent,rules,placeCard,capAnims,boardElems,sdState}){
  const{board,ph,ah,turn,sel,msg,aiThink,over}=gs;
  const sc=scores(board,ph,ah);
  const selCard=(card)=>{
    if(turn!=="player"||aiThink||over)return;
    setGs(g=>({...g,sel:g.sel?.id===card.id?null:card}));
  };
  const showAiFace=rules?.id==="libre";
  const elemBonusCells=board.map((cell,idx)=>
    cell&&rules?.id==="elemental"&&boardElems[idx]&&cell.card.element===boardElems[idx]?idx:-1
  ).filter(i=>i>=0);

  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"clamp(5px,1.2vh,10px)",padding:"clamp(10px,2vw,18px) clamp(8px,2vw,14px)",animation:"fi .4s ease"}}>
      <div style={{fontSize:"clamp(8px,1.4vw,10px)",letterSpacing:3,color:"#8a7050",marginBottom:-2,textAlign:"center"}}>
        {rules?.icon} {rules?.name?.toUpperCase()}
        {rules?.id==="sudden_death"&&sdState&&<span style={{color:"#ef5350",marginLeft:8}}>MANCHE {sdState.manche}/3</span>}
      </div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",width:"100%",maxWidth:"clamp(300px,90vw,450px)"}}>
        <SBox label={opponent?.name||"Adversaire"} score={sc.a} color="#5b8fd4"/>
        <div style={{textAlign:"center"}}>
          <div style={{fontSize:"clamp(7px,1.2vw,8px)",letterSpacing:4,color:"#7a6845"}}>TRIPLE TRIAD</div>
          <div style={{fontSize:"clamp(9px,1.5vw,11px)",marginTop:2,color:aiThink?"#5b8fd4":turn==="player"?"#c8a832":"#5b8fd4",letterSpacing:.5}}>
            {aiThink?"⏳ réflexion...":turn==="player"?"🟡 Votre tour":"🔵 Adversaire"}
          </div>
        </div>
        <SBox label="Vous" score={sc.p} color="#c8a832"/>
      </div>
      <div style={{fontSize:"clamp(10px,1.8vw,12px)",color:"#c0a068",fontFamily:"'Crimson Text',serif",fontStyle:"italic",minHeight:16,letterSpacing:.5,textAlign:"center",maxWidth:"90vw"}}>{msg}</div>
      <div className="tt-hand">
        {[...Array(5)].map((_,i)=>ah[i]
          ?<Card key={ah[i].id} card={ah[i]} owner="ai" small faceDown={!showAiFace}/>
          :<div key={i} className="tt-card-sm" style={{flexShrink:0}}/>)}
      </div>
      <div className="tt-board" style={{padding:"clamp(6px,1.5vw,12px)",background:"rgba(4,7,16,.88)",border:"1px solid #111c30",borderRadius:12,boxShadow:"0 0 40px rgba(30,50,100,.1) inset",width:"min(350px,92vw)"}}>
        {board.map((cell,idx)=>(
          <Cell key={idx} card={cell?.card} owner={cell?.owner}
            captureAnim={capAnims.includes(idx)}
            canPlace={!!sel&&!cell&&turn==="player"&&!aiThink}
            cellElement={boardElems[idx]}
            modeId={rules?.id}
            idx={idx}
            specialCells={elemBonusCells}
            onClick={()=>placeCard(idx)}
          />
        ))}
      </div>
      <div className="tt-hand">
        {[...Array(5)].map((_,i)=>ph[i]
          ?<Card key={ph[i].id} card={ph[i]} owner="player" small selected={sel?.id===ph[i].id} onClick={()=>selCard(ph[i])}/>
          :<div key={i} className="tt-card-sm" style={{flexShrink:0}}/>
        )}
      </div>
    </div>
  );
}
function SBox({label,score,color}){
  return <div style={{padding:"clamp(5px,1.5vw,7px) clamp(10px,2.5vw,16px)",background:`${color}0e`,border:`1px solid ${color}33`,borderRadius:6,textAlign:"center",minWidth:"clamp(70px,18vw,88px)"}}>
    <div style={{fontSize:"clamp(7px,1.2vw,8px)",color,letterSpacing:2,marginBottom:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"clamp(60px,16vw,80px)"}}>{label.toUpperCase()}</div>
    <div style={{fontSize:"clamp(22px,5vw,28px)",fontWeight:900,color}}>{score}</div>
  </div>;
}

// ═══════════════════════════════════════════════════
// RESULT PAGE
// ═══════════════════════════════════════════════════
function ResultPage({result,opponent,rules,setPage,startGame,sdState,save}){
  if(!result)return null;
  const{won,tie,p,a,newCard,noReward,totalWin,totalLoss,
        sdInterlude,manche,pCum,aCum,mancheWon,mancheTie,isLast,sdGained,sdLost,opp,xpEarned,levelUps}=result;

  // Helper: Rejouer same opponent — winner of coin gets to choose, loser goes straight to game
  // Since the player LOST (won===false, not tie), the "loser" (player) chooses first/second
  const rejouerMemeAdversaire=()=>{
    const oppToUse=opp||opponent;
    if(!oppToUse||!rules)return setPage("oppselect");
    if(won||tie){
      // Player won or tie → normal coin flip
      startGame(oppToUse,rules);
    } else {
      // Player lost → player gets to choose who goes first (consolation)
      startGame(oppToUse,rules);
    }
  };

  // SD interlude between manches (or after final manche)
  if(sdInterlude){
    return(
      <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:16,padding:24,animation:"fi .4s ease"}}>
        <div style={{fontSize:9,letterSpacing:3,color:"#9a8462"}}>💀 MORT SUBITE — {mancheTie?"ÉGALITÉ":`MANCHE ${manche}/3`}</div>
        <div style={{fontSize:24,fontWeight:900,letterSpacing:3,color:mancheWon?"#c8a832":mancheTie?"#78909c":"#ef5350",animation:"glow 1.5s infinite"}}>
          {mancheTie?"— ÉGALITÉ —":mancheWon?"✦ Manche gagnée !":"✗ Manche perdue"}
        </div>
        <div style={{fontSize:12,color:"#9a8462",letterSpacing:1}}>
          Manche : Vous <b style={{color:"#c8a832"}}>{p}</b> — Adversaire <b style={{color:"#5b8fd4"}}>{a}</b>
        </div>
        {!mancheTie&&(
          <div style={{padding:"12px 28px",background:"rgba(8,12,22,.85)",border:"1px solid #2a3858",borderRadius:8,textAlign:"center",minWidth:220}}>
            <div style={{fontSize:8,color:"#8a7050",letterSpacing:3,marginBottom:6}}>SCORE CUMULÉ</div>
            <div style={{display:"flex",gap:20,justifyContent:"center",alignItems:"center"}}>
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:8,color:"#c8a832",letterSpacing:1,marginBottom:2}}>VOUS</div>
                <div style={{fontSize:26,fontWeight:900,color:"#c8a832"}}>{pCum}</div>
              </div>
              <div style={{fontSize:18,color:"#8a7050"}}>—</div>
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:8,color:"#5b8fd4",letterSpacing:1,marginBottom:2}}>ADVERSAIRE</div>
                <div style={{fontSize:26,fontWeight:900,color:"#5b8fd4"}}>{aCum}</div>
              </div>
            </div>
          </div>
        )}
        {mancheTie&&<div style={{fontSize:11,color:"#9a8462",fontFamily:"'Crimson Text',serif",fontStyle:"italic",animation:"pulse 1.2s infinite"}}>Manche supplémentaire en cours…</div>}
        {sdGained&&sdGained.length>0&&(
          <div style={{textAlign:"center",animation:"fadeUp .5s ease"}}>
            <div style={{fontSize:9,color:"#4cff82",letterSpacing:2,marginBottom:8}}>✦ {sdGained.length} CARTE{sdGained.length>1?"S":""} REMPORTÉE{sdGained.length>1?"S":""}</div>
            <div style={{display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap"}}>
              {sdGained.map(c=>(
                <div key={c.id} style={{animation:"revCard .5s ease",display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                  <Card card={c} owner="player" small/>
                  <div style={{fontSize:6,color:c.color,maxWidth:72,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",textAlign:"center"}}>{c.name}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        {mancheWon&&(!sdGained||sdGained.length===0)&&<div style={{fontSize:10,color:"#9a8462",fontStyle:"italic",fontFamily:"'Crimson Text',serif"}}>Aucune nouvelle carte chez cet adversaire.</div>}
        {sdLost&&(
          <div style={{textAlign:"center",animation:"shake .5s ease"}}>
            <div style={{fontSize:9,color:"#ef5350",letterSpacing:2,marginBottom:6}}>⚠ CARTE PERDUE</div>
            <div style={{display:"flex",justifyContent:"center",opacity:.7,filter:"grayscale(.7)"}}>
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                <Card card={sdLost} owner="ai" small/>
                <div style={{fontSize:6,color:"#ef5350",textAlign:"center"}}>{sdLost.name}</div>
              </div>
            </div>
          </div>
        )}
        {!mancheTie&&(
          <div style={{fontSize:10,color:"#8a7050",fontFamily:"'Crimson Text',serif",fontStyle:"italic",animation:!isLast?"pulse 1.2s infinite":"none"}}>
            {isLast?"✦ Série de 3 manches terminée":"Manche suivante en cours…"}
          </div>
        )}
        {isLast&&(
          <div style={{display:"flex",gap:12,flexWrap:"wrap",justifyContent:"center",marginTop:6}}>
            <Btn onClick={()=>setPage("oppselect")}>REJOUER</Btn>
            <Btn ghost onClick={()=>setPage("modeselect")}>MODES</Btn>
            <Btn ghost onClick={()=>setPage("menu")}>MENU</Btn>
          </div>
        )}
      </div>
    );
  }

  // Normal result
  const resultLabel = tie ? "ÉGALITÉ" : won ? "VICTOIRE !" : "DÉFAITE";
  const resultColor = tie ? "#78909c" : won ? "#c8a832" : "#ef5350";

  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:24,padding:24,animation:"fi .6s ease"}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:"clamp(32px,5vw,52px)",fontWeight:900,color:resultColor,animation:"glow 2s infinite",letterSpacing:4}}>
          {resultLabel}
        </div>
        <div style={{fontSize:12,color:"#9a8462",marginTop:5}}>Vous {p} — {opponent?.name||"Adversaire"} {a}</div>
        {noReward&&<div style={{fontSize:10,color:"#7a8898",marginTop:4,letterSpacing:1}}>MODE {rules?.name?.toUpperCase()} — aucune récompense</div>}
        {tie&&!noReward&&<div style={{fontSize:11,color:"#78909c",marginTop:4,fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>Aucune carte échangée en cas d'égalité.</div>}
      </div>

      {totalWin&&totalWin.length>0&&(
        <div style={{textAlign:"center"}}>
          <div style={{fontSize:11,color:"#c8a832",letterSpacing:3,marginBottom:12}}>✦ DECK COMPLET DE NÉMÉSIS REMPORTÉ ✦</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center",maxWidth:500}}>
            {totalWin.map(c=>(
              <div key={c.id} style={{animation:"revCard .5s ease",display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                <Card card={c} owner="player" small/>
                <div style={{fontSize:6,color:c.color,textAlign:"center",maxWidth:72,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.name}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {won&&totalWin&&totalWin.length===0&&(
        <div style={{textAlign:"center",padding:"18px 24px",background:"rgba(200,168,50,.06)",border:"1px solid #c8a83233",borderRadius:10}}>
          <div style={{fontSize:22,marginBottom:8}}>⚔</div>
          <div style={{fontSize:13,color:"#c8a832",letterSpacing:2,marginBottom:6}}>DÉFI RELEVÉ</div>
          <div style={{fontSize:12,color:"#a89068",fontFamily:"'Crimson Text',serif",fontStyle:"italic",lineHeight:1.8,maxWidth:300}}>
            Vous avez vaincu Némésis. Aucune carte n'est remise — sa collection reste inviolée. Les récompenses viendront en leur temps.
          </div>
        </div>
      )}

      {totalLoss&&totalLoss.length>0&&(
        <div style={{textAlign:"center",animation:"shake .5s ease"}}>
          <div style={{fontSize:11,color:"#ef5350",letterSpacing:2,marginBottom:12}}>⚠ CARTES PERDUES (niveau 2+)</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center",maxWidth:500,opacity:.7}}>
            {totalLoss.map(c=>(
              <div key={c.id} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,filter:"grayscale(.8)"}}>
                <Card card={c} owner="ai" small/>
                <div style={{fontSize:6,color:"#ef5350",textAlign:"center",maxWidth:72,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.name}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:10,fontSize:11,color:"#9a6848",fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>Ces cartes peuvent être regagnées en battant les bons adversaires.</div>
        </div>
      )}

      {newCard&&!totalWin&&(
        <div style={{textAlign:"center",animation:"revCard .7s ease"}}>
          <div style={{fontSize:10,color:"#c8a832",letterSpacing:3,marginBottom:10}}>✦ NOUVELLE CARTE OBTENUE ✦</div>
          <div style={{display:"flex",justifyContent:"center"}}><Card card={newCard} owner="player"/></div>
          <div style={{marginTop:9,fontSize:14,background:"linear-gradient(90deg,#f5e090,#c8a832,#f5e090)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",animation:"shimmer 2s linear infinite"}}>{newCard.name}</div>
        </div>
      )}
      {won&&!newCard&&!totalWin&&!noReward&&<div style={{fontSize:12,color:"#9a8462",fontStyle:"italic",fontFamily:"'Crimson Text',serif"}}>Toutes les récompenses sont déjà dans votre collection.</div>}

      {/* XP earned */}
      {xpEarned>0&&(
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8,animation:"fadeUp .5s ease"}}>
          <div style={{padding:"10px 24px",background:"rgba(76,255,130,.06)",border:"1px solid #4cff8233",borderRadius:8,textAlign:"center"}}>
            <div style={{fontSize:9,color:"#4cff82",letterSpacing:3,marginBottom:4}}>EXPÉRIENCE GAGNÉE</div>
            <div style={{fontSize:22,fontWeight:900,color:"#4cff82",textShadow:"0 0 20px #4cff8266"}}>+{xpEarned} XP</div>
          </div>
          {levelUps&&levelUps.length>0&&levelUps.map(lv=>{
            const rw=LEVEL_REWARDS[lv-1];
            const card=rw?.cardId?byId(rw.cardId):null;
            return(
              <div key={lv} style={{padding:"10px 24px",background:"rgba(200,168,50,.08)",border:"1px solid #c8a83244",borderRadius:8,textAlign:"center",animation:"scalePop .4s ease"}}>
                <div style={{fontSize:10,color:"#c8a832",letterSpacing:3,marginBottom:4}}>⬆ NIVEAU {lv} ATTEINT !</div>
                {card&&<div style={{fontSize:11,color:"#e8d48b",fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>Carte débloquée : <b style={{color:card.color}}>{card.name}</b></div>}
              </div>
            );
          })}
          {save&&save.playerLevel<MAX_LEVEL&&(
            <div style={{fontSize:9,color:"#7a6845",letterSpacing:1}}>
              Niveau {save.playerLevel} — {save.xp||0} / {xpForLevel(save.playerLevel)} XP
            </div>
          )}
          {save&&save.playerLevel>=MAX_LEVEL&&(
            <div style={{fontSize:9,color:"#c8a832",letterSpacing:2}}>✦ NIVEAU MAXIMUM ATTEINT ✦</div>
          )}
        </div>
      )}

      {/* Rejouer: même adversaire, ou choisir un autre */}
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10,width:"100%",maxWidth:400}}>
        {!won&&!tie&&(
          <div style={{fontSize:10,color:"#9a8462",fontFamily:"'Crimson Text',serif",fontStyle:"italic",textAlign:"center",marginBottom:2}}>
            En tant que perdant, vous choisissez qui commence.
          </div>
        )}
        <div style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center"}}>
          {(opp||opponent)&&rules&&(
            <Btn onClick={rejouerMemeAdversaire}>⚔ REJOUER</Btn>
          )}
          <Btn ghost onClick={()=>setPage("oppselect")}>CHANGER D'ADVERSAIRE</Btn>
        </div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center"}}>
          <Btn ghost onClick={()=>setPage("modeselect")}>MODES</Btn>
          <Btn ghost onClick={()=>setPage("menu")}>MENU</Btn>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// COIN FLIP PAGE — responsive, grand format, bug fix
// ═══════════════════════════════════════════════════
function CoinFlipPage({ctx,save,onResult,setPage}){
  const [phase,setPhase]=useState("idle"); // idle | spinning | landed
  const [playerChoice,setPlayerChoice]=useState(null);
  const [coinResult,setCoinResult]=useState(null); // "pile"|"face", set BEFORE animation starts
  const [playerWon,setPlayerWon]=useState(null);
  const [animKey,setAnimKey]=useState(0);

  const PILE_COLOR="linear-gradient(145deg,#ffe066 0%,#f0c830 30%,#a07810 60%,#e8c840 100%)";
  const FACE_COLOR="linear-gradient(145deg,#d8e0e8 0%,#a0b0c0 30%,#556070 60%,#b0c0d0 100%)";

  // Fix: decide result BEFORE setState so the CSS keyframe is already stable
  // when React re-renders the animation div.
  // finalRotDeg: pile = 1800 (0° face visible), face = 1980 (180° back visible)
  const finalRotRef=useRef(1800);

  const chooseSide=(side)=>{
    const result=Math.random()<.5?"pile":"face";
    // Lock final rotation into ref BEFORE any setState
    finalRotRef.current=result==="pile"?1800:1980;
    // Now set state — all in one batch
    setCoinResult(result);
    setPlayerWon(result===side);
    setPlayerChoice(side);
    setAnimKey(k=>k+1);
    setPhase("spinning");
    setTimeout(()=>setPhase("landed"),3000);
  };

  const coinSize="min(180px, 38vw)";

  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"clamp(18px,4vh,36px)",padding:"clamp(16px,4vw,40px)",animation:"fi .5s ease"}}>

      <style>{`
        @keyframes coinSpin3d-${animKey}{
          0%  {transform:rotateY(0deg)   translateY(0)}
          10% {transform:rotateY(270deg) translateY(clamp(-30px,-8vh,-20px))}
          30% {transform:rotateY(720deg) translateY(clamp(-60px,-14vh,-40px))}
          55% {transform:rotateY(1440deg) translateY(clamp(-40px,-10vh,-24px))}
          75% {transform:rotateY(1620deg) translateY(0)}
          88% {transform:rotateY(${finalRotRef.current-40}deg) translateY(clamp(-10px,-2vh,-5px))}
          100%{transform:rotateY(${finalRotRef.current}deg) translateY(0)}
        }
        @keyframes coinFloat{
          0%,100%{transform:rotateY(0deg) translateY(0)}
          50%{transform:rotateY(12deg) translateY(-8px)}
        }
      `}</style>

      {/* Header */}
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:"clamp(7px,1.5vw,10px)",letterSpacing:5,color:"#9a8462",marginBottom:8}}>DÉBUT DE PARTIE</div>
        <div style={{fontSize:"clamp(18px,4vw,26px)",fontWeight:900,color:"#c8a832",letterSpacing:3,textShadow:"0 0 30px #c8a83266"}}>🪙 LANCER DE PIÈCE</div>
        {ctx?.opp?.name&&(
          <div style={{fontSize:"clamp(11px,2vw,14px)",color:"#b8a070",marginTop:8,fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>
            vs <b style={{color:ctx.opp.color||"#c8a832",textShadow:`0 0 12px ${ctx.opp.color||"#c8a832"}88`}}>{ctx.opp.name}</b>
          </div>
        )}
        <div style={{fontSize:"clamp(10px,1.8vw,12px)",color:"#a89068",marginTop:4,fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>
          Le vainqueur choisit qui joue en premier
        </div>
      </div>

      {/* 3D Coin — large */}
      <div style={{perspective:"900px",width:coinSize,height:coinSize,flexShrink:0}}>
        <div key={animKey} style={{
          width:coinSize,height:coinSize,
          position:"relative",
          transformStyle:"preserve-3d",
          animation: phase==="spinning"
            ? `coinSpin3d-${animKey} 2.8s cubic-bezier(.25,.1,.2,1) forwards`
            : phase==="landed"
              ? "none"
              : "coinFloat 3.5s ease-in-out infinite",
          // When landed, freeze on the correct face
          transform: phase==="landed"
            ? `rotateY(${finalRotRef.current}deg)`
            : undefined,
        }}>
          {/* FRONT — PILE */}
          <div style={{
            position:"absolute",inset:0,borderRadius:"50%",
            WebkitBackfaceVisibility:"hidden",backfaceVisibility:"hidden",
            background:PILE_COLOR,
            boxShadow:"0 0 40px #c8a83255, 0 8px 30px rgba(0,0,0,.6), inset 0 2px 6px rgba(255,255,200,.3)",
            display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"clamp(4px,1vw,8px)",
            border:"3px solid #e8c84066",
          }}>
            <div style={{fontSize:"clamp(40px,10vw,64px)",lineHeight:1,filter:"drop-shadow(0 2px 8px rgba(0,0,0,.5))"}}>☀️</div>
            <div style={{fontSize:"clamp(10px,2vw,14px)",color:"#4a2e00",letterSpacing:4,fontFamily:"'Cinzel',serif",fontWeight:900,textShadow:"0 1px 2px rgba(255,220,0,.4)"}}>PILE</div>
          </div>
          {/* BACK — FACE (rotated 180° so it appears when coin flips to face) */}
          <div style={{
            position:"absolute",inset:0,borderRadius:"50%",
            WebkitBackfaceVisibility:"hidden",backfaceVisibility:"hidden",
            transform:"rotateY(180deg)",
            background:FACE_COLOR,
            boxShadow:"0 0 30px #78909c44, 0 8px 30px rgba(0,0,0,.6), inset 0 2px 6px rgba(255,255,255,.15)",
            display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"clamp(4px,1vw,8px)",
            border:"3px solid #90a4ae44",
          }}>
            <div style={{fontSize:"clamp(40px,10vw,64px)",lineHeight:1,filter:"drop-shadow(0 2px 8px rgba(0,0,0,.5))"}}>🌙</div>
            <div style={{fontSize:"clamp(10px,2vw,14px)",color:"#e8f0f8",letterSpacing:4,fontFamily:"'Cinzel',serif",fontWeight:900,textShadow:"0 1px 3px rgba(100,150,200,.5)"}}>FACE</div>
          </div>
        </div>
      </div>

      {/* Phase: idle — choose side */}
      {phase==="idle"&&(
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"clamp(12px,3vw,20px)",animation:"fadeUp .4s ease",width:"100%",maxWidth:500}}>
          <div style={{fontSize:"clamp(9px,1.8vw,12px)",color:"#9a8462",letterSpacing:3}}>CHOISISSEZ VOTRE CÔTÉ</div>
          <div style={{display:"flex",gap:"clamp(16px,5vw,40px)",justifyContent:"center",flexWrap:"wrap"}}>
            {[["pile","☀️","PILE","#c8a832","#ffe066"],["face","🌙","FACE","#90a4ae","#b0c8e0"]].map(([side,icon,label,borderC,glowC])=>(
              <div key={side} onClick={()=>chooseSide(side)} style={{
                width:"clamp(120px,22vw,160px)",
                height:"clamp(120px,22vw,160px)",
                borderRadius:"50%",
                border:`3px solid ${borderC}66`,
                background:"radial-gradient(circle at 40% 35%, rgba(255,255,255,.06), rgba(0,0,0,.5))",
                backdropFilter:"blur(4px)",
                cursor:"pointer",
                display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
                gap:"clamp(4px,1vw,8px)",
                transition:"all .25s",
                boxShadow:`0 0 0 0 transparent`,
                flexShrink:0,
              }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=borderC;e.currentTarget.style.boxShadow=`0 0 30px ${glowC}55, 0 0 60px ${glowC}22`;e.currentTarget.style.transform="scale(1.07)";e.currentTarget.style.background=`radial-gradient(circle at 40% 35%, ${glowC}18, rgba(0,0,0,.5))`;}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=borderC+"66";e.currentTarget.style.boxShadow="none";e.currentTarget.style.transform="scale(1)";e.currentTarget.style.background="radial-gradient(circle at 40% 35%, rgba(255,255,255,.06), rgba(0,0,0,.5))";}}>
                <div style={{fontSize:"clamp(36px,8vw,52px)",lineHeight:1}}>{icon}</div>
                <div style={{fontSize:"clamp(10px,2vw,14px)",color:borderC,letterSpacing:3,fontFamily:"'Cinzel',serif",fontWeight:700}}>{label}</div>
              </div>
            ))}
          </div>
          <div style={{fontSize:"clamp(10px,1.8vw,12px)",color:"#8a7455",fontFamily:"'Crimson Text',serif",fontStyle:"italic",textAlign:"center"}}>
            Tapez votre côté pour lancer la pièce
          </div>
        </div>
      )}

      {/* Phase: spinning */}
      {phase==="spinning"&&(
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10,animation:"fadeUp .3s ease"}}>
          <div style={{fontSize:"clamp(13px,2.5vw,18px)",color:"#c8a832",letterSpacing:3,animation:"pulse 0.8s infinite"}}>La pièce tourne…</div>
          <div style={{fontSize:"clamp(11px,2vw,14px)",color:"#a89068",fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>
            Votre mise : <b style={{color:"#e8d48b"}}>{playerChoice==="pile"?"☀️ PILE":"🌙 FACE"}</b>
          </div>
        </div>
      )}

      {/* Phase: landed */}
      {phase==="landed"&&(
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"clamp(14px,3vw,22px)",animation:"fadeUp .5s ease",width:"100%",maxWidth:480}}>
          <div style={{textAlign:"center"}}>
            <div style={{fontSize:"clamp(10px,1.8vw,13px)",color:"#9a8462",marginBottom:6,letterSpacing:1}}>
              La pièce est tombée sur&nbsp;
              <b style={{color:coinResult==="pile"?"#c8a832":"#90a4ae",fontSize:"clamp(12px,2vw,15px)"}}>
                {coinResult==="pile"?"☀️ PILE":"🌙 FACE"}
              </b>
              &nbsp;· Votre choix :&nbsp;
              <b style={{color:"#e8d48b"}}>
                {playerChoice==="pile"?"☀️ PILE":"🌙 FACE"}
              </b>
            </div>
            <div style={{
              fontSize:"clamp(22px,5vw,36px)",fontWeight:900,letterSpacing:3,
              color:playerWon?"#4cff82":"#ef5350",
              textShadow:playerWon?"0 0 30px #4cff8266":"0 0 30px #ef535066",
              animation:"glow 1.5s infinite"
            }}>
              {playerWon?"✦ TIRAGE REMPORTÉ !":"✗ TIRAGE PERDU"}
            </div>
          </div>

          {playerWon?(
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"clamp(8px,2vw,14px)",width:"100%"}}>
              <div style={{fontSize:"clamp(10px,1.8vw,13px)",color:"#c8a832",letterSpacing:2}}>CHOISISSEZ QUI COMMENCE</div>
              <div style={{display:"flex",gap:"clamp(8px,2vw,14px)",flexWrap:"wrap",justifyContent:"center",width:"100%"}}>
                <Btn onClick={()=>onResult("player")}>🟡 JE COMMENCE</Btn>
                <Btn ghost onClick={()=>onResult("ai")}>🔵 L'ADVERSAIRE COMMENCE</Btn>
              </div>
            </div>
          ):(
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"clamp(8px,2vw,14px)"}}>
              <div style={{fontSize:"clamp(11px,2vw,14px)",color:"#b8a070",fontFamily:"'Crimson Text',serif",fontStyle:"italic",textAlign:"center",maxWidth:300,lineHeight:1.7}}>
                L'adversaire remporte le tirage et décide de commencer en premier.
              </div>
              <Btn onClick={()=>onResult(Math.random()<.5?"player":"ai")}>⚔ LANCER LA PARTIE</Btn>
            </div>
          )}
        </div>
      )}

      <Btn ghost onClick={()=>setPage("oppselect")}>← Annuler</Btn>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// MULTIJOUEUR PAGE
// ═══════════════════════════════════════════════════
function MultiPage({save,setPage,notify}){
  const [tab,setTab]=useState("host"); // "host"|"join"
  const [status,setStatus]=useState("idle"); // idle|connecting|connected|error
  const [hostIp,setHostIp]=useState("");
  const [joinIp,setJoinIp]=useState("");
  const [log,setLog]=useState([]);

  const addLog=(msg,color="#8a9ab8")=>setLog(l=>[...l,{msg,color,t:Date.now()}]);

  // Simulate getting local IP (WebRTC trick)
  useEffect(()=>{
    try{
      const pc=new RTCPeerConnection({iceServers:[]});
      pc.createDataChannel("");
      pc.createOffer().then(o=>pc.setLocalDescription(o));
      pc.onicecandidate=e=>{
        if(!e.candidate)return;
        const m=e.candidate.candidate.match(/\d+\.\d+\.\d+\.\d+/);
        if(m&&!m[0].startsWith("0."))setHostIp(m[0]);
        pc.close();
      };
    }catch{}
  },[]);

  const startHost=()=>{
    if(save.deck.length<5){notify("Configurez un deck de 5 cartes !","#ff4444");return;}
    setStatus("connecting");
    addLog("Démarrage du serveur local…","#c8a832");
    // Simulate host setup (WebSocket server not available in artifact sandbox)
    setTimeout(()=>{
      addLog(`En attente d'un joueur sur ${hostIp||"votre IP locale"}:8765`,"#4cff82");
      addLog("Note : Le multijoueur nécessite un serveur WebSocket local.","#ff8a65");
      addLog("Partagez votre IP locale avec l'autre joueur.","#8a9ab8");
      setStatus("error");
    },1000);
  };

  const startJoin=()=>{
    if(!joinIp.trim()){notify("Saisissez une adresse IP !","#ff4444");return;}
    if(save.deck.length<5){notify("Configurez un deck de 5 cartes !","#ff4444");return;}
    setStatus("connecting");
    addLog(`Connexion à ${joinIp}:8765…`,"#c8a832");
    setTimeout(()=>{
      addLog("Connexion échouée — assurez-vous d'être sur le même réseau local.","#ef5350");
      addLog("L'hôte doit lancer le serveur local depuis le code source.","#8a9ab8");
      setStatus("error");
    },1500);
  };

  const tabStyle=(active)=>({
    padding:"10px 24px",background:active?"rgba(30,42,65,.8)":"rgba(8,12,20,.5)",
    border:`1px solid ${active?"#4fc3f7":"#2e3a58"}`,borderRadius:"6px 6px 0 0",
    color:active?"#4fc3f7":"#445060",fontFamily:"'Cinzel',serif",fontSize:10,
    letterSpacing:2,cursor:"pointer",transition:"all .2s",
  });

  return(
    <div style={{minHeight:"100vh",padding:"28px 18px",display:"flex",flexDirection:"column",alignItems:"center",gap:22,animation:"fi .5s ease"}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:20,fontWeight:700,color:"#26c6da",letterSpacing:4}}>🌐 MULTIJOUEUR</div>
        <div style={{fontSize:11,color:"#9a8462",marginTop:4,fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>Réseau local — même Wi-Fi ou câble requis</div>
      </div>

      <div style={{width:"100%",maxWidth:520}}>
        <div style={{display:"flex",gap:0}}>
          <button onClick={()=>setTab("host")} style={tabStyle(tab==="host")}>🖥 HÉBERGER</button>
          <button onClick={()=>setTab("join")} style={tabStyle(tab==="join")}>📡 REJOINDRE</button>
        </div>

        <div style={{background:"rgba(8,12,20,.85)",border:"1px solid #1e2a45",borderRadius:"0 6px 6px 6px",padding:24,display:"flex",flexDirection:"column",gap:16}}>
          {tab==="host"&&(
            <>
              <div>
                <div style={{fontSize:9,color:"#9a8462",letterSpacing:2,marginBottom:6}}>VOTRE ADRESSE IP LOCALE</div>
                <div style={{padding:"10px 14px",background:"rgba(4,7,14,.8)",border:"1px solid #2a3550",borderRadius:6,color:"#4fc3f7",fontFamily:"'Cinzel',serif",fontSize:13,letterSpacing:2}}>
                  {hostIp||"Détection en cours…"}
                </div>
                <div style={{fontSize:9,color:"#566080",marginTop:4}}>Partagez cette adresse à l'autre joueur</div>
              </div>
              <p style={{fontFamily:"'Crimson Text',serif",fontSize:13,color:"#a89068",lineHeight:1.7,margin:0}}>
                En hébergeant, vous démarrez un serveur local sur le port <b style={{color:"#4fc3f7"}}>8765</b>. L'autre joueur se connecte depuis le même réseau avec votre IP.
              </p>
              <Btn onClick={startHost}>🖥 DÉMARRER L'HÉBERGEMENT</Btn>
            </>
          )}

          {tab==="join"&&(
            <>
              <div>
                <div style={{fontSize:9,color:"#9a8462",letterSpacing:2,marginBottom:6}}>IP DE L'HÔTE</div>
                <input value={joinIp} onChange={e=>setJoinIp(e.target.value)} placeholder="192.168.1.x"
                  style={{width:"100%",padding:"10px 14px",background:"rgba(4,7,14,.8)",border:"1px solid #2a3550",borderRadius:6,color:"#4fc3f7",fontFamily:"'Cinzel',serif",fontSize:13,outline:"none",boxSizing:"border-box"}}/>
              </div>
              <p style={{fontFamily:"'Crimson Text',serif",fontSize:13,color:"#a89068",lineHeight:1.7,margin:0}}>
                Saisissez l'adresse IP affichée chez l'hôte. Assurez-vous d'être sur le <b style={{color:"#4fc3f7"}}>même réseau local</b>.
              </p>
              <Btn onClick={startJoin}>📡 REJOINDRE LA PARTIE</Btn>
            </>
          )}

          {/* Log */}
          {log.length>0&&(
            <div style={{background:"rgba(2,4,10,.9)",border:"1px solid #0d1a2e",borderRadius:6,padding:"10px 12px",maxHeight:120,overflowY:"auto"}}>
              {log.map((l,i)=>(
                <div key={i} style={{fontSize:10,color:l.color,fontFamily:"'Crimson Text',serif",lineHeight:1.6}}>› {l.msg}</div>
              ))}
            </div>
          )}

          {status==="error"&&(
            <div style={{padding:"12px 16px",background:"rgba(20,5,5,.8)",border:"1px solid #ef535044",borderRadius:6,fontSize:11,color:"#ef9a9a",fontFamily:"'Crimson Text',serif",lineHeight:1.6}}>
              <b>Note technique :</b> Le mode multijoueur nécessite un serveur WebSocket (ex. Node.js) sur votre machine. Lancez le serveur inclus dans le code source, puis utilisez cette interface pour vous connecter.
            </div>
          )}
        </div>
      </div>

      <Btn ghost onClick={()=>setPage("modeselect")}>← Retour aux modes</Btn>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// DECK BUILDER
// ═══════════════════════════════════════════════════
const ALL_ELEMENTS_FILTER=["all","fire","ice","thunder","earth","poison","wind","water","holy","dark","none"];
function DeckPage({save,setSave,notify}){
  const [search,setSearch]=useState("");
  const [filterElem,setFilterElem]=useState("all");
  const [filterLvl,setFilterLvl]=useState("all");
  const [filterExt,setFilterExt]=useState("all");
  const [sortBy,setSortBy]=useState("id");
  const owned=save.collection.map(byId).filter(Boolean);
  const filtered=owned.filter(c=>{
    if(search&&!c.name.toLowerCase().includes(search.toLowerCase()))return false;
    if(filterElem!=="all"){
      if(filterElem==="none"&&c.element!==null)return false;
      if(filterElem!=="none"&&c.element!==filterElem)return false;
    }
    if(filterLvl!=="all"&&c.level!==filterLvl)return false;
    if(filterExt!=="all"){
      const ext=EXTENSIONS.find(e=>e.id===filterExt);
      if(ext?.cardIds&&!ext.cardIds.includes(c.id))return false;
    }
    return true;
  }).sort((a,b)=>{
    if(sortBy==="name")return a.name.localeCompare(b.name);
    if(sortBy==="power")return(b.top+b.right+b.bottom+b.left)-(a.top+a.right+a.bottom+a.left);
    if(sortBy==="level")return b.level-a.level;
    return a.id-b.id;
  });
  const inDeck=id=>save.deck.includes(id);
  const toggle=id=>{
    setSave(s=>{
      if(s.deck.includes(id))return{...s,deck:s.deck.filter(x=>x!==id)};
      if(s.deck.length>=5){notify("5 cartes maximum dans le deck !","#ff4444");return s;}
      return{...s,deck:[...s.deck,id]};
    });
  };
  const fb=(active)=>({padding:"4px 9px",background:active?"rgba(200,168,50,.18)":"rgba(8,12,20,.6)",border:`1px solid ${active?"#c8a832":"#2e3a58"}`,borderRadius:4,color:active?"#c8a832":"#445060",fontFamily:"'Cinzel',serif",fontSize:9,letterSpacing:.5,cursor:"pointer",transition:"all .15s",whiteSpace:"nowrap"});
  return(
    <div style={{minHeight:"100vh",padding:"28px 18px",display:"flex",flexDirection:"column",alignItems:"center",gap:18}}>
      <div style={{width:"100%",maxWidth:900}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:10}}>
          <h2 style={{fontSize:20,letterSpacing:4,margin:0,color:"#c8a832"}}>DECK BUILDER</h2>
          <span style={{fontSize:11,color:"#c8a832",fontWeight:700}}>{save.deck.length}/5</span>
        </div>
        <div style={{display:"flex",gap:7,padding:"12px 14px",background:"rgba(8,12,20,.8)",border:"1px solid #1a2438",borderRadius:8,marginBottom:12,flexWrap:"wrap",minHeight:110,alignItems:"center"}}>
          {[...Array(5)].map((_,i)=>{
            const c=save.deck[i]?byId(save.deck[i]):null;
            return c
              ?<Card key={i} card={c} owner="player" small selected onClick={()=>toggle(c.id)}/>
              :<div key={i} style={{width:72,height:92,border:"1px dashed #1e2a45",borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,opacity:.15}}>+</div>;
          })}
        </div>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Rechercher par nom…"
          style={{width:"100%",padding:"9px 14px",background:"rgba(8,12,20,.8)",border:"1px solid #1e2a45",borderRadius:6,color:"#c8a832",fontFamily:"'Cinzel',serif",fontSize:11,outline:"none",marginBottom:8,boxSizing:"border-box"}}/>
        <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:7,alignItems:"center"}}>
          <span style={{fontSize:8,color:"#9a8462",letterSpacing:1,marginRight:2,minWidth:24}}>EXT</span>
          <select value={filterExt} onChange={e=>setFilterExt(e.target.value)}
            style={{padding:"4px 8px",background:"rgba(8,12,20,.85)",border:`1px solid ${filterExt!=="all"?"#c8a832":"#2e3a58"}`,borderRadius:4,color:filterExt!=="all"?"#c8a832":"#445060",fontFamily:"'Cinzel',serif",fontSize:9,letterSpacing:.5,cursor:"pointer",outline:"none",appearance:"none",paddingRight:22,backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23556070'/%3E%3C/svg%3E")`,backgroundRepeat:"no-repeat",backgroundPosition:"right 7px center"}}>
            {EXTENSIONS.map(ext=>(
              <option key={ext.id} value={ext.id} disabled={!ext.released&&ext.id!=="all"}
                style={{background:"#0a0f1e",color:ext.released?"#c8a832":"#445060"}}>
                {ext.icon} {ext.short}{!ext.released?" (À venir)":""}
              </option>
            ))}
          </select>
          {filterExt!=="all"&&(()=>{
            const ext=EXTENSIONS.find(e=>e.id===filterExt);
            return ext&&<span style={{fontSize:8,color:ext.color,fontFamily:"'Crimson Text',serif",fontStyle:"italic",opacity:.8}}>{ext.name}</span>;
          })()}
        </div>
        <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:7,alignItems:"center"}}>
          <span style={{fontSize:8,color:"#9a8462",letterSpacing:1,marginRight:2,minWidth:24}}>NIV</span>
          {["all",1,2,3,4,5,6,7,8,9].map(l=>(
            <button key={l} onClick={()=>setFilterLvl(l)} style={fb(filterLvl===l)}>{l==="all"?"TOUT":`${l}`}</button>
          ))}
        </div>
        <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:7,alignItems:"center"}}>
          <span style={{fontSize:8,color:"#9a8462",letterSpacing:1,marginRight:2,minWidth:24}}>ELEM</span>
          {ALL_ELEMENTS_FILTER.map(el=>(
            <button key={el} onClick={()=>setFilterElem(el)} style={fb(filterElem===el)}>{el==="all"?"TOUT":el==="none"?"—":ELEM[el]}</button>
          ))}
        </div>
        <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:10,alignItems:"center"}}>
          <span style={{fontSize:8,color:"#9a8462",letterSpacing:1,marginRight:2,minWidth:24}}>TRI</span>
          {[["id","#"],["name","A-Z"],["level","NIV"],["power","FORCE"]].map(([k,label])=>(
            <button key={k} onClick={()=>setSortBy(k)} style={fb(sortBy===k)}>{label}</button>
          ))}
          <span style={{fontSize:8,color:"#7a6845",marginLeft:6}}>{filtered.length} carte{filtered.length!==1?"s":""}</span>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(75px,1fr))",gap:7,maxHeight:"44vh",overflowY:"auto",paddingRight:4}}>
          {filtered.map(card=>(
            <Card key={card.id} card={card} owner="player" small
              selected={inDeck(card.id)}
              dim={save.deck.length>=5&&!inDeck(card.id)}
              onClick={()=>toggle(card.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// COLLECTION
// ═══════════════════════════════════════════════════
function CardModal({card,owned,onClose,onPrev,onNext}){
  useEffect(()=>{
    const h=(e)=>{if(e.key==="Escape")onClose();if(e.key==="ArrowLeft")onPrev();if(e.key==="ArrowRight")onNext();};
    window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h);
  },[onClose,onPrev,onNext]);
  return(
    <div onClick={onClose} style={{position:"fixed",inset:0,zIndex:500,background:"rgba(2,5,12,.87)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",animation:"modalBg .25s ease"}}>
      <div onClick={e=>e.stopPropagation()} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:18,animation:"modalIn .3s cubic-bezier(.34,1.56,.64,1)",padding:"30px 26px",background:"linear-gradient(145deg,#0d1422,#111a2e,#0d1422)",border:`1px solid ${owned?card.color+"88":"#566080"}`,borderRadius:14,boxShadow:`0 0 60px ${owned?card.color+"44":"#00000088"},0 0 120px rgba(0,0,0,.6)`,maxWidth:340,width:"90%",position:"relative"}}>
        <button onClick={onClose} style={{position:"absolute",top:10,right:12,background:"none",border:"none",color:"#445060",fontSize:18,cursor:"pointer",padding:4}}
          onMouseEnter={e=>e.target.style.color="#c8a832"} onMouseLeave={e=>e.target.style.color="#445060"}>✕</button>
        <div style={{transform:"scale(1.55)",margin:"22px 0 14px"}}><Card card={card} owner="player" faceDown={!owned}/></div>
        {owned?(
          <>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:19,fontWeight:700,letterSpacing:2,color:card.color,textShadow:`0 0 18px ${card.color}88`}}>{card.name}</div>
              <div style={{display:"flex",justifyContent:"center",gap:3,marginTop:8}}>
                {Array(9).fill(0).map((_,i)=><span key={i} style={{fontSize:18,color:card.color,opacity:i<card.level?1:.12,textShadow:i<card.level?`0 0 10px ${card.color}88`:"none",lineHeight:1}}>★</span>)}
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px 28px",padding:"14px 20px",background:`linear-gradient(135deg,${card.color}0a,rgba(5,8,16,.7))`,border:`1px solid ${card.color}33`,borderRadius:8,width:"100%"}}>
              {[["Niveau",card.level],["Élément",card.element?`${ELEM[card.element]} ${card.element}`:"—"],["Haut",card.top===10?"A":card.top],["Droite",card.right===10?"A":card.right],["Bas",card.bottom===10?"A":card.bottom],["Gauche",card.left===10?"A":card.left]].map(([label,val])=>(
                <div key={label}>
                  <div style={{fontSize:8,color:card.color,letterSpacing:1,marginBottom:3}}>{label.toUpperCase()}</div>
                  <div style={{fontSize:15,fontWeight:"bold",color:"#e8c84a",textShadow:"0 0 8px #e8c84a55"}}>{val}</div>
                </div>
              ))}
            </div>
            <div style={{fontSize:10,letterSpacing:4,color:card.color+"55",borderTop:`1px solid ${card.color}1a`,paddingTop:10,width:"100%",textAlign:"center"}}>N° {String(card.id).padStart(3,"0")}</div>
          </>
        ):(
          <div style={{textAlign:"center",padding:"0 10px"}}>
            <div style={{fontSize:22,color:"#566080",marginBottom:8}}>???</div>
            <div style={{fontSize:11,color:"#566080",fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>Carte non obtenue. Affrontez des adversaires pour la découvrir.</div>
          </div>
        )}
        <div style={{display:"flex",gap:10,marginTop:2}}>
          {[["◀ Préc.",onPrev],["Suiv. ▶",onNext]].map(([label,fn])=>(
            <button key={label} onClick={fn} style={{background:"rgba(10,15,25,.8)",border:"1px solid #1e2a45",borderRadius:5,color:"#556070",fontFamily:"'Cinzel',serif",fontSize:10,letterSpacing:1,padding:"7px 16px",cursor:"pointer",transition:"all .2s"}}
              onMouseEnter={e=>{e.target.style.borderColor="#c8a832";e.target.style.color="#c8a832";}} onMouseLeave={e=>{e.target.style.borderColor="#2e3a58";e.target.style.color="#556070";}}>{label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CollPage({save}){
  const [lvl,setLvl]=useState("all");
  const [filterExt,setFilterExt]=useState("all");
  const [zoom,setZoom]=useState(null);
  // Filtre par extension
  const extCardIds=filterExt==="all"?null:(EXTENSIONS.find(e=>e.id===filterExt)?.cardIds||null);
  // lvl: "all" | 1 | 2 | 3 | 4 | "5+"
  const all=(()=>{
    let cards=ALL_CARDS;
    if(extCardIds!==null) cards=cards.filter(c=>extCardIds.includes(c.id));
    if(lvl!=="all") cards=lvl==="5+"?cards.filter(c=>c.level>=5):cards.filter(c=>c.level===lvl);
    return cards;
  })();
  const owned=id=>save.collection.includes(id);
  const pct=Math.round(save.collection.length/ALL_CARDS.length*100);
  const zoomIdx=zoom!=null?ALL_CARDS.findIndex(c=>c.id===zoom):-1;
  const goTo=(d)=>setZoom(ALL_CARDS[(zoomIdx+d+ALL_CARDS.length)%ALL_CARDS.length].id);
  const FILTERS=[["all","TOUT"],[1,"LVL 1"],[2,"LVL 2"],[3,"LVL 3"],[4,"LVL 4"],["5+","LVL 5+"]];
  const curExt=EXTENSIONS.find(e=>e.id===filterExt)||EXTENSIONS[0];
  return(
    <div style={{minHeight:"100vh",padding:"28px 18px",display:"flex",flexDirection:"column",alignItems:"center",gap:18}}>
      {zoom!=null&&<CardModal card={ALL_CARDS[zoomIdx]} owned={owned(zoom)} onClose={()=>setZoom(null)} onPrev={()=>goTo(-1)} onNext={()=>goTo(1)}/>}
      <div style={{width:"100%",maxWidth:900}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:10}}>
          <h2 style={{fontSize:20,letterSpacing:4,margin:0,color:"#c8a832"}}>COLLECTION</h2>
          <span style={{fontSize:11,color:"#c8a832",fontWeight:700,letterSpacing:1}}>{save.collection.length}/{ALL_CARDS.length} cartes — {pct}%</span>
        </div>
        <div style={{height:3,background:"#111c2e",borderRadius:3,marginBottom:14,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#c8a832,#f5e090)",transition:"width .5s"}}/>
        </div>
        {/* Extension selector */}
        <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:12,flexWrap:"wrap"}}>
          <span style={{fontSize:8,color:"#9a8462",letterSpacing:2,fontFamily:"'Cinzel',serif"}}>EXTENSION</span>
          <select value={filterExt} onChange={e=>{setFilterExt(e.target.value);setLvl("all");}}
            style={{padding:"5px 26px 5px 10px",background:"rgba(8,12,20,.85)",border:`1px solid ${filterExt!=="all"?curExt.color+"88":"#2e3a58"}`,borderRadius:5,color:filterExt!=="all"?curExt.color:"#c8a832",fontFamily:"'Cinzel',serif",fontSize:10,letterSpacing:.5,cursor:"pointer",outline:"none",appearance:"none",backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23556070'/%3E%3C/svg%3E")`,backgroundRepeat:"no-repeat",backgroundPosition:"right 8px center",boxShadow:filterExt!=="all"?`0 0 10px ${curExt.color}22`:"none",transition:"all .2s"}}>
            {EXTENSIONS.map(ext=>(
              <option key={ext.id} value={ext.id} disabled={!ext.released&&ext.id!=="all"}
                style={{background:"#0a0f1e",color:ext.released?"#c8a832":"#445060"}}>
                {ext.icon} {ext.name}{!ext.released?" — À venir":""}
              </option>
            ))}
          </select>
          {filterExt!=="all"&&(
            <div style={{display:"flex",alignItems:"center",gap:6}}>
              {curExt.released?(
                <span style={{fontSize:10,color:curExt.color+"aa",fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>
                  {all.filter(c=>save.collection.includes(c.id)).length}/{curExt.cardIds?.length||0} cartes
                </span>
              ):(
                <span style={{fontSize:9,color:"#445060",fontFamily:"'Cinzel',serif",letterSpacing:1,border:"1px solid #1e2438",borderRadius:3,padding:"2px 7px"}}>
                  🔒 À VENIR
                </span>
              )}
            </div>
          )}
        </div>
        <div style={{display:"flex",gap:5,marginBottom:14,flexWrap:"wrap"}}>
          {FILTERS.map(([key,label])=>(
            <button key={key} onClick={()=>setLvl(key)} style={{padding:"5px 12px",background:lvl===key?"rgba(200,168,50,.18)":"rgba(8,12,20,.6)",border:`1px solid ${lvl===key?"#c8a832":"#2e3a58"}`,borderRadius:4,color:lvl===key?"#c8a832":"#445060",fontFamily:"'Cinzel',serif",fontSize:9,letterSpacing:1,cursor:"pointer",transition:"all .15s"}}>
              {label}
            </button>
          ))}
          <span style={{fontSize:8,color:"#7a6845",marginLeft:4,alignSelf:"center"}}>{all.length} carte{all.length>1?"s":""}</span>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(77px,1fr))",gap:8}}>
          {all.length===0&&(
            <div style={{gridColumn:"1/-1",padding:"40px 20px",textAlign:"center",border:"1px dashed #1e2438",borderRadius:10,color:"#2e3a58"}}>
              <div style={{fontSize:36,marginBottom:12,opacity:.3}}>{curExt.icon}</div>
              <div style={{fontFamily:"'Cinzel',serif",fontSize:11,letterSpacing:2,marginBottom:6}}>
                {curExt.released?"AUCUNE CARTE":"EXTENSION À VENIR"}
              </div>
              <div style={{fontFamily:"'Crimson Text',serif",fontSize:12,fontStyle:"italic",color:"#3a4a60",maxWidth:300,margin:"0 auto",lineHeight:1.7}}>
                {curExt.description}
              </div>
            </div>
          )}
          {all.map(card=>{
            return(
            <div key={card.id} onClick={()=>setZoom(card.id)}
              style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,opacity:owned(card.id)?1:.35,filter:owned(card.id)?"none":"grayscale(1)",transition:"opacity .2s,transform .15s",cursor:"pointer",position:"relative"}}
              onMouseEnter={e=>e.currentTarget.style.transform="scale(1.08)"}
              onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
              <Card card={card} owner={owned(card.id)?"player":"ai"} small faceDown={!owned(card.id)}/>
              <div style={{fontSize:6,color:owned(card.id)?"#8a6830":"#7a6845",textAlign:"center",maxWidth:74,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontFamily:"'Cinzel',serif",letterSpacing:.3}}>
                {owned(card.id)?card.name:"???"}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// LORE DATA — 8 chapitres, débloqués par paliers de collection
// ═══════════════════════════════════════════════════
const LORE_CHAPTERS = [
  {
    id: 1,
    unlock: 0,
    title: "La Genèse des Cartes",
    subtitle: "Le Commencement du Jeu",
    icon: "✦",
    color: "#c8a832",
    art: "🌅",
    paragraphs: [
      "Avant que les guerres ne dévastent le continent, avant que les GFs ne fussent invoquées pour la première fois, il existait un art ancien : celui de capturer l'essence des créatures dans des éclats de cristal aplati. Les premiers chasseurs de monstres, errant dans les plaines de Galbadia, découvrirent que certaines bêtes mourantes laissaient derrière elles une empreinte lumineuse — un résidu d'âme cristallisé en une fine lamelle translucide.",
      "Ces fragments, appelés *Tessons d'Écho*, portaient la force vitale de la créature en leur surface. Un alchimiste du nom de Cid Averon — ancêtre lointain du Directeur de Garden — comprit le premier que ces tessons pouvaient être façonnés, polis, gravés de chiffres représentant la puissance de chaque flanc de l'être disparu. Ainsi naquit la première carte : celle du Geezard, humble lézard des marécages de Timber.",
      "La règle fondamentale émergea naturellement : place ta carte, confronte ses valeurs à celles de ton adversaire. Le flanc le plus fort capture. Simple. Universel. Immuable. En moins d'une génération, le jeu se répandit des ruelles de Deling City jusqu'aux villages de pêcheurs de Fishermans Horizon, unifiant sous une même passion des peuples que tout opposait.",
      "On dit que la première partie officielle fut jouée sur le pont d'un navire marchand, entre un soldat galbadien et un marchand esthar, à l'aube d'un traité de paix. Ils jouèrent toute la nuit. Au matin, ils étaient frères.",
    ],
  },
  {
    id: 2,
    unlock: 10,
    title: "Les Joueurs de Légende",
    subtitle: "Ceux qui ont forgé les règles",
    icon: "⚔",
    color: "#5b8fd4",
    art: "🏛️",
    paragraphs: [
      "Il y eut d'abord *Aria la Tisseuse*, fille d'une constellatrice nomade. Elle apprit le jeu à sept ans en observant les marchands d'Esthar, et inventa le concept du *deck composé* : cinq cartes choisies non au hasard mais avec une intention, une narration intérieure. Elle disait : « Un deck est une phrase. Chaque carte est un mot. Si tu ne sais pas ce que tu veux dire, tu perds. »",
      "*Corvus le Forgeron* fut le premier à théoriser les règles Plus et Identique. En forgeant des armes à double tranchant, il comprit qu'un coup n'est pas isolé — il résonne. Deux valeurs égales qui se renforcent mutuellement : voilà la règle Identique. Deux sommes qui s'équilibrent : voilà la règle Plus. Il les codifa dans un traité de cent pages que l'on conserve encore, manuscrit, dans les archives de Balamb Garden.",
      "*Solène la Gardienne* introduisit les éléments dans le jeu. Observant que les monstres des côtes étaient différents de ceux des volcans, elle imprima sur chaque carte le signe de son élément natal. Une carte de feu sur une case de feu brûle plus fort — ses valeurs s'élèvent par résonance avec la terre sous elle. Ce fut la règle Élémentaire, aujourd'hui utilisée dans les tournois les plus sophistiqués.",
      "Ces trois joueurs — Aria, Corvus, Solène — sont représentés dans une fresque à Balamb Garden. On les appelle les *Trois Fondateurs*. Chaque année, lors du tournoi annuel des SeeD, un moment de silence leur est dédié avant la première partie.",
    ],
  },
  {
    id: 3,
    unlock: 20,
    title: "L'Ère des Tournaments",
    subtitle: "Quand le jeu devient art de guerre",
    icon: "🏆",
    color: "#ff8a65",
    art: "⚡",
    paragraphs: [
      "Avec la montée en puissance des Gardens et l'institutionnalisation des SeeD, le Triple Triad cessa d'être un simple passe-temps. Les commandants militaires réalisèrent que les joueurs d'élite possédaient des qualités indispensables : lecture de l'adversaire, anticipation à plusieurs coups, sang-froid sous pression. Jouer au Triple Triad devint une matière obligatoire dans le cursus SeeD, notée comme l'escrime et la stratégie.",
      "Les premières ligues officielles virent le jour sous l'égide du Directeur Cid. Chaque Garden possédait son équipe, et les confrontations inter-Gardens remplaçaient souvent des conflits qui, autrement, auraient dégénéré en escarmouches. On raconte que l'accord de non-aggression entre Balamb et Galbadia Garden fut scellé non par un traité diplomatique, mais par une partie de Triple Triad de sept heures entre leurs deux directeurs respectifs.",
      "La règle *Mort Subite* fut inventée pour les finales. Trois manches, enjeux croissants — les perdants cèdent leurs cartes. Cette règle introduisit une tension psychologique inédite : perdre une carte de niveau élevé pouvait ruiner des semaines de collection. Les joueurs commencèrent à composer des decks *défensifs*, à étudier les habitudes adverses, à bluffer. Le jeu muta en art.",
      "Le tournoi annuel de Balamb Garden, connu sous le nom de *La Grande Lame*, attire encore aujourd'hui les meilleurs joueurs du continent. Le gagnant reçoit une carte exclusive de niveau 9, forgée par les artisans de FH, et le titre honorifique de *Maître des Plateaux*.",
    ],
  },
  {
    id: 4,
    unlock: 30,
    title: "Les Cartes Maudites",
    subtitle: "Ce que certains préfèrent oublier",
    icon: "💀",
    color: "#ab47bc",
    art: "🌑",
    paragraphs: [
      "Tout ne fut pas lumière dans l'histoire du Triple Triad. Durant la période sombre connue sous le nom de *Compression Temporelle*, des cartes d'un genre nouveau firent leur apparition : les cartes Maudites. Forgées non pas à partir de créatures vaincues loyalement, mais à partir de l'énergie des morts en bataille, elles portaient une corruption invisible dans leurs valeurs.",
      "Ces cartes gagnaient systématiquement. Pas parce que leurs chiffres étaient plus élevés — ils ne l'étaient pas toujours — mais parce que leur simple présence sur le plateau perturbait le joueur adverse, induisant des erreurs, des oublis, des sueurs froides inexpliquées. Le Comité de Triple Triad les interdit en tournoi officiel. Mais elles continuèrent de circuler, en sous-main, dans les marchés noirs de Timber.",
      "On dit que *Zéphyr l'Enfant du Vent Maudit* possède encore plusieurs de ces cartes dans son deck. Qu'il les joue jamais — il n'en a pas besoin. Il suffit que son adversaire sache qu'elles existent, quelque part dans ses cinq, pour que le doute s'installe. Le doute est sa vraie arme.",
      "Le Comité enquête encore sur l'origine de ces cartes. Certains chercheurs pensent qu'elles sont liées aux expériences du laboratoire de Sorceress Adel sur l'énergie des GFs. D'autres murmurent le nom de Ultimecia. Personne ne connaît la vérité — ou plutôt, personne n'ose la dire.",
    ],
  },
  {
    id: 5,
    unlock: 40,
    title: "La Règle Totale",
    subtitle: "Le pacte entre les maîtres",
    icon: "♾",
    color: "#ef5350",
    art: "🔥",
    paragraphs: [
      "La *Règle Totale* ne fut pas inventée. Elle émergea. Un soir, à Dollet, deux joueurs d'une virtuosité telle que les spectateurs retenaient leur souffle se retrouvèrent face à face. Après leur partie — que l'un gagna d'un cheveu — ils comprirent que l'enjeu habituel d'une seule carte ne suffisait plus à honorer la beauté de ce qu'ils venaient d'accomplir.",
      "Ils jouèrent une deuxième partie, sans règles préétablies cette fois. La mise : tout. Le deck entier du perdant reviendrait au vainqueur. Ce fut la plus longue partie jamais jouée à Dollet. Neuf heures. Deux hommes. Un plateau. Au matin, l'un repartit avec dix cartes de plus. L'autre repartit avec quelque chose d'autre : la légende.",
      "La règle se propagea parmi les maîtres comme une promesse sacrée. On ne propose la Règle Totale qu'à quelqu'un que l'on respecte assez pour lui offrir la chance de tout gagner — ou de tout perdre. C'est un acte d'estime autant que de défi. Accepter, c'est dire : *je suis ton égal. Je l'accepte entièrement.*",
      "Aujourd'hui, *Némésis* est le seul adversaire qui propose systématiquement la Règle Totale. Son identité est inconnue. Son deck est légendaire. Ceux qui l'ont affronté et survécu ne parlent pas de leur défaite — mais on les reconnaît dans leur regard : quelque chose y a changé. Comme si, dans ces neuf cellules du plateau, ils avaient vu quelque chose d'irréversible.",
    ],
  },
  {
    id: 6,
    unlock: 55,
    title: "Les Gardes-du-Temps",
    subtitle: "L'ordre secret des collectionneurs",
    icon: "⏳",
    color: "#4db6ac",
    art: "🌿",
    paragraphs: [
      "Peu de gens savent que derrière le commerce apparent des cartes — les échanges dans les rues, les tournois publics — existe un ordre discret appelé les *Gardes-du-Temps*. Fondé deux siècles avant la naissance de Squall Leonhart, cet ordre a pour mission de préserver les cartes originales : celles forgées du vivant des premières créatures, avant que les techniques de reproduction industrielle ne standardisent leur fabrication.",
      "Une carte originale se distingue d'une reproduction par des détails imperceptibles à l'œil nu : un léger reflet irisé sur le flanc gauche, un infime tremblement dans les chiffres gravés, comme si la mémoire de la créature pulsait encore à l'intérieur. Les Gardes-du-Temps possèdent des milliers de ces originaux, conservés dans des coffres de verre traité contre l'humidité, dans une salle secrète quelque part sous Fishermans Horizon.",
      "*Kronos le Dévoreur du Temps* est le Grand Archiviste actuel de cet ordre. On ne le voit jamais sans gants. Il dit que ses mains ont touché trop d'originaux pour pouvoir supporter la texture banale du monde ordinaire. Ses adversaires au Triple Triad décrivent ses mouvements comme « chirurgicaux » — il pose chaque carte comme on dépose un objet sacré.",
      "L'ordre accepte rarement de nouveaux membres. La procédure d'admission est simple en apparence : jouer une partie contre un Garde-du-Temps avec un deck de son choix. Si l'on gagne, on entre. Si l'on perd, on reçoit une lettre polie et on n'entend plus jamais parler d'eux. Beaucoup ont essayé. Très peu ont gagné.",
    ],
  },
  {
    id: 7,
    unlock: 70,
    title: "La Carte Ultime",
    subtitle: "Ce que personne n'a encore trouvé",
    icon: "✨",
    color: "#ffd700",
    art: "🌟",
    paragraphs: [
      "Les rumeurs circulent depuis des décennies : il existerait une *Carte Zéro*. Non pas la carte numérotée zéro dans un jeu standard, mais une carte qui précède toutes les autres — forgée avant même que Cid Averon ne pose ses premiers tessons sur sa table d'alchimiste. Une carte qui n'appartient à aucun adversaire, à aucune collection, à aucun monde connu.",
      "Les descriptions varient selon qui les rapporte. Certains disent qu'elle est entièrement noire, sans valeur inscrite sur aucun flanc — et qu'elle capturait malgré tout tout ce qu'on posait à côté d'elle. D'autres disent qu'elle représente non pas une créature mais un concept : le vide. L'absence. Le moment qui précède le premier coup.",
      "Un chercheur de Trabia Garden, après dix ans de fouilles dans les archives esthariens, publia un mémoire de trois cents pages concluant que la Carte Zéro n'était pas mythique mais temporellement déplacée — qu'elle existait dans une ligne temporelle adjacente, rendue inaccessible par les événements de la Compression Temporelle. La communauté académique l'ignora. Ses étudiants l'appelaient *le fou du plateau*. Il mourut avec un sourire.",
      "Aujourd'hui encore, lors de certains tournois, des joueurs rapportent avoir vu, l'espace d'un instant, une carte qu'ils ne reconnaissent pas dans leur deck — et qui disparaît dès qu'ils tentent de la saisir. Coïncidences. Fatigue. Ou peut-être : la Carte Zéro joue à son propre jeu, et nous sommes tous dans son deck.",
    ],
  },
  {
    id: 8,
    unlock: 90,
    title: "Némésis — L'Ombre Ultime",
    subtitle: "Qui est vraiment derrière ce masque ?",
    icon: "👁",
    color: "#b0bec5",
    art: "🌑",
    paragraphs: [
      "On ne sait pas depuis quand Némésis joue. Les archives les plus anciennes du Comité mentionnent un joueur sans visage dès le premier tournoi officiel — mais impossible de confirmer qu'il s'agit du même. Ce qui est certain : partout où Némésis apparaît, le niveau du jeu monte. Ses adversaires jouent mieux qu'ils ne l'ont jamais fait. Et perdent quand même.",
      "Ceux qui l'ont vu en chair — si tant est qu'il ait une chair — décrivent toujours la même chose : un calme absolu. Pas la sérénité du maître confiant. Quelque chose d'autre. Comme si le résultat de la partie ne l'intéressait pas. Comme si ce qu'il cherchait n'était pas dans les cartes mais dans ce que les cartes révèlent de l'adversaire.",
      "Certains théoriciens pensent que Némésis n'est pas une personne mais un rôle — passé de joueur en joueur à travers les générations, hérité comme une tradition secrète, un flambeau noir transmis à celui jugé digne de porter l'épreuve ultime. D'autres croient que c'est une intelligence artificielle construite par les ingénieurs d'Esthar, capable de simuler deux millions de parties par seconde.",
      "La vérité est peut-être plus simple. La vérité est peut-être que Némésis joue depuis si longtemps qu'il a cessé d'être un joueur. Il est devenu le jeu lui-même. Et quand tu t'assoies face à lui, tu ne joues pas contre un adversaire. Tu joues contre ce que le Triple Triad est réellement : un miroir. Et ce miroir ne ment jamais.",
    ],
  },
];

// ═══════════════════════════════════════════════════
// HISTOIRE PAGE
// ═══════════════════════════════════════════════════
function HistoirePage({ save, setPage }) {
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [readingChapter, setReadingChapter] = useState(null);
  const [revealedPara, setRevealedPara] = useState(0);
  const count = save.collection.length;

  const isUnlocked = (ch) => count >= ch.unlock;

  const openChapter = (ch) => {
    if (!isUnlocked(ch)) return;
    setReadingChapter(ch);
    setRevealedPara(0);
    setTimeout(() => setRevealedPara(1), 100);
    setTimeout(() => setRevealedPara(2), 500);
    setTimeout(() => setRevealedPara(3), 900);
    setTimeout(() => setRevealedPara(4), 1300);
  };

  const chapter = LORE_CHAPTERS.find(c => c.id === selectedChapter);
  const unlocked = isUnlocked(chapter);

  // Next unlock info
  const nextLocked = LORE_CHAPTERS.find(c => !isUnlocked(c));

  return (
    <div style={{ minHeight: "100vh", padding: "28px 18px", display: "flex", flexDirection: "column", alignItems: "center", gap: 22, animation: "fi .5s ease" }}>

      {/* Reading modal */}
      {readingChapter && (
        <div onClick={() => setReadingChapter(null)}
          style={{ position: "fixed", inset: 0, zIndex: 500, background: "rgba(2,4,10,.93)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", animation: "modalBg .3s ease", padding: "20px 16px" }}>
          <div onClick={e => e.stopPropagation()}
            style={{ maxWidth: 680, width: "100%", maxHeight: "85vh", overflowY: "auto", background: "linear-gradient(160deg,#090e1c,#0e1628,#090e1c)", border: `1px solid ${readingChapter.color}44`, borderRadius: 14, padding: "36px 40px", boxShadow: `0 0 80px ${readingChapter.color}18, 0 0 160px rgba(0,0,0,.9)`, animation: "modalIn .35s cubic-bezier(.34,1.56,.64,1)", position: "relative" }}>

            {/* Decorative top rule */}
            <div style={{ position: "absolute", top: 0, left: "10%", right: "10%", height: 1, background: `linear-gradient(90deg,transparent,${readingChapter.color}66,transparent)` }} />

            <button onClick={() => setReadingChapter(null)}
              style={{ position: "absolute", top: 14, right: 18, background: "none", border: "none", color: "#445060", fontSize: 18, cursor: "pointer", fontFamily: "'Cinzel',serif", transition: "color .2s" }}
              onMouseEnter={e => e.target.style.color = "#c8a832"}
              onMouseLeave={e => e.target.style.color = "#445060"}>✕</button>

            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div style={{ fontSize: 38, marginBottom: 10, filter: `drop-shadow(0 0 18px ${readingChapter.color}88)` }}>{readingChapter.art}</div>
              <div style={{ fontSize: 8, letterSpacing: 5, color: readingChapter.color + "88", marginBottom: 6 }}>CHAPITRE {readingChapter.id}</div>
              <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 900, letterSpacing: 3, color: readingChapter.color, margin: "0 0 6px", textShadow: `0 0 28px ${readingChapter.color}44` }}>{readingChapter.title}</h2>
              <div style={{ fontSize: 11, color: readingChapter.color + "77", fontFamily: "'Crimson Text',serif", fontStyle: "italic", letterSpacing: 1 }}>{readingChapter.subtitle}</div>
            </div>

            {/* Ornament */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
              <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,transparent,${readingChapter.color}33)` }} />
              <span style={{ color: readingChapter.color + "66", fontSize: 12 }}>✦</span>
              <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,${readingChapter.color}33,transparent)` }} />
            </div>

            {/* Paragraphs */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              {readingChapter.paragraphs.map((para, i) => {
                const visible = i < revealedPara;
                // Handle *italic* markdown inline
                const parts = para.split(/\*([^*]+)\*/g);
                return (
                  <p key={i} style={{
                    fontFamily: "'Crimson Text',serif",
                    fontSize: "clamp(14px,2vw,16px)",
                    color: "#9a8060",
                    lineHeight: 1.9,
                    margin: 0,
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(12px)",
                    transition: "opacity .6s ease, transform .6s ease",
                    textAlign: "justify",
                  }}>
                    {parts.map((part, j) =>
                      j % 2 === 1
                        ? <em key={j} style={{ color: readingChapter.color + "cc", fontStyle: "italic" }}>{part}</em>
                        : part
                    )}
                  </p>
                );
              })}
            </div>

            {/* Bottom ornament */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 32 }}>
              <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,transparent,${readingChapter.color}22)` }} />
              <span style={{ color: readingChapter.color + "44", fontSize: 10 }}>✦ ✦ ✦</span>
              <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,${readingChapter.color}22,transparent)` }} />
            </div>

            <div style={{ textAlign: "center", marginTop: 20 }}>
              <button onClick={() => setReadingChapter(null)}
                style={{ background: "none", border: `1px solid ${readingChapter.color}44`, borderRadius: 4, color: readingChapter.color + "88", fontFamily: "'Cinzel',serif", fontSize: 9, letterSpacing: 2, padding: "8px 20px", cursor: "pointer", transition: "all .2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = readingChapter.color; e.currentTarget.style.color = readingChapter.color; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = readingChapter.color + "44"; e.currentTarget.style.color = readingChapter.color + "88"; }}>
                FERMER LE PARCHEMIN
              </button>
            </div>

            <div style={{ position: "absolute", bottom: 0, left: "10%", right: "10%", height: 1, background: `linear-gradient(90deg,transparent,${readingChapter.color}44,transparent)` }} />
          </div>
        </div>
      )}

      {/* Page header */}
      <div style={{ textAlign: "center", width: "100%", maxWidth: 860 }}>
        <div style={{ fontSize: 8, letterSpacing: 5, color: "#8a7050", marginBottom: 8 }}>✦ CODEX ✦</div>
        <h2 style={{ fontSize: 22, letterSpacing: 5, margin: "0 0 6px", color: "#c8a832" }}>HISTOIRE</h2>
        <p style={{ fontFamily: "'Crimson Text',serif", fontSize: 13, color: "#a89068", margin: 0, fontStyle: "italic" }}>
          Collectionnez des cartes pour révéler les secrets du monde Triple Triad
        </p>
      </div>

      {/* Progress bar */}
      <div style={{ width: "100%", maxWidth: 860 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <span style={{ fontSize: 9, color: "#8a7050", letterSpacing: 2 }}>PROGRESSION DU CODEX</span>
          <span style={{ fontSize: 10, color: "#c8a832", fontWeight: 700 }}>
            {LORE_CHAPTERS.filter(c => isUnlocked(c)).length}/{LORE_CHAPTERS.length} chapitres
          </span>
        </div>
        <div style={{ height: 4, background: "#0d1a2e", borderRadius: 4, overflow: "hidden", position: "relative" }}>
          <div style={{ height: "100%", width: `${(LORE_CHAPTERS.filter(c => isUnlocked(c)).length / LORE_CHAPTERS.length) * 100}%`, background: "linear-gradient(90deg,#c8a832,#f5e090)", borderRadius: 4, transition: "width .6s ease", boxShadow: "0 0 10px #c8a83266" }} />
          {/* Unlock tick marks */}
          {LORE_CHAPTERS.slice(1).map(ch => (
            <div key={ch.id} style={{ position: "absolute", top: 0, bottom: 0, left: `${(ch.id - 1) / LORE_CHAPTERS.length * 100}%`, width: 1, background: isUnlocked(ch) ? ch.color + "66" : "#2a3858" }} />
          ))}
        </div>
        {nextLocked && (
          <div style={{ marginTop: 5, fontSize: 9, color: "#8a7050", textAlign: "right" }}>
            Prochain déblocage à <span style={{ color: "#c8a832" }}>{nextLocked.unlock} cartes</span> — il vous en manque <span style={{ color: "#ef9a9a" }}>{nextLocked.unlock - count}</span>
          </div>
        )}
      </div>

      {/* Main layout: chapter list + preview */}
      <div style={{ display: "flex", gap: 16, width: "100%", maxWidth: 860, alignItems: "flex-start", flexWrap: "wrap" }}>

        {/* Left: chapter list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 230, flex: "0 0 auto" }}>
          {LORE_CHAPTERS.map(ch => {
            const locked = !isUnlocked(ch);
            const sel = selectedChapter === ch.id;
            return (
              <div key={ch.id}
                onClick={() => !locked && setSelectedChapter(ch.id)}
                style={{
                  padding: "11px 16px", borderRadius: 8, cursor: locked ? "not-allowed" : "pointer",
                  background: sel ? `linear-gradient(135deg,${ch.color}14,${ch.color}06)` : "rgba(8,12,20,.55)",
                  border: `1px solid ${sel ? ch.color + "55" : locked ? "#0e1628" : "#2a3858"}`,
                  transition: "all .2s",
                  opacity: locked ? 0.45 : 1,
                  boxShadow: sel ? `0 0 16px ${ch.color}18` : "none",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={e => { if (!locked && !sel) e.currentTarget.style.borderColor = ch.color + "33"; }}
                onMouseLeave={e => { if (!locked && !sel) e.currentTarget.style.borderColor = "#2a3858"; }}>

                {/* Locked shimmer */}
                {locked && (
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,transparent 40%,rgba(255,255,255,.02) 50%,transparent 60%)", backgroundSize: "200% 100%", animation: "shimmer 3s linear infinite" }} />
                )}

                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 16, opacity: locked ? 0.3 : 1, filter: locked ? "grayscale(1)" : "none" }}>
                    {locked ? "🔒" : ch.icon}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: sel ? ch.color : locked ? "#566080" : "#b8a070", letterSpacing: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {locked ? "???" : ch.title}
                    </div>
                    <div style={{ fontSize: 8, color: locked ? "#2a3858" : "#8a7050", marginTop: 2, letterSpacing: .5 }}>
                      {locked ? `🔒 ${ch.unlock} cartes requises` : `Chapitre ${ch.id}`}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: preview panel */}
        {chapter && (
          <div style={{ flex: 1, minWidth: 280, background: "rgba(7,11,20,.75)", border: `1px solid ${unlocked ? chapter.color + "33" : "#0e1628"}`, borderRadius: 12, padding: "26px 28px", animation: "fi .3s ease", position: "relative", overflow: "hidden" }}>

            {/* Corner decoration */}
            <div style={{ position: "absolute", top: 0, right: 0, width: 60, height: 60, background: `radial-gradient(circle at 100% 0%,${chapter.color}0e,transparent 70%)`, pointerEvents: "none" }} />

            {unlocked ? (
              <>
                <div style={{ textAlign: "center", marginBottom: 20 }}>
                  <div style={{ fontSize: 44, marginBottom: 8, filter: `drop-shadow(0 0 20px ${chapter.color}66)`, animation: "sf 4s ease-in-out infinite" }}>{chapter.art}</div>
                  <div style={{ fontSize: 8, color: chapter.color + "77", letterSpacing: 4, marginBottom: 6 }}>CHAPITRE {chapter.id} — DÉBLOQUÉ</div>
                  <h3 style={{ fontSize: 18, fontWeight: 900, letterSpacing: 2, color: chapter.color, margin: "0 0 5px", textShadow: `0 0 22px ${chapter.color}44` }}>{chapter.title}</h3>
                  <div style={{ fontSize: 11, color: chapter.color + "77", fontFamily: "'Crimson Text',serif", fontStyle: "italic" }}>{chapter.subtitle}</div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0" }}>
                  <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,transparent,${chapter.color}22)` }} />
                  <span style={{ fontSize: 9, color: chapter.color + "55" }}>✦</span>
                  <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg,${chapter.color}22,transparent)` }} />
                </div>

                {/* First paragraph preview */}
                <p style={{ fontFamily: "'Crimson Text',serif", fontSize: 14, color: "#b8a070", lineHeight: 1.8, margin: "0 0 20px", display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {chapter.paragraphs[0]}
                </p>

                {/* Para count */}
                <div style={{ display: "flex", gap: 4, marginBottom: 18 }}>
                  {chapter.paragraphs.map((_, i) => (
                    <div key={i} style={{ flex: 1, height: 2, borderRadius: 2, background: chapter.color + "44" }} />
                  ))}
                </div>

                <div style={{ textAlign: "center" }}>
                  <button onClick={() => openChapter(chapter)}
                    style={{
                      background: `linear-gradient(135deg,${chapter.color}18,${chapter.color}08)`,
                      border: `1px solid ${chapter.color}55`,
                      borderRadius: 6, color: chapter.color,
                      fontFamily: "'Cinzel',serif", fontSize: 11, letterSpacing: 2,
                      padding: "12px 30px", cursor: "pointer", transition: "all .2s",
                      boxShadow: `0 0 20px ${chapter.color}18`,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = `linear-gradient(135deg,${chapter.color}28,${chapter.color}14)`; e.currentTarget.style.boxShadow = `0 0 30px ${chapter.color}33`; }}
                    onMouseLeave={e => { e.currentTarget.style.background = `linear-gradient(135deg,${chapter.color}18,${chapter.color}08)`; e.currentTarget.style.boxShadow = `0 0 20px ${chapter.color}18`; }}>
                    📜 LIRE CE CHAPITRE
                  </button>
                </div>
              </>
            ) : (
              /* Locked state */
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 280, gap: 18, textAlign: "center" }}>
                <div style={{ fontSize: 48, opacity: .15, filter: "grayscale(1)" }}>🔒</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#2e3a58", letterSpacing: 2, marginBottom: 6 }}>CHAPITRE VERROUILLÉ</div>
                  <div style={{ fontFamily: "'Crimson Text',serif", fontSize: 13, color: "#566080", lineHeight: 1.7 }}>
                    Ce chapitre sera révélé lorsque votre collection<br />atteindra <span style={{ color: "#4a5878", fontWeight: 700 }}>{chapter.unlock} cartes</span>.
                  </div>
                </div>
                <div style={{ padding: "10px 20px", background: "rgba(8,12,20,.6)", border: "1px solid #0e1628", borderRadius: 6 }}>
                  <div style={{ fontSize: 9, color: "#566080", letterSpacing: 2, marginBottom: 4 }}>VOTRE COLLECTION</div>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 6 }}>
                    <span style={{ fontSize: 26, fontWeight: 900, color: "#3a4868" }}>{count}</span>
                    <span style={{ fontSize: 11, color: "#566080" }}>/ {chapter.unlock} cartes</span>
                  </div>
                  <div style={{ height: 3, background: "#0d1a2e", borderRadius: 3, marginTop: 8, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${Math.min(count / chapter.unlock * 100, 100)}%`, background: "linear-gradient(90deg,#1e2a45,#2a3a60)", borderRadius: 3, transition: "width .5s" }} />
                  </div>
                  <div style={{ fontSize: 9, color: "#2e3a58", marginTop: 5 }}>
                    encore {chapter.unlock - count} carte{chapter.unlock - count > 1 ? "s" : ""} à découvrir
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// NIVEAUX PAGE
// ═══════════════════════════════════════════════════
function NiveauxPage({save,setPage}){
  const playerLevel=save.playerLevel||1;
  const xp=save.xp||0;
  const xpNeeded=xpForLevel(playerLevel);
  const pct=playerLevel>=MAX_LEVEL?100:Math.round(xp/xpNeeded*100);
  const [hovLevel,setHovLevel]=useState(null);

  // Color by tier
  const tierColor=(lv)=>{
    if(lv>=45) return "#ffffff";
    if(lv>=35) return "#ef5350";
    if(lv>=25) return "#ff8a65";
    if(lv>=15) return "#ffd700";
    if(lv>=5)  return "#4cff82";
    return "#c8a832";
  };

  // XP table for opponents

  return(
    <div style={{minHeight:"100vh",padding:"28px 18px",display:"flex",flexDirection:"column",alignItems:"center",gap:22,animation:"fi .5s ease"}}>

      {/* Header */}
      <div style={{textAlign:"center",width:"100%",maxWidth:860}}>
        <div style={{fontSize:8,letterSpacing:5,color:"#8a7050",marginBottom:8}}>✦ PROGRESSION ✦</div>
        <h2 style={{fontSize:22,letterSpacing:5,margin:"0 0 4px",color:"#c8a832"}}>NIVEAUX</h2>
        <p style={{fontFamily:"'Crimson Text',serif",fontSize:13,color:"#a89068",margin:0,fontStyle:"italic"}}>
          Affrontez des adversaires pour gagner de l'expérience et débloquer des cartes légendaires
        </p>
      </div>

      {/* Player level card */}
      <div style={{width:"100%",maxWidth:860,background:"linear-gradient(135deg,rgba(200,168,50,.08),rgba(8,12,20,.8))",border:"1px solid #c8a83244",borderRadius:12,padding:"20px 28px"}}>
        <div style={{display:"flex",alignItems:"center",gap:20,flexWrap:"wrap"}}>
          {/* Big level badge */}
          <div style={{width:80,height:80,borderRadius:"50%",background:`radial-gradient(circle at 35% 35%,${tierColor(playerLevel)}33,rgba(0,0,0,.6))`,border:`3px solid ${tierColor(playerLevel)}88`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:`0 0 30px ${tierColor(playerLevel)}33`}}>
            <div style={{fontSize:7,color:tierColor(playerLevel),letterSpacing:2,opacity:.8}}>NIV.</div>
            <div style={{fontSize:28,fontWeight:900,color:tierColor(playerLevel),lineHeight:1,textShadow:`0 0 20px ${tierColor(playerLevel)}88`}}>{playerLevel}</div>
          </div>
          {/* XP bar */}
          <div style={{flex:1,minWidth:200}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <span style={{fontSize:10,color:"#c8a832",letterSpacing:2,fontWeight:700}}>
                {playerLevel>=MAX_LEVEL?"NIVEAU MAXIMUM":"EXPÉRIENCE"}
              </span>
              <span style={{fontSize:10,color:"#9a8462"}}>
                {playerLevel>=MAX_LEVEL?"∞":`${xp} / ${xpNeeded} XP`}
              </span>
            </div>
            <div style={{height:10,background:"#0d1a2e",borderRadius:6,overflow:"hidden",position:"relative"}}>
              <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${tierColor(playerLevel)}88,${tierColor(playerLevel)})`,borderRadius:6,transition:"width .6s ease",boxShadow:`0 0 10px ${tierColor(playerLevel)}66`}}/>
            </div>
            {playerLevel<MAX_LEVEL&&(
              <div style={{fontSize:9,color:"#7a6845",marginTop:4}}>
                {xpNeeded-xp} XP avant le niveau {playerLevel+1}
              </div>
            )}
          </div>
          {/* Next reward preview */}
          {playerLevel<MAX_LEVEL&&(()=>{
            const next=LEVEL_REWARDS.slice(playerLevel).find(r=>r?.type==="card"&&r.cardId);
            const nextLv=next?LEVEL_REWARDS.indexOf(next)+1:null;
            const card=next?byId(next.cardId):null;
            return card?(
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,flexShrink:0}}>
                <div style={{fontSize:8,color:"#9a8462",letterSpacing:1}}>PROCHAIN NIVEAU CARTE</div>
                <div style={{position:"relative",opacity:.85}}>
                  <Card card={card} owner="player" small/>
                  <div style={{position:"absolute",bottom:-2,left:0,right:0,textAlign:"center",fontSize:7,background:"rgba(0,0,0,.7)",color:card.color,padding:"1px 0",borderRadius:"0 0 5px 5px"}}>Niv. {nextLv}</div>
                </div>
              </div>
            ):null;
          })()}
        </div>
      </div>

      {/* Two columns: level grid only */}
      <div style={{display:"flex",gap:16,width:"100%",maxWidth:860,alignItems:"flex-start",flexWrap:"wrap"}}>

        {/* Level grid */}
        <div style={{flex:1,minWidth:280}}>
          <div style={{fontSize:9,color:"#8a7050",letterSpacing:3,marginBottom:10}}>TABLEAU DES NIVEAUX</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(46px,1fr))",gap:4}}>
            {Array.from({length:MAX_LEVEL},(_,i)=>{
              const lv=i+1;
              const rw=LEVEL_REWARDS[i];
              const done=lv<=playerLevel;
              const current=lv===playerLevel;
              const card=rw?.cardId?byId(rw.cardId):null;
              const color=tierColor(lv);
              return(
                <div key={lv}
                  onMouseEnter={()=>setHovLevel(lv)}
                  onMouseLeave={()=>setHovLevel(null)}
                  style={{
                    position:"relative",
                    padding:"6px 4px",
                    borderRadius:6,
                    background:current?`linear-gradient(135deg,${color}22,${color}08)`:done?"rgba(10,18,30,.6)":"rgba(5,8,16,.4)",
                    border:`1px solid ${current?color+"88":done?color+"33":"#1a2438"}`,
                    textAlign:"center",
                    transition:"all .15s",
                    cursor:"default",
                    boxShadow:current?`0 0 12px ${color}33`:"none",
                  }}>
                  <div style={{fontSize:8,fontWeight:700,color:done?color:"#2e3a58",letterSpacing:.5}}>{lv}</div>
                  {card&&(
                    <div style={{fontSize:10,marginTop:1,filter:done?"none":"grayscale(1)",opacity:done?1:.35}}>🃏</div>
                  )}
                  {done&&!card&&lv<playerLevel&&(
                    <div style={{fontSize:8,color:color+"66"}}>✓</div>
                  )}
                  {current&&<div style={{position:"absolute",top:-3,right:-3,width:6,height:6,borderRadius:"50%",background:color,boxShadow:`0 0 6px ${color}`}}/>}
                </div>
              );
            })}
          </div>
          {/* Hover tooltip */}
          {hovLevel&&(()=>{
            const rw=LEVEL_REWARDS[hovLevel-1];
            const card=rw?.cardId?byId(rw.cardId):null;
            const done=hovLevel<=playerLevel;
            const color=tierColor(hovLevel);
            return(
              <div style={{marginTop:10,padding:"12px 16px",background:"rgba(8,12,22,.95)",border:`1px solid ${color}44`,borderRadius:8,animation:"fadeUp .2s ease"}}>
                <div style={{fontSize:10,color,fontWeight:700,letterSpacing:2,marginBottom:4}}>NIVEAU {hovLevel}</div>
                {card?(
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{opacity:done?1:.4,filter:done?"none":"grayscale(1)",flexShrink:0}}><Card card={card} owner="player" small/></div>
                    <div>
                      <div style={{fontSize:11,color:done?card.color:"#2e3a58",fontWeight:700}}>{card.name}</div>
                      <div style={{fontSize:9,color:"#7a6845",marginTop:2}}>Niveau carte : {card.level}</div>
                      <div style={{fontSize:9,color:done?"#4cff82":"#566080",marginTop:2}}>{done?"✓ Débloquée":"🔒 À obtenir"}</div>
                    </div>
                  </div>
                ):(
                  <div style={{fontSize:11,color:"#566080",fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>Aucune récompense à ce niveau.</div>
                )}
                <div style={{fontSize:9,color:"#7a6845",marginTop:6}}>XP requis : {totalXpForLevel(hovLevel).toLocaleString()} XP cumulés</div>
              </div>
            );
          })()}
        </div>

      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// PROFIL — portraits, cadres, titres, stats
// ═══════════════════════════════════════════════════

// unlock key = identifiant du défi qui déverrouille l'élément. null = toujours dispo.
const PORTRAIT_EMOJIS=[
  {e:"🎴", unlock:null},
  {e:"⚔",  unlock:"portrait_sword"},
  {e:"🌟", unlock:"portrait_1"},
  {e:"🔨", unlock:"portrait_2"},
  {e:"💀", unlock:"portrait_nemesis"},
  {e:"🌊", unlock:"portrait_3"},
  {e:"💨", unlock:"portrait_4"},
  {e:"🔮", unlock:"portrait_5"},
  {e:"🌘", unlock:"portrait_6"},
  {e:"🏛️",unlock:"portrait_7"},
  {e:"⏳", unlock:"portrait_8"},
  {e:"🃏", unlock:"portrait_hand"},
  {e:"🏆", unlock:"portrait_trophy"},
  {e:"∞",  unlock:"portrait_infinity"},
  {e:"⚡", unlock:"portrait_bolt"},
  {e:"❄️", unlock:"portrait_star"},
  {e:"🌿", unlock:"portrait_leaf"},
];

const PORTRAIT_FRAMES=[
  {id:"default",  label:"Bois",       border:"2px solid #5d4037", bg:"linear-gradient(145deg,#1a0e08,#2d1a0e)", shadow:"0 0 0 transparent",        unlock:null},
  // ── Cadres Adversaires ──
  {id:"aria",     label:"Aria",       border:"2px solid #7ecef4", bg:"linear-gradient(145deg,#051420,#0a2030)", shadow:"0 0 18px #7ecef444",       unlock:"frame_aria"},
  {id:"corvus",   label:"Corvus",     border:"2px solid #e57373", bg:"linear-gradient(145deg,#1a0505,#2d0a0a)", shadow:"0 0 18px #e5737344",       unlock:"frame_corvus"},
  {id:"solene",   label:"Solène",     border:"2px solid #4fc3f7", bg:"linear-gradient(145deg,#021420,#052030)", shadow:"0 0 18px #4fc3f744",       unlock:"frame_solene"},
  {id:"zephyr",   label:"Zéphyr",     border:"2px solid #aed581", bg:"linear-gradient(145deg,#0a1505,#14200a)", shadow:"0 0 18px #aed58144",       unlock:"frame_zephyr"},
  {id:"morrigan", label:"Morrigan",   border:"2px solid #ce93d8", bg:"linear-gradient(145deg,#140520,#1e0a30)", shadow:"0 0 18px #ce93d844",       unlock:"frame_morrigan"},
  {id:"vespera",  label:"Vespera",    border:"2px solid #ff8a65", bg:"linear-gradient(145deg,#1a0800,#2d1000)", shadow:"0 0 18px #ff8a6544",       unlock:"frame_vespera"},
  {id:"solarius", label:"Solarius",   border:"2px solid #b0bec5", bg:"linear-gradient(145deg,#0d1520,#1a2535)", shadow:"0 0 18px #b0bec544",       unlock:"frame_solarius"},
  {id:"kronos",   label:"Kronos",     border:"2px solid #ffcc02", bg:"linear-gradient(145deg,#1a1200,#2d1f00)", shadow:"0 0 22px #ffcc0244",       unlock:"frame_kronos"},
  {id:"nemesis",  label:"Ténèbres",   border:"2px solid #ef5350", bg:"linear-gradient(145deg,#0a0000,#1a0505)", shadow:"0 0 22px #ef535066",       unlock:"frame_nemesis"},
  // ── Cadres Généraux ──
  {id:"argent",   label:"Argent",     border:"2px solid #90a4ae", bg:"linear-gradient(145deg,#0d1520,#1a2535)", shadow:"0 0 14px #90a4ae44",       unlock:"frame_argent"},
  {id:"or",       label:"Or",         border:"2px solid #c8a832", bg:"linear-gradient(145deg,#1a1200,#2d1f00)", shadow:"0 0 18px #c8a83255",       unlock:"frame_or"},
  {id:"saphir",   label:"Saphir",     border:"2px solid #5b8fd4", bg:"linear-gradient(145deg,#050f1a,#0a1a2d)", shadow:"0 0 18px #5b8fd444",       unlock:"frame_saphir"},
  {id:"emeraude", label:"Émeraude",   border:"2px solid #4cff82", bg:"linear-gradient(145deg,#05160d,#0a2015)", shadow:"0 0 18px #4cff8244",       unlock:"frame_emeraude"},
  {id:"ombre",    label:"Ombre",      border:"2px solid #424242", bg:"linear-gradient(145deg,#050505,#0f0f0f)", shadow:"0 0 14px #00000088",       unlock:"frame_ombre"},
  {id:"celeste",  label:"Céleste",    border:"2px solid #ffffff", bg:"linear-gradient(145deg,#0d1828,#162040)", shadow:"0 0 22px #ffffff33",       unlock:"frame_celeste"},
];

const PLAYER_TITLES=[
  {t:"Novice des Plateaux",       unlock:null},
  // ── Titres défis généraux ──
  {t:"Apprenti Duelliste",        unlock:"title_poseur"},
  {t:"Véritable Duelliste",       unlock:"title_vrai_duelliste"},
  {t:"Chasseur de Cartes",        unlock:"title_chasseur"},
  {t:"Maître des Captures",       unlock:"title_captureur"},
  {t:"Stratège Confirmé",         unlock:"title_stratege"},
  {t:"Gardien du Deck",           unlock:"title_elemental"},
  {t:"Seigneur des Valeurs",      unlock:"title_same"},
  {t:"Légende Vivante",           unlock:"title_sudden"},
  {t:"Ombre du Plateau",          unlock:null},
  {t:"L'Inégalable",              unlock:"title_imbattable"},
  // ── Titres adversaires ──
  {t:"Favori d'Aria",             unlock:"title_opp_1"},
  {t:"Forgé par Corvus",          unlock:"title_opp_2"},
  {t:"Gardien des Marées",        unlock:"title_opp_3"},
  {t:"Enfant du Vent",            unlock:"title_opp_4"},
  {t:"Disciple de Morrigan",      unlock:"title_opp_5"},
  {t:"Chasseur Crépusculaire",    unlock:"title_opp_6"},
  {t:"Gardien des Ruines",        unlock:"title_opp_7"},
  {t:"Maître du Temps",           unlock:"title_opp_8"},
  {t:"Le Némésis",                unlock:"title_nemesis"},
];

const PLAYER_PHRASES=[
  {p:"Chaque carte est une histoire.",                        unlock:null},
  // ── Phrases défis modes ──
  {p:"Le plateau ne ment jamais.",                            unlock:"phrase_classic"},
  {p:"Mes cartes parlent pour moi.",                          unlock:"phrase_elemental"},
  {p:"La victoire est dans les valeurs.",                     unlock:"phrase_same"},
  {p:"Un deck, une âme.",                                     unlock:"phrase_plus"},
  {p:"Chaque défaite est une leçon.",                         unlock:"phrase_sudden"},
  {p:"Je n'ai pas besoin de chance. J'ai un plan.",           unlock:"phrase_random"},
  // ── Phrases défis adversaires ──
  {p:"Némésis n'est qu'un début.",                            unlock:"phrase_nemesis"},
  {p:"Je collectionne les âmes, pas les cartes.",             unlock:"phrase_absolu_1"},
  {p:"L'Absolu tremble à mon passage.",                       unlock:"phrase_absolu_2"},
  {p:"Le chaos est mon allié.",                               unlock:"phrase_sp_absolu_random"},
  {p:"On ne devient pas maître sans avoir perdu.",            unlock:"phrase_sp_nemesis_lv1"},
  // ── Phrases défis spéciaux adversaires ──
  {p:"Les étoiles ont toujours guidé mes cartes.",            unlock:"phrase_sp_aria"},
  {p:"L'eau n'oublie jamais ses victimes.",                   unlock:"phrase_sp_solene"},
  {p:"Le chaos souffle dans mes voiles.",                     unlock:"phrase_sp_zephyr"},
  {p:"La nuit appartient à ceux qui osent.",                  unlock:"phrase_sp_vespera"},
  {p:"Les ruines parlent à qui sait écouter.",                unlock:"phrase_sp_solarius"},
  {p:"Le temps est ma seule arme.",                           unlock:"phrase_sp_kronos"},
  {p:"La magie n'est qu'une équation.",                       unlock:"phrase_sp_morrigan"},
];

// ── Helper: retrouve le défi + étape associé à une clé customUnlock ──
// Retourne {defi, stepIdx, stepLabel, goal, progress, color, defiName, icon} ou null
function getUnlockInfo(unlockKey, stats, save){
  if(!unlockKey) return null;
  for(const defi of DEFIS){
    for(let i=0;i<defi.steps.length;i++){
      const rw=defi.steps[i].reward;
      if(rw?.type==="customUnlock" && rw.value===unlockKey){
        const progress=defi.getProgress(stats,save)||0;
        return{
          defi,
          stepIdx:i,
          stepLabel:defi.steps[i].label,
          goal:defi.steps[i].goal,
          progress,
          color:defi.color,
          defiName:defi.name,
          icon:defi.icon,
        };
      }
    }
  }
  return null;
}

// ── Tooltip de progression pour un item bloqué — rendu en position fixed ──
function LockTooltip({unlockKey, stats, save, anchorRect}){
  const info=getUnlockInfo(unlockKey, stats, save);
  if(!anchorRect) return null;

  // Calcul position : à droite de l'ancre, centré verticalement
  const W=280;
  const left=anchorRect.right+12;
  const top=anchorRect.top + anchorRect.height/2;

  return(
    <div style={{
      position:"fixed",
      left,top,
      transform:"translateY(-50%)",
      zIndex:9999,
      width:W,
      background:"linear-gradient(145deg,rgba(5,8,18,.99),rgba(10,15,28,.99))",
      border:`1px solid ${info?(info.color+"66"):"#2e3a58"}`,
      borderRadius:10,
      padding:"14px 16px",
      pointerEvents:"none",
      boxShadow:`0 8px 32px rgba(0,0,0,.85), 0 0 0 1px rgba(255,255,255,.04)`,
      animation:"fi .15s ease",
    }}>
      {!info?(
        <div>
          <div style={{fontSize:11,color:"#7a6845",fontFamily:"'Cinzel',serif",letterSpacing:1,marginBottom:4}}>🔒 VERROUILLÉ</div>
          <div style={{fontSize:12,color:"#4a5568",fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>Aucun défi associé trouvé.</div>
        </div>
      ):(()=>{
        const pct=Math.min(100,Math.round(info.progress/info.goal*100));
        const done=info.progress>=info.goal;
        return(
          <div>
            {/* Header défi */}
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12,paddingBottom:10,borderBottom:`1px solid ${info.color}22`}}>
              <div style={{width:38,height:38,borderRadius:8,background:`radial-gradient(circle,${info.color}22,transparent)`,border:`1px solid ${info.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>
                {info.icon}
              </div>
              <div>
                <div style={{fontSize:12,fontWeight:700,color:info.color,letterSpacing:1.5,lineHeight:1.2}}>{info.defiName}</div>
                <div style={{fontSize:10,color:"#9a8462",fontFamily:"'Crimson Text',serif",fontStyle:"italic",marginTop:2}}>Étape {info.stepIdx+1} — {info.stepLabel}</div>
              </div>
            </div>
            {/* Barre de progression */}
            <div style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
                <span style={{fontSize:9,color:"#7a6845",letterSpacing:1.5,fontFamily:"'Cinzel',serif"}}>PROGRESSION</span>
                <span style={{fontSize:13,fontWeight:900,color:done?"#4cff82":info.color,fontFamily:"'Cinzel',serif",textShadow:`0 0 10px ${done?"#4cff82":info.color}88`}}>
                  {info.progress.toLocaleString()} <span style={{fontSize:9,color:"#7a6845",fontWeight:400}}>/ {info.goal.toLocaleString()}</span>
                </span>
              </div>
              <div style={{height:8,background:"#0d1628",borderRadius:4,overflow:"hidden",border:"1px solid #1a2438"}}>
                <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${info.color}66,${info.color})`,borderRadius:4,transition:"width .3s",boxShadow:`0 0 8px ${info.color}66`}}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginTop:4,fontSize:9,color:"#566080"}}>
                <span>0</span>
                <span style={{color:done?"#4cff82":"#c8a832",fontWeight:done?700:400}}>{pct}%{done?" ✓":""}</span>
                <span>{info.goal.toLocaleString()}</span>
              </div>
            </div>
            {/* Rappel récompense */}
            <div style={{padding:"8px 10px",background:"rgba(200,168,50,.06)",border:"1px solid rgba(200,168,50,.15)",borderRadius:6,display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:14}}>🎁</span>
              <div style={{flex:1}}>
                <div style={{fontSize:9,color:"#7a6845",letterSpacing:1,marginBottom:1}}>RÉCOMPENSE</div>
                <div style={{fontSize:11,color:"#c8a832",fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>
                  {info.defi.steps[info.stepIdx].reward.label}
                </div>
                {info.defi.steps[info.stepIdx].reward.type==="card"&&(()=>{
                  const c=byId(info.defi.steps[info.stepIdx].reward.value);
                  return c?(
                    <div style={{marginTop:5,display:"flex",alignItems:"center",gap:6}}>
                      <div style={{transform:"scale(.65)",transformOrigin:"left center",flexShrink:0,height:40}}><Card card={c} owner="player" small/></div>
                      <div style={{fontSize:9,color:c.color,fontWeight:700,marginLeft:44}}>{c.name} <span style={{color:"#7a6845",fontWeight:400}}>Lv.{c.level}</span></div>
                    </div>
                  ):null;
                })()}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

function ProfilPage({save,setSave,setPage}){
  const {profile={},stats={},playerLevel=1,collection=[],unlockedCustom=[]}=save;
  const [editing,setEditing]=useState(false);
  const [draft,setDraft]=useState({...DEFAULT_PROFILE,...profile});
  const [tooltip,setTooltip]=useState(null);
  const [confirmReset,setConfirmReset]=useState(false);

  const showTooltip=(uk,e)=>{if(!uk)return;const r=e.currentTarget.getBoundingClientRect();setTooltip({unlockKey:uk,rect:r});};
  const hideTooltip=()=>setTooltip(null);

  const handleReset=()=>{
    try{localStorage.removeItem("tt3");}catch{}
    const fresh={collection:[...STARTER_IDS],deck:[],xp:0,playerLevel:1,profile:{...DEFAULT_PROFILE},stats:{...DEFAULT_STATS},unlockedCustom:[],claimedDefis:{}};
    setSave(fresh);
    setConfirmReset(false);
    setEditing(false);
    setDraft({...DEFAULT_PROFILE});
  };

  const unlocked=k=>!k||unlockedCustom.includes(k);
  const saveProfile=()=>{setSave(s=>({...s,profile:draft}));setEditing(false);};

  // Computed stats
  const st=stats;
  const gp=st.gamesPlayed||0;
  const winRate=gp>0?Math.round((st.wins||0)/gp*100):0;

  // Favorite mode
  const mc=st.modeCount||{};
  const favModeId=Object.keys(mc).length?Object.keys(mc).reduce((a,b)=>mc[a]>mc[b]?a:b):null;
  const favMode=favModeId?GAME_MODES.find(m=>m.id===favModeId):null;

  // Favorite opp
  const oc=st.oppCount||{};
  const favOppId=Object.keys(oc).length?Object.keys(oc).reduce((a,b)=>oc[a].played>oc[b].played?a:b):null;
  const favOpp=favOppId?OPPONENTS.find(o=>String(o.id)===String(favOppId)):null;

  // Favorite card
  const favCard=st.favoriteCardId?byId(st.favoriteCardId):null;

  // Frame style
  const frame=PORTRAIT_FRAMES.find(f=>f.id===(profile.frame||"default"))||PORTRAIT_FRAMES[0];

  return(
    <div style={{minHeight:"100vh",padding:"28px 18px",display:"flex",flexDirection:"column",alignItems:"center",gap:22,animation:"fi .5s ease"}}>

      {/* Header */}
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:8,letterSpacing:5,color:"#8a7050",marginBottom:8}}>✦ IDENTITÉ ✦</div>
        <h2 style={{fontSize:22,letterSpacing:5,margin:0,color:"#c8a832"}}>PROFIL</h2>
      </div>

      <div style={{display:"flex",gap:20,width:"100%",maxWidth:860,alignItems:"flex-start",flexWrap:"wrap"}}>

        {/* ── LEFT: Portrait + identity ── */}
        <div style={{display:"flex",flexDirection:"column",gap:14,minWidth:220,flex:"0 0 auto",alignItems:"center"}}>

          {/* Portrait */}
          <div style={{width:130,height:130,borderRadius:12,border:frame.border,background:frame.bg,boxShadow:frame.shadow,display:"flex",alignItems:"center",justifyContent:"center",fontSize:64,position:"relative",flexShrink:0}}>
            {profile.portrait||"🎴"}
            {!editing&&(
              <button onClick={()=>setEditing(true)} style={{position:"absolute",bottom:-10,right:-10,width:28,height:28,borderRadius:"50%",background:"rgba(200,168,50,.15)",border:"1px solid #c8a83288",color:"#c8a832",fontSize:12,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>✏</button>
            )}
          </div>

          {!editing?(
            <>
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:18,fontWeight:900,color:"#e8d48b",letterSpacing:2}}>{profile.name||"Joueur"}</div>
                <div style={{fontSize:10,color:"#c8a832",letterSpacing:2,marginTop:3}}>{profile.title||"Novice des Plateaux"}</div>
                <div style={{fontSize:11,color:"#9a8462",fontFamily:"'Crimson Text',serif",fontStyle:"italic",marginTop:6,maxWidth:180,lineHeight:1.6}}>"{profile.phrase||"Chaque carte est une histoire."}"</div>
              </div>
              <Btn ghost onClick={()=>setEditing(true)}>✏ MODIFIER</Btn>
            </>
          ):(
            /* Edit form */
            <div style={{display:"flex",flexDirection:"column",gap:10,width:"100%",maxWidth:240}}>
              {/* Name */}
              <div>
                <div style={{fontSize:8,color:"#9a8462",letterSpacing:2,marginBottom:4}}>NOM</div>
                <input value={draft.name} onChange={e=>setDraft(d=>({...d,name:e.target.value}))} maxLength={20}
                  style={{width:"100%",padding:"7px 10px",background:"rgba(8,12,20,.8)",border:"1px solid #2e3a58",borderRadius:5,color:"#e8d48b",fontFamily:"'Cinzel',serif",fontSize:11,outline:"none",boxSizing:"border-box"}}/>
              </div>
              {/* Title */}
              <div>
                <div style={{fontSize:8,color:"#9a8462",letterSpacing:2,marginBottom:6}}>TITRE</div>
                <div style={{display:"flex",flexDirection:"column",gap:3,maxHeight:130,overflowY:"auto",paddingRight:2}}>
                  {PLAYER_TITLES.map(({t,unlock:uk})=>{
                    const avail=unlocked(uk);
                    const sel=draft.title===t;
                    return(
                      <div key={t}
                        onClick={()=>avail&&setDraft(d=>({...d,title:t}))}
                        onMouseEnter={e=>!avail&&showTooltip(uk,e)}
                        onMouseLeave={hideTooltip}
                        style={{padding:"6px 10px",borderRadius:5,border:`1px solid ${sel?"#c8a832":avail?"#2e3a58":"#141e33"}`,background:sel?"rgba(200,168,50,.14)":avail?"rgba(8,12,20,.7)":"rgba(5,8,14,.5)",color:sel?"#e8d48b":avail?"#9a8462":"#2e3a58",fontFamily:"'Cinzel',serif",fontSize:9,cursor:avail?"pointer":"not-allowed",letterSpacing:1,display:"flex",justifyContent:"space-between",alignItems:"center",transition:"all .15s"}}>
                        <span>{t}</span>
                        {!avail&&<span style={{fontSize:9,opacity:.5}}>🔒</span>}
                        {sel&&<span style={{fontSize:9,color:"#c8a832"}}>✓</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* Phrase */}
              <div>
                <div style={{fontSize:8,color:"#9a8462",letterSpacing:2,marginBottom:6}}>PHRASE D'AMBIANCE</div>
                <div style={{display:"flex",flexDirection:"column",gap:3,maxHeight:130,overflowY:"auto",paddingRight:2}}>
                  {PLAYER_PHRASES.map(({p,unlock:uk})=>{
                    const avail=unlocked(uk);
                    const sel=draft.phrase===p;
                    return(
                      <div key={p}
                        onClick={()=>avail&&setDraft(d=>({...d,phrase:p}))}
                        onMouseEnter={e=>!avail&&showTooltip(uk,e)}
                        onMouseLeave={hideTooltip}
                        style={{padding:"6px 10px",borderRadius:5,border:`1px solid ${sel?"#c8a832":avail?"#2e3a58":"#141e33"}`,background:sel?"rgba(200,168,50,.1)":avail?"rgba(8,12,20,.7)":"rgba(5,8,14,.5)",color:sel?"#e8d48b":avail?"#9a8462":"#2e3a58",fontFamily:"'Crimson Text',serif",fontSize:10,cursor:avail?"pointer":"not-allowed",fontStyle:"italic",display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,transition:"all .15s"}}>
                        <span style={{flex:1}}>"{p}"</span>
                        {!avail&&<span style={{fontSize:9,opacity:.5,flexShrink:0}}>🔒</span>}
                        {sel&&<span style={{fontSize:9,color:"#c8a832",flexShrink:0}}>✓</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* Portrait emoji */}
              <div>
                <div style={{fontSize:8,color:"#9a8462",letterSpacing:2,marginBottom:6}}>PORTRAIT</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                  {PORTRAIT_EMOJIS.map(({e,unlock:uk},idx)=>{
                    const avail=unlocked(uk);
                    const sel=draft.portrait===e;
                    return(
                      <div key={idx}
                        onClick={()=>avail&&setDraft(d=>({...d,portrait:e}))}
                        onMouseEnter={e2=>!avail&&showTooltip(uk,e2)}
                        onMouseLeave={hideTooltip}
                        style={{width:34,height:34,borderRadius:6,border:`1px solid ${sel?"#c8a832":avail?"#1e2a45":"#0d1422"}`,background:sel?"rgba(200,168,50,.15)":"rgba(8,12,20,.6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,cursor:avail?"pointer":"not-allowed",transition:"all .15s",opacity:avail?1:0.35,position:"relative"}}>
                        {e}
                        {!avail&&<div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,background:"rgba(0,0,0,.5)",borderRadius:6}}>🔒</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* Frame */}
              <div>
                <div style={{fontSize:8,color:"#9a8462",letterSpacing:2,marginBottom:6}}>CADRE</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                  {PORTRAIT_FRAMES.map(f=>{
                    const avail=unlocked(f.unlock);
                    const sel=draft.frame===f.id;
                    return(
                      <div key={f.id}
                        onClick={()=>avail&&setDraft(d=>({...d,frame:f.id}))}
                        onMouseEnter={e=>!avail&&showTooltip(f.unlock,e)}
                        onMouseLeave={hideTooltip}
                        style={{padding:"4px 8px",borderRadius:5,border:sel?f.border:avail?"1px solid #1e2a45":"1px solid #0d1422",background:sel?f.bg:"rgba(8,12,20,.6)",color:sel?"#e8d48b":avail?"#566080":"#2e3a58",fontFamily:"'Cinzel',serif",fontSize:8,cursor:avail?"pointer":"not-allowed",letterSpacing:1,transition:"all .15s",whiteSpace:"nowrap",opacity:avail?1:0.4,display:"flex",alignItems:"center",gap:4}}>
                        {f.label}{!avail&&<span style={{fontSize:8}}>🔒</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={{display:"flex",gap:8}}>
                <Btn onClick={saveProfile}>✓ SAUVEGARDER</Btn>
                <Btn ghost onClick={()=>{setDraft({...DEFAULT_PROFILE,...profile});setEditing(false);}}>ANNULER</Btn>
              </div>
            </div>
          )}
        </div>

        {/* ── RIGHT: Stats ── */}
        <div style={{flex:1,minWidth:260,display:"flex",flexDirection:"column",gap:14}}>

          {/* Global stats */}
          <div style={{background:"rgba(8,12,20,.7)",border:"1px solid #1e2a45",borderRadius:10,padding:"16px 20px"}}>
            <div style={{fontSize:9,color:"#8a7050",letterSpacing:3,marginBottom:12}}>STATISTIQUES GLOBALES</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(100px,1fr))",gap:10}}>
              {[
                ["Parties","🎮",gp,"#c8a832"],
                ["Victoires","✦",st.wins||0,"#4cff82"],
                ["Défaites","✗",st.losses||0,"#ef5350"],
                ["Égalités","🟰",st.ties||0,"#78909c"],
                ["% Victoires","🏆",`${winRate}%`,"#ffd700"],
                ["Cartes jouées","🃏",st.cardsPlayed||0,"#5b8fd4"],
                ["Collection","📖",`${collection.length}/110`,"#ce93d8"],
                ["Niveau","⬆",playerLevel,"#c8a832"],
              ].map(([label,icon,val,color])=>(
                <div key={label} style={{textAlign:"center",padding:"10px 6px",background:"rgba(5,8,16,.6)",borderRadius:7,border:"1px solid #1a2438"}}>
                  <div style={{fontSize:14,marginBottom:3}}>{icon}</div>
                  <div style={{fontSize:16,fontWeight:900,color}}>{val}</div>
                  <div style={{fontSize:7,color:"#566080",letterSpacing:1,marginTop:2}}>{label.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Favorites */}
          <div style={{background:"rgba(8,12,20,.7)",border:"1px solid #1e2a45",borderRadius:10,padding:"16px 20px"}}>
            <div style={{fontSize:9,color:"#8a7050",letterSpacing:3,marginBottom:12}}>FAVORIS</div>
            <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              {/* Favorite mode */}
              <div style={{flex:1,minWidth:100,padding:"10px 12px",background:"rgba(5,8,16,.6)",borderRadius:7,border:"1px solid #1a2438"}}>
                <div style={{fontSize:7,color:"#566080",letterSpacing:2,marginBottom:6}}>MODE FAVORI</div>
                {favMode?(
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <span style={{fontSize:20}}>{favMode.icon}</span>
                    <div>
                      <div style={{fontSize:10,color:favMode.color,fontWeight:700,letterSpacing:1}}>{favMode.name}</div>
                      <div style={{fontSize:8,color:"#566080"}}>{mc[favModeId]} partie{mc[favModeId]>1?"s":""}</div>
                    </div>
                  </div>
                ):<div style={{fontSize:10,color:"#2e3a58",fontStyle:"italic",fontFamily:"'Crimson Text',serif"}}>Aucune partie</div>}
              </div>
              {/* Favorite card */}
              <div style={{flex:1,minWidth:100,padding:"10px 12px",background:"rgba(5,8,16,.6)",borderRadius:7,border:"1px solid #1a2438"}}>
                <div style={{fontSize:7,color:"#566080",letterSpacing:2,marginBottom:6}}>CARTE PRÉFÉRÉE</div>
                {favCard?(
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <Card card={favCard} owner="player" small/>
                    <div>
                      <div style={{fontSize:10,color:favCard.color,fontWeight:700}}>{favCard.name}</div>
                      <div style={{fontSize:8,color:"#566080"}}>{st.cardPlayCount[favCard.id]}× jouée</div>
                    </div>
                  </div>
                ):<div style={{fontSize:10,color:"#2e3a58",fontStyle:"italic",fontFamily:"'Crimson Text',serif"}}>Aucune partie</div>}
              </div>
              {/* Favorite opponent */}
              <div style={{flex:1,minWidth:100,padding:"10px 12px",background:"rgba(5,8,16,.6)",borderRadius:7,border:"1px solid #1a2438"}}>
                <div style={{fontSize:7,color:"#566080",letterSpacing:2,marginBottom:6}}>ADVERSAIRE FAVORI</div>
                {favOpp?(
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <span style={{fontSize:22}}>{favOpp.emoji}</span>
                    <div>
                      <div style={{fontSize:10,color:favOpp.color,fontWeight:700}}>{favOpp.name}</div>
                      <div style={{fontSize:8,color:"#566080"}}>{oc[favOppId].played} duel{oc[favOppId].played>1?"s":""}</div>
                    </div>
                  </div>
                ):<div style={{fontSize:10,color:"#2e3a58",fontStyle:"italic",fontFamily:"'Crimson Text',serif"}}>Aucune partie</div>}
              </div>
            </div>
          </div>

          {/* Per-opponent stats */}
          {Object.keys(oc).length>0&&(
            <div style={{background:"rgba(8,12,20,.7)",border:"1px solid #1e2a45",borderRadius:10,padding:"16px 20px"}}>
              <div style={{fontSize:9,color:"#8a7050",letterSpacing:3,marginBottom:12}}>VICTOIRES / DÉFAITES PAR ADVERSAIRE</div>
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {OPPONENTS.map(o=>{
                  const r=oc[o.id];
                  if(!r) return null;
                  const wr=r.played>0?Math.round(r.won/r.played*100):0;
                  return(
                    <div key={o.id} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 10px",background:"rgba(5,8,16,.5)",borderRadius:6,border:"1px solid #141e33"}}>
                      <span style={{fontSize:16,width:24,textAlign:"center",flexShrink:0}}>{o.emoji}</span>
                      <div style={{fontSize:10,color:o.color,fontWeight:700,minWidth:70,letterSpacing:.5}}>{o.name}</div>
                      <div style={{flex:1,display:"flex",alignItems:"center",gap:2,height:6,background:"#0d1628",borderRadius:3,overflow:"hidden"}}>
                        {r.won>0&&<div style={{height:"100%",flex:r.won,background:"#4cff8288",borderRadius:"3px 0 0 3px"}}/>}
                        {r.tied>0&&<div style={{height:"100%",flex:r.tied,background:"#78909c88"}}/>}
                        {r.lost>0&&<div style={{height:"100%",flex:r.lost,background:"#ef535088",borderRadius:"0 3px 3px 0"}}/>}
                      </div>
                      <div style={{fontSize:9,color:"#4cff82",minWidth:22,textAlign:"right"}}>{r.won}V</div>
                      <div style={{fontSize:9,color:"#78909c",minWidth:22,textAlign:"right"}}>{r.tied}E</div>
                      <div style={{fontSize:9,color:"#ef9a9a",minWidth:22,textAlign:"right"}}>{r.lost}D</div>
                      <div style={{fontSize:8,color:"#7a6845",minWidth:28,textAlign:"right"}}>{wr}%</div>
                    </div>
                  );
                }).filter(Boolean)}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ── Bouton Effacer les données ── */}
      <div style={{width:"100%",maxWidth:860,marginTop:4}}>
        {!confirmReset?(
          <div style={{display:"flex",justifyContent:"flex-end"}}>
            <button onClick={()=>setConfirmReset(true)}
              style={{padding:"8px 18px",background:"transparent",border:"1px solid #2e1a1a",borderRadius:6,color:"#5a3030",fontFamily:"'Cinzel',serif",fontSize:9,letterSpacing:2,cursor:"pointer",transition:"all .2s",display:"flex",alignItems:"center",gap:7}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="#ef5350";e.currentTarget.style.color="#ef5350";e.currentTarget.style.background="rgba(239,83,80,.06)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="#2e1a1a";e.currentTarget.style.color="#5a3030";e.currentTarget.style.background="transparent";}}>
              🗑 EFFACER LES DONNÉES
            </button>
          </div>
        ):(
          <div style={{padding:"18px 22px",background:"rgba(20,5,5,.9)",border:"1px solid #ef535055",borderRadius:10,animation:"fi .2s ease"}}>
            <div style={{display:"flex",alignItems:"flex-start",gap:14}}>
              <span style={{fontSize:28,flexShrink:0}}>⚠️</span>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:900,color:"#ef5350",letterSpacing:2,marginBottom:6}}>RÉINITIALISATION COMPLÈTE</div>
                <div style={{fontSize:12,color:"#b87070",fontFamily:"'Crimson Text',serif",fontStyle:"italic",lineHeight:1.7,marginBottom:14}}>
                  Cette action effacera <strong style={{color:"#ef5350"}}>définitivement</strong> toute ta progression : collection, deck, stats, niveaux, défis et personnalisation. Tu recommenceras avec les cartes de niveau 1 uniquement.<br/>
                  Cette action est <strong style={{color:"#ef5350"}}>irréversible</strong>.
                </div>
                <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                  <button onClick={handleReset}
                    style={{padding:"9px 22px",background:"linear-gradient(135deg,rgba(139,0,0,.6),rgba(80,0,0,.8))",border:"1px solid #ef5350",borderRadius:6,color:"#ff8a80",fontFamily:"'Cinzel',serif",fontSize:10,letterSpacing:2,cursor:"pointer",transition:"all .2s",fontWeight:700}}
                    onMouseEnter={e=>{e.currentTarget.style.background="linear-gradient(135deg,rgba(180,0,0,.7),rgba(110,0,0,.9))";e.currentTarget.style.boxShadow="0 0 18px #ef535055";}}
                    onMouseLeave={e=>{e.currentTarget.style.background="linear-gradient(135deg,rgba(139,0,0,.6),rgba(80,0,0,.8))";e.currentTarget.style.boxShadow="none";}}>
                    🗑 OUI, TOUT EFFACER
                  </button>
                  <button onClick={()=>setConfirmReset(false)}
                    style={{padding:"9px 22px",background:"rgba(8,12,20,.8)",border:"1px solid #2e3a58",borderRadius:6,color:"#7a8898",fontFamily:"'Cinzel',serif",fontSize:10,letterSpacing:2,cursor:"pointer",transition:"all .2s"}}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor="#556070";e.currentTarget.style.color="#a0b0c0";}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor="#2e3a58";e.currentTarget.style.color="#7a8898";}}>
                    ANNULER
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Tooltip global unique rendu en position fixed ── */}
      {tooltip&&<LockTooltip unlockKey={tooltip.unlockKey} stats={stats} save={save} anchorRect={tooltip.rect}/>}
    </div>
  );
}

// ═══════════════════════════════════════════════════
// DÉFIS — système de défis à 3 étapes
// ═══════════════════════════════════════════════════

// Helpers pour les récompenses de défi
// type: "customUnlock" → clé de personnalisation, "xp" → bonus XP
const DR=(type,value,label)=>({type,value,label});

const DEFIS=[

  // ── ADVERSAIRES ────────────────────────────────
  ...OPPONENTS.filter(o=>o.id!==9&&o.id!==10).map(o=>({
    id:`opp_${o.id}`,
    category:"adversaire",
    name:`Vainqueur de ${o.name}`,
    icon:o.emoji,
    color:o.color,
    description:`Remportez des victoires contre ${o.name}.`,
    steps:[
      {goal:10, label:"10 victoires", reward:DR("customUnlock",`frame_${o.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z]/g,"_").replace(/_+/g,"_").replace(/^_|_$/g,"")}`  ,`Cadre ${o.name}`)},
      {goal:25, label:"25 victoires", reward:DR("customUnlock",`portrait_${o.id}`,`Portrait ${o.emoji}`)},
      {goal:50, label:"50 victoires", reward:DR("customUnlock",`title_opp_${o.id}`,`Titre lié à ${o.name}`)},
    ],
    getProgress:(stats)=>stats.oppCount?.[o.id]?.won||0,
  })),

  // ── NÉMÉSIS — 4 étapes ─────────────────────────
  {
    id:"opp_nemesis",
    category:"adversaire",
    name:"L'Épreuve Ultime",
    icon:"💀",
    color:"#ef5350",
    description:"Affrontez et vainquez Némésis, l'adversaire sans pitié.",
    steps:[
      {goal:1,  label:"1ère victoire",  reward:DR("customUnlock","frame_nemesis","Cadre Ténèbres Éternelles")},
      {goal:5,  label:"5 victoires",    reward:DR("customUnlock","portrait_nemesis","Portrait 💀 Némésis")},
      {goal:10, label:"10 victoires",   reward:DR("customUnlock","phrase_nemesis","Phrase : \"Némésis n'est qu'un début.\"")},
      {goal:20, label:"20 victoires",   reward:DR("customUnlock","title_nemesis","Titre \"Le Némésis\"")},
    ],
    getProgress:(stats)=>stats.nemesisWins||0,
  },

  // ── FACE À L'INFINI (adversaire L'Absolu) ──────
  {
    id:"spec_absolu",
    category:"adversaire",
    name:"Face à l'Infini",
    icon:"∞",
    color:"#78909c",
    description:"Affrontez L'Absolu, l'adversaire aux 110 cartes.",
    steps:[
      {goal:1,   label:"1 victoire",     reward:DR("customUnlock","portrait_infinity","Portrait ∞")},
      {goal:10,  label:"10 victoires",   reward:DR("customUnlock","phrase_absolu_1","Phrase : \"Je collectionne les âmes, pas les cartes.\"")},
      {goal:25,  label:"25 victoires",   reward:DR("customUnlock","phrase_absolu_2","Phrase : \"L'Absolu tremble à mon passage.\"")},
    ],
    getProgress:(stats)=>stats.oppCount?.[10]?.won||0,
  },

  // ── MODES DE JEU ───────────────────────────────
  {
    id:"mode_classic",category:"mode",name:"Classique Éternel",icon:"♟",color:"#c8a832",
    description:"Maîtrisez le mode Classique, fondement du Triple Triad.",
    steps:[
      {goal:25,  label:"25 victoires",   reward:DR("xp",300,"300 XP")},
      {goal:50,  label:"50 victoires",   reward:DR("customUnlock","phrase_classic","Phrase : \"Le plateau ne ment jamais.\"")},
      {goal:100, label:"100 victoires",  reward:DR("customUnlock","title_classic","Titre \"Stratège Confirmé\"")},
    ],
    getProgress:(stats)=>stats.modeWins?.classic||0,
  },
  {
    id:"mode_elemental",category:"mode",name:"Maître des Éléments",icon:"🌿",color:"#4cff82",
    description:"Exploitez les éléments du plateau pour capturer.",
    steps:[
      {goal:25,  label:"25 victoires",   reward:DR("xp",300,"300 XP")},
      {goal:50,  label:"50 victoires",   reward:DR("customUnlock","phrase_elemental","Phrase : \"Mes cartes parlent pour moi.\"")},
      {goal:100, label:"100 victoires",  reward:DR("customUnlock","title_elemental","Titre \"Gardien du Deck\"")},
    ],
    getProgress:(stats)=>stats.modeWins?.elemental||0,
  },
  {
    id:"mode_plus",category:"mode",name:"Maître du Plus",icon:"➕",color:"#5b8fd4",
    description:"Remportez des victoires en mode Plus.",
    steps:[
      {goal:25,  label:"25 victoires",   reward:DR("xp",300,"300 XP")},
      {goal:50,  label:"50 victoires",   reward:DR("customUnlock","phrase_plus","Phrase : \"Un deck, une âme.\"")},
      {goal:100, label:"100 victoires",  reward:DR("customUnlock","title_stratege","Titre \"Stratège Confirmé\"")},
    ],
    getProgress:(stats)=>stats.modeWins?.plus||0,
  },
  {
    id:"mode_same",category:"mode",name:"Miroir Parfait",icon:"🪞",color:"#ce93d8",
    description:"Remportez des victoires en mode Identique.",
    steps:[
      {goal:25,  label:"25 victoires",   reward:DR("xp",300,"300 XP")},
      {goal:50,  label:"50 victoires",   reward:DR("customUnlock","phrase_same","Phrase : \"La victoire est dans les valeurs.\"")},
      {goal:100, label:"100 victoires",  reward:DR("customUnlock","title_same","Titre \"Seigneur des Valeurs\"")},
    ],
    getProgress:(stats)=>stats.modeWins?.same||0,
  },
  {
    id:"mode_sudden",category:"mode",name:"Survivant",icon:"💀",color:"#ff8a65",
    description:"Enchaînez les victoires en Mort Subite.",
    steps:[
      {goal:25,  label:"25 victoires",   reward:DR("xp",300,"300 XP")},
      {goal:50,  label:"50 victoires",   reward:DR("customUnlock","phrase_sudden","Phrase : \"Chaque défaite est une leçon.\"")},
      {goal:100, label:"100 victoires",  reward:DR("customUnlock","title_sudden","Titre \"Légende Vivante\"")},
    ],
    getProgress:(stats)=>stats.modeWins?.sudden_death||0,
  },
  {
    id:"mode_random",category:"mode",name:"Né sous une bonne étoile",icon:"🎲",color:"#ffd700",
    description:"Gagnez des parties en mode Aléatoire.",
    steps:[
      {goal:25,  label:"25 victoires",   reward:DR("xp",300,"300 XP")},
      {goal:50,  label:"50 victoires",   reward:DR("customUnlock","phrase_random","Phrase : \"Je n'ai pas besoin de chance. J'ai un plan.\"")},
      {goal:100, label:"100 victoires",  reward:DR("customUnlock","title_random","Titre \"Chasseur de Cartes\"")},
    ],
    getProgress:(stats)=>stats.modeWins?.random||0,
  },

  // ── GÉNÉRAUX ────────────────────────────────────
  {
    id:"gen_cartes_jouees",category:"general",name:"Poseur de Cartes",icon:"🃏",color:"#78909c",
    description:"Posez un grand nombre de cartes sur le plateau.",
    steps:[
      {goal:500,  label:"500 cartes",    reward:DR("customUnlock","portrait_hand","Portrait 🃏")},
      {goal:1000, label:"1 000 cartes",  reward:DR("customUnlock","title_poseur","Titre \"Apprenti Duelliste\"")},
      {goal:2500, label:"2 500 cartes",  reward:DR("customUnlock","frame_argent","Cadre Argent")},
      {goal:5000, label:"5 000 cartes",  reward:DR("customUnlock","title_vrai_duelliste","Titre \"Véritable Duelliste\"")},
    ],
    getProgress:(stats)=>stats.cardsPlayed||0,
  },
  {
    id:"gen_captures",category:"general",name:"Grand Captureur",icon:"⚔",color:"#ef5350",
    description:"Capturez un grand nombre de cartes adverses.",
    steps:[
      {goal:200,  label:"200 captures",  reward:DR("customUnlock","title_chasseur","Titre \"Chasseur de Cartes\"")},
      {goal:750,  label:"750 captures",  reward:DR("customUnlock","portrait_sword","Portrait ⚔")},
      {goal:2000, label:"2 000 captures",reward:DR("customUnlock","title_captureur","Titre \"Maître des Captures\"")},
    ],
    getProgress:(stats)=>stats.capturesTotal||0,
  },
  {
    id:"gen_parties",category:"general",name:"Vétéran",icon:"🏆",color:"#ffd700",
    description:"Accumulez les parties jouées, quels que soient les résultats.",
    steps:[
      {goal:50,   label:"50 parties",    reward:DR("xp",200,"200 XP")},
      {goal:200,  label:"200 parties",   reward:DR("card",100,"Carte Ward")},
      {goal:500,  label:"500 parties",   reward:DR("customUnlock","frame_or","Cadre Or")},
    ],
    getProgress:(stats)=>stats.gamesPlayed||0,
  },
  {
    id:"gen_victoires",category:"general",name:"Imbattable",icon:"✦",color:"#4cff82",
    description:"Remportez un grand nombre de victoires toutes catégories.",
    steps:[
      {goal:25,   label:"25 victoires",  reward:DR("xp",300,"300 XP")},
      {goal:100,  label:"100 victoires", reward:DR("card",101,"Carte Kiros")},
      {goal:300,  label:"300 victoires", reward:DR("customUnlock","portrait_trophy","Portrait 🏆")},
    ],
    getProgress:(stats)=>stats.wins||0,
  },
  {
    id:"gen_collection",category:"general",name:"Collectionneur",icon:"📖",color:"#ce93d8",
    description:"Complétez votre collection de cartes.",
    steps:[
      {goal:30,   label:"30 cartes",     reward:DR("xp",200,"200 XP")},
      {goal:60,   label:"60 cartes",     reward:DR("customUnlock","frame_saphir","Cadre Saphir")},
      {goal:99,   label:"99 cartes",     reward:DR("card",108,"Carte Edea")},
    ],
    getProgress:(stats,save)=>save?.collection?.length||0,
  },
  {
    id:"gen_elemental_cap",category:"general",name:"Harmonie Élémentaire",icon:"🌿",color:"#4cff82",
    description:"Capturez des cartes grâce à un bonus élémentaire.",
    steps:[
      {goal:1,   label:"1 capture élém.", reward:DR("xp",50,"50 XP")},
      {goal:25,  label:"25 captures",     reward:DR("customUnlock","portrait_leaf","Portrait 🌿")},
      {goal:100, label:"100 captures",    reward:DR("customUnlock","frame_emeraude","Cadre Émeraude")},
    ],
    getProgress:(stats)=>stats.elementalCaptures||0,
  },
  {
    id:"gen_combo",category:"general",name:"Cascade Parfaite",icon:"💥",color:"#ff8a65",
    description:"Réalisez des captures en chaîne via les règles Plus ou Identique.",
    steps:[
      {goal:5,   label:"5 combos",       reward:DR("xp",100,"100 XP")},
      {goal:30,  label:"30 combos",      reward:DR("customUnlock","portrait_bolt","Portrait ⚡")},
      {goal:100, label:"100 combos",     reward:DR("customUnlock","title_combo","Titre \"Seigneur des Valeurs\"")},
    ],
    getProgress:(stats)=>stats.comboCaptures||0,
  },
  {
    id:"gen_noloss",category:"general",name:"Défaite ? Connais pas.",icon:"🛡",color:"#ffd700",
    description:"Gagnez 10 parties de suite sans perdre (réinitialise à chaque défaite).",
    steps:[
      {goal:3,   label:"3 victoires",    reward:DR("xp",150,"150 XP")},
      {goal:5,   label:"5 victoires",    reward:DR("customUnlock","portrait_star","Portrait ❄️")},
      {goal:10,  label:"10 victoires",   reward:DR("card",109,"Carte Seifer")},
    ],
    getProgress:(stats)=>stats.currentStreak||0,
  },

  // ── SPÉCIAUX ────────────────────────────────────
  {
    id:"sp_solene_elem",category:"special",special:true,
    name:"L'Eau et le Feu",icon:"🌊",color:"#4fc3f7",
    description:"Capturez une carte de Solène grâce à un boost élémentaire.",
    hint:"Construisez un deck avec des cartes élémentaires et affrontez Solène en mode Élémentaire.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","phrase_sp_solene","Phrase : \"L'eau n'oublie jamais ses victimes.\"")}],
    getProgress:(stats)=>stats.specialDone?.sp_solene_elem?1:0,
  },
  {
    id:"sp_aria_lv10",category:"special",special:true,
    name:"Châtiment Céleste",icon:"🌟",color:"#7ecef4",
    description:"Vaincre Aria avec uniquement des cartes de niveau 10.",
    hint:"Équipez 5 cartes de niveau 10 dans votre deck et battez Aria.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","phrase_sp_aria","Phrase : \"Les étoiles ont toujours guidé mes cartes.\"")}],
    getProgress:(stats)=>stats.specialDone?.sp_aria_lv10?1:0,
  },
  {
    id:"sp_absolu_random",category:"special",special:true,
    name:"Le Chaos Apprivoisé",icon:"🎲",color:"#78909c",
    description:"Vaincre L'Absolu en mode Aléatoire.",
    hint:"Affrontez L'Absolu en sélectionnant le mode Aléatoire. La chance sera votre seule alliée.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","phrase_sp_absolu_random","Phrase : \"Le chaos est mon allié.\"")}],
    getProgress:(stats)=>stats.specialDone?.sp_absolu_random?1:0,
  },
  {
    id:"sp_nemesis_lv1",category:"special",special:true,
    name:"Sans Peur et Sans Armes",icon:"💀",color:"#ef5350",
    description:"Vaincre Némésis avec uniquement des cartes de niveau 1.",
    hint:"Construisez un deck de 5 cartes de niveau 1 et battez Némésis. Un exploit quasi impossible.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","phrase_sp_nemesis_lv1","Phrase : \"On ne devient pas maître sans avoir perdu.\"")}],
    getProgress:(stats)=>stats.specialDone?.sp_nemesis_lv1?1:0,
  },
  {
    id:"sp_kronos_5min",category:"special",special:true,
    name:"Course Contre le Temps",icon:"⏳",color:"#ffcc02",
    description:"Vaincre Kronos en moins de 5 minutes.",
    hint:"Soyez rapide — chaque seconde compte contre le Dévoreur du Temps.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","phrase_sp_kronos","Phrase : \"Le temps est ma seule arme.\"")}],
    getProgress:(stats)=>stats.specialDone?.sp_kronos_5min?1:0,
  },
  {
    id:"sp_solarius_same2",category:"special",special:true,
    name:"Reflet de Ruines",icon:"🏛️",color:"#b0bec5",
    description:"Capturer 2 cartes contre Solarius en mode Identique.",
    hint:"Utilisez la règle Identique contre Solarius pour déclencher une double capture.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","phrase_sp_solarius","Phrase : \"Les ruines parlent à qui sait écouter.\"")}],
    getProgress:(stats)=>stats.specialDone?.sp_solarius_same2?1:0,
  },
  {
    id:"sp_zephyr_lv5",category:"special",special:true,
    name:"Équilibre du Vent",icon:"💨",color:"#aed581",
    description:"Vaincre Zéphyr avec uniquement des cartes de niveau 5.",
    hint:"Composez un deck de 5 cartes de niveau 5 exactement et dominez Zéphyr.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","phrase_sp_zephyr","Phrase : \"Le chaos souffle dans mes voiles.\"")}],
    getProgress:(stats)=>stats.specialDone?.sp_zephyr_lv5?1:0,
  },
  {
    id:"sp_morrigan_plus2",category:"special",special:true,
    name:"Tempête Double",icon:"🔮",color:"#ce93d8",
    description:"Capturer 2 cartes avec une seule carte contre Morrigan en mode Plus.",
    hint:"Placez une carte dont 2 sommes sont identiques avec les voisins de Morrigan pour déclencher le Plus.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","phrase_sp_morrigan","Phrase : \"La magie n'est qu'une équation.\"")}],
    getProgress:(stats)=>stats.specialDone?.sp_morrigan_plus2?1:0,
  },
  {
    id:"sp_vespera_sd",category:"special",special:true,
    name:"Embuscade Parfaite",icon:"🌘",color:"#ff8a65",
    description:"Gagner toutes vos manches contre Vespera en mode Mort Subite.",
    hint:"Remportez les 3 manches consécutives contre Vespera sans laisser l'égalité décider.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","phrase_sp_vespera","Phrase : \"La nuit appartient à ceux qui osent.\"")}],
    getProgress:(stats)=>stats.specialDone?.sp_vespera_sd?1:0,
  },
  {
    id:"sp_inegalable",category:"special",special:true,
    name:"Le Tour du Monde",icon:"🌐",color:"#4cff82",
    description:"Remporter au moins une victoire contre chacun des 10 adversaires.",
    hint:"Battez Aria, Corvus, Solène, Zéphyr, Morrigan, Vespera, Solarius, Kronos, Némésis et L'Absolu au moins une fois chacun.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","title_imbattable","Titre \"L'Inégalable\"")}],
    getProgress:(stats)=>{
      const ids=[1,2,3,4,5,6,7,8,9,10];
      const done=ids.every(id=>(stats.oppCount?.[id]?.won||0)>=1);
      return done?1:0;
    },
  },
  {
    id:"sp_ombre",category:"special",special:true,
    name:"L'Ombre Parfaite",icon:"🌑",color:"#424242",
    description:"Capturer 3 cartes ou plus en une seule pose via un combo Identique ou Plus.",
    hint:"Placez une carte qui déclenche la règle Identique ou Plus contre 3 cartes adverses simultanément. Construisez votre deck autour de valeurs symétriques.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","frame_ombre","Cadre Ombre")}],
    getProgress:(stats)=>stats.specialDone?.sp_ombre?1:0,
  },
  {
    id:"sp_celeste",category:"special",special:true,
    name:"Suprématie Absolue",icon:"✨",color:"#ffffff",
    description:"Terminer une partie victorieuse avec une puissance totale (somme des valeurs de toutes vos cartes sur le plateau) supérieure à celle de l'adversaire.",
    hint:"La puissance totale est la somme des valeurs Haut+Droite+Bas+Gauche de chaque carte que vous possédez sur le plateau en fin de partie. Jouez des cartes puissantes et capturez celles de l'adversaire.",
    steps:[{goal:1,label:"Accompli",reward:DR("customUnlock","frame_celeste","Cadre Céleste")}],
    getProgress:(stats)=>stats.specialDone?.sp_celeste?1:0,
  },
  {
    id:"sp_laguna",category:"special",special:true,
    name:"La Trinité de Winhill",icon:"🌊",color:"#1565c0",
    description:"Obtenez les cartes Ward et Kiros pour révéler Laguna.",
    hint:"Ward s'obtient au défi Vétéran (200 parties). Kiros s'obtient au défi Imbattable (100 victoires). Une fois les deux en votre possession, Laguna vous rejoindra.",
    steps:[{goal:1,label:"Accompli",reward:DR("card",102,"Carte Laguna")}],
    getProgress:(stats,save)=>(save?.collection?.includes(100)&&save?.collection?.includes(101))?1:0,
  },
];

// ── Clés de personnalisation mappées aux unlock keys des constantes ──
// Les défis poussent des clés dans unlockedCustom.
// Les constantes PORTRAIT_EMOJIS, PORTRAIT_FRAMES, PLAYER_TITLES, PLAYER_PHRASES
// utilisent ces mêmes clés via la fn unlocked(key).
// Mapping spécifique pour les adversaires :
function getOppCustomKeys(oppId){
  // Cadre couleur adversaire → frame_X
  // Portrait emoji adversaire → portrait_X
  // Titre adversaire → title_X
  // Ces clés sont vérifiées dans unlocked() via unlockedCustom
  return{frame:`frame_${oppId}`,portrait:`portrait_${oppId}`,title:`title_${oppId}`};
}

// Ajoute les clés d'adversaires aux PORTRAIT_FRAMES, PORTRAIT_EMOJIS, PLAYER_TITLES
// (fait dynamiquement côté affichage — les constantes gardent leurs clés defi_XX pour les non-adversaires)

// ── Vérifier et appliquer les récompenses de défis ──
function applyDefiRewards(defi,stepIdx,save,setSave,notify){
  const step=defi.steps[stepIdx];
  if(!step) return;
  const rw=step.reward;
  if(!rw) return;
  if(rw.type==="customUnlock"){
    const key=rw.value;
    if(save.unlockedCustom?.includes(key)) return;
    setSave(s=>({...s,unlockedCustom:[...(s.unlockedCustom||[]),key]}));
    setTimeout(()=>notify(`🏅 Défi accompli ! ${rw.label} débloqué !`,"#ffd700"),300);
  } else if(rw.type==="xp"){
    setSave(s=>{
      let newXp=(s.xp||0)+rw.value;
      let newLevel=s.playerLevel||1;
      while(newLevel<MAX_LEVEL&&newXp>=xpForLevel(newLevel)){newXp-=xpForLevel(newLevel);newLevel++;}
      return{...s,xp:newXp,playerLevel:newLevel};
    });
    setTimeout(()=>notify(`🏅 Défi accompli ! +${rw.value} XP`,"#4cff82"),300);
  } else if(rw.type==="card"){
    const cardId=rw.value;
    if(save.collection?.includes(cardId)) return;
    const card=byId(cardId);
    setSave(s=>({...s,collection:[...new Set([...(s.collection||[]),cardId])]}));
    setTimeout(()=>notify(`🏅 Défi accompli ! Carte ${card?.name||"?"} obtenue !`,"#ce93d8"),300);
  }
}

// ═══════════════════════════════════════════════════
// PAGE DÉFIS
// ═══════════════════════════════════════════════════
function DefisPage({save,setSave,notify,setPage}){
  const [cat,setCat]=useState("adversaire");
  const [selected,setSelected]=useState(null);
  const {stats={},unlockedCustom=[]}=save;

  const CATS=[
    {id:"adversaire",label:"Adversaires",icon:"⚔"},
    {id:"mode",     label:"Modes",      icon:"🎮"},
    {id:"general",  label:"Généraux",   icon:"🏆"},
    {id:"special",  label:"Spéciaux",   icon:"💎"},
  ];

  const filtered=DEFIS.filter(d=>d.category===cat);

  // Check if a step is claimed
  const isClaimed=(defiId,stepIdx)=>(save.claimedDefis||{})?.[defiId]?.[stepIdx];

  // Claim a reward
  const claimReward=(defi,stepIdx)=>{
    if(isClaimed(defi.id,stepIdx)) return;
    const prog=defi.getProgress(stats,save);
    if(prog<defi.steps[stepIdx].goal) return;
    // Mark as claimed
    setSave(s=>({...s,claimedDefis:{...(s.claimedDefis||{}),[defi.id]:{...((s.claimedDefis||{})[defi.id]||{}),[stepIdx]:true}}}));
    applyDefiRewards(defi,stepIdx,save,setSave,notify);
  };

  const sel=selected?DEFIS.find(d=>d.id===selected):null;

  return(
    <div style={{minHeight:"100vh",padding:"28px 18px",display:"flex",flexDirection:"column",alignItems:"center",gap:18,animation:"fi .5s ease"}}>

      {/* Header */}
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:8,letterSpacing:5,color:"#8a7050",marginBottom:8}}>✦ ACCOMPLISSEMENTS ✦</div>
        <h2 style={{fontSize:22,letterSpacing:5,margin:0,color:"#c8a832"}}>DÉFIS</h2>
        <p style={{fontFamily:"'Crimson Text',serif",fontSize:13,color:"#a89068",margin:"6px 0 0",fontStyle:"italic"}}>
          Relevez des défis pour débloquer des récompenses de personnalisation
        </p>
      </div>

      {/* Category tabs */}
      <div style={{display:"flex",gap:6,flexWrap:"wrap",justifyContent:"center"}}>
        {CATS.map(c=>(
          <button key={c.id} onClick={()=>{setCat(c.id);setSelected(null);}}
            style={{padding:"8px 18px",borderRadius:6,border:`1px solid ${cat===c.id?"#c8a832":"#2e3a58"}`,background:cat===c.id?"rgba(200,168,50,.14)":"rgba(8,12,20,.6)",color:cat===c.id?"#e8d48b":"#7a8898",fontFamily:"'Cinzel',serif",fontSize:10,letterSpacing:1,cursor:"pointer",transition:"all .2s",display:"flex",alignItems:"center",gap:6}}>
            <span>{c.icon}</span>{c.label}
          </button>
        ))}
      </div>

      <div style={{display:"flex",gap:14,width:"100%",maxWidth:900,alignItems:"flex-start",flexWrap:"wrap"}}>

        {/* Defi list */}
        <div style={{display:"flex",flexDirection:"column",gap:5,minWidth:220,flex:"0 0 auto"}}>
          {filtered.map(d=>{
            const prog=d.getProgress(stats,save);
            const isSpecial=d.special;
            const totalSteps=d.steps.length;
            const claimedCount=d.steps.filter((_,i)=>isClaimed(d.id,i)).length;
            const allDone=claimedCount===totalSteps;
            const claimableCount=d.steps.filter((s,i)=>!isClaimed(d.id,i)&&prog>=s.goal).length;
            return(
              <div key={d.id} onClick={()=>setSelected(d.id===selected?null:d.id)}
                style={{padding:"10px 14px",borderRadius:8,cursor:"pointer",background:selected===d.id?`linear-gradient(135deg,${d.color}18,${d.color}06)`:"rgba(8,12,20,.6)",border:`1px solid ${selected===d.id?d.color+"66":allDone?"#4cff8233":"#1a2438"}`,transition:"all .2s",position:"relative"}}>
                {claimableCount>0&&<div style={{position:"absolute",top:8,right:10,width:8,height:8,borderRadius:"50%",background:"#ffd700",boxShadow:"0 0 8px #ffd70088"}}/>}
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:18,filter:allDone?"none":"grayscale(.3)"}}>{d.icon}</span>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:11,fontWeight:700,color:selected===d.id?d.color:"#9a8462",letterSpacing:.5,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{d.name}</div>
                    {isSpecial?(
                      <div style={{marginTop:4,display:"flex",alignItems:"center",gap:5}}>
                        <div style={{width:10,height:10,borderRadius:"50%",background:allDone?"#4cff82":prog>=1?"#ffd700":"#1a2438",border:`1px solid ${allDone?"#4cff82":prog>=1?"#ffd700":"#2e3a58"}`,boxShadow:allDone?"0 0 6px #4cff8266":prog>=1?"0 0 6px #ffd70066":"none"}}/>
                        <span style={{fontSize:8,color:allDone?"#4cff82":prog>=1?"#ffd700":"#566080",letterSpacing:.5}}>{allDone?"Réclamé":prog>=1?"Accompli":"En attente"}</span>
                      </div>
                    ):(
                      <div style={{display:"flex",gap:4,marginTop:3}}>
                        {d.steps.map((_,i)=>(
                          <div key={i} style={{width:16,height:4,borderRadius:2,background:isClaimed(d.id,i)?"#4cff82":prog>=d.steps[i].goal?"#ffd700":"#1a2438"}}/>
                        ))}
                      </div>
                    )}
                  </div>
                  {allDone&&<span style={{fontSize:12}}>✅</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail panel */}
        {sel?(
          <div style={{flex:1,minWidth:280,background:"rgba(8,12,20,.8)",border:`1px solid ${sel.color}33`,borderRadius:12,padding:"22px 24px",animation:"fi .25s ease"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
              <span style={{fontSize:32}}>{sel.icon}</span>
              <div>
                <div style={{fontSize:16,fontWeight:900,color:sel.color,letterSpacing:2}}>{sel.name}</div>
                <div style={{fontSize:11,color:"#9a8462",fontFamily:"'Crimson Text',serif",fontStyle:"italic",marginTop:2}}>{sel.description}</div>
              </div>
            </div>

            {sel.special?(
              /* ── Défi Spécial : affichage binaire ── */
              (()=>{
                const done=sel.getProgress(stats,save)>=1;
                const claimed=isClaimed(sel.id,0);
                const canClaim=done&&!claimed;
                return(
                  <div>
                    {/* Indice */}
                    <div style={{padding:"12px 14px",background:"rgba(200,168,50,.05)",border:"1px solid rgba(200,168,50,.12)",borderRadius:8,marginBottom:16,display:"flex",gap:10,alignItems:"flex-start"}}>
                      <span style={{fontSize:16,flexShrink:0,marginTop:1}}>💡</span>
                      <div>
                        <div style={{fontSize:8,color:"#7a6845",letterSpacing:2,marginBottom:3,fontFamily:"'Cinzel',serif"}}>INDICE</div>
                        <div style={{fontSize:12,color:"#b8a070",fontFamily:"'Crimson Text',serif",fontStyle:"italic",lineHeight:1.65}}>{sel.hint}</div>
                      </div>
                    </div>
                    {/* Statut */}
                    <div style={{padding:"16px",borderRadius:10,background:claimed?"rgba(76,255,130,.06)":done?"rgba(255,215,0,.07)":"rgba(5,8,14,.5)",border:`1px solid ${claimed?"#4cff8233":done?"#ffd70033":"#141e33"}`,display:"flex",alignItems:"center",gap:14,marginBottom:16}}>
                      <div style={{width:44,height:44,borderRadius:"50%",background:claimed?"#4cff8222":done?"#ffd70022":"#1a2438",border:`2px solid ${claimed?"#4cff82":done?"#ffd700":"#2e3a58"}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>
                        {claimed?"✓":done?"🔓":"🔒"}
                      </div>
                        <div style={{flex:1}}>
                        <div style={{fontSize:13,fontWeight:700,color:claimed?"#4cff82":done?"#ffd700":"#566080",letterSpacing:1}}>
                          {claimed?"Défi accompli !":done?"Conditions remplies":"Non accompli"}
                        </div>
                        <div style={{fontSize:10,color:"#7a6845",marginTop:3,fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>
                          🎁 {sel.steps[0].reward.label}
                        </div>
                        {sel.steps[0].reward.type==="card"&&(()=>{
                          const c=byId(sel.steps[0].reward.value);
                          return c?(
                            <div style={{display:"flex",alignItems:"center",gap:5,marginTop:5}}>
                              <div style={{transform:"scale(.6)",transformOrigin:"left center",flexShrink:0,height:36}}><Card card={c} owner="player" small/></div>
                              <div style={{fontSize:9,color:c.color,fontWeight:700,marginLeft:38}}>{c.name} <span style={{color:"#556080",fontWeight:400}}>Lv.{c.level}</span></div>
                            </div>
                          ):null;
                        })()}
                      </div>
                      {canClaim&&(
                        <button onClick={()=>claimReward(sel,0)}
                          style={{padding:"8px 18px",background:"linear-gradient(135deg,#ffd70022,#c8a83211)",border:"1px solid #ffd70066",borderRadius:6,color:"#ffd700",fontFamily:"'Cinzel',serif",fontSize:10,letterSpacing:1,cursor:"pointer",whiteSpace:"nowrap",transition:"all .2s",flexShrink:0}}
                          onMouseEnter={e=>{e.currentTarget.style.background="linear-gradient(135deg,#ffd70044,#c8a83222)";e.currentTarget.style.boxShadow="0 0 14px #ffd70044";}}
                          onMouseLeave={e=>{e.currentTarget.style.background="linear-gradient(135deg,#ffd70022,#c8a83211)";e.currentTarget.style.boxShadow="none";}}>
                          RÉCUPÉRER
                        </button>
                      )}
                      {claimed&&<span style={{fontSize:16,flexShrink:0}}>✅</span>}
                    </div>
                  </div>
                );
              })()
            ):(
              /* ── Défi normal : barre de progression + étapes ── */
              <>
                {(()=>{
                  const prog=sel.getProgress(stats,save);
                  const maxGoal=sel.steps[sel.steps.length-1].goal;
                  const pct=Math.min(100,Math.round(prog/maxGoal*100));
                  return(
                    <div style={{marginBottom:18}}>
                      <div style={{display:"flex",justifyContent:"space-between",fontSize:9,color:"#7a6845",marginBottom:4}}>
                        <span>PROGRESSION</span><span>{prog.toLocaleString()} / {maxGoal.toLocaleString()}</span>
                      </div>
                      <div style={{height:8,background:"#0d1628",borderRadius:4,overflow:"hidden"}}>
                        <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${sel.color}88,${sel.color})`,borderRadius:4,transition:"width .5s",boxShadow:`0 0 8px ${sel.color}55`}}/>
                      </div>
                    </div>
                  );
                })()}
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {sel.steps.map((step,i)=>{
                    const prog=sel.getProgress(stats,save);
                    const reached=prog>=step.goal;
                    const claimed=isClaimed(sel.id,i);
                    const canClaim=reached&&!claimed;
                    return(
                      <div key={i} style={{padding:"12px 16px",borderRadius:8,background:claimed?"rgba(76,255,130,.06)":reached?"rgba(255,215,0,.06)":"rgba(5,8,14,.5)",border:`1px solid ${claimed?"#4cff8233":reached?"#ffd70033":"#141e33"}`,display:"flex",alignItems:"center",gap:12}}>
                        <div style={{width:28,height:28,borderRadius:"50%",background:claimed?"#4cff8222":reached?"#ffd70022":"#1a2438",border:`2px solid ${claimed?"#4cff82":reached?"#ffd700":"#2e3a58"}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:claimed?"#4cff82":reached?"#ffd700":"#2e3a58",flexShrink:0}}>
                          {claimed?"✓":i+1}
                        </div>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{fontSize:10,fontWeight:700,color:claimed?"#4cff82":reached?"#ffd700":"#566080",letterSpacing:1}}>{step.label}</div>
                          <div style={{fontSize:9,color:"#7a6845",marginTop:2,fontFamily:"'Crimson Text',serif",fontStyle:"italic"}}>
                            🎁 {step.reward.label}
                          </div>
                          {step.reward.type==="card"&&(()=>{
                            const c=byId(step.reward.value);
                            return c?(
                              <div style={{display:"flex",alignItems:"center",gap:5,marginTop:4}}>
                                <div style={{transform:"scale(.6)",transformOrigin:"left center",flexShrink:0,height:36}}><Card card={c} owner="player" small/></div>
                                <div style={{fontSize:8,color:c.color,fontWeight:700,marginLeft:38}}>{c.name} <span style={{color:"#556080",fontWeight:400}}>Lv.{c.level}</span></div>
                              </div>
                            ):null;
                          })()}
                          {!reached&&<div style={{fontSize:8,color:"#2e3a58",marginTop:2}}>{sel.getProgress(stats,save).toLocaleString()} / {step.goal.toLocaleString()}</div>}
                        </div>
                        {canClaim&&(
                          <button onClick={()=>claimReward(sel,i)}
                            style={{padding:"6px 14px",background:"linear-gradient(135deg,#ffd70022,#c8a83211)",border:"1px solid #ffd70066",borderRadius:5,color:"#ffd700",fontFamily:"'Cinzel',serif",fontSize:9,letterSpacing:1,cursor:"pointer",whiteSpace:"nowrap",transition:"all .2s",flexShrink:0}}
                            onMouseEnter={e=>{e.currentTarget.style.background="linear-gradient(135deg,#ffd70044,#c8a83222)";e.currentTarget.style.boxShadow="0 0 14px #ffd70044";}}
                            onMouseLeave={e=>{e.currentTarget.style.background="linear-gradient(135deg,#ffd70022,#c8a83211)";e.currentTarget.style.boxShadow="none";}}>
                            RÉCUPÉRER
                          </button>
                        )}
                        {claimed&&<span style={{fontSize:13,flexShrink:0}}>✅</span>}
                        {!reached&&!claimed&&<span style={{fontSize:13,flexShrink:0,opacity:.3}}>🔒</span>}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        ):(
          <div style={{flex:1,minWidth:280,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(5,8,14,.4)",border:"1px solid #141e33",borderRadius:12,padding:40,minHeight:200}}>
            <div style={{textAlign:"center",color:"#2e3a58"}}>
              <div style={{fontSize:32,marginBottom:10,opacity:.4}}>🏅</div>
              <div style={{fontFamily:"'Crimson Text',serif",fontSize:13,fontStyle:"italic"}}>Sélectionnez un défi pour voir ses étapes</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
