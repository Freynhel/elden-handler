import { GuideLayout } from "@/components/GuideLayout";
import { QuestGuide } from "@/components/QuestGuide";
import { getGuide, DEFAULT_GUIDE_ID } from "@/guides/registry";

export default function App() {
	// Only one guide exists today. Once a second one lands, the guide id
	// should come from the URL instead of the default.
	const guide = getGuide(DEFAULT_GUIDE_ID);

	return (
		<GuideLayout guide={guide}>
			<QuestGuide guide={guide} />
		</GuideLayout>
	);
}
