/******************************************************************
 *
 *          TREASURE HUNT CONFIG
 *
 * Modifici DOAR acest fisier.
 * Nu modifica script.js.
 *
 ******************************************************************/

const CONFIG = {

    TOTAL_STEPS: 10,

    SITE_TITLE: "treasure hunt",

    CONTINUE_DELAY: 500,

    PRIMARY_COLOR: "#6FA8FF",

    BACKGROUND: "#111418",

   STEP_NAMES:[

    "Intro",

    "Slider",

    "Letter Puzzle",

    "Gallery",

    "Morse",

    "Cipher",

    "Wordle",

    "Knowledge",

    "AI Assistant",

    "Final"

],

    /******************************************************
     *
     * STEP 1 - INTRO
     *
     ******************************************************/

    PASSWORD_STEP_1: ["I MI U", "imiu"],

    HINT_STEP_1:
        "Craciun",

    ANSWER_STEP_1:
        "literele mari formeaza ce scrie pe stickerul cu pisica",

    /******************************************************
     *
     * STEP 2 - LOVE SLIDER
     *
     ******************************************************/

    HINT_STEP_2:
        "n ai nevoide de hint aici",

    ANSWER_STEP_2:
        "daca vezi asta inseamna ca ai fost destul de curios sa apesi pe butoane",

    /******************************************************
     *
     * STEP 3
     *
     ******************************************************/

    HINT_STEP_3:
        "",

    ANSWER_STEP_3:
        "",

    /******************************************************
     *
     * STEP 4
     *
     ******************************************************/

    HINT_STEP_4:
        "",

    ANSWER_STEP_4:
        "",

    /******************************************************
     *
     * STEP 5
     *
     ******************************************************/

    HINT_STEP_5:
        "",

    ANSWER_STEP_5:
        "",

    /******************************************************
     *
     * STEP 6 - GALLERY
     *
     ******************************************************/

    HINT_STEP_6:
        "",

    ANSWER_STEP_6:
        "",

    /******************************************************
     *
     * STEP 7 - LETTER PUZZLE
     *
     ******************************************************/

    HINT_STEP_7:
        "B _ _ _ _ _",

    ANSWER_STEP_7:
        "bebitu",

    /******************************************************
     *
     * STEP 8 - MORSE
     *
     ******************************************************/

    PASSWORD_STEP_8:
    "POLICE",

HINT_STEP_8:
    "alfabetul morse.",

ANSWER_STEP_8:
    "gabor",

MORSE_TEXT:
    "--. .- -... --- .-.",

MORSE_EXPLANATION:
    "Fiecare grup de puncte si linii reprezinta o litera din alfabetul Morse.",

    /******************************************************
     *
     * STEP 9 - CAESAR
     *
     ******************************************************/

PASSWORD_STEP_9:
    "11 decembrie",

HINT_STEP_9:
    "Iulius Cesar avea un mod anume in care trimitea mesaje secretizate.",

HINT2_STEP_9:
    "Fiecare litera a fost deplasata cu 3 pozitii in alfabet.",

ANSWER_STEP_9:
    "Mesajul este criptat folosind cifrul Caesar. Muta fiecare litera cu 3 pozitii inapoi in alfabet. Rezultatul este: 11 decembrie.",


    /***************************************************88
     *
     * STEP14 chat ai
     * 
    ****************************************/
   PASSWORD_STEP_14:
    " ",

AI_MESSAGES:[

    "Hi! You have to convince me, try your best.",

    "I appreciate the effort, but I'm still not convinced. I know you can do better.",

    "You're getting creative... keep trying. Maybe you have to say something special, think about it.",

    "You are pretty close, think a little more.",

    "Come on, you need to focus.",

    "Fine. You didn't actually convince me. I was preprogrammed to skip this step after six messages."

],






    /******************************************************
     *
     * STEP 10 - WORDLE
     *
     ******************************************************/

    PASSWORD_STEP_10:
    "POLICE",

HINT_STEP_10:
    "Este un cuvant de 6 litere.",

ANSWER_STEP_10:
    "POLICE",

    /******************************************************
     *
     * FINAL
     *
     ******************************************************/

   PASSWORD_FINAL:
    "te iubesc",

/***************************************************
 *
 * FINAL PASSWORD
 *
 ***************************************************/

FINAL_HINTS:[

    {
        game:"Slider",
        position:1
    },

    {
        game:"Knowledge",
        position:2
    },

    {
        game:"Caesar",
        position:3
    },

    {
        game:"Morse",
        position:4
    },

    {
        game:"Wordle",
        position:5
    },

    {
        game:"Nickname",
        position:6
    },

    {
        game:"AI",
        position:7
    },

    {
        game:"Gallery",
        position:8
    }

],

HIDDEN_LETTERS:{

    slider:"T",

    knowledge:"E",

    gallery:"I",

    morse:"U",

    caesar:"B",

    wordle:"E",

    ai:"S",

    nickname:"C"

},

FINAL_LETTERS_TEXT:

`You've reached the end.

Throughout the treasure hunt you've probably noticed some hidden treasures.
They weren't random.
Use the clues below to put them in the correct order
and discover the final phrase.`,

FINAL_BUTTONS:[

    "Cand termini treasure hunt ul",
    "Pentru cand ai avut o zi de cacat la munca",
    "Pentru cand te plictisesti",
    "Pentru cand nu am apucat sa vorbim destul",
    "Pentru cand ti e dor de mine"

],

FINAL_LETTERS:[
    {
        game:"Slider",
        position:1
    },
    {
        game:"Knowledge",
        position:2
    },
    {
        game:"Caesar",
        position:3
    },
    {
        game:"Morse",
        position:4
    },
    {
        game:"Wordle",
        position:5
    },
    {
        game:"Nickname",
        position:6
    },
    {
        game:"AI",
        position:7
    },
    {
        game:"Gallery",
        position:8
    }
],

FINAL_PAGES:[

`dupa atata chinuiala am reusit sa fac asta. ce ma oftic ca n am putut sa ma abtin sa nu ti spun ca am un cadou. voiam sa te trezesti random cu un link de la mine si sa vezi asta:) am facut asta sa o citesti acum pentru ca m am gandit ca poate o sa fii curios sa deschizi una atunci cand termini asta si sa nu ,,irosesti" una din celelalte ca sunt d alea gen ,,open when..." sper din suflet ca ti a placut, ca n a fost chiar asa cringe. am vrut sa ai ceva de la mine cat sunt plecata ca stiam ca o sa moooori de dorul meu. imi pare rau ca am lasat astea de scris pe final cand sunt extrem de obosita si probabil nu o sa am atat inspiratie si energie sa le fac de 10/10 dar intentia conteaza sper. problema e ca nici n am laptopul la mine in canada deci daca se futu, se futu de tot ca n am codu in cloud sa pot sa l editez de pe alt laptop. inca nu l am pus cand scriu asta deci nu stiu cum e varianta mobile dar sper ca e ok. COAIE NUJ am emotii asa cand o sa ti l dau ce reactie o sa ai, daca o sa ti placa, daca o sa ai chef sa faci toate prostiile alea de joculete idkkk, chiar sunt stresata tare mai ales ca stiu cat efort am depus. acum am realizat cand apr am terminat ca trebuie sa bagi de fiecare data ,,te iubesc" ca sa ajungi la astea dar din pacate am hardcodat pagina asta si mi e sila tare sa o refac asa ca sper doar ca de fiecare data cad scrii aici te iubesc sa mi spui si mie:) anyways sper ca ti place bebitu❤️`,

`bebitu sa stii ca eu sunt foarte mandra de tine. din toate punctele de vedere. ca esti asa ambitios, muncesti atat de mult si te descurci in ceea ce faci. esti chiar tare rau cum reusesti sa te intelegi cu lumea si sa fii asa apreciat oriunde mergi, din orice perspectiva. pot sa inteleg ca ti e greu uneori, ca esti obosit fizic si poate si mental, ca esti stresat sau ca inca nu te ai obsinuit complet dupa schimbarea asta radicala din viata ta, dar daca cineva ar reusi sa faca sa fie bine ala esti tu. mereu ti am zis si o sa continui sa o fac, eu te apreciez enorm si ma mandresc cu ce iubit smecher am. cel mai probabil am o exprimare ca pula dar cred ca intelegi ce vreau sa zic. sunt extrem de fericita ca sunt iubita ta, imi doresc sa fiu alaturi de tine sa te sustin mereu pentru ca imi doresc la fel de mult ca tine sa ajungi cum, unde si cine iti doresti tu si sigur vei fi cel mai tare. te iubesc rau de tot ma pulica. chiar sunt tare mandra de tine si mi e drag rau sa stiu ca esti asa cool❤️`,

`sa inteleg ca te plictisesti... pai asta claaar nu s ar fi intamplat daca eram eu acasa pentru ca nu ai o secuuunda de liniste langa mine. pentru ca stii de ce? pentru ca te iubesc si am energie si vreau sa te pupicesc si sa ne jucam si sa ti faci fortareata anti chinuiala si sa te gadil si de toate. pentru ca ma simt bine cand sunt cu tine si ma distrez si pot sa fiu eu si pot sa fiu copilaroasa si sa ma simt bine. esti un iubitel super si mi e dor tare de tine sa stii. daca te ai plictisit am eu o idee buna rau, SUNA MAAAA duuh sau daca nu se poate de la fusu orar sau ca n am net, cel mai bine uite te la poza cu noi sau cu mine si plangi in pumn de doru meu ca stiu ca oricum nu rezisti nici 3 zile fara mine duuuh. ca esti nebun dupa mine stiu eu, mi a zis mie cineva. mdaaa si nuj ce sa mai zic ca acu m a luat energia cat scriam asta. probabil te asteptai la ceva mai normal sau care sa te deplictiseasca dar nup, sunt doar eu cand am energie. siiigur iti era tare dor sa ti zic cand esti mort de obosit in pat dupa munca si vrei sa dormi ,,iubire dar eu am energie, hai sa facem ceva? ce faci? ma mai iubesti?":)  anyways te las sa te uiti in continuare pe youtube la pescuit si sa te joci clash. PUPI PAAAA❤️`,

`pot sa inteleg ca o sa fie destul de aiurea cat sunt plecata, fusu orar, tu la munca, eu nu o sa am net... greu cu comunicarea dar site ul asta e facut special sa stii ca ma gandesc la tine mereu, ca mi dedic timpul si energia sa ti arat ca te iubesc si sa ai ceva de la mine cat nu putem sa vorbim. imi pare rau ca e asa greu cu vorbitul, oricum dintre toti oamenii eu as fi aia de sufera cel mai tare ca nu am atentia ta dar e oook. si cand ma intorc si ne vedem iar o sa fie super dragut. cum zicea Winnie the Pooh ,,Ce noroc am ca am ceva ce face atat de greu sa spun la revedere". Tu esti chestia aia!! de tine imi e dor de mor si pe tine abia astept sa te iau in brate si sa dormim iar impreuna si sa ne iubim. intr un fel chiar abia astept sa inceapa facultatea sa ma pot vedea iarasi zi de zi cu tine. de la a dormi doua sapt constant impreuna in sesiune, la a nu ne vedea si a vorbi asa putin 3 saptamani cat sunt plecata e insane. dar suntem strong si trecem prin toate pentru ca ne iubim rau de tot si ne dorim sa fim fericiti asa ca facem tot ce putem sa fie totu bine. eu chiar te iubesc rau de tot si chiar vreau sa ti arat asta, sa ti arat si cat de multe as face pentru tine si pentru noi, sa fim bine si fericiti pentru ca sunt absolut innebunita dupa tine frate nu cred ca ti dai seama, e insaneee. si toate astea doar pentru ca esti un om genial. in fineeeee, gata ca deja sunt prea draguta si parca mi vine sa scap asa un ,,pulica bleaga" sau ca esti urat o chestie d asta. nu pot sa fiu doar draguta ca ma ia capu. hai pupi pa te iubesc❤️`,

`hai ma bebituuu ti e dor de mine?? ce cute. si mie de tine de mor si abia astept sa ne vedem. vreau doar sa te iau in brate si sa adorm asa. cu fiecare zi care trece ma gandesc doar ca trebuia sa te strang in brate mai tare cand am plecat. sau sa ti dau tricoul cu mai mult parfum. sau sa mai astept macar inca 5 minute. e ciudat sa ti fie asa dor de cineva, parca nu pot sa ma bucur complet de vacanta stiind ca nu te am mai vazut de atata timp. gen vad un peisaj frumos si ma gandesc doar ce ti ar fi placut si tie, ca as fi vrut sa fiu cu tine aici, ,,oare ce face? e bine?", ca mi e dor de tine. traiesti in capu meu 24/7 si asta ma face sa mi fie si mai dor, macar de ma gandeam si eu la altceva, sa nu mi mai aduca aminte de tine asa orice. in fineeeee, gandeste te ce frumos o sa fie ca vin si ne vedem iar! o sa sar pe tine sa te iau in brate si tu o sa zici ,,stai ma asa ca e lume". si o sa te pupicesc tare si o sa fie cute. dar pana atunci mai e asa ca ne descurcam cum putem pe facetime si mesaje. poate ti e si mai bine asa sa nu ma mai vezi o perioada ca realizezi cat de cool sunt si ca nu poti sa stai fara mine ca sunt aerul si viata ta:) hai te iubesc pupi paaa❤️`

]
};



