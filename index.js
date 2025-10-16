let c=0;


document.getElementById("h").textContent = c;
document.getElementById("i").onclick = function(){
    c+=1;
    document.getElementById("h").textContent = c;
}
document.getElementById("d").onclick = function(){
    c-=1;
    document.getElementById("h").textContent = c;
}
document.getElementById("r").onclick = function(){
    c=0;
    document.getElementById("h").textContent = c;
}