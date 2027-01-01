// Menu closes after a choice or with Escape
var menu=document.querySelector("details");
menu.addEventListener("click",function(e){if(e.target.closest("li a"))menu.open=false});
document.addEventListener("keydown",function(e){if(e.key==="Escape")menu.open=false});
menu.addEventListener("toggle",function(){document.documentElement.style.overflow=menu.open?"hidden":""});

// Sections ease in as they come into view
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll(".head>*,main .lead>*,main .panel>*,main .two>*,footer>*").forEach(function(el){el.classList.add("r");io.observe(el)});
  document.querySelectorAll(".panel,.two").forEach(function(el){io.observe(el)});
}else document.documentElement.classList.remove("js");

// Apps page: shows today's animal and marks it in the table. 1 January 2000 was day 55 of the cycle.
var line=document.getElementById("today");
if(line){
  var d=new Date(),days=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2000,0,1))/864e5),n=((54+days)%60+60)%60;
  var cell=document.querySelector('[data-day="'+n+'"]');
  cell.className="now";
  line.textContent="Today is the day of the "+cell.title+", "+cell.textContent+".";
  line.hidden=false;
  var ring=document.querySelector(".dial .ring");
  ring.children[n].setAttribute("class","t");
  document.getElementById("dk").textContent="TODAY";
  document.getElementById("dn").textContent=cell.title;
  document.getElementById("dc").textContent=cell.textContent;
  setTimeout(function(){ring.style.transform="rotate("+(-6*n)+"deg)"},300);
}
