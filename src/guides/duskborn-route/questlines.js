import { Eye, Flame, Flower2, Moon, Skull } from "lucide-react";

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
		icon: Flame,
	},
	{
		id: QUESTLINE_ID.HYETTA,
		name: "Hyetta",
		objective: "Inherit the Frenzied Flame",
		icon: Eye,
	},
	{
		id: QUESTLINE_ID.MILLICENT,
		name: "Millicent",
		objective: "Quell the flame with Miquella's Needle",
		icon: Flower2,
	},
	{
		id: QUESTLINE_ID.FIA,
		name: "Fia",
		objective: "Restore Death to the Lands Between",
		icon: Moon,
	},
	{
		id: QUESTLINE_ID.DUNG_EATER,
		name: "Dung Eater",
		objective: "End his curse for good",
		icon: Skull,
	},
];
