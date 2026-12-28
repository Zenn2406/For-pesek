const envelopeStage=document.getElementById('envelopeStage');
const envelope=document.getElementById('openEnvelope');
const hint=document.getElementById('hint');
const letterCard=document.getElementById('letterCard');
const questionCard=document.getElementById('questionCard');
const yayCard=document.getElementById('yayCard');
const pages=[...document.querySelectorAll('.letter-page')];
let page=0;

function show(el){
  [envelopeStage,letterCard,questionCard,yayCard].forEach(item=>item.style.display='none');
  el.style.display='flex';
  el.classList.add('show');
}
// Musik MP3 mulai setelah pengguna mengetuk amplop.
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let musicOn = false;

function updateMusicButton() {
  musicToggle.textContent = musicOn ? '♫ Musik: ON' : '♫ Musik: OFF';
  musicToggle.setAttribute('aria-pressed', String(musicOn));
}

async function startMusic() {
  try {
    await bgMusic.play();
    musicOn = true;
    updateMusicButton();
  } catch (error) {
    musicOn = false;
    updateMusicButton();
    musicToggle.textContent = '♫ Ketuk untuk musik';
  }
}

function stopMusic() {
  bgMusic.pause();
  musicOn = false;
  updateMusicButton();
}

musicVolume.addEventListener('input', () => {
  bgMusic.volume = Number(musicVolume.value);
});
bgMusic.volume = Number(musicVolume.value);

musicToggle.addEventListener('click', async () => {
  if (musicOn && !bgMusic.paused) stopMusic();
  else await startMusic();
});

envelope.addEventListener('click',()=>{
  startMusic();
  envelope.classList.add('open');
  hint.textContent='Ada sesuatu yang ingin aku sampaikan';
  setTimeout(()=>show(letterCard),450);
});
document.getElementById('nextPage').addEventListener('click',()=>{
  if(page<pages.length-1){
    pages[page].classList.remove('active');
    page++;
    pages[page].classList.add('active');
    document.getElementById('pageCount').textContent=`${page+1} / ${pages.length}`;
    if(page===pages.length-1) document.getElementById('nextPage').innerHTML='Lanjut ke pertanyaan';
  }else{
    hint.textContent='Sekarang giliran kamu menjawab';
    show(questionCard);
  }
});
const no=document.getElementById('answerNo');
function dodge(){
  no.style.transform=`translate(${(Math.random()-.5)*120}px,${(Math.random()-.5)*55}px)`;
}
no.addEventListener('pointerenter',dodge);
no.addEventListener('click',dodge);
document.getElementById('answerYes').addEventListener('click',()=>{
  hint.textContent='i so happy you said yes ♡';
  show(yayCard);
});
document.getElementById('restart').addEventListener('click',()=>{
  page=0;
  pages.forEach((p,i)=>p.classList.toggle('active',i===0));
  document.getElementById('pageCount').textContent=`1 / ${pages.length}`;
  document.getElementById('nextPage').innerHTML='Lanjut ya <span>♥</span>';
  envelope.classList.remove('open');
  no.style.transform='';
  hint.textContent='Buka amplopnya, buat kamu ♡';
  show(envelopeStage);
  letterCard.classList.remove('show');questionCard.classList.remove('show');yayCard.classList.remove('show');
});
const field=document.getElementById('heartField');
function addHeart(){
  const h=document.createElement('span');
  h.className='heart';h.textContent=Math.random()>.5?'♥':'♡';
  h.style.left=(Math.random()*100)+'vw';
  h.style.fontSize=(8+Math.random()*13)+'px';
  h.style.animationDuration=(7+Math.random()*7)+'s';
  field.appendChild(h);setTimeout(()=>h.remove(),14500);
}
setInterval(addHeart,700);
for(let i=0;i<10;i++)setTimeout(addHeart,i*230);
