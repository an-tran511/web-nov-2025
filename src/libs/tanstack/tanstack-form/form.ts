import { createFormHook } from "@tanstack/react-form";
import Radio from "@/components/form/Radio";
import TextInput from "@/components/form/TextInput";
import { fieldContext, formContext } from "./form-context";

export const { useAppForm, withForm } = createFormHook({
	fieldComponents: {
		TextInput,
		Radio,
	},
	formComponents: {},
	fieldContext,
	formContext,
});