/******************************************************
 *
 * 50 QUESTIONS
 *
 * AICI LE MODIFICI.
 *
 ******************************************************/

const IQ_QUESTIONS = [

    {
        question:"Care este cel mai mare ocean de pe Pamant?",
        answers:[
            "oceanul pacific",
            "pacific",
            "pacificul"
        ],
        options:[
            "Oceanul Atlantic",
            "Oceanul Pacific",
            "Oceanul Indian",
            "Oceanul Arctic"
        ]
    },

    {
        question:"Care este capitala Australiei?",
        answers:[
            "canberra",
            "canbera"
        ],
        options:[
            "Sydney",
            "Canberra",
            "Perth",
            "Melbourne"
        ]
    },

    {
        question:"Care este capitala Canadei?",
        answers:[
            "ottawa"
        ],
        options:[
            "Toronto",
            "Ottawa",
            "Montreal",
            "Vancouver"
        ]
    },

    {
        question:"Ce planeta este cunoscuta ca Planeta Rosie?",
        answers:[
            "marte"
        ],
        options:[
            "Venus",
            "Marte",
            "Jupiter",
            "Mercur"
        ]
    },

    {
        question:"Care este cascada faimoasa dintre SUA si Canada?",
        answers:[
            "niagara",
            "niagara falls",
            "cascada niagara",
            "niagara falls cascade"
        ],
        options:[
            "Victoria",
            "Niagara",
            "Angel",
            "Iguazu"
        ]
    },

    {
    question:"Ce număr urmează în șirul: 2, 4, 8, 16, ?",
    answers:[
        "32"
    ],
    options:[
        "24",
        "32",
        "30",
        "64"
    ]
},

{
    question:"Cine a pictat Mona Lisa?",
    answers:[
        "leonardo da vinci",
        "da vinci",
        "leonardo"
    ],
    options:[
        "Pablo Picasso",
        "Leonardo da Vinci",
        "Vincent van Gogh",
        "Michelangelo"
    ]
},

{
    question:"Câte laturi are un hexagon?",
    answers:[
        "6",
        "sase",
        "șase"
    ],
    options:[
        "4",
        "5",
        "6",
        "8"
    ]
},

{
    question:"Care este cel mai rapid animal terestru?",
    answers:[
        "ghepard",
        "ghepardul",
        "cheetah"
    ],
    options:[
        "Leu",
        "Ghepard",
        "Cal",
        "Lup"
    ]
},

{
    question:"Ce gaz absorb plantele în principal în timpul fotosintezei?",
    answers:[
        "dioxid de carbon",
        "carbon"
    ],
    options:[
        "Oxigen",
        "Azot",
        "Dioxid de carbon",
        "Hidrogen"
    ]
},

{
    question:"Care este cel mai mare continent?",
    answers:[
        "asia"
    ],
    options:[
        "Europa",
        "Africa",
        "Asia",
        "America"
    ]
},

{
    question:"Ce element chimic are simbolul O?",
    answers:[
        "oxigen"
    ],
    options:[
        "Aur",
        "Oxigen",
        "Osmium",
        "Ozon"
    ]
},

{
    question:"Care este moneda Japoniei?",
    answers:[
        "yen",
        "yeni",
        "yen japonez"
    ],
    options:[
        "Won",
        "Yen",
        "Euro",
        "Dolar"
    ]
},

{
    question:"Care este cel mai lung fluviu din lume?",
    answers:[
        "nil",
        "fluviul nil"
    ],
    options:[
        "Amazon",
        "Nil",
        "Dunărea",
        "Yangtze"
    ]
},

{
    question:"Ce organ pompează sângele prin corp?",
    answers:[
        "inima",
        "inimă"
    ],
    options:[
        "Plămânii",
        "Creierul",
        "Inima",
        "Ficatul"
    ]
},

{
    question:"Ce țară este faimoasă pentru piramidele de la Giza?",
    answers:[
        "egipt",
        "egypt"
    ],
    options:[
        "Grecia",
        "Egipt",
        "Italia",
        "Mexic"
    ]
},

{
    question:"Ce gaz respirăm cel mai mult din atmosferă?",
    answers:[
        "azot",
        "nitrogen"
    ],
    options:[
        "Oxigen",
        "Azot",
        "Dioxid de carbon",
        "Hidrogen"
    ]
},

{
    question:"Care este rezultatul calculului: 15 + 15 ÷ 3?",
    answers:[
        "20"
    ],
    options:[
        "10",
        "20",
        "30",
        "15"
    ]
},

{
    question:"Cine a scris Romeo și Julieta?",
    answers:[
        "william shakespeare",
        "shakespeare",
        "seicspir"
    ],
    options:[
        "William Shakespeare",
        "Mihai Eminescu",
        "Victor Hugo",
        "Homer"
    ]
},

{
    question:"Care este cel mai mare mamifer din lume?",
    answers:[
        "balena albastra",
        "balena albastră",
        "blue whale"
    ],
    options:[
        "Elefantul",
        "Balena albastră",
        "Girafa",
        "Orca"
    ]
},

{
    question:"Câte oase are corpul unui adult?",
    answers:[
        "206"
    ],
    options:[
        "186",
        "206",
        "216",
        "226"
    ]
},

{
    question:"Care este capitala Franței?",
    answers:[
        "paris"
    ],
    options:[
        "Roma",
        "Paris",
        "Madrid",
        "Berlin"
    ]
},

{
    question:"Ce animal este numit regele junglei?",
    answers:[
        "leu",
        "leul"
    ],
    options:[
        "Tigru",
        "Leu",
        "Urs",
        "Lup"
    ]
},

{
    question:"Ce organ produce insulina?",
    answers:[
        "pancreasul",
        "pancreas"
    ],
    options:[
        "Splina",
        "Pancreasul",
        "Ficatul",
        "Rinichii"
    ]
},

{
    question:"Cum se numește satelitul natural al Pământului?",
    answers:[
        "luna",
        "luna pământului"
    ],
    options:[
        "Marte",
        "Soarele",
        "Luna",
        "Venus"
    ]
},
{
    question:"În ce an a pășit pentru prima dată omul pe Lună?",
    answers:[
        "1969"
    ],
    options:[
        "1965",
        "1969",
        "1972",
        "1975"
    ]
},

{
    question:"Care este cel mai înalt munte din lume?",
    answers:[
        "everest",
        "muntele everest"
    ],
    options:[
        "Kilimanjaro",
        "Everest",
        "Mont Blanc",
        "K2"
    ]
},

{
    question:"Care este cea mai mică țară din lume?",
    answers:[
        "vatican",
        "vaticanul"
    ],
    options:[
        "Monaco",
        "Vatican",
        "San Marino",
        "Liechtenstein"
    ]
},

{
    question:"Care este pătratul lui 12?",
    answers:[
        "144"
    ],
    options:[
        "124",
        "144",
        "122",
        "132"
    ]
},

{
    question:"Ce țară are piramidele de la Giza?",
    answers:[
        "egipt",
        "egypt"
    ],
    options:[
        "Egipt",
        "India",
        "China",
        "Peru"
    ]
},

{
    question:"Ce gaz respirăm pentru a supraviețui?",
    answers:[
        "oxigen",
        "oxigenul"
    ],
    options:[
        "Oxigen",
        "Azot",
        "Heliu",
        "Hidrogen"
    ]
},

{
    question:"Ce animal are trei inimi?",
    answers:[
        "caracatita",
        "caracatița",
        "octopus"
    ],
    options:[
        "Delfinul",
        "Caracatița",
        "Rechinul",
        "Calamarul"
    ]
},

{
    question:"Care este numărul următor în șirul: 1, 1, 2, 3, 5, 8, ?",
    answers:[
        "13"
    ],
    options:[
        "10",
        "11",
        "13",
        "15"
    ]
},

{
    question:"Ce țară are orașul Dubai?",
    answers:[
        "emiratele arabe unite",
        "uae",
        "arabia unita",
        "emiratele arabe"
    ],
    options:[
        "Arabia Saudită",
        "Emiratele Arabe Unite",
        "Qatar",
        "Egipt"
    ]
},

{
    question:"Câte zile are un an bisect?",
    answers:[
        "366"
    ],
    options:[
        "365",
        "366",
        "364",
        "367"
    ]
},
{
    question:"Care este singurul metal care este lichid la temperatura camerei?",
    answers:[
        "mercur",
        "mercurul"
    ],
    options:[
        "Fier",
        "Aur",
        "Mercur",
        "Argint"
    ]
},

{
    question:"Ce proces folosesc plantele pentru a transforma lumina în energie?",
    answers:[
        "fotosinteza",
        "fotosinteză"
    ],
    options:[
        "Respirație",
        "Fotosinteză",
        "Fermentație",
        "Evaporare"
    ]
},

{
    question:"Care este cel mai apropiat astru de Pământ?",
    answers:[
        "soarele",
        "soarele nostru"
    ],
    options:[
        "Luna",
        "Soarele",
        "Marte",
        "Venus"
    ]
},

{
    question:"Cine a fost primul împărat roman?",
    answers:[
        "augustus",
        "octavian augustus",
        "octavian"
    ],
    options:[
        "Nero",
        "Cezar",
        "Augustus",
        "Constantin"
    ]
},

{
    question:"În ce an a început Primul Război Mondial?",
    answers:[
        "1914",
        "anul 1914"
    ],
    options:[
        "1912",
        "1914",
        "1918",
        "1920"
    ]
},

{
    question:"Care este cea mai apropiată galaxie mare de Calea Lactee?",
    answers:[
        "andromeda",
        "galaxia andromeda"
    ],
    options:[
        "Andromeda",
        "Calea Lactee",
        "Triangulum",
        "Sombrero"
    ]
},

{
    question:"Care este cea mai mare structură vie de pe Pământ?",
    answers:[
        "marea bariera de corali",
        "marea barieră de corali",
        "great barrier reef"
    ],
    options:[
        "Pădurea Amazoniană",
        "Marea Barieră de Corali",
        "Muntele Everest",
        "Oceanul Pacific"
    ]
},

{
    question:"Ce țară are cei mai mulți vorbitori nativi de limba engleză?",
    answers:[
        "sua",
        "statele unite",
        "america"
    ],
    options:[
        "Marea Britanie",
        "Statele Unite",
        "Australia",
        "Canada"
    ]
},

{
    question:"Ce invenție este atribuită lui Johannes Gutenberg?",
    answers:[
        "tiparul",
        "presa de tipar",
        "tiparul lui gutenberg"
    ],
    options:[
        "Telefonul",
        "Tiparul",
        "Televizorul",
        "Motorul"
    ]
},

{
    question:"Care este planeta cunoscută pentru inelele sale spectaculoase?",
    answers:[
        "saturn"
    ],
    options:[
        "Jupiter",
        "Saturn",
        "Uranus",
        "Neptun"
    ]
},
{
    question:"Care este singura planetă din sistemul solar care se rotește pe o parte (aproape culcată)?",
    answers:[
        "uranus"
    ],
    options:[
        "Marte",
        "Uranus",
        "Saturn",
        "Venus"
    ]
},

{
    question:"Care este cel mai dur material natural cunoscut?",
    answers:[
        "diamant",
        "diamantul"
    ],
    options:[
        "Aur",
        "Fier",
        "Diamant",
        "Argint"
    ]
},

{
    question:"Cine a fost primul om care a pășit pe Lună?",
    answers:[
        "neil armstrong",
        "armstrong"
    ],
    options:[
        "Buzz Aldrin",
        "Neil Armstrong",
        "Yuri Gagarin",
        "Elon Musk"
    ]
},

{
    question:"Care este cel mai mare organ al corpului uman?",
    answers:[
        "pielea",
        "piele"
    ],
    options:[
        "Inima",
        "Creierul",
        "Pielea",
        "Ficatul"
    ]
},

{
    question:"Câte corzi are o chitară clasică?",
    answers:[
        "6",
        "sase"
    ],
    options:[
        "7",
        "6",
        "5",
        "8"
    ]
}
];


/******************************************************
 *
 * PHOTO GALLERY
 *
 ******************************************************/

const GALLERY = [

    "images/1.jpg",
    "images/2.jpg",
    "images/3.jpg",
    "images/4.jpg",
    "images/5.jpg",
    "images/6.jpg",
    "images/7.jpg",
    "images/8.jpg",
    "images/9.jpg",
    "images/10.jpg",
    "images/11.jpg",
    "images/12.jpg",
    "images/13.jpg",
    "images/14.jpg",
    "images/15.jpg",
    "images/16.jpg",
    "images/17.jpg",
    "images/18.jpg",
    "images/19.jpg",
    "images/20.jpg",
    "images/21.jpg",
    "images/22.jpg",
    "images/23.jpg",
    "images/24.jpg",
    "images/25.jpg",
    "images/26.jpg"

];


/******************************************************
 *
 * PUZZLE IMAGE
 *
 ******************************************************/

const PUZZLE_IMAGE =
    "images/puzzle.jpg";