const eventDate = new Date('2026-07-10T18:30:00+03:00').getTime();
function pad(n){return String(n).padStart(2,'0')}
function updateCountdown(){
  const distance = eventDate - Date.now();
  if(distance <= 0) return;
  const d = Math.floor(distance / 86400000);
  const h = Math.floor(distance / 3600000 % 24);
  const m = Math.floor(distance / 60000 % 60);
  const s = Math.floor(distance / 1000 % 60);
  days.textContent = pad(d); hours.textContent = pad(h); minutes.textContent = pad(m); seconds.textContent = pad(s);
}
updateCountdown(); setInterval(updateCountdown,1000);

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add('show') })
},{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

function sendRSVP(e){
  e.preventDefault();
  const name = encodeURIComponent(document.getElementById('guestName').value);
  const count = encodeURIComponent(document.getElementById('guestCount').value);
  document.getElementById('thanks').textContent = 'Спасибо! Ваш ответ сохранён в форме сообщения.';
  window.location.href = `mailto:your@email.com?subject=RSVP Welcome Dinner&body=Имя: ${name}%0AКоличество гостей: ${count}`;
}
