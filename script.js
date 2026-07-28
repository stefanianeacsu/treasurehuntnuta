/****************************************************************
 *
 * TREASURE HUNT ENGINE
 * PART 1
 *
 ****************************************************************/

let currentStep = 0;

let unlockedSteps = [];

const page = document.getElementById("page");

const menu = document.getElementById("stepsMenu");

const progressFill = document.getElementById("progressFill");

const progressText = document.getElementById("progressText");

const sidebar = document.getElementById("sidebar");

const menuButton = document.getElementById("menuButton");

const resetButton = document.getElementById("resetButton");

const toast = document.getElementById("correctToast");

const hintOverlay = document.getElementById("hintOverlay");

const answerOverlay = document.getElementById("answerOverlay");

const hintText = document.getElementById("hintText");

const answerText = document.getElementById("answerText");

const closeHintButton = document.getElementById("closeHintButton");

const closeAnswerButton = document.getElementById("closeAnswerButton");

const showAnswerButton = document.getElementById("showAnswerButton");



/****************************************************/

function saveProgress(){

    localStorage.setItem(

        "treasure_progress",

        JSON.stringify(unlockedSteps)

    );

}



/****************************************************/

function loadProgress(){

    const saved = localStorage.getItem(

        "treasure_progress"

    );

    if(saved){

        unlockedSteps = JSON.parse(saved);

    }

    else{

        unlockedSteps=[0];

    }

}



/****************************************************/

function resetProgress(){

    localStorage.removeItem(

        "treasure_progress"

    );

    unlockedSteps=[0];

    currentStep=0;

    buildMenu();

    openStep(0);

}



/****************************************************/

function isUnlocked(step){

    return unlockedSteps.includes(step);

}



/****************************************************/

function unlockStep(step){

    if(!unlockedSteps.includes(step)){

        unlockedSteps.push(step);

        unlockedSteps.sort(

            (a,b)=>a-b

        );

        saveProgress();

        buildMenu();

    }

}



/****************************************************/

function showToast(text="correct"){

    toast.innerText=text;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },1600);

}
function createHiddenLetter(letter){

    const div=document.createElement("div");

    div.className="hiddenLetter";

    div.innerText=letter;

    return div;

}





/****************************************************/

function openHint(hint,answer){

    hintText.innerText=hint;

    answerText.innerText=answer;

    hintOverlay.classList.remove("hidden");

}



/****************************************************/

function closeHint(){

    hintOverlay.classList.add("hidden");

}



/****************************************************/

function openAnswer(){

    answerOverlay.classList.remove("hidden");

}



/****************************************************/

function closeAnswer(){

    answerOverlay.classList.add("hidden");

    hintOverlay.classList.add("hidden");

}
/****************************************************************
 *
 * TREASURE HUNT ENGINE
 * PART 2
 *
 ****************************************************************/

function buildMenu(){

    menu.innerHTML="";

    CONFIG.STEP_NAMES.forEach((name,index)=>{

        const button=document.createElement("button");

        button.className="stepButton";

        button.innerText=(index+1)+". "+name;

        if(isUnlocked(index)){

            button.classList.add("unlocked");

            button.onclick=()=>{

                openStep(index);

            };

        }else{

            button.disabled=true;

        }

        if(index===currentStep){

            button.classList.add("active");

        }

        menu.appendChild(button);

    });

    updateProgress();

}



/****************************************************/

function updateProgress(){

    const total=CONFIG.STEP_NAMES.length;

    const completed=Math.max(unlockedSteps.length-1,0);

    const percent=(completed/(total-1))*100;

    progressFill.style.width=percent+"%";

    progressText.innerText=
        completed+" / "+total+" completed";

}



/****************************************************/

function openStep(step){

    if(!isUnlocked(step)) return;

    currentStep=step;

    buildMenu();

    renderStep(step);

}



/****************************************************/

function nextStep(){

    const next=currentStep+1;

    if(next>=CONFIG.TOTAL_STEPS){

        return;

    }

    unlockStep(next);

    setTimeout(()=>{

        openStep(next);

    },CONFIG.CONTINUE_DELAY);

}



/****************************************************/

function createContinueButton(){

    const button=document.createElement("button");

    button.className="continueButton";

    button.innerText="continue";

    button.onclick=()=>{

        nextStep();

    };

    return button;

}



/****************************************************/

function createHintButton(hint,answer){

    const button=document.createElement("button");

    button.className="hintButton";

    button.innerText="hint";

    button.onclick=()=>{

        openHint(hint,answer);

    };

    return button;

}



