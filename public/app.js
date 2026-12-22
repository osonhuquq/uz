import { laws } from "./laws.js";
const questions = [
  {category:"Konstitutsiyaviy huquq",q:"O‘zbekiston Respublikasida Konstitutsiya qanday yuridik maqomga ega?",a:["Oddiy qonun bilan teng","Oliy yuridik kuchga ega va to‘g‘ridan-to‘g‘ri amal qiladi","Faqat davlat organlari uchun tavsiyaviy hujjat","Faqat sud qarori bilan qo‘llanadi"],correct:1,why:"Konstitutsiya mamlakatning asosiy qonuni bo‘lib, oliy yuridik kuchga ega. Boshqa normativ-huquqiy hujjatlar unga zid bo‘lishi mumkin emas."},
  {category:"Huquq nazariyasi",q:"Huquqiy norma odatda qaysi xususiyat bilan ajralib turadi?",a:["Faqat og‘zaki tavsiya bo‘lishi bilan","Faqat bitta shaxsga tegishli bo‘lishi bilan","Umummajburiy xulq-atvor qoidasini belgilashi bilan","Faqat odatga asoslanishi bilan"],correct:2,why:"Huquqiy norma — davlat tomonidan belgilangan yoki e’tirof etilgan, umummajburiy xulq-atvor qoidasidir."},
  {category:"Fuqarolik huquqi",q:"Ikki tomon shartnoma tuzayotganda, umumiy qoida bo‘yicha ular nimaga amal qilishi kerak?",a:["Faqat bir tomonning xohishiga","Qonun talablariga va o‘zaro kelishuvga","Faqat og‘zaki va’dalarga","Har qanday holatda davlat organining ruxsatiga"],correct:1,why:"Shartnoma taraflarning kelishuviga asoslanadi, biroq uning mazmuni qonunchilikning majburiy talablariga zid bo‘lmasligi kerak."},
  {category:"Mehnat huquqi",q:"Mehnat shartnomasi nimani belgilashga xizmat qiladi?",a:["Xodimning faqat oilaviy majburiyatlarini","Ish beruvchi va xodimning mehnatga oid huquq hamda majburiyatlarini","Fuqarolikni olish tartibini","Sud hukmini"],correct:1,why:"Mehnat shartnomasi xodim va ish beruvchi o‘rtasidagi mehnat munosabatlarini, jumladan ish vazifasi va mehnat sharoitlarini belgilaydi."},
  {category:"Jinoyat huquqi",q:"Aybsizlik prezumpsiyasi nimani anglatadi?",a:["Har qanday gumon qilinuvchi aybdor hisoblanadi","Shaxs aybi qonunda belgilangan tartibda isbotlanib, sud hukmi bilan aniqlanmaguncha aybsiz hisoblanadi","Faqat guvohning fikri yetarli","Shaxs o‘z aybsizligini albatta isbotlashi shart"],correct:1,why:"Aybsizlik prezumpsiyasi insonning asosiy protsessual kafolatlaridan biridir: ayb qonuniy tartibda isbotlanishi kerak."},
  {category:"Oila huquqi",q:"Oila huquqida ota-onaning farzandga nisbatan asosiy majburiyatlaridan biri qaysi?",a:["Farzandning ta’lim olishini taqiqlash","Farzandning tarbiyasi va kamoloti haqida g‘amxo‘rlik qilish","Farzand nomidan istalgan shartnomani cheksiz tuzish","Farzandning barcha shaxsiy huquqlarini bekor qilish"],correct:1,why:"Ota-onalar farzandni tarbiyalash, uning sog‘lig‘i va kamoloti haqida g‘amxo‘rlik qilish hamda qonuniy manfaatlarini himoya etish majburiyatiga ega."},
  {category:"Ma’muriy huquq",q:"Ma’muriy huquqbuzarlik uchun javobgarlik qaysi hujjatlar asosida belgilanadi?",a:["Faqat mahalla tavsiyasi asosida","Qonunchilikda belgilangan asos va tartibda","Faqat ijtimoiy tarmoqdagi ovoz berish bilan","Har qanday tashkilotning ichki xohishiga ko‘ra"],correct:1,why:"Ma’muriy javobgarlikning asoslari va choralari qonunchilik bilan belgilanadi; vakolatli organlar faqat qonunda berilgan vakolat doirasida ish yuritadi."},
  {category:"Inson huquqlari",q:"Huquq va erkinliklarni cheklashga doir qoida qanday qo‘llanishi kerak?",a:["Istalgan mansabdorning xohishiga ko‘ra","Faqat qonunda nazarda tutilgan asos va tartibda","Hech qanday asos talab qilinmaydi","Faqat norasmiy kelishuv bilan"],correct:1,why:"Inson huquqlariga aralashuv qonuniy asosga ega bo‘lishi va belgilangan konstitutsiyaviy mezonlarga rioya qilishi lozim."},
  {category:"Sud-huquq tizimi",q:"Sud hokimiyatining asosiy vazifalaridan biri qaysi?",a:["Qonunlarni reklama qilish","Odil sudlovni amalga oshirish va buzilgan huquqlarni himoya qilish","Barcha davlat idoralarini kundalik boshqarish","Siyosiy partiyalar faoliyatini yuritish"],correct:1,why:"Sud hokimiyati odil sudlovni amalga oshiradi, nizolarni qonun asosida hal etadi va huquq hamda erkinliklarni himoya qiladi."},
  {category:"Huquqiy madaniyat",q:"Rasmiy qonun matnining amaldagi tahririni tekshirish uchun qaysi manba eng maqbul?",a:["Noma’lum ijtimoiy tarmoq posti","LexUZ — O‘zbekiston qonunchilik ma’lumotlari milliy bazasi","Eski forum sharhi","Muallifi noma’lum xabar"],correct:1,why:"LexUZ normativ-huquqiy hujjatlarning rasmiy elektron bazasidir. Huquqiy masalada hujjatning aynan amaldagi tahririni ko‘rish muhim."}
];
const $ = id => document.getElementById(id);
let index = 0, score = 0, selected = false, results = [];
const intro=$("intro"), quiz=$("quiz"), result=$("result"), library=$("library"), testsHome=$("tests-home"), profilePage=$("profile-page");
const tabViews={home:intro,library,tests:testsHome,profile:profilePage};
function showTab(tab){[intro,library,testsHome,profilePage,quiz,result].forEach(v=>v.hidden=true);tabViews[tab].hidden=false;document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));if(tab==="profile")renderProfile();window.scrollTo({top:0,behavior:"smooth"});}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
function renderLibrary(){const list=$("law-list");list.replaceChildren();laws.forEach(law=>{const card=document.createElement("article");card.className="law-card";const cat=document.createElement("span");cat.className="law-category";cat.textContent=law.category;const title=document.createElement("h3");title.textContent=law.title;const summary=document.createElement("p");summary.textContent=law.summary;const link=document.createElement("a");link.href=law.source;link.target="_blank";link.rel="noopener noreferrer";link.textContent="LexUZ’da o‘qish ↗";card.append(cat,title,summary,link);list.append(card);});}
renderLibrary();
function renderProfile(){const active=localStorage.getItem(activeKey);const signed=!!active&&!!readAccounts()[active.toLowerCase()];$("profile-heading").textContent=signed?active:"Profil";$("profile-status").textContent=signed?"Hisobingizga muvaffaqiyatli kirgansiz.":"Shaxsiy kabinetingizga kirish yoki yangi hisob yaratish.";$("profile-guest").hidden=signed;$("profile-user").hidden=!signed;}
$("tests-start").addEventListener("click",start);
$("profile-login").addEventListener("click",()=>showAuth("login"));
$("profile-register").addEventListener("click",()=>showAuth("register"));
$("profile-logout").addEventListener("click",()=>{signOut();renderProfile();});
function start(){index=0;score=0;results=[];[intro,library,testsHome,profilePage,result].forEach(v=>v.hidden=true);quiz.hidden=false;document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.tab==="tests"));render();window.scrollTo({top:0,behavior:"smooth"});}
function render(){
 const item=questions[index];selected=false;
 $("category").textContent=item.category.toLocaleUpperCase("uz");
 $("counter").textContent=(index+1)+" / "+questions.length;
 $("progress").style.width=((index)/questions.length*100)+"%";
 $("question").textContent=item.q;
 $("hint").textContent="Bitta javobni tanlang";
 $("feedback").hidden=true;$("feedback").textContent="";
 $("next").disabled=true;
 $("next").textContent=index===questions.length-1?"Natijani ko‘rish ✓":"Keyingi savol →";
 const answers=$("answers");answers.replaceChildren();
 item.a.forEach((answer,i)=>{
  const button=document.createElement("button");button.className="answer";
  const letter=document.createElement("span");letter.className="letter";letter.textContent=String.fromCharCode(65+i);
  const label=document.createElement("span");label.textContent=answer;
  button.append(letter,label);button.addEventListener("click",()=>choose(i));answers.append(button);
 });
}
function choose(choice){
 if(selected)return;selected=true;
 const item=questions[index],correct=choice===item.correct;
 if(correct)score++;
 results.push({choice,correct});
 [...$("answers").children].forEach((button,i)=>{
  button.disabled=true;
  if(i===item.correct)button.classList.add("correct");
  else if(i===choice)button.classList.add("wrong");
 });
 const feedback=$("feedback");feedback.hidden=false;feedback.className="feedback "+(correct?"good":"bad");
 feedback.innerHTML="";
 const heading=document.createElement("strong");heading.textContent=correct?"To‘g‘ri javob!":"Bu safar to‘g‘ri emas.";
 const explanation=document.createElement("p");explanation.textContent=item.why;
 feedback.append(heading,explanation);
 $("hint").textContent=correct?"Barakalla!":"Izohni o‘qib chiqing.";
 $("progress").style.width=((index+1)/questions.length*100)+"%";
 $("next").disabled=false;
}
function finish(){
 quiz.hidden=true;result.hidden=false;
 $("score").textContent=score+"/"+questions.length;
 $("result-title").textContent=score>=8?"Ajoyib natija!":score>=5?"Yaxshi harakat!":"Yana mashq qiling!";
 $("result-copy").textContent=score>=8?"Huquqiy tushunchalarni yaxshi o‘zlashtirgansiz. Bilimingizni amaldagi qonunlar bilan mustahkamlab boring.":score>=5?"Asosiy tushunchalarni bilasiz. Izohlarni takrorlab, bilimlaringizni yanada mustahkamlang.":"Bu test boshlang‘ich nuqta. Javoblar izohlarini ko‘rib chiqing va qayta urinib ko‘ring.";
 const review=$("review");review.replaceChildren();
 questions.forEach((item,i)=>{
  const row=document.createElement("div");row.className="review-row";
  const mark=document.createElement("span");mark.className=results[i].correct?"mark good-mark":"mark bad-mark";mark.textContent=results[i].correct?"✓":"×";
  const text=document.createElement("span");text.textContent=(i+1)+". "+item.q;
  row.append(mark,text);review.append(row);
 });
}
$("start").addEventListener("click",start);
$("next").addEventListener("click",()=>{if(!selected)return;if(index===questions.length-1)finish();else{index++;render();}});
$("restart").addEventListener("click",start);


