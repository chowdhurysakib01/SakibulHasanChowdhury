(() => {
  const D = window.PORTFOLIO;
  if (!D) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = (value = "") => String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const doiUrl = doi => `https://doi.org/${encodeURIComponent(doi)}`;
  const statusClass = status => status.toLowerCase().replace(/\s+/g, "-");

  // Shared header navigation and responsive menu.
  const menuButton = $("#menuToggle");
  const nav = $("#mainNav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    $$("#mainNav a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }
  const currentPage = document.body.dataset.page || "home";
  $$("[data-nav]").forEach(a => {
    if (a.dataset.nav === currentPage) a.classList.add("active");
  });
  $$(".year-now").forEach(el => el.textContent = new Date().getFullYear());

  // Home: populate the independently scrollable News & Highlights feed.
  const newsList = $("#newsList");
  if (newsList) {
    const renderNews = filter => {
      const rows = D.news.filter(item => filter === "all" || item.type.toLowerCase() === filter);
      newsList.innerHTML = rows.map(item => `
        <article class="news-item">
          <div class="news-date">${esc(item.date)}</div>
          <span class="news-tag ${esc(item.tone)}">${esc(item.type)}</span>
          <p>${esc(item.text)}</p>
          ${item.link ? `<a class="news-link" href="${esc(item.link)}" target="_blank" rel="noopener">Read more ↗</a>` : ""}
        </article>`).join("") || `<p class="empty-state">No highlights in this category yet.</p>`;
    };
    renderNews("all");
    $$("#newsFilters button").forEach(button => button.addEventListener("click", () => {
      $$("#newsFilters button").forEach(b => b.classList.toggle("selected", b === button));
      renderNews(button.dataset.newsFilter);
    }));
  }

  // Research page: filterable topic cards, with expandable topic details.
  const researchGrid = $("#researchGrid");
  if (researchGrid) {
    const renderResearch = filter => {
      const rows = D.research.filter(item => filter === "all" || item.category === filter);
      researchGrid.innerHTML = rows.map(item => `
        <article class="area-card ${esc(item.color)}">
          <div class="card-topline"><span class="mini-dot"></span><span>${esc(item.category)}</span></div>
          <h2>${esc(item.title)}</h2>
          <p class="card-subtitle">${esc(item.subtitle)}</p>
          <p>${esc(item.description)}</p>
          <button class="text-action" type="button" data-expand="${esc(item.id)}" aria-expanded="false">Explore area <span>↗</span></button>
          <div class="area-details" id="details-${esc(item.id)}" hidden>
            <h3>Research topics</h3><ul>${item.topics.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
            <h3>Related work</h3><ul>${item.projects.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
          </div>
        </article>`).join("");
      $$("[data-expand]", researchGrid).forEach(button => button.addEventListener("click", () => {
        const panel = $(`#details-${button.dataset.expand}`, researchGrid);
        const opening = panel.hidden;
        panel.hidden = !opening;
        button.setAttribute("aria-expanded", String(opening));
        button.innerHTML = opening ? 'Close details <span>↑</span>' : 'Explore area <span>↗</span>';
      }));
    };
    renderResearch("all");
    $$("#researchFilters button").forEach(button => button.addEventListener("click", () => {
      $$("#researchFilters button").forEach(b => b.classList.toggle("selected", b === button));
      renderResearch(button.dataset.researchFilter);
    }));
  }

  // Publications page: category/status filter, search, year selector and live result count.
  const publicationList = $("#publicationList");
  if (publicationList) {
    let activeStatus = "All";
    const search = $("#publicationSearch");
    const year = $("#publicationYear");
    const count = $("#publicationCount");
    const renderPublications = () => {
      const query = (search?.value || "").trim().toLowerCase();
      const selectedYear = year?.value || "All";
      const rows = D.publications.filter(item => {
        const statusOK = activeStatus === "All" || item.status === activeStatus;
        const yearOK = selectedYear === "All" || String(item.year) === selectedYear;
        const haystack = `${item.title} ${item.authors} ${item.venue} ${item.status}`.toLowerCase();
        return statusOK && yearOK && haystack.includes(query);
      });
      count.textContent = `${rows.length} ${rows.length === 1 ? "work" : "works"} found`;
      publicationList.innerHTML = rows.map(item => `
        <article class="work-card">
          <div class="work-year">${esc(item.year)}</div>
          <div class="work-content">
            <div class="work-meta"><span class="status-pill ${statusClass(item.status)}">${esc(item.status)}</span><span>${esc(item.type)}</span></div>
            <h2>${esc(item.title)}</h2>
            <p class="authors">${esc(item.authors)}</p>
            <p class="venue">${esc(item.venue)}</p>
            ${item.doi ? `<a class="doi-button" href="${doiUrl(item.doi)}" target="_blank" rel="noopener">↗ DOI</a>` : ""}
          </div>
        </article>`).join("") || `<div class="empty-state large">No matching publications. Try another filter or search term.</div>`;
    };
    $$("#publicationFilters button").forEach(button => button.addEventListener("click", () => {
      activeStatus = button.dataset.status;
      $$("#publicationFilters button").forEach(b => b.classList.toggle("selected", b === button));
      renderPublications();
    }));
    search?.addEventListener("input", renderPublications);
    year?.addEventListener("change", renderPublications);
    renderPublications();
  }

  // Lab page: tabs switch between collaborations, projects and published datasets.
  const labContent = $("#labContent");
  if (labContent) {
    const renderLab = tab => {
      if (tab === "collaborations") {
        const rows = [
          { title: "Daffodil International University", role: "Undergraduate Researcher", place: "Dhaka, Bangladesh", detail: "Research on computer vision for agriculture and healthcare. Supervisor: Md Shohel Arman." },
          { title: "Iskenderun Technical University", role: "Research Collaborator", place: "Hatay, Türkiye", detail: "Medical imaging and deep learning research with Prof. Dr. Yakup Kutlu." }
        ];
        labContent.innerHTML = `<div class="collab-grid">${rows.map(r => `<article class="collab-card"><span class="card-kicker">RESEARCH COLLABORATION</span><h2>${esc(r.title)}</h2><h3>${esc(r.role)}</h3><p class="muted-text">${esc(r.place)}</p><p>${esc(r.detail)}</p></article>`).join("")}</div><p class="section-note">This section lists the research affiliations and collaborations stated in the supplied CV. No additional lab members are implied.</p>`;
      } else if (tab === "projects") {
        labContent.innerHTML = `<div class="project-grid">${D.projects.map(p => `<article class="project-card"><span class="card-kicker">${esc(p.type)}</span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p></article>`).join("")}</div>`;
      } else {
        labContent.innerHTML = `<div class="dataset-grid">${D.datasets.map(ds => `<article class="dataset-card"><span class="card-kicker">${esc(ds.host)}</span><h2>${esc(ds.title)}</h2><p>${esc(ds.description)}</p><a class="doi-button" href="${doiUrl(ds.doi)}" target="_blank" rel="noopener">↗ Dataset DOI</a></article>`).join("")}</div>`;
      }
    };
    $$("#labTabs button").forEach(button => button.addEventListener("click", () => {
      $$("#labTabs button").forEach(b => b.classList.toggle("selected", b === button));
      renderLab(button.dataset.labTab);
    }));
    renderLab("collaborations");
  }

  // Contact page: render all academic profiles from the same data source.
  const profileLinks = $("#profileLinks");
  if (profileLinks) {
    profileLinks.innerHTML = D.links.map(link => `
      <a class="profile-link" href="${esc(link.url)}" target="_blank" rel="noopener">
        <span class="profile-icon">${esc(link.icon)}</span><span>${esc(link.label)}</span><b>↗</b>
      </a>`).join("");
  }
  const copyEmail = $("#copyEmail");
  if (copyEmail) {
    copyEmail.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(D.profile.email);
        copyEmail.textContent = "Email copied ✓";
      } catch {
        window.location.href = `mailto:${D.profile.email}`;
      }
    });
  }
})();