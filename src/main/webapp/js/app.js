const wrapper=document.getElementById("searchWrapper");
const collapsed=document.getElementById("collapsedSearch");

const jobInput=document.getElementById("jobInput");
const locationInput=document.getElementById("locationInput");
const expInput=document.getElementById("expInput");
const searchBtn=document.getElementById("searchBtn");

const jobs=document.querySelectorAll(".job-card");
const noJobs=document.getElementById("noJobs");

const navLinks=document.getElementById("navLinks");
const profileNav=document.getElementById("profileNav");

const adsBlock=document.getElementById("adsBlock");
const profileBlock=document.getElementById("profileBlock");

/* SEARCH EXPAND */

collapsed.addEventListener("click",()=>{
wrapper.classList.add("active");
jobInput.focus();
});

document.addEventListener("click",e=>{
if(!wrapper.contains(e.target)){
wrapper.classList.remove("active");
}
});

/* FILTER */

function filterJobs(){
let found=false;

jobs.forEach(card=>{
const title=card.dataset.title.toLowerCase();
const loc=card.dataset.location.toLowerCase();
const exp=parseInt(card.dataset.exp);

const jobVal=jobInput.value.toLowerCase();
const locVal=locationInput.value.toLowerCase();
const expVal=parseInt(expInput.value)||0;

const match=title.includes(jobVal)&&loc.includes(locVal)&&exp>=expVal;

card.style.display=match?"block":"none";
if(match)found=true;
});

noJobs.style.display=found?"none":"block";
}

searchBtn.addEventListener("click",filterJobs);
jobInput.addEventListener("input",filterJobs);
locationInput.addEventListener("input",filterJobs);
expInput.addEventListener("change",filterJobs);

/* LOGIN SIMULATION */

const isLoggedIn=true;   // change to true to test profile

if(isLoggedIn){
navLinks.style.display="none";
profileNav.style.display="flex";
adsBlock.style.display="none";
profileBlock.style.display="block";
}else{
adsBlock.style.display="block";
profileBlock.style.display="none";
}