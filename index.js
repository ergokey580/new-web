var a = document.getElementById("beran");
var b = document.getElementById("ten");
var c = document.getElementById("art");
var d = document.getElementById("gal");
var f = document.getElementById("kotak");
var g = document.getElementById("kotak1");
var h = document.getElementById("kotak3");
var i = document.getElementById("kotak4");
var j = document.getElementById("kotak5");
a.addEventListener("click", function(){
    f.style.display="block";
    g.style.display="none";
    h.style.display="none";
    i.style.display="none";
    j.style.display="none";
})
b.addEventListener("click", function(){
    f.style.display="none";
    g.style.display="block";
    h.style.display="none";
    i.style.display="none";
    j.style.display="none";
})
c.addEventListener("click", function(){
    f.style.display="none";
    g.style.display="none";
    h.style.display="block";
    i.style.display="none";
    j.style.display="none";
})
d.addEventListener("click", function(){
    f.style.display="none";
    g.style.display="none";
    h.style.display="none";
    i.style.display="block";
    j.style.display="none";
})