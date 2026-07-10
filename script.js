const memories = [
"💜 Every star reminds me of your smile.",
"✨ You make ordinary days feel special.",
"🌙 May your dreams always shine bright.",
"⭐ Keep believing in yourself.",
"🎂 You deserve endless happiness.",
"🌌 The universe is celebrating with you.",
"🎉 One last surprise is waiting..."
];

let collected = 0;

function startGalaxy(){

document.querySelector(".card").innerHTML=`

<h2 id="story"></h2>

<div id="starField"></div>

<p id="counter">
Stars Collected : 0 / 7
</p>

`;

typeWriter(
document.getElementById("story"),
"Collect all the stars to unlock your birthday surprise... 💜",
35,
createStars
);

}

function createStars(){

const field=document.getElementById("starField");

for(let i=0;i<7;i++){

const star=document.createElement("div");

star.className="memoryStar";

star.innerHTML="⭐";

star.onclick=function(){

alert(memories[i]);

star.style.opacity=".3";
star.style.pointerEvents="none";

collected++;

document.getElementById("counter").innerHTML=
"Stars Collected : "+collected+" / 7";

if(collected===7){

setTimeout(showLetter,1000);

}

};

field.appendChild(star);

}

}

function showLetter(){

document.querySelector(".card").innerHTML=`

<h1>💌</h1>

<h2>A Letter For Parth</h2>

<p>

Some people are like stars...

You don't always notice them,

but they always make life brighter.

✨

Happy Birthday Parth 💜

May your smile never fade,

and may every dream become reality.

</p>

<button onclick="showFinale()">

Open Final Surprise 🎁

</button>

`;

}

function showFinale(){

document.querySelector(".card").innerHTML=`

<h1>🎂</h1>

<h2>HAPPY BIRTHDAY PARTH 💜</h2>

<p>

The galaxy has only one wish...

Stay happy.

Stay kind.

Keep shining.

⭐✨🌙

</p>

`;

}

function typeWriter(el,text,speed,callback){

el.innerHTML="";

let i=0;

function type(){

if(i<text.length){

el.innerHTML+=text.charAt(i);

i++;

setTimeout(type,speed);

}else{

if(callback) callback();

}

}

type();

}
// ======================
// DAY 11 PART 4
// ======================

// Butterflies

function createButterfly(){

const butterfly=document.createElement("div");

butterfly.className="butterfly";

butterfly.innerHTML="🦋";

butterfly.style.left=Math.random()*100+"vw";

butterfly.style.animationDuration=
(5+Math.random()*4)+"s";

document.body.appendChild(butterfly);

setTimeout(()=>{
butterfly.remove();
},9000);

}

// Sparkles

function createSparkle(){

const s=document.createElement("div");

s.className="sparkle";

s.style.left=Math.random()*100+"vw";
s.style.top=Math.random()*100+"vh";

document.body.appendChild(s);

setTimeout(()=>{
s.remove();
},1800);

}

// Fireworks

function createFireworks(){

for(let i=0;i<35;i++){

const f=document.createElement("div");

f.className="firework";

f.style.left=Math.random()*100+"vw";
f.style.top=Math.random()*80+"vh";

document.body.appendChild(f);

setTimeout(()=>{
f.remove();
},1800);

}

}

// Effects

setInterval(createButterfly,1800);

setInterval(createSparkle,700);

// Finale update

const oldFinale=showFinale;

showFinale=function(){

createFireworks();

oldFinale();

}
// =========================
// DAY 11 GRAND FINALE
// =========================

function galaxyEnding(){

    document.body.style.transition="3s";
    document.body.style.background="#000";

    setTimeout(()=>{

        document.querySelector(".card").innerHTML=`

        <h1 style="font-size:70px;">🌌</h1>

        <h2 style="color:#d8b4fe;">
        The Galaxy Has One Final Wish...
        </h2>

        <p>

        Every star you collected...

        Every sparkle you saw...

        Every butterfly that flew by...

        was carrying one message.

        💜

        Happy Birthday Parth.

        May your journey always be filled with
        happiness, courage, dreams and endless smiles.

        ✨

        Keep shining brighter than every star.

        🌙⭐💜

        <br><br>

        <b>THE END</b>

        </p>

        `;

    },2500);

}

// Final Scene

const oldGalaxyFinal = showFinale;

showFinale = function(){

    oldGalaxyFinal();

    setTimeout(galaxyEnding,7000);

}