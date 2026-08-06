const no=document.getElementById("no");
const yes=document.getElementById("yes");

function moveButton(){

const x=Math.random()*(window.innerWidth-120);

const y=Math.random()*(window.innerHeight-70);

no.style.left=x+"px";

no.style.top=y+"px";

}

no.addEventListener("mouseover",moveButton);
no.addEventListener("click",moveButton);
no.addEventListener("touchstart",moveButton);

yes.onclick=function(){

emailjs.send(
"service_bd3mdym",
"template_p972baw",
{
message:"She clicked YES ❤️",
time:new Date().toLocaleString()
});

document.getElementById("questionBox").style.display="none";

document.getElementById("lovePage").style.display="block";

}

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="💜";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(Math.random()*3+4)+"s";

heart.style.fontSize=(Math.random()*25+20)+"px";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),7000);

}

setInterval(createHeart,250);
