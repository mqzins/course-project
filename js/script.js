const menuButton = document.querySelector("#menu-button");
const sidebar = document.querySelector("#sidebar");
const mobileLayout = window.matchMedia("(max-width: 650px)");

function setSidebar(open) {
  sidebar.classList.toggle("closed", !open);
  sidebar.inert = !open;
  menuButton.setAttribute("aria-expanded", String(open));
}

setSidebar(!mobileLayout.matches && !document.body.hasAttribute("data-sidebar-start-closed"));
menuButton.hidden = false;

mobileLayout.addEventListener("change", function (event) {
  setSidebar(!event.matches);
});

menuButton.addEventListener("click", function () {
  setSidebar(sidebar.classList.contains("closed"));
});
