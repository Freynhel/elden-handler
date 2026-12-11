import { ITEMS } from "@/games/elden-ring/items";
import { PORTRAITS } from "@/games/elden-ring/portraits";

export const QUESTLINE_ID = {
	MELINA: "melina",
	HYETTA: "hyetta",
	MILLICENT: "millicent",
	FIA: "fia",
	DUNG_EATER: "dung-eater",
};

export const QUESTLINES = [
	{
		id: QUESTLINE_ID.MELINA,
		name: "Melina",
		objective: "Spare her from the Forge",
		portrait: PORTRAITS.MELINA,
		emblem: ITEMS.SPECTRAL_STEED_WHISTLE,
	},
	{
		id: QUESTLINE_ID.HYETTA,
		name: "Hyetta",
		objective: "Inherit the Frenzied Flame",
		portrait: PORTRAITS.HYETTA,
		emblem: ITEMS.SHABRIRI_GRAPE,
	},
	{
		id: QUESTLINE_ID.MILLICENT,
		name: "Millicent",
		objective: "Quell the flame with Miquella's Needle",
		portrait: PORTRAITS.MILLICENT,
		emblem: ITEMS.UNALLOYED_GOLD_NEEDLE_RESTORED,
	},
	{
		id: QUESTLINE_ID.FIA,
		name: "Fia",
		objective: "Restore Death to the Lands Between",
		portrait: PORTRAITS.FIA,
		emblem: ITEMS.MENDING_RUNE_OF_THE_DEATH_PRINCE,
	},
	{
		id: QUESTLINE_ID.DUNG_EATER,
		name: "Dung Eater",
		objective: "End his curse for good",
		portrait: PORTRAITS.DUNG_EATER,
		emblem: ITEMS.SEEDBED_CURSE,
	},
];
