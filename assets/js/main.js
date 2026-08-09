/**
* Template Name: iPortfolio
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }
  headerToggleBtn.addEventListener('click', headerToggle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);




  /**
 * Formspree Contact Form
 */
const contactForm = document.querySelector('.php-email-form');

if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const loading = contactForm.querySelector('.loading');
    const errorMessage = contactForm.querySelector('.error-message');
    const sentMessage = contactForm.querySelector('.sent-message');

    loading.style.display = 'block';
    errorMessage.style.display = 'none';
    sentMessage.style.display = 'none';

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        loading.style.display = 'none';
        sentMessage.style.display = 'block';
        contactForm.reset();
      } else {
        loading.style.display = 'none';
        errorMessage.textContent = 'Message could not be sent.';
        errorMessage.style.display = 'block';
      }

    } catch (error) {
      loading.style.display = 'none';
      errorMessage.textContent = 'Message send nahi ho saka. Please try again.';
      errorMessage.style.display = 'block';
    }
  });
}

})();
/* =========================
   PORTFOLIO CHATBOT
========================= */

window.toggleChatbot = function () {

    const chatbot = document.getElementById("chatbot");

    if (!chatbot) return;

    if (chatbot.style.display === "block") {
        chatbot.style.display = "none";
    } else {
        chatbot.style.display = "block";
    }
};


