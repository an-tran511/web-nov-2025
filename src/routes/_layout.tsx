import { AppShell } from "@mantine/core";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<AppShell
			navbar={{
				width: 235,
				breakpoint: "sm",
			}}
			padding="sm"
			bg="gray.0"
		>
			<AppShell.Navbar />

			<AppShell.Main>
				<Outlet />
			</AppShell.Main>
		</AppShell>
	);
}
