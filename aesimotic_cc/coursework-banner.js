// Adds a slim "back to portfolio" bar to the top of each coursework site.
// It lives in a shadow root so it cannot affect, or be affected by, the page's own styles.

class PortfolioBanner extends HTMLElement {
  connectedCallback() {
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `
      <style>
        :host { display: block; }
        nav {
          display: flex;
          flex-wrap: wrap;
          gap: 4px 24px;
          align-items: center;
          justify-content: space-between;
          padding: 10px 20px;
          font: 600 15px/1.4 system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
          color: #c4c4c8;
          text-align: left;
          background: #19191b;
          border-bottom: 3px solid #ff751f;
        }
        a { color: #7fd3ff; text-decoration: none; }
        a:hover { text-decoration: underline; }
        a:focus-visible { outline: 3px solid #ffb27d; outline-offset: 3px; border-radius: 4px; }
        span { font-weight: 400; }
      </style>
      <nav aria-label="Portfolio">
        <a href="../">&larr; Back to Anakin Carroll's portfolio</a>
        <span>Coursework project from my Certificate III in Information Technology</span>
      </nav>`;
  }
}

customElements.define("portfolio-banner", PortfolioBanner);
document.body.prepend(document.createElement("portfolio-banner"));