/* HuquqTest demo account interface */
const authModal=$("auth-modal"), authForm=$("auth-form");
let authMode="login";
const accountKey="huquqtest_demo_accounts_v1", activeKey="huquqtest_demo_active_v1";
function readAccounts(){try{return JSON.parse(localStorage.getItem(accountKey)||"{}")}catch{return {}}}
function showAuth(mode="login"){authMode=mode;authModal.hidden=false;$("auth-title").textContent=mode==="register"?"Hisob yaratish":"Xush kelibsiz";$("auth-subtitle").textContent=mode==="register"?"Username va parol tanlang.":"Davom etish uchun hisobingizga kiring.";$("auth-submit").innerHTML=mode==="register"?"Ro‘yxatdan o‘tish <span>→</span>":"Kirish <span>→</span>";$("switch-copy").textContent=mode==="register"?"Hisobingiz bormi?":"Hisobingiz yo‘qmi?";$("auth-switch").textContent=mode==="register"?"Kirish":"Ro‘yxatdan o‘tish";$("password").value="";$("auth-message").textContent="";$("password").autocomplete=mode==="register"?"new-password":"current-password";$("username").focus()}
function setSignedIn(username){localStorage.setItem(activeKey,username);renderProfile();}
function signOut(){localStorage.removeItem(activeKey);renderProfile();}
async function passwordDigest(password){const bytes=new TextEncoder().encode(password);if(globalThis.crypto?.subtle){const hash=await crypto.subtle.digest("SHA-256",bytes);return [...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,"0")).join("")}return btoa(unescape(encodeURIComponent(password)))}
$("auth-close").addEventListener("click",()=>authModal.hidden=true);
authModal.addEventListener("click",e=>{if(e.target===authModal)authModal.hidden=true});
$("auth-switch").addEventListener("click",()=>showAuth(authMode==="login"?"register":"login"));
authForm.addEventListener("submit",async e=>{
 e.preventDefault();const username=$("username").value.trim();const normalized=username.toLowerCase();const password=$("password").value;
 const message=$("auth-message");message.textContent="";
 if(!/^[a-zA-Z0-9_]{3,24}$/.test(username)){message.textContent="Username 3–24 belgidan iborat bo‘lsin (harf, raqam yoki _).";return}
 if(password.length<6){message.textContent="Parol kamida 6 ta belgidan iborat bo‘lishi kerak.";return}
 const accounts=readAccounts();const existing=accounts[normalized];
 if(authMode==="register"){
  if(existing){message.textContent="Bu username band";return}
  accounts[normalized]={username,passwordHash:await passwordDigest(password)};
  localStorage.setItem(accountKey,JSON.stringify(accounts));setSignedIn(username);authModal.hidden=true;
 }else{
  if(!existing||existing.passwordHash!==await passwordDigest(password)){message.textContent="Username yoki parol noto‘g‘ri.";return}
  setSignedIn(existing.username);authModal.hidden=true;
 }
});
try{const active=localStorage.getItem(activeKey);if(active&&readAccounts()[active.toLowerCase()])setSignedIn(active)}catch{}
