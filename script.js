function toggleMenu(){
const sidebar=document.getElementById("sidebar");
const overlay=document.querySelector(".overlay");

if(sidebar.style.left==="0px"){
sidebar.style.left="-260px";
overlay.style.display="none";
}else{
sidebar.style.left="0px";
overlay.style.display="block";
}
}

function navigate(id){
document.querySelectorAll("section").forEach(s=>s.classList.remove("active"));
document.getElementById(id).classList.add("active");
toggleMenu();
}
