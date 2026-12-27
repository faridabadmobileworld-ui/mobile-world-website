const labels: Record<string, string> = {
  "tech-updates": "Tech Updates",
  "buying-guides": "Buying Guides",
  "store-updates": "Store Updates",
};

export function postTopic(group: {id: string; name: string}) {
  return labels[group.id] ?? group.name;
}
