 
// script for active-nav-links  

  // Get current URL path (e.g., "/home.html")
  const currentPage = window.location.pathname.split("/").pop();

  // Get all nav links
  const navLinks = document.querySelectorAll(".header-menu ul li a");
  console.log(navLinks)


  navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");
   console.log(linkPage)

    if (linkPage === currentPage || (currentPage === "" && linkPage === "#")) {
      link.classList.add("active");
    }
  });

 
  const toggleBtn = document.querySelector(".menu-toggle");
  const menuWrapper = document.querySelector(".menu-wrapper");

  // Open/close menu on toggle button
  toggleBtn.addEventListener("click", function (e) {
    e.stopPropagation(); // Prevent click from bubbling to body
    menuWrapper.classList.toggle("open");
  });

  // Prevent clicks inside menu from closing it
  menuWrapper.addEventListener("click", function (e) {
    e.stopPropagation();
  });

  // Close menu if clicked anywhere else on the screen
  document.body.addEventListener("click", function () {
    if (menuWrapper.classList.contains("open")) {
      menuWrapper.classList.remove("open");
    }
  });




  // --------------------
  // script for cursor-animation
 const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
});

// function animateCursor() {
 
//   outlineX += (mouseX - outlineX) / 4;
//   outlineY += (mouseY - outlineY) / 4;

//   cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px) translate(-50%, -50%)`;

//   requestAnimationFrame(animateCursor);
// }


// animateCursor();
  






 

