const recipes = [
 {name:'ຕຳໝາກຫຸ່ງ', items:['ໝາກຫຸ່ງ','ປາແດກ','ຜັກກະລຳ']},
 {name:'ຕຳປູມ້າ', items:['ປູມ້າ','ເສັ້ນແກ້ວ','ປາແດກ','ສາລີ','ຫອມເປ']},
 {name:'ຕຳທະເລ', items:['ກຸ້ງ','ປູມ້າ','ຫອຍແຄງ','ປາມຶກ','ເສັ້ນແກ້ວ','ປາແດກ','ຫອມເປ']},
 {name:'ຕຳຖາດ', items:['ໄຂ່ຕົ້ມ','ໄຂ່ຍ່ຽວມ້າ','ຕີນໄກ່','ຫອມປອມ','ເຂົ້າປຸ່ນ','ປາແດກ']},
 {name:'ຕຳປ່າ', items:['ປາແດກ','ຍໍ່ຂາວ','ເຂົ້າປຸ່ນ','ໝາກຫຸ່ງ','ໜໍ່ໄມ້']},
 {name:'ຕຳຕີນໄກ່', items:['ຕີນໄກ່','ໝາກຫຸ່ງ','ປາແດກ']},
 {name:'ຕຳເສັ້ນແກ້ວ', items:['ປາແດກ','ເສັ້ນແກ້ວ']},
 {name:'ຕຳໝີ່ໄວໆ', items:['ເສັ້ນໝີ່ໄວໆ','ປາແດກ','ກະໂລນີ','ຫອຍນາ','ປູນາ','ລູກຊີ້ນ','ຮ໋ອນດ໋ອກ']},
 {name:'ຕຳຕ່ອນ', items:['ປາແດກ','ກະໂລນີ','ຮ໋ອນດ໋ອກ','ເຫັດເຂັມ','ລູກຊີ້ນ','ຫອຍນາ','ປາມຶກກອບ']}
];
const emoji={
 'ໝາກຫຸ່ງ':'🥭','ປາແດກ':'🍶','ຜັກກະລຳ':'🥬','ປູມ້າ':'🦀','ເສັ້ນແກ້ວ':'🍜','ສາລີ':'🌽','ຫອມເປ':'🌿','ກຸ້ງ':'🦐','ຫອຍແຄງ':'🐚','ປາມຶກ':'🦑','ໄຂ່ຕົ້ມ':'🥚','ໄຂ່ຍ່ຽວມ້າ':'🥚','ຕີນໄກ່':'🍗','ຫອມປອມ':'🧅','ເຂົ້າປຸ່ນ':'🍝','ຍໍ່ຂາວ':'🥓','ໜໍ່ໄມ້':'🎋','ເສັ້ນໝີ່ໄວໆ':'🍜','ກະໂລນີ':'🥣','ຫອຍນາ':'🐌','ປູນາ':'🦀','ລູກຊີ້ນ':'🍡','ຮ໋ອນດ໋ອກ':'🌭','ເຫັດເຂັມ':'🍄','ປາມຶກກອບ':'🦑',
 'ພິຊຊ່າ':'🍕','ເບີເກີ':'🍔','ແອັບເປິ້ນ':'🍎','ຊີສ':'🧀','ໄອສະກຣີມ':'🍦','ໂຄລາ':'🥤'
};
const decoys=['ພິຊຊ່າ','ເບີເກີ','ແອັບເປິ້ນ','ຊີສ','ໄອສະກຣີມ','ໂຄລາ'];
let selectedCharacter='ຕຳເກັ່ງ', current, chosen=new Set(), score=0, correct=0, wrong=0, timeLeft=30, timerId, tapCount=0, poundId;
const screens=[...document.querySelectorAll('.screen')];
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo(0,0)}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}

document.querySelectorAll('.character').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.character').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected');selectedCharacter=btn.dataset.name});
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>show('screen-home'));
document.getElementById('quickPlay').onclick=startGame;
document.getElementById('roomStart').onclick=startGame;
document.getElementById('createRoom').onclick=()=>{buildRoom();show('screen-room')};
document.getElementById('showMenu').onclick=()=>{buildRecipes();show('screen-menu')};
document.getElementById('copyCode').onclick=()=>navigator.clipboard?.writeText(document.getElementById('roomCode').textContent);
document.getElementById('finishSelect').onclick=finishSelect;
document.getElementById('mortar').onclick=pound;
document.getElementById('playAgain').onclick=startGame;
document.getElementById('goHome').onclick=()=>show('screen-home');

