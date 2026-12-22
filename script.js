const connectButton=document.getElementById('connectButton');
const buttonText=document.getElementById('buttonText');
const statusTitle=document.getElementById('statusTitle');
const statusText=document.getElementById('statusText');
const statusIcon=document.getElementById('statusIcon');
const serverSelect=document.getElementById('serverSelect');
const serverName=document.getElementById('serverName');
const duration=document.getElementById('duration');
const line=document.querySelector('.connection-line');
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.topbar');
let demoConnected=false,seconds=0,clock=null;
serverSelect.addEventListener('change',()=>{serverName.textContent=serverSelect.value;if(!demoConnected)statusText.textContent=`Выбрана демонстрационная локация: ${serverSelect.value}. Это не VPN-подключение.`;});
connectButton.addEventListener('click',()=>{
 demoConnected=!demoConnected;
 if(demoConnected){statusTitle.textContent='Демо включено';statusText.textContent=`Интерфейс показывает условное подключение к «${serverSelect.value}». VPN-туннель не создаётся.`;statusIcon.textContent='✓';buttonText.textContent='Отключить демо';connectButton.classList.add('connected');line.classList.add('active');seconds=0;clock=setInterval(()=>{seconds++;duration.textContent=new Date(seconds*1000).toISOString().slice(11,19);},1000);}
 else{statusTitle.textContent='Демо выключено';statusText.textContent='Демонстрация остановлена. Настоящее VPN-соединение не создавалось.';statusIcon.textContent='◌';buttonText.textContent='Запустить демо';connectButton.classList.remove('connected');line.classList.remove('active');clearInterval(clock);duration.textContent='00:00:00';}
});
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('menu-open');menuButton.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.topbar nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('menu-open');menuButton.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();