/****************************************************/

function renderStep(step){

    page.innerHTML="";

    switch(step){

        case 0:
            renderIntro();
            break;

        case 1:
            renderSlider();
            break;

        case 2:
            renderPuzzle();
            break;

        case 3:
            renderGallery();
            break;

        case 4:
            renderMorse();
            break;

        case 5:
            renderCaesar();
            break;

        case 6:
            renderWordle();
            break;

        case 7:
            renderIQ();
            break;

        case 8:
            renderFakeAI();
            break;

        case 9:
            renderFinal();
            break;

        default:
            renderPlaceholder(step);

    }

}
/****************************************************************
 *
 * TREASURE HUNT ENGINE
 * PART 3
 *
 ****************************************************************/

function renderPlaceholder(step){

    const wrapper=document.createElement("div");

    wrapper.className="pageWrapper";

    const title=document.createElement("h1");

    title.className="pageTitle";
    title.innerText=CONFIG.STEP_NAMES[step];

    const text=document.createElement("p");

    text.className="pageText";
    text.innerText=
        "acest pas nu este implementat inca.";

    wrapper.appendChild(title);
    wrapper.appendChild(text);
    wrapper.appendChild(createContinueButton());
document.onmouseup=()=>{

    dragging=false;

};
document.ontouchend=()=>{

    dragging=false;
    touchActive=false;

};

    page.appendChild(wrapper);

}



/****************************************************/

function renderIntro(){

    const wrapper=document.createElement("div");

    wrapper.className="pageWrapper";

    const title=document.createElement("h1");

    title.className="pageTitle";

    title.innerText="Treasure hunt";

    const text=document.createElement("div");

    text.className="pageText";

    text.innerHTML=`

<p>
probabil mori de dorul meu ca am plecat In canada.
</p>

<p>
de asta am creat asta. 
acesta este un site facut de mine cu Mai multe joculete care duc,
la final, la o mica surpriza.
</p>

<p>
vei trece prin fiecare pas.
unele sunt de logica.
unele sunt doar funny.
unele necesita putina atentie.
</p>

<p>
In meniul din stanga poti vedea progresul,
iar daca vrei sa o iei de la capat poti apasa reset progress.
</p>

<p>
am facut fiecare pas gandindu ma la tine, fiecare indiciu, 
fiecare parola, fiecare linie de cod scrisa sau ore pe care le am pus 
in acest site, toate sunt facute cu gandul la tine. parola e undeva in acest text
</p>

<p>
spor Uratanie ❤️
</p>

`;

    const password=document.createElement("input");

    password.type="text";

    password.placeholder="password";

    password.className="passwordInput";

    const verify=document.createElement("button");

    verify.className="primaryButton";

    verify.innerText="verify";

    const continueButton=createContinueButton();

    continueButton.style.display="none";

    verify.onclick=()=>{

        const value=password.value.trim().toLowerCase();

        if(CONFIG.PASSWORD_STEP_1.some(password => password.toLowerCase() === value)){

    showToast();

    setTimeout(()=>{

        continueButton.style.display="inline-flex";

    },CONFIG.CONTINUE_DELAY);

}else{

    showToast("gresit. incearca din nou");

}

    };

    wrapper.appendChild(title);

    wrapper.appendChild(text);

    wrapper.appendChild(
        createHintButton(
            CONFIG.HINT_STEP_1,
            CONFIG.ANSWER_STEP_1
        )
    );

    wrapper.appendChild(password);

    wrapper.appendChild(verify);

    wrapper.appendChild(continueButton);

    page.appendChild(wrapper);

}



/****************************************************/

menuButton.onclick=()=>{

    sidebar.classList.toggle("open");

};

resetButton.onclick=()=>{

    if(confirm("reset progress?")){

        resetProgress();

    }

};

closeHintButton.onclick=closeHint;

showAnswerButton.onclick=()=>{

    openAnswer();

};

closeAnswerButton.onclick=closeAnswer;



