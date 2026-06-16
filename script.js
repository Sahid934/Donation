const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{
const update=()=>{
const target=+counter.dataset.target;
const current=+counter.innerText;

const increment=target/100;

if(current<target){
counter.innerText=Math.ceil(current+increment);
setTimeout(update,20);
}
else{
counter.innerText=target;
}
};

update();
});

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){
topBtn.style.display="block";
}
else{
topBtn.style.display="none";
}

document.querySelectorAll(".mission-card").forEach(card=>{
const position=card.getBoundingClientRect().top;

if(position<window.innerHeight-100){
card.classList.add("active");
}
});
});

topBtn.addEventListener("click",()=>{
window.scrollTo({
top:0,
behavior:"smooth"
});
});

