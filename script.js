const mc=[
['_____ is an electronic device that operates under control of instructions stored in its own memory.',['Computer','Network','Web server','Operating system'],0],
['Raw facts processed into a meaningful form are called _____.',['Input','Information','Instructions','Storage media'],1],
['Which device converts printed text and images into a form a computer can process?',['Printer','Display','Scanner','Speaker'],2],
['A component that conveys computer information to people is a(n) _____.',['Input device','Output device','Storage medium','Communication protocol'],1],
['Which best distinguishes memory from a storage device?',['Memory is long-term only','Memory holds working data/instructions; a storage device writes or retrieves items on media','They are identical','Storage processes data'],1],
['A collection of related webpages is a _____.',['Webpage','Website','URL','Browser tab'],1],
['What does a browser primarily allow a user to do?',['Translate domain names','Access and view webpages','Provide Internet service','Store instructions'],1],
['A service returns links to pages and media related to a topic. It is a _____.',['Web server','Search engine','DNS server','ISP'],1],
['Which statement correctly distinguishes the Internet and the Web?',['Internet is a network of networks; Web is electronic documents accessed through it','Web is cables; Internet is one site','They are both browsers','Internet is email only'],0],
['Which system translates a domain name into its IP address?',['ISP','DNS server','Browser','Search engine'],1],
['What numerical sequence uniquely identifies a device on the Internet?',['Domain name','IP address','URL path','Home page'],1],
['A public wireless network providing Internet to visitors is a _____.',['Server farm','Hot spot','Web app','Domain'],1],
['Which business provides individuals Internet access plans?',['ISP','DNS','POS','URL'],0],
['Which broadband connection uses fiber to the premises?',['Satellite','Mobile broadband','FTTP','Wi-Fi'],2],
['Which terminal records retail purchases, card payments, and inventory?',['ATM','POS terminal','Kiosk','Thin client'],1],
['Which best describes an ATM?',['Self-service banking terminal linked to a host computer','Web browser','Printer terminal','Retail inventory tool'],0],
['A desktop-like terminal with limited local capability is a _____.',['Mainframe','Thin client','Tablet','Server farm'],1],
['Several servers networked at one location form a _____.',['Hot spot','Server farm','Subject directory','Port replicator'],1],
['Software enabling one physical server to emulate multiple servers is _____.',['File compression','Server virtualization','Cloud storage','Defragmentation'],1],
['A special-purpose computer functioning inside a larger product is a(n) _____.',['Mainframe','Embedded computer','Thin client','Desktop'],1],
['The point on a computer where a peripheral attaches is a _____.',['Connector','Port','Storage medium','Hot spot'],1],
['Which technology commonly connects nearby personal devices wirelessly?',['Bluetooth','Satellite','FTTP','DNS'],0],
['Embedded computers coordinating lights and thermostats illustrate _____.',['Home automation','Web publishing','Virtualization','Media streaming'],0],
['Which software manages computer resources and provides a platform for apps?',['Operating system','Spreadsheet','Media player','Web app'],0],
['Which application organizes data in rows and columns and performs calculations?',['Database','Spreadsheet','Note-taking','Presentation'],1],
['An organized collection of data designed for access and retrieval is a _____.',['Database','Webpage','Slide deck','File manager'],0],
['Which software plans, schedules, tracks, and analyzes project resources and costs?',['Project management software','Personal finance','Image viewer','Antivirus'],0],
['Which security tool protects a computer from unauthorized intrusions?',['Personal firewall','Disk cleanup','Compression tool','Screen saver'],0],
['Which program identifies and removes computer viruses?',['Adware remover','Antivirus program','Defragmenter','File manager'],1],
['Which tool reorganizes hard-disk files and free space for quicker access?',['Disk cleanup','Disk defragmenter','Backup tool','Uninstaller'],1]
];
const fill=[
['A human-readable name corresponding to an IP address is a _____.',['domain name','domain']],
['A public wireless network that provides Internet access is a _____.',['hot spot','hotspot']],
['Software that enables a physical server to emulate multiple servers is server _____.',['virtualization','server virtualization']],
['The connection point on a computer where a peripheral attaches is a _____.',['port']],
['A tool that protects a computer from unauthorized intrusions is a personal _____.',['firewall','personal firewall']]
];
const exp=[
'Computers follow stored instructions, accept data, process it, and produce information.','Data are raw facts; information is processed into useful meaning.','A scanner converts printed material into computer-readable data.','Output devices convey processed information to users.','Memory holds working instructions/data; storage devices write or retrieve data on media.','A website is a collection of related webpages.','A browser is software for accessing and viewing webpages.','A search engine finds online resources related to a specified topic.','The Internet connects networks; the Web is a collection of electronic documents available over it.','DNS maps domain names to numerical IP addresses.','An IP address numerically identifies a device connected to the Internet.','A hot spot provides wireless Internet access to nearby devices.','An ISP provides Internet access and related plans.','FTTP is Fiber to the Premises, a wired broadband connection.','A POS terminal processes retail sales and may update inventory.','An ATM is a self-service banking terminal connected to a host computer.','A thin client resembles a desktop but has limited capabilities and components.','A server farm is a group of servers at one location.','Server virtualization creates virtual servers on physical server hardware.','Embedded computers perform special-purpose functions as part of larger products.','A port is the attachment point; a connector joins the cable to that port.','Bluetooth supports short-range wireless connections between devices.','Home automation devices use embedded computers to coordinate home functions.','The operating system manages resources and supports applications.','Spreadsheet software organizes data in rows and columns and performs calculations.','A database is organized data for access, retrieval, and use.','Project-management software plans, schedules, tracks, and analyzes project work.','A personal firewall detects and protects against unauthorized intrusions.','Antivirus software detects and removes computer viruses.','A disk defragmenter reorganizes hard-disk files and unused space.'
];
const qroot=document.getElementById('questions');
function draw() {
  let html = '<div class="label">Q1—Q30 · DOORO HAL JAWAAB</div>';
  mc.forEach((question, index) => {
    const number = index + 1;
    html += '<article class="question card" id="question-' + number + '"><h3><span class="n">' + number + '.</span>' + question[0] + '</h3><div class="opts">';
    html += question[1].map((choice, choiceIndex) => '<label><input type="radio" name="m' + index + '" value="' + choiceIndex + '">' + choice + '</label>').join('');
    html += '</div></article>';
  });

  html += '<div class="label">Q31—Q35 · BUUXI MEESHA BANNAAN</div>';
  fill.forEach((question, index) => {
    const number = index + 31;
    html += '<article class="question card" id="question-' + number + '"><h3><span class="n">' + number + '.</span>' + question[0] + '</h3><input class="blank" name="f' + index + '" placeholder="Jawaabta halkan ku qor"></article>';
  });
  qroot.innerHTML = html;

  const map = document.getElementById('questionMap');
  map.innerHTML = Array.from({ length: 35 }, (_, index) => '<button type="button" aria-label="Go to question ' + (index + 1) + '">' + (index + 1) + '</button>').join('');
  map.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => document.getElementById('question-' + (index + 1)).scrollIntoView({ behavior: 'smooth', block: 'center' }));
  });
  document.querySelectorAll('#form input').forEach(input => {
    input.addEventListener('input', updateProgress);
    input.addEventListener('change', updateProgress);
  });
}

