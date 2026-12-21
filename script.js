const burger=document.querySelector('.burger'),nav=document.querySelector('#nav');
burger.addEventListener('click',()=>{const open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false')}));
const kindSelect=document.querySelector('#kind');function updateLessonFields(){const theory=kindSelect.value==='Lezione di teoria legislativa';for(const id of ['gear','lesson-length']){document.getElementById(id+'-label').hidden=theory;document.getElementById(id).disabled=theory;}}kindSelect.addEventListener('change',updateLessonFields);document.querySelectorAll('[data-kind]').forEach(a=>a.addEventListener('click',()=>{kindSelect.value=a.dataset.kind;updateLessonFields()}));updateLessonFields();
const date=document.querySelector('#day');
const todayInZurich=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Zurich'}).format(new Date());
date.min=todayInZurich();
document.querySelector('#request-form').addEventListener('submit',e=>{
  e.preventDefault();
  const val=id=>document.getElementById(id).value.trim();
  const theory=val('kind')==='Lezione di teoria legislativa';
  const lines=['Ciao Giò! Vorrei richiedere un appuntamento.', 'Servizio: '+val('kind'), 'Data preferita: '+val('day').split('-').reverse().join('.'), 'Orario preferito: '+val('time'), 'Nome: '+val('name'), 'Cellulare: '+val('phone')];
  if(!theory) lines.push('Tipo di lezione: '+val('lesson-length'),'Cambio: '+val('gear'));
  if(val('notes')) lines.push('Note: '+val('notes'));
  lines.push('Resto in attesa della tua conferma. Grazie!');
  const url='https://wa.me/41791580527?text='+encodeURIComponent(lines.join('\n'));
  const receipt=document.querySelector('#receipt');
  receipt.hidden=false;
  receipt.textContent='Richiesta preparata. Premi Invia su WhatsApp; l’appuntamento sarà confermato personalmente da Giò. ';
  const link=document.createElement('a');link.className='textlink';link.href=url;link.target='_blank';link.rel='noopener';link.textContent='Apri WhatsApp';receipt.append(link);
  window.open(url,'_blank','noopener,noreferrer');
  receipt.scrollIntoView({behavior:'smooth',block:'nearest'});
});

// Remove groups that have already begun; consult the linked provider for current availability.
const courseToday=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Zurich'}).format(new Date());
const courseCards=[...document.querySelectorAll('[data-course-start]')];
courseCards.forEach(card=>{card.hidden=card.dataset.courseStart<courseToday});
const calendarEmpty=document.querySelector('.calendar-empty');if(calendarEmpty)calendarEmpty.hidden=courseCards.some(card=>!card.hidden);
