import type { RadioProps } from "@mantine/core";
import { Radio as $Radio, RadioCard, RadioIndicator } from "@mantine/core";
import { useStore } from "@tanstack/react-form";
import { useFieldContext } from "@/libs/tanstack/tanstack-form/form-context";
import RadioGroup from "./RadioGroup";

/**
 * Form-connected Radio component.
 * Uses TanStack form context for value, errors, and change handling.
 */
function Radio(props: Omit<RadioProps, "defaultValue">) {
	const field = useFieldContext<
		string | number | readonly string[] | undefined
	>();
	const errors = useStore(field.store, (state) => state.meta.errors);

	return (
		<$Radio
			{...props}
			checked={field.state.value === props.value}
			error={errors[0]?.message}
			onChange={() => field.handleChange(props.value)}
		/>
	);
}

Radio.Group = RadioGroup;
Radio.Card = RadioCard;
Radio.Indicator = RadioIndicator;

export default Radio;