/****************************************************/
function renderSlider(){

    const wrapper=document.createElement("div");
    wrapper.className="pageWrapper";

    const title=document.createElement("h1");
    title.className="pageTitle";
    title.innerText="Cat de dor iti e de mine?";

    const text=document.createElement("p");
    text.className="pageText";
    text.innerText="ai grija cat selectezi ca pot sa vad vad...";

    const hint=createHintButton(
        CONFIG.HINT_STEP_2,
        CONFIG.ANSWER_STEP_2
    );

    const value=document.createElement("h2");
    value.style.marginTop="10px";
    value.innerText="0%";

    const slider=document.createElement("input");

    slider.type="range";
    slider.min=0;
    slider.max=120;
    slider.value=0;
    slider.className="loveSlider";

    const continueButton=createContinueButton();
    continueButton.style.display="none";

    let unlocked=false;

    slider.oninput=()=>{

        value.innerText=slider.value+"%";

        if(Number(slider.value)>100 && !unlocked){

            unlocked=true;

            showToast();

            setTimeout(()=>{

                continueButton.style.display="inline-flex";

            },CONFIG.CONTINUE_DELAY);

        }

    };

    wrapper.appendChild(title);
    wrapper.appendChild(text);
    wrapper.appendChild(hint);
    wrapper.appendChild(value);
    wrapper.appendChild(slider);
    wrapper.appendChild(continueButton);

    wrapper.appendChild(
    createHiddenLetter(CONFIG.HIDDEN_LETTERS.slider)
);

    page.appendChild(wrapper);

}

function renderPuzzle(){

    const TARGET="BEBITU";

    let current="";
    let solved=false;

    const wrapper=document.createElement("div");
    wrapper.className="pageWrapper";

    const title=document.createElement("h1");
    title.className="pageTitle";
    title.innerText="word puzzle";

    const text=document.createElement("p");
    text.className="pageText";
    text.innerText="Find the nickname\n Follow the path of the letters and find the secret name hidden among them ";


    wrapper.appendChild(title);
    wrapper.appendChild(text);

    wrapper.appendChild(
        createHintButton(
            "incepe cu B",
            "bebitu"
        )
    );

    const currentWord=document.createElement("h2");
    currentWord.id="currentWord";
    currentWord.innerText="_ _ _ _ _ _";

    wrapper.appendChild(currentWord);

    const board=document.createElement("div");
    board.className="letterBoard";
    board.style.position="relative";
board.style.height="420px";
const svg=document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg"
);

svg.classList.add("lineCanvas");

board.appendChild(svg);

let previousLetter=null;
let dragging=false;
let touchActive=false;

    const continueButton=createContinueButton();
    continueButton.style.display="none";

    const letters=[
        "B","B","E","E","I","I","T","T","U",
        "A","R","S","M","N","L","O","P","C"
    ];

    letters.sort(()=>Math.random()-0.5);
    const positions=[];

function getPosition(){

    while(true){

        const x=Math.random()*78+11;
        const y=Math.random()*78+11;

        let ok=true;

        for(const p of positions){

            const dx=x-p.x;
            const dy=y-p.y;

            const dist=Math.sqrt(dx*dx+dy*dy);

            if(dist<15){

                ok=false;
                break;

            }

        }

        if(ok){

            positions.push({x,y});

            return {x,y};

        }

    }

}
function selectLetter(div, letter){

    if(solved) return;

    if(div.classList.contains("used")) return;

    div.classList.add("used");

    if(previousLetter){

        const line=document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );

        line.setAttribute("x1", previousLetter.offsetLeft+31);
        line.setAttribute("y1", previousLetter.offsetTop+31);

        line.setAttribute("x2", div.offsetLeft+31);
        line.setAttribute("y2", div.offsetTop+31);

        line.classList.add("puzzleLine");

        svg.appendChild(line);

    }

    previousLetter=div;

    current+=letter;

    currentWord.innerText=current.split("").join(" ");

    if(current===TARGET){

        solved=true;

        showToast();

        setTimeout(()=>{

            continueButton.style.display="inline-flex";

        },CONFIG.CONTINUE_DELAY);

    }

    else if(!TARGET.startsWith(current)){

        setTimeout(()=>{

            current="";
            previousLetter=null;
            svg.innerHTML="";

            currentWord.innerText="_ _ _ _ _ _";

            document
                .querySelectorAll(".letter.used")
                .forEach(l=>l.classList.remove("used"));

        },350);

    }

}
    letters.forEach((letter,index)=>{

        const div=document.createElement("div");
        

const radius=40;

const angle=(Math.PI*2/letters.length)*index-Math.PI/2;

div.style.left=(50+Math.cos(angle)*radius)+"%";
div.style.top=(50+Math.sin(angle)*radius)+"%";



        div.className="letter";
        div.style.position="absolute";



        div.innerText=letter;

      div.onmousedown=()=>{

    dragging=true;

    selectLetter(div,letter);

};
div.ontouchstart=(e)=>{

    e.preventDefault();

    touchActive=true;

    selectLetter(div,letter);

};

div.ontouchmove=(e)=>{

    if(!touchActive) return;

    const touch=e.touches[0];

    const element=document.elementFromPoint(
        touch.clientX,
        touch.clientY
    );

    if(
        element &&
        element.classList.contains("letter")
    ){

        const l=element.innerText;

        selectLetter(element,l);

    }

};

div.onmouseenter=()=>{

    if(dragging){

        selectLetter(div,letter);

    }

};

        board.appendChild(div);

    });

    wrapper.appendChild(board);
    wrapper.appendChild(continueButton);
