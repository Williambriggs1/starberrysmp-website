(() => {
  const baseTitle = "StarberrySMP | A small Minecraft SMP";
  const baseDescription = "StarberrySMP is a small, close-knit Minecraft SMP for Java and Bedrock. A community tree grows at spawn, and the forest is still keeping a few secrets.";

  const hidden = "The forest hides secrets...";
  const metaByPage = {
    welcome: { title: baseTitle, description: baseDescription },
    rules: { title: "StarberrySMP Server Rules", description: "Short community rules for StarberrySMP. Be kind, stay PG-13, don't grief, and play fair. PvP is off unless both players turn it on." },
    links: { title: "Important Links | StarberrySMP", description: "Official StarberrySMP links are coming soon." },
    faq: { title: "StarberrySMP FAQ", description: "Short answers about joining StarberrySMP, PvP, and the Produce Sale Boxes, which are at spawn only. PvP is off unless both players turn it on with /pvp." },
    join: { title: "How to Join StarberrySMP | Java & Bedrock", description: "Java and Bedrock can both join StarberrySMP. Server addresses are coming soon." },
    "getting-started": { title: "Getting Started | StarberrySMP", description: "Spawn at the Starberry Tree and start playing. Java and Bedrock are both welcome." },
    claims: { title: "Homes | StarberrySMP", description: "Homes on StarberrySMP are protected from grief." },
    commands: { title: "Commands | StarberrySMP", description: "Commands for Starlite, the Starberry Tree, homes, teleporting, chat, PvP, quests, and cooking. /cooking shows stars, the Sale Box price, and Tree points." },
    "server-info": { title: "Server Information | StarberrySMP", description: "A small, lightweight Minecraft SMP for Java and Bedrock, with grief protection." },
    cosmetics: { title: "Cosmetics | StarberrySMP", description: hidden },
    farming: { title: "Crops and Farming | StarberrySMP", description: "Garden crops grow through four stages on farmland. You plant the crop itself. Starberry has its own seeds, and those seeds cannot be planted yet." },
    mining: { title: "Mining | StarberrySMP", description: hidden },
    foraging: { title: "Foraging | StarberrySMP", description: hidden },
    fishing: { title: "Fishing | StarberrySMP", description: "Food you catch on StarberrySMP can carry a star rating. The rest of the water is still keeping its secrets." },
    skills: { title: "Skills | StarberrySMP", description: hidden },
    crops: { title: "Starberry | StarberrySMP", description: "Starberry, Golden Starberry, and Starberry Seeds. The seeds cannot be planted yet." },
    food: { title: "From the Kitchen | StarberrySMP", description: "Starberry Pie, and the Cup used for hot drinks. Finished kitchen foods can be set out as decoration and are still edible." },
    economy: { title: "Trade | StarberrySMP", description: hidden },
    events: { title: "Events | StarberrySMP", description: "The forest is planning something." },
    supporter: { title: "Supporter | StarberrySMP", description: "Coming soon." },
    changelog: { title: "Changelog | StarberrySMP", description: "What changed in the forest from StarberryCore 0.8.0 through 0.9.3, including star ratings, cooking stations, and the Produce Sale Boxes." },
    wiki: { title: "Guides | StarberrySMP", description: "Guides for crops, cooking, star ratings, the Pet Cage, Starfall, the Starberry Tree, quests, and Starlite." },
    cooking: { title: "Cooking | StarberrySMP", description: "A cafe kitchen with a juicer, a cutting board, and a cooking pot on a lit campfire. Right-click with an empty hand to start cooking. The Starberry Knife loses 1 durability each cut." },
    "star-ratings": { title: "Star Ratings | StarberrySMP", description: "Stars are stored on the item. Eggs carry stars. A wild drop can have no star, shown as ☆☆☆. 1 star is a little weaker, 2 stars is normal, and 3 stars is better." },
    "pet-cage": { title: "Pet Cage | StarberrySMP", description: "Right-click your own tamed pet with an empty Pet Cage to carry it, then let it out where you can build." },
    starfall: { title: "Starfall | StarberrySMP", description: "At night, stars fall from the sky around spawn on StarberrySMP." },
    "starberry-tree": { title: "Starberry Tree | StarberrySMP", description: "The Starberry Tree stands at spawn and grows when players leave offerings at its altar." },
    quests: { title: "Quests | StarberrySMP", description: "Open /quests for quest lines and a shared community goal. A step can pay Starlite, and the Farmer line can reward a Pet Cage." },
    starlite: { title: "Starlite | StarberrySMP", description: "Starlite is the currency. Produce Sale Boxes are at spawn only, and players cannot craft or place their own. Under the countdown you see your own total. 2 stars sell for 2× and 3 stars sell for 4×." }
  };

  function setMeta(selector, attribute, value) {
    const tag = document.querySelector(selector);
    if (tag) tag.setAttribute(attribute, value);
  }

  function ensureLink(rel, href, extra = {}) {
    let link = document.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.rel = rel;
      document.head.appendChild(link);
    }
    link.href = href;
    Object.entries(extra).forEach(([key, value]) => link.setAttribute(key, value));
  }

  function updateSeo() {
    const id = typeof currentId === "function" ? currentId() : "welcome";
    const meta = metaByPage[id] || metaByPage.welcome;
    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[name="twitter:title"]', "content", meta.title);
    setMeta('meta[name="twitter:description"]', "content", meta.description);

    ensureLink("icon", "/assets/starberry-favicon.svg?v=1", { type: "image/svg+xml" });
    ensureLink("shortcut icon", "/assets/starberry-favicon.svg?v=1", { type: "image/svg+xml" });
    ensureLink("apple-touch-icon", "/assets/starberry-logo.png?v=3");
  }

  window.addEventListener("hashchange", updateSeo);
  document.addEventListener("DOMContentLoaded", updateSeo);
  setTimeout(updateSeo, 0);
})();