window.askQuestion = function (question) {

    const messages = document.getElementById("chat-messages");

    if (!messages) return;

    let userText = "";
    let botAnswer = "";


    if (question === "education") {

        userText = "What is Reyan's education?";

        botAnswer =
        "Reyan Ur Rehman is a BS Artificial Intelligence student at The University of Lahore.";

    }


    else if (question === "skills") {

        userText = "What are Reyan's skills?";

        botAnswer =
        "Reyan's skills include Python, Artificial Intelligence, Machine Learning, Deep Learning, Data Science, and Web Development.";

    }


    else if (question === "projects") {

        userText = "What projects has Reyan worked on?";

        botAnswer =
        "Reyan has worked on AI, Machine Learning, Python, and software development projects.";

    }


    else if (question === "resume") {

        userText = "Where can I find Reyan's resume?";

        botAnswer =
        "You can find Reyan's resume in the Resume section of this portfolio.";

    }


    else if (question === "contact") {

        userText = "How can I contact Reyan?";

        botAnswer =
        "You can contact Reyan through the Contact section and professional profiles available on this portfolio.";

    }


    messages.innerHTML += `
        <div class="user-message">
            ${userText}
        </div>
    `;


    setTimeout(function () {

        messages.innerHTML += `
            <div class="bot-message">
                ${botAnswer}
            </div>
        `;

        messages.scrollTop = messages.scrollHeight;

    }, 500);

};
window.sendChatMessage = function () {

    const input = document.getElementById("chatbot-input");
    const messages = document.getElementById("chat-messages");

    const question = input.value.trim();

    if (question === "") return;

    const q = question.toLowerCase();

    let answer = "";


    // Education
    if (
        q.includes("education") ||
        q.includes("study") ||
        q.includes("degree") ||
        q.includes("university") ||
        q.includes("qualification")
    ) {

        answer =
        "Reyan Ur Rehman is pursuing a BS Artificial Intelligence degree at The University of Lahore.";

    }


    // Skills
    else if (
        q.includes("skill") ||
        q.includes("skills") ||
        q.includes("programming") ||
        q.includes("language") ||
        q.includes("technology")
    ) {

        answer =
        "Reyan's skills include Python, Machine Learning, Deep Learning, Artificial Intelligence, Data Science, C++, Pandas, and Data Analysis.";

    }


    // Projects
    else if (
        q.includes("project") ||
        q.includes("projects") ||
        q.includes("work")
    ) {

        answer =
        "Reyan has worked on several projects related to Artificial Intelligence, Machine Learning, Python, and Robotics.";

    }


    // Resume
    else if (
        q.includes("resume") ||
        q.includes("cv") ||
        q.includes("experience")
    ) {

        answer =
        "You can explore Reyan's Resume section to learn about his education, experience, skills, and professional background.";

    }

           
          




    // Contact
    else if (
        q.includes("contact") ||
        q.includes("email") ||
        q.includes("linkedin") ||
        q.includes("github")
    ) {

        answer =
        "You can contact Reyan through the Contact section. His LinkedIn and GitHub profiles are also available on the portfolio.";

    }
           /* 8. WHAT IS HIS EXPERIENCE? */

     else if (
        q.includes("experience") ||
        q.includes("internship") ||
        q.includes("internships")
    ) {

        answer =
        "Reyan has gained practical experience through internships and projects related to Machine Learning, Artificial Intelligence, Python, and technology.";


    /* 9. WHAT ARE HIS CAREER GOALS? */

    } else if (
        q.includes("career goal") ||
        q.includes("career goals") ||
        q.includes("future") ||
        q.includes("goal") ||
        q.includes("ambition")
    ) {

        answer =
        "Reyan's career goal is to continue growing in Artificial Intelligence, Machine Learning, and Deep Learning, while building practical and innovative AI solutions.";


    /* 10. HOW TO CONTACT HIM? */

    } else if (
        q.includes("contact") ||
        q.includes("email") ||
        q.includes("how to contact") ||
        q.includes("how can i contact")
    ) {

        answer =
        "You can contact Reyan through the Contact section of this portfolio. His LinkedIn and GitHub profiles are also available on the portfolio.";


    /* 11. GITHUB */

    } else if (
        q.includes("github") ||
        q.includes("git hub")
    ) {

        answer =
        "You can visit Reyan's GitHub profile through the GitHub link available on his portfolio.";


    /* 12. LINKEDIN */

    } else if (
        q.includes("linkedin") ||
        q.includes("linked in")
    ) {

        answer =
        "You can visit Reyan's LinkedIn profile through the LinkedIn link available on his portfolio.";


    /* 13. HI */

    } else if (
        q === "hi" ||
        q === "hello" ||
        q === "hey" ||
        q.includes("hi there") ||
        q.includes("hello there")
    ) {

        answer =
        "Hi! 👋 I'm Reyan's Portfolio Assistant. You can ask me about Reyan's education, skills, projects, experience, career goals, or contact information.";


    /* 14. HOW CAN I TALK WITH REYAN? */

    } else if (
        q.includes("talk with reyan") ||
        q.includes("talk to reyan") ||
        q.includes("speak with reyan") ||
        q.includes("speak to reyan") ||
        q.includes("how can i talk with reyan")
    ) {

        answer =
        "You can talk to Reyan directly through the Contact section of this portfolio or connect with him through his LinkedIn profile.";

    }

    // About
    else if (
        q.includes("who is reyan") ||
        q.includes("about reyan") ||
        q.includes("who are you")
    ) {

        answer =
        "Reyan Ur Rehman is a BS Artificial Intelligence student interested in Artificial Intelligence, Machine Learning, Deep Learning, Python, and Data Science.";

    }
        
        

    else if (
    q.includes("career") ||
    q.includes("goal") ||
    q.includes("future")
) {

    answer =
    "Reyan aims to continue developing his expertise in Artificial Intelligence, Machine Learning, and Deep Learning while working on practical and innovative AI solutions.";

}





else if (q.includes("github")) {

    answer =
    "You can find Reyan's GitHub profile through the GitHub link available on his portfolio.";
}


    // Unknown question
    else {

        answer =
        "Sorry, I can only answer questions related to Reyan's education, skills, projects, resume, experience, and contact information.";

    }


    // Show user question
    messages.innerHTML += `
        <div class="user-message">
            ${question}
        </div>
    `;


    // Clear input
    input.value = "";


    // Show answer
    setTimeout(function () {

        messages.innerHTML += `
            <div class="bot-message">
                ${answer}
            </div>
        `;

        messages.scrollTop = messages.scrollHeight;

    }, 500);

};

