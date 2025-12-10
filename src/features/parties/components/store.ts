import { createStoreHook } from "@xstate/store/react";

export const useOpenModalFormStore = createStoreHook({
	context: { isOpen: false },
	on: {
		open: (ctx) => ({
			...ctx,
			isOpen: true,
		}),
		close: (ctx) => ({
			...ctx,
			isOpen: false,
		}),
	},
});
