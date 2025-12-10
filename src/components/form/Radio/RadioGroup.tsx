import type { RadioGroupProps } from "@mantine/core";
import { RadioGroup as $RadioGroup } from "@mantine/core";
import { useStore } from "@tanstack/react-form";
import { useFieldContext } from "@/libs/tanstack/tanstack-form/form-context";

export default function RadioGroup(
	props: Omit<RadioGroupProps, "value" | "defaultValue">,
) {
	const field = useFieldContext<string | null | undefined>();
	const errors = useStore(field.store, (state) => state.meta.errors);

	return (
		<$RadioGroup
			value={field.state.value}
			error={errors[0]?.message}
			onChange={(e) => field.handleChange(e)}
			{...props}
		/>
	);
}
