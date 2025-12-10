import { Card } from "@mantine/core";
import { createFileRoute } from "@tanstack/react-router";
import { CreatePartyForm } from "@/features/parties/components/CreatePartyForm";

export const Route = createFileRoute("/_layout/crm/parties/create")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<Card withBorder padding="md">
			<CreatePartyForm />
		</Card>
	);
}
