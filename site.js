// Shared header, navigation, and footer. Edit the links here once and every page updates.
(function () {
  const root = document.currentScript.dataset.root || ".";
  const page = document.body.dataset.page;
  const links = [
    ["home", "Home", root + "/index.html"],
    ["about", "About", root + "/pages/about.html"],
    ["events", "Events", root + "/pages/events.html"],
    ["news", "News", root + "/pages/news.html"],
    ["resources", "Resources", root + "/pages/resources.html"],
  ];
  document.getElementById("site-header").innerHTML = `
    <header class="page_header">
      <a class="logo_circle" href="${root}/index.html" aria-label="SVA at NC State home">
        <img id="logo" src="${root}/assets/images/sva_logo.png" alt="" onerror="this.remove()">
      </a>
      <h1>Student Veteran's Alliance at NC State</h1>
      <nav class="page_header_bar" aria-label="Main">
        ${links
          .map(
            ([id, label, href]) =>
              `<a href="${href}"${id === page ? ' aria-current="page"' : ""}>${label}</a>`,
          )
          .join("")}
      </nav>
    </header>`;
  document.getElementById("site-footer").innerHTML = `
    <footer>
      <p style="margin:0">&copy; 2026 Student Veterans Alliance of North Carolina State University. All rights reserved.</p>
      <div id="footer_links"><!-- TODO: footer links -->
        ${links.map(([, label, href]) => `<a href="${href}">${label}</a>`).join("")}
      </div>
    </footer>`;
})();