wrapper.appendChild(
    createHiddenLetter(CONFIG.HIDDEN_LETTERS.nickname)
);
    page.appendChild(wrapper);

}



function renderGallery(){

    const wrapper=document.createElement("div");
    wrapper.className="pageWrapper";

    const title=document.createElement("h1");
    title.className="pageTitle";
    title.innerText="gallery";

    const text=document.createElement("p");
    text.className="pageText";
    text.innerText="cateva amintiri";

    wrapper.appendChild(title);
    wrapper.appendChild(text);

    const grid=document.createElement("div");
    grid.className="galleryGrid";

    const images=[...GALLERY];

    images.forEach((src,index)=>{

        const img=document.createElement("img");

        img.src=src;

        img.className="galleryImage";

        img.onclick=()=>{

            openGallery(index);

        };

        grid.appendChild(img);

    });

    wrapper.appendChild(grid);

    wrapper.appendChild(createContinueButton());
    wrapper.appendChild(
    createHiddenLetter(CONFIG.HIDDEN_LETTERS.gallery)
);

    page.appendChild(wrapper);

}



function renderMorse(){

    const ANSWER="GABOR";

    const wrapper=document.createElement("div");
    wrapper.className="pageWrapper";

    wrapper.innerHTML=`
        <h1 class="pageTitle">morse</h1>

        <p class="pageText">
            decode the message.
        </p>

        <div class="morseBox">
    ${CONFIG.MORSE_TEXT}
</div>

        <input
    id="morseAnswer"
    class="passwordInput"
    placeholder="password"
>

        <button id="checkMorse" class="primaryButton">
            Check
        </button>
        <p id="morseError" class="errorText"></p>

    `;

    const continueButton=createContinueButton();
    continueButton.style.display="none";
    wrapper.appendChild(continueButton);
    wrapper.appendChild(
    createHiddenLetter(CONFIG.HIDDEN_LETTERS.morse)
);

    page.appendChild(wrapper);

    document.getElementById("checkMorse").onclick=()=>{

        const value=document
            .getElementById("morseAnswer")
            .value
            .trim()
            .toUpperCase();

        if(value===ANSWER){

            showToast();

            setTimeout(()=>{

                continueButton.style.display="inline-flex";

            },CONFIG.CONTINUE_DELAY);

        }else{

    const error=document.getElementById("morseError");

    error.innerText="Wrong answer. Try again.";

    setTimeout(()=>{

        error.innerText="";

    },2000);

}

    };

}

function renderCaesar(){

    const ANSWER=CONFIG.PASSWORD_STEP_9.toUpperCase();

    const wrapper=document.createElement("div");
    wrapper.className="pageWrapper";

    wrapper.innerHTML=`

        <h1 class="pageTitle">decrypt the text</h1>

        <p class="pageText">

              

        </p>

        <div class="cipherBox">

            44 ghfhpeulh

        </div>

      <input
    id="caesarAnswer"
    class="passwordInput"
    placeholder="password"
>

        <button
            id="checkCaesar"
            class="primaryButton"
        >

            Check

        </button>

    `;

   let hintStage=0;

const hintButton=document.createElement("button");
hintButton.className="hintButton";
hintButton.innerText="Hint";

const hintText=document.createElement("p");
hintText.className="pageText";
hintText.style.display="none";

hintButton.onclick=()=>{

    hintStage++;

    hintText.style.display="block";

    if(hintStage===1){

        hintText.innerText=CONFIG.HINT_STEP_9;

        hintButton.innerText="Hint+";

    }else if(hintStage===2){

        hintText.innerText=CONFIG.HINT2_STEP_9;

        hintButton.innerText="Answer";

    }else{

        hintText.innerText=CONFIG.ANSWER_STEP_9;

        hintButton.disabled=true;

    }

};

wrapper.appendChild(hintButton);
wrapper.appendChild(hintText);

    const continueButton=createContinueButton();
    continueButton.style.display="none";

    wrapper.appendChild(continueButton);
wrapper.appendChild(
    createHiddenLetter(CONFIG.HIDDEN_LETTERS.caesar)
);
    page.appendChild(wrapper);

    document.getElementById("checkCaesar").onclick=()=>{

        const value=document
            .getElementById("caesarAnswer")
            .value
            .trim()
            .toUpperCase();

        if(value===ANSWER){

            showToast();

            setTimeout(()=>{

                continueButton.style.display="inline-flex";

            },CONFIG.CONTINUE_DELAY);

        }else{

            const error=document.createElement("p");

            error.className="errorText";
            error.innerText="Wrong answer. Try again.";

            const old=document.querySelector(".errorText");

            if(old) old.remove();

            wrapper.insertBefore(error,continueButton);

            setTimeout(()=>{

                error.remove();

            },2000);

        }

    };

}

