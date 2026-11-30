/* Independent, accessible JavaScript interactions — one per page. */
'use strict';
const $ = (selector) => document.querySelector(selector);
const output = (message) => { const el = $('#result'); if (el) el.textContent = message; };
const page = document.body.dataset.page;
const button = $('#action');
const facts = [...document.querySelectorAll('.fact p')].map(el => el.textContent);
if (button) button.addEventListener('click', () => {
 switch(page) {
 case 'index': { const choice = Math.floor(Math.random()*9); const links = [...document.querySelectorAll('nav a')].filter(a=>a.dataset.page!=='index'); const target = links[choice]; output(`Your next destination: ${target.textContent}. Select it from the navigation bar!`); break; }
 case 'sun': { const planet = $('#spinner'); const spinning = planet.classList.toggle('spinning'); button.textContent = spinning ? 'Pause rotation' : 'Start rotation'; output(spinning?'Solar rotation visualization started.':'Rotation paused.'); break; }
 case 'moon': { const phases=['New Moon','Waxing Crescent','First Quarter','Waxing Gibbous','Full Moon','Waning Gibbous','Last Quarter','Waning Crescent']; const n=Number($('#phase').value); output(`${phases[n]} — phase ${n+1} of 8. The lunar phase cycle lasts about 29.5 days.`); $('#phase-name').textContent=phases[n]; break; }
 case 'earth': { const lbs=Number($('#weight').value); output(lbs>0&&Number.isFinite(lbs)?`Your weight on Earth is ${lbs.toFixed(1)} lbs. On the Moon, you would weigh about ${(lbs*.165).toFixed(1)} lbs.`:'Enter a positive weight in lbs.'); break; }
 case 'mercury': { const open=$('#extra').classList.toggle('hidden'); button.textContent=open?'Reveal Mercury’s surprise':'Hide the extra information'; output(open?'Extra details hidden.':'Mercury’s solar day is longer than its year!'); break; }
 case 'venus': { document.body.classList.toggle('day'); const isDay=document.body.classList.contains('day'); button.textContent=isDay?'Return to night palette':'Switch to bright palette'; output(isDay?'Bright cloud-inspired palette enabled.':'Night palette restored.'); break; }
 case 'mars': { const earthYears=Number($('#years').value); output(earthYears>0&&Number.isFinite(earthYears)?`${earthYears} Earth years is about ${(earthYears*365.25/686.98).toFixed(2)} Martian years.`:'Enter a positive number of Earth years.'); break; }
 case 'jupiter': { const modal=$('#modal');modal.classList.remove('hidden');$('#close-modal').focus(); break; }
 case 'saturn': { const ring=$('#ring');const visible=ring.classList.toggle('hidden');button.textContent=visible?'Show ring overlay':'Hide ring overlay';output(visible?'Ring overlay hidden.':'Ring overlay visible.'); break; }
 case 'uranus': { const angle=Number($('#tilt').value);$('#tilt-visual').style.transform=`rotate(${angle}deg)`;output(`Axis visualization tilted ${angle}°. Uranus’s actual axial tilt is about 98°.`); break; }
 }
});
if(page==='moon') $('#phase').addEventListener('input',e=>{const phases=['New Moon','Waxing Crescent','First Quarter','Waxing Gibbous','Full Moon','Waning Gibbous','Last Quarter','Waning Crescent'];$('#phase-name').textContent=phases[Number(e.target.value)];});
if(page==='jupiter'){const close=()=>$('#modal').classList.add('hidden');$('#close-modal').addEventListener('click',close);$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')close();});document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});}
