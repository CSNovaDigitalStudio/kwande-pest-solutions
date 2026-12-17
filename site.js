document.documentElement.classList.add("js");
const menu = document.querySelector(".menu"), nav = document.querySelector("#nav");
if (menu && nav) {
  menu.addEventListener("click", () => {
    const show = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(show));
    nav.classList.toggle("open", show);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open"); menu.setAttribute("aria-expanded","false"); menu.focus();
    }
  });
}
const form = document.querySelector("#quote-form");
if (form) {
  const param = new URLSearchParams(location.search).get("pest");
  const prev = {"cockroach":"cockroaches","cockroaches-ants":"cockroaches","rats-mice":"rodents","termite":"termites","bedbugs":"bed-bugs","mosquitoes-flies":"flying","commercial":"other","residential":"other"};
  const key = prev[param] || param;
  if (Array.from(form.elements.pest.options).some(opt => opt.value === key)) form.elements.pest.value = key;
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const f = new FormData(form), clean = n => String(f.get(n) || "").trim();
    const pest = form.elements.pest.selectedOptions[0]?.textContent;
    const msg = ["Hello Kwande Pest Solutions, I would like a free pest control quote.",
      "Name: " + clean("name"), "Phone / WhatsApp: " + clean("phone"),
      "Area: " + clean("area"), "Pest type: " + pest, clean("details") && "Message: " + clean("details")].filter(Boolean).join("\n");
    location.href = "https://wa.me/27843002005?text=" + encodeURIComponent(msg);
  });
}
