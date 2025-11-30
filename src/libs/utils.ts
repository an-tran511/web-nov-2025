import type { UseNavigateResult } from "@tanstack/react-router";
import type { PaginationMeta } from "@/.gen/types.gen";

type RoutePath = "/crm/organizations";

export function generatePagination({
	navigate,
	isPending,
	meta,
}: {
	navigate: UseNavigateResult<RoutePath>;
	isPending: boolean;
	meta?: PaginationMeta;
}) {
	return {
		page: Number(meta?.page ?? 1),
		perPage: Number(meta?.pageSize ?? 30),
		lastPage: Number(meta?.totalPages ?? 1),
		total: Number(meta?.total ?? 0),
		onPageChange: (nextPage: number) => {
			navigate({
				search: (old) => ({
					...old,
					page: nextPage,
				}),
			});
		},
		isLoading: isPending,
	};
}
