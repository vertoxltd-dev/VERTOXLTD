const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 80);
}, { passive:true });

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold:0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const heroSlides = [...document.querySelectorAll(".hero-slide")];
const heroInner = document.querySelector(".hero-inner");
const heroKicker = document.querySelector(".hero-kicker");
const heroHeadline = document.querySelector(".hero-headline");
const heroDescription = document.querySelector(".hero-description");
const heroDots = document.querySelector(".hero-dots");
const heroContent = [
  ["Construction & site preparation", "Building Strong Foundations.<br><em>Creating Better Futures.</em>", "Professional construction and site preparation for residential building projects."],
  ["Planning & coordination", "From First Plans.<br><em>To Finished Work.</em>", "A structured approach to planning, responsibilities and each stage of a construction project."],
  ["Registered domestic construction", "Building with Purpose.<br><em>Working with Care.</em>", "Domestic building construction and site preparation recorded under Companies House SIC codes 41202 and 43120."]
];
let heroIndex = 0;

if (heroSlides.length > 0) {
heroSlides.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Go to hero slide ${index + 1}`);
  dot.addEventListener("click", () => showHeroSlide(index));
  heroDots.appendChild(dot);
});

function showHeroSlide(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroInner.classList.add("changing");
  heroSlides.forEach((slide, slideIndex) => slide.classList.toggle("active", slideIndex === heroIndex));
  [...heroDots.children].forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === heroIndex));
  window.setTimeout(() => {
    heroKicker.textContent = heroContent[heroIndex][0];
    heroHeadline.innerHTML = heroContent[heroIndex][1];
    heroDescription.textContent = heroContent[heroIndex][2];
    heroInner.classList.remove("changing");
  }, 280);
}

document.querySelector("[data-hero-prev]").addEventListener("click", () => showHeroSlide(heroIndex - 1));
document.querySelector("[data-hero-next]").addEventListener("click", () => showHeroSlide(heroIndex + 1));
showHeroSlide(0);
}

if (document.querySelector(".project-slide")) {
const gallerySlides = [...document.querySelectorAll(".project-slide")];
const galleryPageSize = 3;
const galleryPageCount = Math.ceil(gallerySlides.length / galleryPageSize);
const galleryPageButtons = document.querySelector(".gallery-page-buttons");
const galleryPageStatus = document.querySelector(".gallery-page-status");
const galleryPrev = document.querySelector("[data-gallery-prev]");
const galleryNext = document.querySelector("[data-gallery-next]");
let galleryPage = 0;

for (let page = 0; page < galleryPageCount; page += 1) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = String(page + 1);
  button.setAttribute("aria-label", `Show gallery page ${page + 1}`);
  button.addEventListener("click", () => showGalleryPage(page));
  galleryPageButtons.appendChild(button);
}

function showGalleryPage(page) {
  galleryPage = Math.max(0, Math.min(page, galleryPageCount - 1));
  gallerySlides.forEach((slide, index) => {
    slide.hidden = Math.floor(index / galleryPageSize) !== galleryPage;
  });
  [...galleryPageButtons.children].forEach((button, index) => {
    if (index === galleryPage) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  galleryPageStatus.textContent = `Page ${galleryPage + 1} of ${galleryPageCount}`;
  galleryPrev.disabled = galleryPage === 0;
  galleryNext.disabled = galleryPage === galleryPageCount - 1;
}

galleryPrev.addEventListener("click", () => showGalleryPage(galleryPage - 1));
galleryNext.addEventListener("click", () => showGalleryPage(galleryPage + 1));
showGalleryPage(0);
}

const form = document.querySelector("#enquiry-form");
if (form) {
  const formStatus = form.querySelector(".form-status");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    formStatus.textContent = "Thank you. Please email Vertoxltd@gmail.com or call 07770 636634 to submit or confirm this enquiry.";
    form.reset();
  });
}

const policyDialog = document.querySelector("#policy-dialog");
const policyTitle = document.querySelector("#policy-title");
const policyContent = document.querySelector("#policy-content");
const policies = {
  privacy: {
    title:"Privacy Policy",
    content:"<p>VERTOX LTD will provide a published privacy policy before this website begins collecting or transmitting personal information. Enquiries are not currently sent or stored by this static website.</p>"
  },
  terms: {
    title:"Terms and Conditions",
    content:"<p>Website content describes the company’s registered construction activities and does not constitute a quote, contract or confirmation of specific service availability. Final terms are provided separately for each confirmed project.</p>"
  }
};

document.querySelectorAll("[data-policy]").forEach(button => {
  button.addEventListener("click", () => {
    const policy = policies[button.dataset.policy];
    policyTitle.textContent = policy.title;
    policyContent.innerHTML = policy.content;
    policyDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => policyDialog.close());
policyDialog.addEventListener("click", event => {
  if (event.target === policyDialog) policyDialog.close();
});