function buildRoom(){
 const names=[selectedCharacter,'ຂາແຊບ','ສາຍເຜັດ','ຕຳຈິງໃຈ','ນ້ອງຕຳ'];
 document.getElementById('roomCode').textContent=Math.floor(1000+Math.random()*9000);
 document.getElementById('players').innerHTML=names.map((n,i)=>`<div class="player"><span>${i+1}. ${n}${i===0?' (Host)':''}</span><b class="ready">READY ✓</b></div>`).join('');
}
function buildRecipes(){document.getElementById('recipeList').innerHTML=recipes.map(r=>`<article class="recipe"><h3>${r.name}</h3><p>${r.items.join(' • ')}</p><b>${r.items.length*10} ຄະແນນ</b></article>`).join('')}
function startGame(){
 clearInterval(timerId); clearInterval(poundId); score=0; correct=0; wrong=0; chosen.clear(); timeLeft=30;
 current=recipes[Math.floor(Math.random()*recipes.length)];
 document.getElementById('dishName').textContent=current.name;document.getElementById('score').textContent=score;document.getElementById('timer').textContent=timeLeft;
 document.getElementById('needed').innerHTML=current.items.map(x=>`<span>${emoji[x]||'🥗'} ${x}</span>`).join('');
 const extras=shuffle(Object.keys(emoji).filter(x=>!current.items.includes(x))).slice(0,Math.max(6,12-current.items.length));
 const all=shuffle([...current.items,...extras]);
 document.getElementById('ingredientGrid').innerHTML=all.map(x=>`<button class="ingredient" data-item="${x}"><span class="emoji">${emoji[x]||'🥗'}</span>${x}</button>`).join('');
 document.querySelectorAll('.ingredient').forEach(b=>b.onclick=()=>pick(b));
 show('screen-select');
 timerId=setInterval(()=>{timeLeft--;document.getElementById('timer').textContent=timeLeft;if(timeLeft<=0)finishSelect()},1000);
}
function pick(btn){
 const item=btn.dataset.item;if(chosen.has(item))return;chosen.add(item);btn.classList.add('selected');
 if(current.items.includes(item)){score+=10;correct++}else{score-=5;wrong++;btn.classList.add('wrong')}
 document.getElementById('score').textContent=score;
 if(current.items.every(x=>chosen.has(x))) setTimeout(finishSelect,350);
}
function finishSelect(){clearInterval(timerId);score+=Math.max(0,timeLeft);document.getElementById('score').textContent=score;tapCount=0;document.getElementById('tapCount').textContent=0;let p=5;document.getElementById('poundTimer').textContent=p;show('screen-pound');poundId=setInterval(()=>{p--;document.getElementById('poundTimer').textContent=p;if(p<=0){clearInterval(poundId);finishPound()}},1000)}
function pound(){tapCount++;document.getElementById('tapCount').textContent=tapCount}
function finishPound(){let bonus=tapCount>=100?50:tapCount>=80?40:tapCount>=60?30:tapCount>=40?20:tapCount>=20?10:0;score+=bonus;show('screen-serve');let p=0;const bar=document.getElementById('progress'),runner=document.getElementById('runner');const run=setInterval(()=>{p+=4;bar.style.width=p+'%';runner.style.transform=`translateX(${p-40}%)`;if(p>=100){clearInterval(run);score+=20;setTimeout(showResult,500)}},60)}
function showResult(){document.getElementById('winnerName').textContent=selectedCharacter;document.getElementById('finalScore').textContent=score;const accuracy=Math.round(correct/Math.max(1,correct+wrong)*100);document.getElementById('stats').innerHTML=`<div class="stat">✅ ຖືກ<br><b>${correct}</b></div><div class="stat">❌ ຜິດ<br><b>${wrong}</b></div><div class="stat">🎯 ແມ່ນຍຳ<br><b>${accuracy}%</b></div><div class="stat">🥣 ຕຳ<br><b>${tapCount}</b></div>`;show('screen-result')}
