(function(){
"use strict";
var d=document,q=function(s,e){return (e||d).querySelector(s)},qa=function(s,e){return Array.prototype.slice.call((e||d).querySelectorAll(s))};
d.documentElement.classList.add("js");
var m=q(".menu"),t=q(".topo");
function fecha(){t.classList.remove("aberto");m.setAttribute("aria-expanded","false");m.textContent="Menu"}
m.addEventListener("click",function(){if(t.classList.contains("aberto"))return fecha();t.classList.add("aberto");m.setAttribute("aria-expanded","true");m.textContent="Fechar"});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&t.classList.contains("aberto")){fecha();m.focus()}});
var hoje=new Date();qa(".hor tr").forEach(function(r){if(+r.dataset.d===hoje.getDay())r.className="hoje"});
var f=q("#marcar");
if(f){
 var iso=function(x){return x.getFullYear()+"-"+("0"+(x.getMonth()+1)).slice(-2)+"-"+("0"+x.getDate()).slice(-2)};
 var min=new Date(hoje);min.setDate(min.getDate()+2);f.dia.min=iso(min);
 var out={comprar:"queria informações para comprar uma bicicleta",alugar:"queria alugar uma bicicleta",passeio:"queria combinar um passeio de bicicleta"};
 var rep=function(){return !out[f.servico.value]},rec=function(){return rep()&&f.entrega.value==="recolha"};
 var mostra=function(){qa(".so-rep",f).forEach(function(x){x.hidden=!rep()});q(".so-out",f).hidden=rep();q("#cx-local").hidden=!rec()};
 var p=new URLSearchParams(location.search);
 [["servico",f.servico],["entrega",f.entrega]].forEach(function(k){var v=p.get(k[0]);if(v&&qa("option",k[1]).some(function(o){return o.value===v}))k[1].value=v});
 mostra();f.servico.addEventListener("change",mostra);f.entrega.addEventListener("change",mostra);
 var erro=function(c,x){q("#e-"+c.id).textContent=x;if(x)c.setAttribute("aria-invalid","true");else c.removeAttribute("aria-invalid");return !x};
 var ver={nome:function(){return erro(f.nome,f.nome.value.trim()?"":"Escreve o teu nome.")},
  servico:function(){return erro(f.servico,f.servico.value?"":"Escolhe uma opção.")},
  msg:function(){return erro(f.msg,!rep()||f.msg.value.trim()?"":"Diz-nos em poucas palavras o que se passa.")},
  dia:function(){var v=f.dia.value;if(!v)return erro(f.dia,"");if(v<f.dia.min)return erro(f.dia,"Precisamos de pelo menos 48 horas. Escolhe um dia mais à frente.");return erro(f.dia,new Date(v+"T12:00").getDay()===0?"Fechamos ao domingo. Escolhe outro dia.":"")},
  local:function(){return erro(f.local,rec()&&!f.local.value.trim()?"Escreve a localidade, para combinarmos a recolha.":"")}};
 var campos=["nome","servico","msg","dia","local"];
 campos.forEach(function(k){f[k].addEventListener("change",ver[k])});
 f.addEventListener("submit",function(e){e.preventDefault();
  var mau=campos.filter(function(k){return !ver[k]()});if(mau.length){f[mau[0]].focus();return}
  var v=f.servico.value,l=["Olá! Chamo-me "+f.nome.value.trim()+" e "+(out[v]||"queria marcar a oficina")+"."];
  if(rep()){l.push("Serviço: "+f.servico.selectedOptions[0].text);if(f.bici.value.trim())l.push("Bicicleta: "+f.bici.value.trim())}
  if(f.msg.value.trim())l.push((rep()?"O que se passa: ":"")+f.msg.value.trim());
  if(f.dia.value)l.push("Dia preferido: "+f.dia.value.split("-").reverse().join("/"));
  if(rep())l.push(rec()?"Queria recolha e entrega em "+f.local.value.trim()+".":"Levo a bicicleta à oficina.");
  var u="https://wa.me/351255213297?text="+encodeURIComponent(l.join("\n"));
  q(".ok",f).textContent="Se o WhatsApp não abriu, escreve-nos para o 255\u00a0213\u00a0297.";
  var w=window.open(u,"_blank");if(w)w.opener=null;else location.href=u;
 });
}
var vm=q("#vermapa");
if(vm)vm.addEventListener("click",function(){var i=d.createElement("iframe");i.title="Mapa: Oficina do Empenado";i.src="https://www.google.com/maps?q=Oficina+do+Empenado,+Rua+Tenente+Valadim+10,+4560-532+Penafiel&hl=pt-PT&z=16&output=embed";var p=q(".mapa");p.textContent="";p.appendChild(i)});
})();
