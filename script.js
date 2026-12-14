const species = {
  sunlight: [
    {name:"Green sea turtle",emoji:"🐢",tag:"Marine reptile",text:"Green sea turtles spend much of their lives in the ocean. Adults often graze on seagrasses and algae, helping maintain healthy coastal habitats.",fact:"Habitat: tropical and subtropical waters."},
    {name:"Clownfish",emoji:"🐠",tag:"Reef fish",text:"Clownfish live among the tentacles of sea anemones. A protective mucus layer helps them live closely with their anemone hosts.",fact:"Habitat: warm coral reefs."},
    {name:"Bottlenose dolphin",emoji:"🐬",tag:"Marine mammal",text:"Bottlenose dolphins are social, intelligent mammals that use sound to communicate and echolocation to find objects and prey.",fact:"Adaptation: echolocation."}
  ],
  twilight: [
    {name:"Lanternfish",emoji:"🐟",tag:"Deep-sea fish",text:"Lanternfish have light-producing organs called photophores. Many move toward the surface at night to feed and return to deeper water by day.",fact:"Adaptation: daily vertical migration."},
    {name:"Vampire squid",emoji:"🦑",tag:"Cephalopod",text:"Despite its dramatic name, the vampire squid is not a blood-feeder. It lives in low-oxygen deep water and feeds on drifting organic material.",fact:"Adaptation: lives in oxygen-poor water."},
    {name:"Hatchetfish",emoji:"🐠",tag:"Deep-sea fish",text:"Hatchetfish have thin, silvery bodies and upward-facing eyes. Some species use light organs to help blend with faint light from above.",fact:"Adaptation: counterillumination."}
  ],
  midnight: [
    {name:"Anglerfish",emoji:"🐡",tag:"Deep-sea fish",text:"Some deep-sea anglerfish use a glowing lure to attract prey in the darkness. Different anglerfish species have different body shapes and strategies.",fact:"Adaptation: bioluminescent lure in some species."},
    {name:"Giant isopod",emoji:"🦐",tag:"Crustacean",text:"Giant isopods are relatives of woodlice. They live on the deep seafloor and can survive long periods between meals.",fact:"Adaptation: slow metabolism and infrequent feeding."},
    {name:"Dumbo octopus",emoji:"🐙",tag:"Cephalopod",text:"Dumbo octopuses use ear-like fins to move through deep water. They live near the seafloor and feed on small animals.",fact:"Adaptation: fin-assisted swimming."}
  ],
  abyss: [
    {name:"Sea cucumber",emoji:"🪸",tag:"Echinoderm",text:"Deep-sea sea cucumbers move slowly across the seafloor, feeding on organic particles in the sediment and helping recycle nutrients.",fact:"Role: seafloor nutrient recycling."},
    {name:"Tripod fish",emoji:"🐟",tag:"Deep-sea fish",text:"Tripod fish can rest on the seafloor using elongated fin rays. They face into currents and wait for small animals to drift nearby.",fact:"Adaptation: elongated fin rays."},
    {name:"Brittle star",emoji:"⭐",tag:"Echinoderm",text:"Brittle stars have a central disc and long flexible arms. Many live on or within seafloor habitats and feed in different ways.",fact:"Feature: flexible arms for movement."}
  ]
};
const zoneNames = {sunlight:"SUNLIGHT ZONE",twilight:"TWILIGHT ZONE",midnight:"MIDNIGHT ZONE",abyss:"ABYSSAL ZONE"};
function makeCard(item,key){return `<article class="species-card" tabindex="0" role="button" data-zone="${key}" data-name="${item.name}"><div class="emoji">${item.emoji}</div><h4>${item.name}</h4><p>${item.tag}</p><span>View discovery ↗</span></article>`}
Object.keys(species).forEach(key=>{
  const target=document.getElementById("species-"+key);
  if(target) target.innerHTML=species[key].map(x=>makeCard(x,key)).join("");
});
const all=document.getElementById("allSpecies");
all.innerHTML=Object.keys(species).map(key=>species[key].map(x=>makeCard(x,key)).join("")).join("");
const modal=document.getElementById("speciesModal");
function openSpecies(item,key){
  document.getElementById("modalEmoji").textContent=item.emoji;
  document.getElementById("modalZone").textContent=zoneNames[key];
  document.getElementById("modalTitle").textContent=item.name;
  document.getElementById("modalText").textContent=item.text;
  document.getElementById("modalFact").textContent=item.fact;
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");
}
document.addEventListener("click",e=>{
  const card=e.target.closest(".species-card");
  if(card){const key=card.dataset.zone;const item=species[key].find(x=>x.name===card.dataset.name);if(item)openSpecies(item,key);}
  if(e.target.matches("[data-close]")){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
  if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("species-card")){e.preventDefault();e.target.click();}
});
const menuBtn=document.getElementById("menuBtn"),nav=document.getElementById("mainNav");
menuBtn.addEventListener("click",()=>nav.classList.toggle("show"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("show")));
const depthMap={"home":"SURFACE","about":"SURFACE","zones":"CHOOSE DEPTH","sunlight":"200 M","twilight":"1,000 M","midnight":"4,000 M","abyss":"6,000 M","life":"DISCOVERIES","ecosystems":"HABITATS","research":"RESEARCH","facts":"OCEAN FACTS","foodweb":"FOOD WEB","conservation":"PROTECT","threats":"CHALLENGES","mission":"JOURNEY COMPLETE"};
const depthOrder=["home","about","zones","sunlight","twilight","midnight","abyss","life","ecosystems","research","facts","foodweb","conservation","threats","mission"];
function updateDepth(){const id=location.hash.replace("#","")||"home";document.getElementById("depthValue").textContent=depthMap[id]||"SURFACE";document.getElementById("depthFill").style.width=(Math.max(0,depthOrder.indexOf(id))/14*100)+"%";}
window.addEventListener("hashchange",updateDepth);updateDepth();