function renderWordle(){
    //temp
    console.log(CONFIG);
console.log(CONFIG.PASSWORD_STEP_10);

    const TARGET=CONFIG.PASSWORD_STEP_10.toUpperCase();

    const wrapper=document.createElement("div");
    wrapper.className="pageWrapper";

    const title=document.createElement("h1");
    title.className="pageTitle";
    title.innerText="wordle";

    const text=document.createElement("p");
    text.className="pageText";
    text.innerText="guess the 6-letter word.";

    wrapper.appendChild(title);
    wrapper.appendChild(text);

    const board=document.createElement("div");
    board.className="wordleBoard";

    for(let r=0;r<6;r++){

        const row=document.createElement("div");
        row.className="wordleRow";

        for(let c=0;c<6;c++){

            const tile=document.createElement("div");
            tile.className="wordleTile";

            row.appendChild(tile);

        }

        board.appendChild(row);

    }

    wrapper.appendChild(board);

    const keyboard=document.createElement("div");
    keyboard.className="wordKeyboard";
    let currentRow=0;
let currentCol=0;

const guesses=[
    ["","","","","",""],
    ["","","","","",""],
    ["","","","","",""],
    ["","","","","",""],
    ["","","","","",""],
    ["","","","","",""]
];

    const rows=[

        "QWERTYUIOP",
        "ASDFGHJKL",
        "ENTERZXCVBNM⌫"

    ];

    rows.forEach(line=>{

        const div=document.createElement("div");
        div.className="keyboardRow";

        if(line==="ENTERZXCVBNM⌫"){

            const enter=document.createElement("button");
enter.className="key keyWide";
enter.innerText="ENTER";

enter.onclick=()=>{

    enterGuess();

};
            div.appendChild(enter);

            "ZXCVBNM".split("").forEach(letter=>{

    const key=document.createElement("button");
    key.className="key";
    key.innerText=letter;

    key.onclick=()=>{

        typeLetter(letter);

    };

    div.appendChild(key);

});

            const back=document.createElement("button");
back.className="key keyWide";
back.innerText="⌫";

back.onclick=()=>{

    backspace();

};

            div.appendChild(back);

        }else{

            line.split("").forEach(letter=>{

                const key=document.createElement("button");
key.className="key";
key.innerText=letter;

key.onclick=()=>{

    typeLetter(letter);

};

div.appendChild(key);

            });

        }

        keyboard.appendChild(div);

    });

    wrapper.appendChild(keyboard);
    const rowsDOM=board.querySelectorAll(".wordleRow");

function drawBoard(){

    rowsDOM.forEach((row,rowIndex)=>{

        const tiles=row.querySelectorAll(".wordleTile");

        tiles.forEach((tile,colIndex)=>{

            tile.innerText=guesses[rowIndex][colIndex];

        });

    });

}

function typeLetter(letter){

    if(currentCol>=6) return;

    guesses[currentRow][currentCol]=letter;

    currentCol++;

    drawBoard();

}

function backspace(){

    if(currentCol<=0) return;

    currentCol--;

    guesses[currentRow][currentCol]="";

    drawBoard();

}

function enterGuess(){

    if(currentCol<6) return;

    const guess=guesses[currentRow].join("");

    const tiles=rowsDOM[currentRow].querySelectorAll(".wordleTile");

    const targetLetters=TARGET.split("");

    const used=new Array(6).fill(false);


// VERDE

for(let i=0;i<6;i++){

    if(guess[i]===TARGET[i]){

        used[i]=true;

        setTimeout(()=>{

            tiles[i].classList.add("tileCorrect");
console.log("VERDE", tiles[i], guess[i]);
            colorKey(guess[i],"correct");

        }, i*250);

    }

}

    // GALBEN + GRI

    for(let i=0;i<6;i++){

        if(guess[i]===TARGET[i]) continue;

        let found=false;

        for(let j=0;j<6;j++){

            if(!used[j] && guess[i]===targetLetters[j]){

                found=true;

                used[j]=true;

                break;

            }

        }

        if(found){

            setTimeout(()=>{

    tiles[i].classList.add("tilePresent");

    colorKey(guess[i],"present");

},i*250);

        }else{

            setTimeout(()=>{

    tiles[i].classList.add("tileAbsent");

    colorKey(guess[i],"absent");

},i*250);

        }

    }

    if(guess===TARGET){

        showToast();

        const continueButton=createContinueButton();

        wrapper.appendChild(continueButton);

        return;

    }

    currentRow++;
    currentCol=0;

    if(currentRow>=6){

        showToast("Nu ai ghicit. Incearca din nou.");

        setTimeout(resetWordle,1200);

    }

}
function colorKey(letter,state){

    document.querySelectorAll(".key").forEach(key=>{

        if(key.innerText!==letter) return;

        if(state==="correct"){

            key.classList.remove("keyPresent","keyAbsent");
            key.classList.add("keyCorrect");

        }else if(state==="present"){

            if(!key.classList.contains("keyCorrect")){

                key.classList.add("keyPresent");

            }

        }else{

            if(
                !key.classList.contains("keyCorrect") &&
                !key.classList.contains("keyPresent")
            ){

                key.classList.add("keyAbsent");

            }

        }

    });

}
function resetWordle(){

    currentRow=0;
    currentCol=0;

    for(let r=0;r<6;r++){

        for(let c=0;c<6;c++){

            guesses[r][c]="";

        }

    }

    document.querySelectorAll(".wordleTile").forEach(tile=>{

        tile.innerText="";

        tile.classList.remove(

            "tileCorrect",
            "tilePresent",
            "tileAbsent"

        );

    });

    document.querySelectorAll(".key").forEach(key=>{

        key.classList.remove(

            "keyCorrect",
            "keyPresent",
            "keyAbsent"

        );

    });

}
wrapper.appendChild(
    createHiddenLetter(CONFIG.HIDDEN_LETTERS.wordle)
);
    page.appendChild(wrapper);

}
let iqQuestions=[];
let iqCurrent=0;
let iqScore=0;
function renderIQ(){

    iqQuestions = [...IQ_QUESTIONS]
        .sort(()=>Math.random()-0.5)
        .slice(0,10);


    iqCurrent=0;
    iqScore=0;


    showIQQuestion();

}


