class SpecialNavbar extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
			<nav class="navbar">
				<div class="navlogo">
					<a href="index.html">
						<img src="images/logo.png" height="60" alt="Energy Drinks Tier List" title="Energy Drinks Tier List">
					</a>
				</div>
				<ul class="nav-links">
					<li><a href="index.html">Home</a></li>
					<li><a href="table.html">Tier List</a></li>
					<li><a href="list.html">Featured</a></li>
					<li><a href="form.html">Feedback</a></li>
				</ul>
			</nav>
		`;
    }
}

class SpecialFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="flexdisp">
				<div class="flexcol">
					<img src="images/logo.png" width="200">
				</div>
				<div class="flexcol">
					<h3> Energy Drinks Tier List </h3>
						<p>
							Your source of information on the best energy drinks.<br><br>
							<i>
								Anakin Carroll <br>
								ICTWEB431
							</i>
						</p>
				</div>
				<div class="flexcol">
					<h3>Links</h3>
					<p>
						<a href="index.html">Home</a><br>
						<a href="table.html">Tier List</a><br>
						<a href="list.html">Featured</a><br>
						<a href="form.html">Feedback</a><br>
						<a href="principles.html">Principles</a><br>
						<a href="sitemap.html">Site Map</a>
					</p>
				</div>		
			</footer>
        `;
    }
}

customElements.define('special-navbar', SpecialNavbar);
customElements.define('special-footer', SpecialFooter);