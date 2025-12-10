import { useQuery } from "@tanstack/react-query";
import { getRouteApi, useNavigate } from "@tanstack/react-router";
import { listPartiesOptions } from "@/.gen/@tanstack/react-query.gen";
import type { PaginationMeta } from "@/.gen/types.gen";
import { DataTable } from "@/components/ui/DataTable";
import { generatePagination } from "@/libs/utils";

const partyListRouteApi = getRouteApi("/_layout/crm/parties/");

export const ListParties = () => {
	const navigate = useNavigate({ from: "/crm/parties" });
	const queryParams = partyListRouteApi.useSearch();

	const { data: parties, isPending } = useQuery({
		...listPartiesOptions({
			query: queryParams,
		}),
	});

	const meta = parties?.meta?.pagination as PaginationMeta;

	const pagination = generatePagination({
		navigate,
		isPending,
		meta,
	});
	return (
		<DataTable
			data={parties?.data ?? []}
			isPending={isPending}
			columns={[
				{ header: "Mã", accessorKey: "id" },
				{ header: "Tên hiển thị", accessorKey: "displayName" },
				{ header: "Loại", accessorKey: "partyType" },
				{ header: "MST", accessorKey: "tin" },
			]}
			pagination={pagination}
		/>
	);
};