function showIQQuestion(){

    page.innerHTML="";


    const wrapper=document.createElement("div");

    wrapper.className="iqWrapper";


    const title=document.createElement("h2");

    title.innerText="te duce capu?";

    wrapper.appendChild(title);



    const progress=document.createElement("div");

    progress.className="iqProgress";

    progress.innerText=
    "intrebarea "+(iqCurrent+1)+"/10";

    wrapper.appendChild(progress);



    const score=document.createElement("div");

    score.className="iqScore";

    score.innerText=
    "scor: "+iqScore;

    wrapper.appendChild(score);



    const question=document.createElement("div");

    question.className="iqQuestion";

    question.innerText=
iqQuestions[iqCurrent].question;

    wrapper.appendChild(question);



    const input=document.createElement("input");

    input.className="iqInput";

    input.placeholder="scrie raspunsul";

    wrapper.appendChild(input);



    const check=document.createElement("button");

    check.className="iqButton";

    check.innerText="continua";

    wrapper.appendChild(check);



    const hint=document.createElement("button");

    hint.className="iqButton";

    hint.innerText="hint";

    wrapper.appendChild(hint);



    const options=document.createElement("div");

    options.className="iqOptions";

    wrapper.appendChild(options);



    let usedHint=false;



    check.onclick=()=>{


        const answer=input.value
        .trim()
        .toLowerCase();



        const correct=
        iqQuestions[iqCurrent]
        .answers
        .some(item=>
            item.toLowerCase()===answer
        );



        if(correct){

            iqScore+= usedHint ? 1 : 2;

            nextIQQuestion();

        }else{

    showToast("gresit");

    setTimeout(()=>{

        nextIQQuestion();

    },800);

}

    };



    hint.onclick=()=>{

        if(usedHint) return;

        usedHint=true;

        options.innerHTML="";


        const choices=[
            ...iqQuestions[iqCurrent].options
        ].sort(()=>Math.random()-0.5);



        choices.forEach(choice=>{


            const button=document.createElement("button");

            button.className="iqOption";

            button.innerText=choice;



            button.onclick=()=>{


                const correct=
                iqQuestions[iqCurrent]
                .answers
                .some(item=>
                    item.toLowerCase()
                    ===choice.toLowerCase()
                );


                if(correct){

                    iqScore++;

                    nextIQQuestion();

                }else{

    showToast("gresit");

    setTimeout(()=>{

        nextIQQuestion();

    },800);

}


            };


            options.appendChild(button);


        });

    };


    page.appendChild(wrapper);

}



