// AmmaClub — настройте ссылки и события в этом файле.
const CONFIG = {
  vkUrl: "https://vk.com/amgaclub",
  tildaUrl: "https://ВАШ-САЙТ.tilda.ws",
  // Вставьте официальную ссылку на страницу покупки/мероприятие Quick Tickets.
  quickTicketsUrl: "https://quicktickets.ru/",
  events: [
    {date:"СКОРО • ДАТА УТОЧНЯЕТСЯ", title:"Ближайшее событие", description:"Здесь появится описание мероприятия, дата, время и место проведения.", tag:"АФИША", ticket:true},
    {date:"СКОРО • ДАТА УТОЧНЯЕТСЯ", title:"Музыка и встречи", description:"Добавьте информацию о концерте, вечеринке или встрече сообщества.", tag:"СОБЫТИЕ", ticket:true},
    {date:"СКОРО • ДАТА УТОЧНЯЕТСЯ", title:"Специальный проект", description:"Используйте эту карточку для фестиваля, конкурса или особого события.", tag:"SPECIAL", ticket:false}
  ]
};

const eventsList = document.getElementById("eventsList");
eventsList.innerHTML = CONFIG.events.map((event, index) => `
  <article class="event-card">
    <div class="event-visual"><span class="event-tag">${event.tag}</span></div>
    <div class="event-content">
      <div class="event-date">${event.date}</div>
      <h3>${event.title}</h3>
      <p>${event.description}</p>
      ${event.ticket ? `<a class="ticket-link" href="${CONFIG.quickTicketsUrl}" target="_blank" rel="noopener">Купить билет ↗</a>` : ""}
    </div>
  </article>`).join("");

document.getElementById("vkLink").href = CONFIG.vkUrl;
document.getElementById("contactVk").href = CONFIG.vkUrl;
document.getElementById("contactTilda").href = CONFIG.tildaUrl;
document.getElementById("year").textContent = new Date().getFullYear();

let deferredPrompt;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});
window.addEventListener("appinstalled", () => {
  installBtn.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(err => console.error("SW registration failed:", err));
  });
}
