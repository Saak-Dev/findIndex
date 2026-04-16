const mythicalCreatures = [
	{name: "Dragon", type: "Fire", lastSeen: "Volcano Valley"},
	{name: "Mermaid", type: "Water", lastSeen: "Coral Caves"},
	{name: "Unicorn", type: "Land", lastSeen: "Enchanted Forest"},
	{name: "Griffin", type: "Air", lastSeen: "Highwind Mountains"},
	{name: "Kraken", type: "Water", lastSeen: "Abyssal Depths"}
];
const firstWaterCreature = mythicalCreatures.find(creature => creature.type === "Water");
console.log(firstWaterCreature.name);
const lastSeen = mythicalCreatures.find(creature => creature.lastSeen === "Enchanted Forest");
console.log(lastSeen);
const creatureLocation = mythicalCreatures.findIndex(creature => creature.name === "Griffin");
console.log(creatureLocation);