function updateProgress() {
  let answered = 0;
  mc.forEach((_, index) => {
    if (document.querySelector('[name="m' + index + '"]:checked')) answered++;
  });
  fill.forEach((_, index) => {
    const input = document.querySelector('[name="f' + index + '"]');
    if (input && input.value.trim()) answered++;
  });

  document.getElementById('progress').value = answered;
  document.getElementById('progressText').textContent = answered + ' / 35 answered';
  document.getElementById('done').textContent = answered;
  document.getElementById('quickDone').textContent = answered;
  document.getElementById('pct').textContent = Math.round(answered / 35 * 100) + '%';
  document.getElementById('ring').style.background = 'conic-gradient(var(--teal) ' + (answered / 35 * 360) + 'deg, #26334a 0)';

  document.querySelectorAll('#questionMap button').forEach((button, index) => {
    const isAnswered = index < 30
      ? Boolean(document.querySelector('[name="m' + index + '"]:checked'))
      : Boolean(document.querySelector('[name="f' + (index - 30) + '"]')?.value.trim());
    button.classList.toggle('done', isAnswered);
  });
}
document.getElementById('start').onclick=()=>{if(!document.getElementById('email').reportValidity())return;draw();document.getElementById('intro').style.display='none';document.getElementById('quiz').style.display='block';window.scrollTo(0,0)};
function clean(s){return s.toLowerCase().trim().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ')}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
document.getElementById('form').onsubmit=e=>{e.preventDefault();let rows=[],score=0;mc.forEach((x,i)=>{let v=document.querySelector('[name=m'+i+']:checked'),j=v?+v.value:-1,ok=j===x[2];if(ok)score++;rows.push({q:x[0],ans:j<0?'No answer':x[1][j],right:x[1][x[2]],ok,exp:exp[i]})});fill.forEach((x,i)=>{let v=document.querySelector('[name=f'+i+']').value.trim(),ok=x[1].some(a=>clean(a)===clean(v));if(ok)score++;rows.push({q:x[0],ans:v||'No answer',right:x[1][0],ok,exp:exp[i+30]})});let pct=Math.round(score/35*100),wrong=rows.filter(x=>!x.ok),name=document.getElementById('name').value,email=document.getElementById('email').value;let r=document.getElementById('result');r.innerHTML='<div class="eyebrow">NATIIJADA IMTIXAANKA</div><div class="score">'+score+' / 35 &nbsp;·&nbsp; '+pct+'%<div style="font:14px DM Sans;color:#c3d0e3;margin-top:8px">'+(pct>=85?'Aad u fiican!':pct>=70?'Shaqo wanaagsan!':pct>=50?'Waad ku sii fiicnaanaysaa.':'Dib u eeg casharrada oo mar kale isku day.')+' · '+esc(name)+'</div></div><h2>Dib-u-eeg jawaabaha</h2>'+rows.map((x,i)=>'<article class="review '+(x.ok?'good':'')+'"><h4>'+(i+1)+'. '+x.q+'</h4><p class="'+(x.ok?'green':'red')+'">'+(x.ok?'✓ Sax':'✕ Jawaabtaada: '+esc(x.ans))+'</p>'+(x.ok?'':'<p class="green">Jawaabta saxda ah: <b>'+esc(x.right)+'</b></p>')+'<p>'+x.exp+'</p></article>').join('')+'<button class="btn" id="gmail">Natiijada Gmail ugu dir →</button> <button class="btn" onclick="location.reload()">Mar kale bilow</button><p class="hint">Gmail wuxuu furayaa fariin diyaarsan. Riix Send si aad ugu gudbiso macallinka.</p>';document.getElementById('quiz').style.display='none';r.style.display='block';window.scrollTo(0,0);let body='FOC Fundamentals of Computers Quiz\nStudent: '+name+'\nEmail: '+email+'\nScore: '+score+'/35 ('+pct+'%)\n\nINCORRECT ANSWERS:\n'+(wrong.length?wrong.map((x,i)=>x.q+'\nStudent answer: '+x.ans+'\nCorrect answer: '+x.right).join('\n\n'):'All answers correct!');document.getElementById('gmail').onclick=()=>window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent('sacidahmed987@gmail.com')+'&su='+encodeURIComponent('FOC Quiz Result - '+name+' ('+score+'/35)')+'&body='+encodeURIComponent(body),'_blank','noopener')};

const themeToggle=document.getElementById('themeToggle');themeToggle.onclick=()=>{document.body.classList.toggle('light');let light=document.body.classList.contains('light');themeToggle.innerHTML=(light?'☾ <span>Dark mode</span>':'☼ <span>Light mode</span>')};
