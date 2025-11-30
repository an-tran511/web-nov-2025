import { Button, Card, Text } from "@mantine/core";
import { createFileRoute, retainSearchParams } from "@tanstack/react-router";
import { unwrap } from "valibot";
import { listOrganizationsOptions } from "@/.gen/@tanstack/react-query.gen";
import { vListOrganizationsData } from "@/.gen/valibot.gen";
import { ListOrganizations } from "@/features/organizations/components/ListOrganizations";

export const Route = createFileRoute("/_layout/crm/organizations/")({
	component: RouteComponent,
	validateSearch: unwrap(vListOrganizationsData.entries.query),
	search: {
		middlewares: [retainSearchParams(["page", "page-size"])],
	},
	loaderDeps: ({ search }) => search,
	loader: ({ context: { queryClient }, deps }) => {
		return queryClient.ensureQueryData(
			listOrganizationsOptions({ query: deps }),
		);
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
					Danh sách tổ chức
				</Text>
				<Button size="compact-sm">Tạo</Button>
			</div>
			<ListOrganizations />
		</Card>
	);
}
