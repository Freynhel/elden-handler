import { ITEMS } from "@/games/elden-ring/items";
import { QUESTLINES } from "./questlines";
import { PHASES } from "./phases";

export const duskbornRouteGuide = {
	id: "duskborn-route",
	themeId: "elden-ring",
	storageKey: "elden-handler:duskborn-route:completed-steps",

	branding: {
		eyebrow: "Elden Ring Questline Guide",
		title: { main: "The ", accent: "Duskborn", trail: " Route" },
		subtitle: "Spare Melina. Quell the flame. Restore Death.",
		summary:
			"Five questlines woven into one playthrough. Follow the steps in order: the Frenzied Flame is claimed as late as the game allows, so Melina walks with you until the very end.",
	},

	questlines: QUESTLINES,
	phases: PHASES,

	completion: {
		title: "Age of the Duskborn",
		text: "Melina lives, the flame sleeps, the Dung Eater's curse is ended and Fia rests in peace. Death walks the Lands Between once more.",
		emblem: ITEMS.MENDING_RUNE_OF_THE_DEATH_PRINCE,
	},

	sources: [
		{ name: "Fextralife Elden Ring Wiki", url: "https://eldenring.wiki.fextralife.com/" },
		{ name: "Elden Ring Wiki (wiki.gg)", url: "https://eldenring.wiki.gg/" },
	],
};
