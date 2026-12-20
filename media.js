const box=document.querySelector(".demo");
const player=box.querySelector("video"), menu=box.querySelector("select");
function choose(code){
 if(!Array.from(menu.options).some(opt=>opt.value===code))return;
 const path=box.dataset.base+code;
 menu.value=code;
 player.pause();
 player.setAttribute("lang",code);
 player.poster=box.querySelector("[data-poster]").href=path+".png";
 player.src=box.querySelector("[data-film]").href=path+".mp4";
 player.load();
}
menu.addEventListener("change",()=>{choose(menu.value);const url=new URL(location.href);url.searchParams.set("media",menu.value);history.replaceState(null,"",url);});
choose(new URL(location.href).searchParams.get("media") || menu.value);
