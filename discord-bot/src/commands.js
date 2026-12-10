const RULE_ALIASES = new Set([
  "alts", "alt", "alternate", "grief", "griefing", "scam", "scamming",
  "lag", "advertising", "ads", "doxxing", "exploits", "cheats", "rmt", "pvp"
]);

function clean(value) {
  return String(value || "").trim().toLowerCase().replace(/[^a-z0-9 _-]/g, "").slice(0, 80);
}

function parseCommand(content, prefix) {
  if (!content.startsWith(prefix)) return null;
  const raw = content.slice(prefix.length).trim();
  if (!raw) return null;

  const [nameRaw, ...rest] = raw.split(/\s+/);
  const name = clean(nameRaw);
  const query = clean(rest.join(" "));

  if (RULE_ALIASES.has(name)) return { type: "rule", item: name, label: name };

  switch (name) {
    case "rule":
      return query ? { type: "rule", item: query, label: query } : { error: `Usage: ${prefix}rule <rule>` };
    case "join":
      return { type: "join", item: "", label: "join" };
    case "crop":
      return query ? { type: "crop", item: query, label: query } : { error: `Usage: ${prefix}crop <starberry|golden starberry|starberry seeds>` };
    case "food":
      return query ? { type: "food", item: query, label: query } : { error: `Usage: ${prefix}food <starberry pie|cup>` };
    case "help":
    case "starberry":
      return { help: true };
    default:
      return null;
  }
}

function captureUrl(siteUrl, command) {
  const base = new URL(siteUrl);
  base.pathname = "/";
  base.search = "";
  base.hash = "";
  base.searchParams.set("capture", command.type);
  if (command.item) base.searchParams.set("item", command.item);
  return base.toString();
}

function guideUrl(siteUrl, command) {
  const paths = {
    rule: "/rules/",
    join: "/join/",
    crop: "/crops/",
    food: "/food/"
  };
  return new URL(paths[command.type] || "/", siteUrl).toString();
}

function helpText(prefix) {
  return [
    "**🍓 StarberrySMP Bot Commands**",
    `\`${prefix}alts\` — alternate-account rule`,
    `\`${prefix}pvp\` — PvP rule`,
    `\`${prefix}rule <name>\` — server rule`,
    `\`${prefix}join\` — Java & Bedrock join info`,
    `\`${prefix}crop <name>\` — Starberry, Golden Starberry, or Starberry Seeds`,
    `\`${prefix}food <name>\` — Starberry Pie or Cup`
  ].join("\n");
}

module.exports = { parseCommand, captureUrl, guideUrl, helpText };
