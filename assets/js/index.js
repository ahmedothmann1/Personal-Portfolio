// ^ Write your JavaScript code here
const heroSection = document.getElementById("hero-section");
const aboutSection = document.getElementById("about");
const skillsSection = document.getElementById("skills-section");
const portfolioSection = document.getElementById("portfolio");
const experienceSection = document.getElementById("experience");
const testimonialsSection = document.getElementById("testimonials");
const contactSection = document.getElementById("contact");
//----------------------------------------------------
const rocket = document.getElementById("scroll-to-top");
//============================================================
const heroSectionPosition = heroSection.offsetTop - 85;
const aboutSectionPosition = aboutSection.offsetTop - 85;
const skillsSectionPosition = skillsSection.offsetTop - 85;
const portfolioSectionPosition = portfolioSection.offsetTop - 85;
const experienceSectionPosition = experienceSection.offsetTop - 85;
const testimonialsSectionPosition = testimonialsSection.offsetTop - 85;
const contactSectionPosition = contactSection.offsetTop - 85;
//------------------------------------------------------------
const darkModeToggle = document.getElementById("theme-toggle-button");
const btnParents = document.getElementById("portfolio-filters");
const allCards = document.querySelectorAll(".items");
const allBtns = document.querySelectorAll(".portfolio-filter");
const prevCarousel = document.getElementById("prev-testimonial");
const nextCarousel = document.getElementById("next-testimonial");
const myStyle = document.getElementById("testimonials-carousel");
const allIndicators = document.querySelectorAll(".carousel-indicator");
const gearBtn = document.getElementById("settings-toggle");
const sideBar = document.getElementById("settings-sidebar");
const closeBtn = document.getElementById("close-settings");
const fontsBtn = document.querySelectorAll(".font-option");
var regBtn = document.getElementById("regular-font");
const themeColor = document.querySelectorAll(".theme-color");
const firstColorTheme = document.getElementById("firstColor");

function fontsLocalStorage() {
  const savedFont = localStorage.getItem("font");

  if (savedFont != null) {
    document.body.classList.remove(
      "font-alexandria",
      "font-cairo",
      "font-tajawal",
    );
    document.body.classList.add("font-" + savedFont);
    document
      .querySelector(`[data-font="${savedFont}"]`)
      .classList.add("active", "border-primary");
  } else {
    document
      .querySelector(`[data-font="tajawal"]`)
      .classList.add("active", "border-primary");
  }
}

function colorThemeLocalStorage() {
  const savedPrimary = localStorage.getItem("primaryColor");
  const savedSecondary = localStorage.getItem("secondaryColor");

  if (savedPrimary && savedSecondary) {
    document.documentElement.style.setProperty("--color-primary", savedPrimary);
    document.documentElement.style.setProperty(
      "--color-secondary",
      savedSecondary,
    );

    document
      .querySelector(`[data-primary="${savedPrimary}"]`)
      ?.classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );
  } else {
    firstColorTheme.classList.add(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900",
    );
  }
}

function navAndTabs() {
  btnParents.addEventListener("click", function (e) {
    if (e.target == e.currentTarget) {
      return;
    }
    var btnCategory = e.target.dataset.filter; //~ get the attribute value of the clicked button (e.g. web, app, design , ecommerce , or all)

    for (let i = 0; i < allCards.length; i++) {
      var cardCategory = allCards[i].dataset.category; //~ get the attribute value of the cards (e.g. web, app, design , ecommerce , without all)
      allCards[i].classList.add("dNone");

      gsap.from(allCards[i], {
        opacity: 0,
        scale: 0.85,
        // rotateX: 15,
        // transformOrigin: "top center",
        duration: 0.3,
        // delay: i * 0.1,
        ease: "expo.out",
      });

      if (btnCategory === "all" || cardCategory === btnCategory) {
        allCards[i].classList.remove("dNone");
      }
    }

    for (let i = 0; i < allBtns.length; i++) {
      if (allBtns[i] === e.target) {
        allBtns[i].classList.add(
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
        );
      } else {
        allBtns[i].classList.remove(
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
        );
      }
    }
  });
}

