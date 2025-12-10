import { Button, Card, Text } from "@mantine/core";
import {
	createFileRoute,
	Link,
	retainSearchParams,
} from "@tanstack/react-router";
import { unwrap } from "valibot";
import { listPartiesOptions } from "@/.gen/@tanstack/react-query.gen";
import { vListPartiesData } from "@/.gen/valibot.gen";
import { ListParties } from "@/features/parties/components/ListParties";
import { useOpenModalFormStore } from "@/features/parties/components/store";

export const Route = createFileRoute("/_layout/crm/parties/")({
	component: RouteComponent,
	validateSearch: unwrap(vListPartiesData.entries.query),
	search: {
		middlewares: [retainSearchParams(["page", "page-size"])],
	},
	loaderDeps: ({ search }) => search,
	loader: ({ context: { queryClient }, deps }) => {
		return queryClient.ensureQueryData(listPartiesOptions({ query: deps }));
	},
});

function RouteComponent() {
	return (
		<Card
			withBorder
			padding="0"
			className="h-[calc(100vh-var(--app-shell-header-height,0px)-var(--app-shell-footer-height,0px)-var(--app-shell-padding)*2)]"
		>
			<div className="flex items-center justify-between px-10 py-2 border-b border-gray-200">
				<Text size="sm" fw={600}>
					Danh sách đối tác
				</Text>
				<Link to="/crm/parties/create">
					<Button size="compact-sm">Tạo</Button>
				</Link>
			</div>
			<ListParties />
		</Card>
	);
}