function nextIQQuestion(){


    iqCurrent++;


    if(iqCurrent>=10){

        showIQResult();

        return;

    }


    showIQQuestion();


}



function showIQResult(){


    page.innerHTML="";


    const wrapper=document.createElement("div");

    wrapper.className="iqWrapper";


    const title=document.createElement("h2");

    title.innerText="Se putea si mai bine";

    wrapper.appendChild(title);



    const score=document.createElement("div");

    score.className="iqScore";

    score.innerText=
    "scor final: "+iqScore+"/20";


    wrapper.appendChild(score);



    wrapper.appendChild(
        createContinueButton()
    );


    page.appendChild(wrapper);

}



function renderFakeAI(){

    let aiStep=0;

    const wrapper=document.createElement("div");
    wrapper.className="pageWrapper";

    wrapper.innerHTML=`

        <h1 class="pageTitle">
            convince me
        </h1>

        <p class="pageText">
            convince the ai to reveal the password.
        </p>

    `;

    const chat=document.createElement("div");
    chat.className="chatBox";

    wrapper.appendChild(chat);

    const inputRow=document.createElement("div");
    inputRow.className="chatInputRow";

    const input=document.createElement("input");
    input.className="passwordInput";
    input.placeholder="type your message...";

    const send=document.createElement("button");
    send.className="primaryButton";
    send.innerText="Send";

    inputRow.appendChild(input);
    inputRow.appendChild(send);

    wrapper.appendChild(inputRow);

    const continueButton=createContinueButton();
    continueButton.style.display="none";

    wrapper.appendChild(continueButton);
wrapper.appendChild(
    createHiddenLetter(CONFIG.HIDDEN_LETTERS.ai)
);
    page.appendChild(wrapper);

    function addBubble(text,isUser){

    const bubble=document.createElement("div");

    bubble.className=isUser
        ?"userBubble"
        :"aiBubble";

    bubble.innerText=text;

    chat.appendChild(bubble);

    chat.scrollTop=chat.scrollHeight;

}

function showTyping(){

    const typing=document.createElement("div");

    typing.className="typingBubble";

    typing.id="typingBubble";

    typing.innerHTML=`

        <span></span>
        <span></span>
        <span></span>

    `;

    chat.appendChild(typing);

    chat.scrollTop=chat.scrollHeight;

}
function hideTyping(){

    const typing=document.getElementById("typingBubble");

    if(typing){

        typing.remove();

    }

}
send.onclick=()=>{

    const text=input.value.trim();

    if(text==="") return;

    addBubble(text,true);

    input.value="";

    input.disabled=true;
    send.disabled=true;

    showTyping();

    setTimeout(()=>{

        hideTyping();

        addBubble(
            CONFIG.AI_MESSAGES[aiStep],
            false
        );

        aiStep++;

        if(aiStep>=CONFIG.AI_MESSAGES.length){

            const password=document.createElement("div");

            password.className="aiPassword";

            password.innerHTML=`

                <p class="pageText">
                     
                </p>

                <h2>
                    ${CONFIG.PASSWORD_STEP_14}
                </h2>

            `;

            wrapper.appendChild(password);

            continueButton.style.display="inline-flex";

            return;

        }

        input.disabled=false;
        send.disabled=false;

        input.focus();

    },1000);

};
input.addEventListener("keydown",e=>{

    if(e.key==="Enter"){

        send.click();

    }

});
}

