function loadPage(page, isPaid = false) {

  const frame = document.getElementById("pageFrame");
  if (!frame) return;

  if (isPaid && page.endsWith(".pdf")) {
    frame.src = "pdf_viewer.html?file=" + page;
  } else {
    frame.src = page;
  }

  document.querySelectorAll(".submenu").forEach(menu => {
    menu.classList.remove("active");
  });

  const nav = document.querySelector("nav");
  if (nav) nav.classList.remove("active");
}


// MOBILE MENU
function toggleMobileMenu() {
  const nav = document.querySelector("nav");
  if (!nav) return;

  nav.classList.toggle("active");

  document.querySelectorAll(".submenu").forEach(menu => {
    menu.classList.remove("active");
  });
}


// SUBMENU
function toggleMenu(event, id) {

  if (window.innerWidth > 1024) return;

  event.preventDefault();

  const currentMenu = document.getElementById(id);
  if (!currentMenu) return;

  const parentUL = currentMenu.parentElement.parentElement;

  const siblings = parentUL.querySelectorAll(":scope > li > .submenu");

  siblings.forEach(menu => {
    if (menu !== currentMenu) {
      menu.classList.remove("active");
    }
  });

  currentMenu.classList.toggle("active");
}


// CLOSE ON CLICK OUTSIDE
document.addEventListener("click", function (e) {

  const nav = document.querySelector("nav");
  const btn = document.querySelector(".menu-toggle");

  if (!nav.contains(e.target) && !btn.contains(e.target)) {
    nav.classList.remove("active");

    document.querySelectorAll(".submenu").forEach(menu => {
      menu.classList.remove("active");
    });
  }
});