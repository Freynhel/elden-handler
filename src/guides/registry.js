import { duskbornRouteGuide } from "./duskborn-route/meta";

export const GUIDES = {
	[duskbornRouteGuide.id]: duskbornRouteGuide,
};

export function getGuide(guideId) {
	return GUIDES[guideId] ?? null;
}

export const DEFAULT_GUIDE_ID = duskbornRouteGuide.id;
