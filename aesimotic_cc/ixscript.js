// Small enhancements for the portfolio page. The site works fully without this file.

// Highlight the menu link for the section currently on screen.
const links = new Map(
  [...document.querySelectorAll('.nav-links a[href^="#"]')].map((link) => [
    link.getAttribute("href").slice(1),
    link,
  ]),
);

function setCurrent(currentId) {
  for (const [id, link] of links) {
    if (id === currentId) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

if ("IntersectionObserver" in window && links.size > 0) {
  const ids = [...links.keys()];
  const lastId = ids[ids.length - 1];

  const atPageBottom = () =>
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;

  // A section counts as current while it crosses a line 40% down the screen.
  const observer = new IntersectionObserver(
    (entries) => {
      if (atPageBottom()) return;
      for (const entry of entries) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      }
    },
    { rootMargin: "-40% 0px -60% 0px" },
  );

  for (const id of ids) {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  }

  // The last section is too short to reach that line, so mark it at the bottom of the page.
  window.addEventListener(
    "scroll",
    () => {
      if (atPageBottom()) setCurrent(lastId);
    },
    { passive: true },
  );
}

// Open the collapsed unit list before printing so it appears on paper.
window.addEventListener("beforeprint", () => {
  for (const details of document.querySelectorAll("details")) {
    details.open = true;
  }
});
