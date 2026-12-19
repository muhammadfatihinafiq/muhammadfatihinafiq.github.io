// ============================================================
//  Site configuration — edit this file to update the whole site
// ============================================================

const SITE = {
  name: "Muhammad Fatihin Afiq Bahari",
  // Short line under your name on the home page
  tagline: "PhD student in Pure Mathematics, Universiti Sains Malaysia",

  // Set to "" to hide
  email: "fatihinafiq@student.usm.my",

  // Set to "" to hide a link
  github: "muhammadfatihinafiq",        // just the username
  arxiv: "",                        // e.g. "https://arxiv.org/a/mcgrath_d_1"
  linkedin: "",                     // full URL, or ""
  Orcid: "https://orcid.org/0000-0001-6622-2958",
  ResearchGate: "https://www.researchgate.net/profile/Muhammad-Fatihin-Afiq-Bahari",
  Scopus: "https://www.scopus.com/authid/detail.uri?authorId=58111664000",
  GoogleScholar: "https://scholar.google.com/citations?hl=en&user=UmTuXfQAAAAJ",

  // ------------------------------------------------------------
  //  Toggle sections on/off here. Set a section to false and it
  //  disappears from the navigation on every page, and from the home
  //  page if it lives there. (Nothing is deleted, so you can switch
  //  it back on at any time.)
  // ------------------------------------------------------------
  sections: {
    research: true,   // "Research" section of the home page
    papers:   true,  // papers.html — switch on with your first preprint
    notes:    true,   // "Writing, talks & video" section of the home page
    teaching: true,   // "Teaching" section of the home page
    cv:       true,   // cv.html
    misc:     true,   // misc.html — anything that fits nowhere else
    credits: true,
     reading: true,
  },
};

// Applies your saved light/dark choice before the page draws — leave as is.
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (t) document.documentElement.dataset.theme = t;
  } catch (e) {}
})();

// Tells the browser the page colour, so that phone toolbars and the margins
// beside the notch match the page in light and in dark. Leave as is.
(function () {
  var meta = document.createElement("meta");
  meta.name = "theme-color";
  document.head.appendChild(meta);
  function paint() {
    meta.content = getComputedStyle(document.documentElement)
      .getPropertyValue("--paper").trim();
  }
  paint();
  new MutationObserver(paint).observe(document.documentElement,
    { attributes: true, attributeFilter: ["data-theme"] });
  try {
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paint);
  } catch (e) {}
})();
