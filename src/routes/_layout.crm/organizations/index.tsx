import { Button, Card, Text } from "@mantine/core";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/crm/organizations/")({
	component: RouteComponent,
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
		</Card>
	);
}
