import { useQuery } from "@tanstack/react-query";
import { getRouteApi, useNavigate } from "@tanstack/react-router";
import { listOrganizationsOptions } from "@/.gen/@tanstack/react-query.gen";
import type { PaginationMeta } from "@/.gen/types.gen";
import { DataTable } from "@/components/ui/DataTable";
import { generatePagination } from "@/libs/utils";

const organizationListRouteApi = getRouteApi("/_layout/crm/organizations/");

export const ListOrganizations = () => {
	const navigate = useNavigate({ from: "/crm/organizations" });
	const queryParams = organizationListRouteApi.useSearch();

	const { data: organizations, isPending } = useQuery({
		...listOrganizationsOptions({
			query: queryParams,
		}),
	});

	const meta = organizations?.meta?.pagination as PaginationMeta;

	const pagination = generatePagination({
		navigate,
		isPending,
		meta,
	});
	return (
		<DataTable
			data={organizations?.data ?? []}
			isPending={isPending}
			columns={[{ header: "Tên", accessorKey: "name" }]}
			pagination={pagination}
		/>
	);
};