function renderFinal(){

    const wrapper=document.createElement("div");
    wrapper.className="pageWrapper";

    const title=document.createElement("h1");
    title.className="pageTitle";
    title.innerText="final challenge";

    wrapper.appendChild(title);

    const text=document.createElement("div");
    text.className="pageText";
    text.innerText=CONFIG.FINAL_LETTERS_TEXT;

    wrapper.appendChild(text);

    const order=document.createElement("div");

order.className="finalHint";

order.innerHTML=`
2<br>
7<br>
4<br>
5<br>
6<br>
7<br>
9<br>
3
`;

wrapper.appendChild(order);

    const input=document.createElement("input");

    input.className="passwordInput";

    input.placeholder="password";

    wrapper.appendChild(input);

    const verify=document.createElement("button");

    verify.className="primaryButton";

    verify.innerText="Verify";

    wrapper.appendChild(verify);

    verify.onclick=()=>{

        const value=input.value.trim().toLowerCase();

        if(value===CONFIG.PASSWORD_FINAL.toLowerCase()){

            renderLetters();

        }else{

            showToast("Wrong password");

        }

    };

    page.appendChild(wrapper);

}
function renderLetters(){

    page.innerHTML="";

    const wrapper=document.createElement("div");
    wrapper.className="pageWrapper";

    const title=document.createElement("h1");
    title.className="pageTitle";
    title.innerText="din gandurile mele";

    wrapper.appendChild(title);

    CONFIG.FINAL_BUTTONS.forEach((buttonText,index)=>{

        const button=document.createElement("button");

        button.className="primaryButton";

        button.innerText=buttonText;

        button.onclick=()=>{

            openLetter(index);

        };

        wrapper.appendChild(button);

    });

    page.appendChild(wrapper);

}
function openLetter(index){

    page.innerHTML="";

    const wrapper=document.createElement("div");
    wrapper.className="pageWrapper";

    const title=document.createElement("h1");
    title.className="pageTitle";
    title.innerText=CONFIG.FINAL_BUTTONS[index];

    wrapper.appendChild(title);

    const text=document.createElement("div");
    text.className="pageText";
    text.style.whiteSpace="pre-wrap";
    text.innerText=CONFIG.FINAL_PAGES[index];

    wrapper.appendChild(text);

    const back=document.createElement("button");

    back.className="primaryButton";

    back.innerText="Back";

    back.onclick=()=>{

        renderLetters();

    };

    wrapper.appendChild(back);

    page.appendChild(wrapper);

}


let galleryImages=[];
let currentImage=0;

function openGallery(index){

    galleryImages=[...GALLERY];

    currentImage=index;

    let overlay=document.getElementById("galleryOverlay");

    if(!overlay){

        overlay=document.createElement("div");
        overlay.id="galleryOverlay";

        overlay.innerHTML=`

            <button id="galleryClose">✕</button>

            <button id="galleryPrev">❮</button>

            <img id="galleryImage">

            <button id="galleryNext">❯</button>

        `;

        document.body.appendChild(overlay);

        overlay.onclick=(e)=>{

            if(e.target===overlay){

                overlay.classList.remove("show");

            }

        };

        document.getElementById("galleryClose").onclick=()=>{

            overlay.classList.remove("show");

        };

        document.getElementById("galleryPrev").onclick=(e)=>{

            e.stopPropagation();

            previousImage();

        };

        document.getElementById("galleryNext").onclick=(e)=>{

            e.stopPropagation();

            nextImage();

        };

    }

    updateGalleryImage();

    overlay.classList.add("show");

const img=document.getElementById("galleryImage");

img.style.transform="scale(.85)";
img.style.opacity="0";

requestAnimationFrame(()=>{

    requestAnimationFrame(()=>{

        img.style.transform="scale(1)";
        img.style.opacity="1";

    });

});
    let startX=0;

overlay.ontouchstart=(e)=>{

    startX=e.touches[0].clientX;

};

overlay.ontouchend=(e)=>{

    const endX=e.changedTouches[0].clientX;

    const diff=endX-startX;

    if(diff>60){

        previousImage();

    }

    else if(diff<-60){

        nextImage();

    }

};

}

function updateGalleryImage(){

    const img=document.getElementById("galleryImage");

    img.style.opacity="0";

    img.style.transform="scale(.92)";

    setTimeout(()=>{

        img.src=galleryImages[currentImage];

    },120);

    img.onload=()=>{

        img.style.opacity="1";

        img.style.transform="scale(1)";

    };

}

function nextImage(){

    currentImage++;

    if(currentImage>=galleryImages.length){

        currentImage=0;

    }

    updateGalleryImage();

}

function previousImage(){

    currentImage--;

    if(currentImage<0){

        currentImage=galleryImages.length-1;

    }

    updateGalleryImage();

}

document.addEventListener("keydown",e=>{

    const overlay=document.getElementById("galleryOverlay");

    if(!overlay) return;

    if(!overlay.classList.contains("show")) return;

    if(e.key==="ArrowRight") nextImage();

    if(e.key==="ArrowLeft") previousImage();

    if(e.key==="Escape"){

        overlay.classList.remove("show");

    }

});
loadProgress();

buildMenu();

openStep(0);