function modeToggle() {
  const root = document.documentElement;

  darkModeToggle.addEventListener("click", function () {
    root.classList.toggle("dark");

    if (root.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });

  const savedMode = localStorage.getItem("theme");

  if (savedMode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

function navScrolling() {
  window.addEventListener("scroll", function () {
    if (scrollY >= aboutSectionPosition) {
      document.getElementById("nav-two").classList.add("active");
      document.getElementById("nav-one").classList.remove("active");
    } else {
      document.getElementById("nav-two").classList.remove("active");
      document.getElementById("nav-one").classList.add("active");
    }

    if (scrollY >= skillsSectionPosition) {
      document.getElementById("nav-three").classList.add("active");
      document.getElementById("nav-two").classList.remove("active");
    } else {
      document.getElementById("nav-three").classList.remove("active");
    }

    if (scrollY >= portfolioSectionPosition) {
      document.getElementById("nav-four").classList.add("active");
      document.getElementById("nav-three").classList.remove("active");
    } else {
      document.getElementById("nav-four").classList.remove("active");
    }
    if (scrollY >= experienceSectionPosition) {
      document.getElementById("nav-five").classList.add("active");
      document.getElementById("nav-four").classList.remove("active");
    } else {
      document.getElementById("nav-five").classList.remove("active");
    }
    if (scrollY >= testimonialsSectionPosition) {
      document.getElementById("nav-six").classList.add("active");
      document.getElementById("nav-five").classList.remove("active");
    } else {
      document.getElementById("nav-six").classList.remove("active");
    }
  });

  // const sections = [
  //   { position: aboutSectionPosition, nav: "nav-two" },
  //   { position: skillsSectionPosition, nav: "nav-three" },
  //   { position: portfolioSectionPosition, nav: "nav-four" },
  //   { position: experienceSectionPosition, nav: "nav-five" },
  //   { position: testimonialsSectionPosition, nav: "nav-six" },
  // ];

  // window.addEventListener("scroll", function () {
  //   sections.forEach(function (section) {
  //     if (scrollY >= section.position) {
  //       document.querySelector(".active")?.classList.remove("active");

  //       document.getElementById(section.nav).classList.add("active");
  //     }
  //   });

  //   if (scrollY < aboutSectionPosition) {
  //     document.querySelector(".active")?.classList.remove("active");

  //     document.getElementById("nav-one").classList.add("active");
  //   }
  // });
}

function rocketIcon() {
  if (heroSectionPosition) {
    rocket.classList.remove("opacity-100", "visible");
    rocket.classList.add("opacity-0", "invisible");
  }
  window.addEventListener("scroll", function () {
    if (scrollY >= heroSectionPosition && scrollY < aboutSectionPosition) {
      rocket.classList.remove("opacity-100", "visible");
      rocket.classList.add("opacity-0", "invisible");
    } else {
      rocket.classList.add("opacity-100", "visible");
      rocket.classList.remove("opacity-0", "invisible");
    }
  });

  rocket.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

function myCarousel() {
  var index = -1;
  var classes = ["move", "move2", "move3", "move4"];

  // Next
  nextCarousel.onclick = function () {
    index = (index + 1) % classes.length;

    for (var c = 0; c < classes.length; c++) {
      myStyle.classList.remove(classes[c]);
    }
    myStyle.classList.add(classes[index]);

    for (var j = 0; j < allIndicators.length; j++) {
      allIndicators[j].classList.remove("active", "bg-accent", "scale-125");
    }
    allIndicators[index].classList.add("active", "bg-accent", "scale-125");
  };

  // Prev
  prevCarousel.onclick = function () {
    index = (index - 1 + classes.length) % classes.length;

    for (var c = 0; c < classes.length; c++) {
      myStyle.classList.remove(classes[c]);
    }
    myStyle.classList.add(classes[index]);

    for (var j = 0; j < allIndicators.length; j++) {
      allIndicators[j].classList.remove("active", "bg-accent", "scale-125");
    }
    allIndicators[index].classList.add("active", "bg-accent", "scale-125");
  };

  // Indicators
  for (var i = 0; i < allIndicators.length; i++) {
    allIndicators[i].onclick = function () {
      index = parseInt(this.getAttribute("data-index"), 10);

      for (var c = 0; c < classes.length; c++) {
        myStyle.classList.remove(classes[c]);
      }
      myStyle.classList.add(classes[index]);

      for (var j = 0; j < allIndicators.length; j++) {
        allIndicators[j].classList.remove("active", "bg-accent", "scale-125");
      }
      allIndicators[index].classList.add("active", "bg-accent", "scale-125");
    };
  }
}

function rightSideBar() {
  gearBtn.addEventListener("click", function () {
    gearBtn.classList.add("sidebar");
    sideBar.classList.remove("translate-x-full");
  });
  closeBtn.addEventListener("click", function () {
    gearBtn.classList.remove("sidebar");
    sideBar.classList.add("translate-x-full");
  });
}

function fontsSideBar() {
  for (let i = 0; i < fontsBtn.length; i++) {
    fontsBtn[i].addEventListener("click", function (e) {
      var fonts = e.currentTarget.dataset.font;

      for (let i = 0; i < fontsBtn.length; i++) {
        fontsBtn[i].classList.remove("active", "border-primary");
      }

      document.body.classList.remove(
        "font-alexandria",
        "font-cairo",
        "font-tajawal",
      );
      document.body.classList.add("font-" + fonts);
      e.currentTarget.classList.add("border-primary", "active");
      localStorage.setItem("font", fonts);
    });
  }
}

function colorThemeSidebar() {
  for (let i = 0; i < themeColor.length; i++) {
    themeColor[i].addEventListener("click", function (e) {
      for (let i = 0; i < themeColor.length; i++) {
        themeColor[i].classList.remove(
          "ring-2",
          "ring-primary",
          "ring-offset-2",
          "ring-offset-white",
          "dark:ring-offset-slate-900",
        );
      }

      e.target.classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );
      var myArray = [
        "#6366f1",
        "#ec4899",
        "#10b981",
        "#3b82f6",
        "#ef4444",
        "#f59e0b",
      ];
      var hashColorPrimary = e.target.dataset.primary;
      var hashColorSecondary = e.target.dataset.secondary;

      for (let i = 0; i < myArray.length; i++) {
        if (hashColorPrimary === myArray[i]) {
          document.documentElement.style.setProperty(
            "--color-primary",
            hashColorPrimary,
          );
          document.documentElement.style.setProperty(
            "--color-secondary",
            hashColorSecondary,
          );
        }
      }
      localStorage.setItem("primaryColor", hashColorPrimary);
      localStorage.setItem("secondaryColor", hashColorSecondary);
    });
  }
}

function resetMode() {
  document
    .getElementById("reset-settings")
    .addEventListener("click", function () {
      gearBtn.classList.remove("sidebar");
      sideBar.classList.add("translate-x-full");
      document.documentElement.removeAttribute("style");
      for (let i = 0; i < fontsBtn.length; i++) {
        fontsBtn[i].classList.remove("active", "border-primary");
      }
      regBtn.classList.add("border-primary", "active");
      for (let i = 0; i < themeColor.length; i++) {
        themeColor[i].classList.remove(
          "ring-2",
          "ring-primary",
          "ring-offset-2",
          "ring-offset-white",
          "dark:ring-offset-slate-900",
        );
      }
      firstColorTheme.classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );

      document.body.classList.remove(
        "font-alexandria",
        "font-cairo",
        "font-tajawal",
      );
      localStorage.removeItem("font");
      localStorage.removeItem("primaryColor");
      localStorage.removeItem("secondaryColor");
    });
}

(function () {
  modeToggle();
  navScrolling();
  navAndTabs();
  rocketIcon();
  myCarousel();
  rightSideBar();
  fontsSideBar();
  colorThemeSidebar();
  resetMode();
  fontsLocalStorage();
  colorThemeLocalStorage();
})();
