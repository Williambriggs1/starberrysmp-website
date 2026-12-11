const state = {
  navigation: null,
  pages: {},
  server: null,
  crops: [],
  foods: [],
  skills: [],
  economy: null,
  cosmetics: []
};

async function loadJSON(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Failed to load ${path}`);
  return response.json();
}

async function loadData() {
  const [navigation, pages, server, crops, foods, skills, economy, cosmetics] = await Promise.all([
    loadJSON("data/navigation.json"),
    loadJSON("data/pages.json"),
    loadJSON("data/server.json"),
    loadJSON("data/crops.json"),
    loadJSON("data/foods.json"),
    loadJSON("data/skills.json"),
    loadJSON("data/economy.json"),
    loadJSON("data/cosmetics.json")
  ]);

  state.navigation = navigation;
  state.pages = pages;
  state.server = server;
  state.crops = crops;
  state.foods = foods;
  state.skills = skills;
  state.economy = economy;
  state.cosmetics = cosmetics;

  renderNav();
  renderPage(currentId());
  setupSearch();
}

function currentId() {
  return location.hash.replace("#", "") || "welcome";
}

function renderNav() {
  const nav = document.getElementById("nav");
  nav.innerHTML = state.navigation.groups.map(group => `
    <div class="nav-group">
      <div class="nav-group-title">✦ ${group.title} ✦</div>
      ${group.pages.map(page => `
        <a class="nav-link" data-page="${page.id}" href="#${page.id}">
          <span class="nav-icon">${page.icon}</span>
          <span>${page.label}</span>
        </a>
      `).join("")}
    </div>
  `).join("");
}

function slugify(text) {
  return text.toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function renderPage(id) {
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === id);
  });

  let page;
  if (id === "welcome") page = buildWelcomePage();
  else if (id === "join") page = buildJoinPage();
  else if (id === "crops") page = buildCropsPage();
  else if (id === "food") page = buildFoodPage();
  else page = state.pages[id];

  const target = document.getElementById("page");
  const toc = document.getElementById("toc");

  if (!page) {
    target.innerHTML = `
      <section class="hero">
        <span class="eyebrow">🍓 StarberrySMP</span>
        <h1>Page not found</h1>
        <p>That path wandered a little too far into the forest.</p>
        <a class="button" href="#welcome">Return home</a>
      </section>`;
    toc.innerHTML = "";
    return;
  }

  target.innerHTML = `
    <div class="breadcrumb">✦ ${page.category} · StarberrySMP</div>
    <section class="hero">
      <span class="eyebrow">${page.eyebrow || page.category}</span>
      <h1>${page.title}</h1>
      <p>${page.intro}</p>
    </section>
    ${page.sections.map(section => {
      const sid = slugify(section.title);
      return `
        <section class="section" id="${sid}">
          <h2><span class="highlight">${section.title}</span></h2>
          ${section.html}
        </section>
      `;
    }).join("")}
  `;

  toc.innerHTML = page.sections.map(section => {
    const sid = slugify(section.title);
    return `<a href="#${sid}">${section.title}</a>`;
  }).join("");

  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function creatorCredit(item) {
  if (!item.creator || !item.creator.name) return "";
  const role = item.creator.role || "Modeler";
  const name = item.creator.url
    ? `<a href="${item.creator.url}" target="_blank" rel="noopener">${item.creator.name}</a>`
    : item.creator.name;

  return `<div class="creator-credit"><span>✦</span><span>${role}: <strong>${name}</strong></span></div>`;
}

function itemMedia(item) {
  if (item.media?.src) {
    return `<div class="entry-media"><img class="entry-image" src="${item.media.src}" alt="${item.name}"></div>`;
  }
  return `<div class="entry-media"><div class="media-fallback">${item.icon || "🍓"}</div></div>`;
}

function buildWelcomePage() {
  const s = state.server;
  const starberry = state.crops.find(crop => crop.id === "starberry");
  const forestLore = "Long ago, a star fell through the canopy and touched the forest floor. Where it landed, the first starberry sprouted, pink and sweet, carrying a little of that starlight. Since then the forest has grown quietly around it. Berries ripen under the leaves, stars still fall on some nights, and the great tree at spawn grows taller with every gift left at its altar. Now the forest is waiting for someone to wander in, plant a garden, and see what else it has been keeping.";

  return {
    category: "THE FOREST",
    eyebrow: "The Starberry Forest",
    title: "🍓 Welcome to the Forest",
    intro: s.tagline,
    sections: [
      {
        title: "The Starberry Tree 🌳",
        html: `<p>At spawn, the Starberry Tree grows when players leave offerings at its altar. As it rises, the whole forest shares in what it unlocks.</p><a class="button" href="/starberry-tree/">Starberry Tree</a><div class="quote-card"><strong>What those gifts become is part of the fun.</strong></div>`
      },
      {
        title: "In the leaves ✨",
        html: `<div class="feature-grid"><div class="feature"><strong>✨ Starfall</strong><span>At night, stars fall around spawn. The forest hides secrets...</span></div><div class="feature"><strong>🍃 Built light</strong><span>${s.about}</span></div><div class="feature"><strong>📖 Guides</strong><span>Crops, cooking, pets, and the rest of what the forest has written down.</span><a class="button" href="/wiki/">Open the guides</a></div></div>`
      },
      {
        title: "From the forest 🍓",
        html: starberry
          ? `<article class="catalog-card">${itemMedia(starberry)}<div class="catalog-details"><p>${forestLore}</p></div></article>`
          : `<div class="quote-card">${forestLore}</div>`
      },
      {
        title: "Find the forest 🌱",
        html: `<ul class="clean-list"><li><strong>Java:</strong> <span class="code-line">${s.java_address}</span></li><li><strong>Bedrock:</strong> <span class="code-line">${s.bedrock_address}</span></li><li><strong>Bedrock Port:</strong> <span class="code-line">${s.bedrock_port}</span></li><li><strong>Version:</strong> ${s.version}</li></ul><a class="button" href="#join">How to join</a><div class="quote-card">🌱 ${s.development_note}</div>`
      }
    ]
  };
}

function buildJoinPage() {
  const s = state.server;
  return {
    category: "GETTING STARTED",
    eyebrow: "Getting Started",
    title: "🌱 How To Join",
    intro: "Java and Bedrock can both find the forest.",
    sections: [
      {
        title: "Server Info 🍓",
        html: `<ul class="clean-list"><li><strong>Java:</strong> <span class="code-line">${s.java_address}</span></li><li><strong>Bedrock:</strong> <span class="code-line">${s.bedrock_address}</span></li><li><strong>Bedrock Port:</strong> <span class="code-line">${s.bedrock_port}</span></li><li><strong>Version:</strong> ${s.version}</li></ul>`
      },
      {
        title: "Java 🖥️",
        html: `<ol class="steps"><li>Open Minecraft: Java Edition.</li><li>Choose <strong>Multiplayer</strong>.</li><li>Select <strong>Add Server</strong>.</li><li>Enter <span class="code-line">${s.java_address}</span>.</li><li>Save the server and join.</li></ol>`
      },
      {
        title: "Bedrock 📱",
        html: `<ol class="steps"><li>Open Minecraft Bedrock Edition.</li><li>Press <strong>Play</strong> and open the <strong>Servers</strong> tab.</li><li>Select <strong>Add Server</strong>.</li><li>Enter <span class="code-line">${s.bedrock_address}</span> and port <span class="code-line">${s.bedrock_port}</span>.</li><li>Save it and join the forest.</li></ol>`
      }
    ]
  };
}

function catalogCard(item, tag) {
  return `<article class="catalog-card">${itemMedia(item)}<div class="catalog-details"><span class="item-tag">${tag}</span><h3>${item.icon || ""} ${item.name}</h3><p>${item.description || ""}</p>${item.lore ? `<div class="quote-card">${item.lore}</div>` : ""}${creatorCredit(item)}</div></article>`;
}

function buildCropsPage() {
  return {
    category: "THE FOREST",
    eyebrow: "The Starberry Forest",
    title: "🍓 Starberry",
    intro: "A few fruits of the forest.",
    sections: [
      {
        title: "In the garden 🌿",
        html: state.crops.map(crop => catalogCard(crop, "STARBERRY")).join("")
      },
      {
        title: "The wider garden 🌾",
        html: `<p>Starberry has its own Starberry Seeds, and those seeds cannot be planted yet. The other custom crops are planted as the crop itself, and each one grows through four stages. The crops guide has the riddles, and how a field works once you have a crop.</p><a class="button" href="/farming/">Crops and farming</a>`
      }
    ]
  };
}

function buildFoodPage() {
  return {
    category: "THE FOREST",
    eyebrow: "The Starberry Forest",
    title: "🥧 From the Kitchen",
    intro: "A forest favorite, and the mug the cafe pours into.",
    sections: [
      {
        title: "The cafe kitchen 🍳",
        html: `<p>Dishes are prepared at a juicer, a cutting board used with a Starberry Knife, and a cooking pot set on a lit campfire. Right-click a station with an empty hand to start cooking. Sneak and right-click with an empty hand to take everything back. The knife loses 1 durability each cut. Hot drinks need a Cup, and the cup is used up. Finished foods from the juicer and the cooking pot can be set out as decoration and are still edible.</p><p>Stars are stored on the item. 1 star is a little weaker and shows no badge, 2 stars is normal, and 3 stars is better. A wild drop can have no star. A dish takes the lowest star of the ingredients that have stars, and a no-star ingredient makes a no-star dish.</p><a class="button" href="/cooking/">Cooking</a> <a class="button" href="/star-ratings/">Star ratings</a>`
      },
      {
        title: "From the kitchen ✨",
        html: state.foods.map(food => catalogCard(food, "STARBERRY")).join("") || `<div class="quote-card">The forest hides secrets...</div>`
      }
    ]
  };
}

function setupSearch() {
  const input = document.getElementById("siteSearch");
  const results = document.getElementById("searchResults");
  const searchable = [];

  state.navigation.groups.forEach(group => {
    group.pages.forEach(p => {
      searchable.push({ id: p.id, label: p.label, category: group.title, text: `${p.label} ${group.title}`.toLowerCase() });
    });
  });

  function update() {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      results.hidden = true;
      results.innerHTML = "";
      return;
    }

    const matches = searchable.filter(x => x.text.includes(q)).slice(0, 8);
    results.innerHTML = matches.length
      ? matches.map(x => `<a href="#${x.id}"><strong>${x.label}</strong><small>${x.category}</small></a>`).join("")
      : `<div style="padding:12px 14px;color:#91a193;">No matches found.</div>`;
    results.hidden = false;
  }

  input.addEventListener("input", update);
  results.addEventListener("click", () => {
    results.hidden = true;
    input.value = "";
  });

  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      input.focus();
    }
    if (e.key === "Escape") {
      results.hidden = true;
      input.blur();
    }
  });
}

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

window.addEventListener("hashchange", () => renderPage(currentId()));

loadData().catch(error => {
  console.error(error);
  document.getElementById("page").innerHTML = `<section class="hero"><span class="eyebrow">Setup Needed</span><h1>Couldn’t load the data files.</h1><p>This site uses JSON files, so it needs to be opened through a local web server instead of double-clicking index.html.</p><div class="notice"><strong>Run:</strong> <span class="code-line">python -m http.server 8000</span><br>Then open <span class="code-line">http://localhost:8000</span></div></section>`;
});
