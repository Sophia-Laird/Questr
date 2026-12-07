console.log("script connected");
const xp_bar_width = window.innerWidth*0.8;
const xp_bar_height = 108;
let xp = 0;
let xp_height = 100;

//all xp possible
let totalXP = 1000;
//fraction of xp earned
let ratio = xp/totalXP;
//that fraction of the bar is the width
let xp_width = xp_bar_width * ratio;

const canvas = document.getElementById("xp");
const ctx = canvas.getContext("2d");

const xpButton = document.querySelector("#addXP");

canvas.width = window.innerWidth;
canvas.height = 150;

//xp inside
function loadXPBar(){
    //find ratio and width 
    ratio = xp/totalXP;
    xp_width =  xp_bar_width * ratio -5;
    console.log(xp_width);

    if (xp>totalXP){
        console.log("Level up");
        xp = 0;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        xp_width = 0;
    }

    if (xp == 0){
        xp_width = 0;
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#1B5E20";
        ctx.strokeRect(100,10,xp_bar_width,xp_bar_height);
    }

    ctx.lineWidth = 4;
    ctx.fillStyle = "#fbffbe";
    ctx.fillRect(104,14,xp_width,xp_height);
}

function addXP(event){
    xp = xp + 50;
    //update in the function
    loadXPBar();
    return xp;
}

//link button to adding xp
xpButton.addEventListener('click', addXP);

loadXPBar();




