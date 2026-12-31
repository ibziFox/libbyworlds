// Dark mode. Loaded in the head, before anything is drawn, so a page never flashes the wrong theme. Light until someone picks dark
(function(){
  var d=document.documentElement,K="lw-dark";
  function saved(){try{return localStorage.getItem(K)==="1";}catch(e){return d.classList.contains("night");}}
  function set(on){
    d.classList.toggle("night",on);
    var b=document.getElementById("dn");if(b){b.setAttribute("aria-pressed",on);b.title=on?"Switch to light mode":"Switch to dark mode";}
  }
  function wire(){
    var b=document.getElementById("dn");if(!b)return;
    set(d.classList.contains("night"));
    b.addEventListener("click",function(){var on=!d.classList.contains("night");set(on);try{localStorage.setItem(K,on?"1":"0");}catch(e){}});
  }
  set(saved());
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",wire);else wire();
  addEventListener("storage",function(e){if(e.key===K)set(saved());});
  addEventListener("pageshow",function(e){if(e.persisted)set(saved());});
})();
