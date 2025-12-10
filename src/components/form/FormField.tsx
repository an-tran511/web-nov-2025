import type { ReactNode } from "react";

interface FormGroupProps {
	children: ReactNode;
}

/**
 * Wrapper for multiple FormField components.
 * Uses CSS Grid to align all inputs to the longest label.
 */
export function FormGroup({ children }: FormGroupProps) {
	return (
		<div className="grid grid-cols-1 gap-6 md:grid-cols-[auto_1fr] md:items-center md:gap-x-4 md:gap-y-3">
			{children}
		</div>
	);
}

interface FormFieldProps {
	label: string;
	htmlFor?: string;
	required?: boolean;
	children: ReactNode;
}

/**
 * A form field with label. Use inside FormGroup for aligned labels.
 * On mobile: stacks vertically. On desktop: label and input side by side.
 */
export function FormField({
	label,
	htmlFor,
	required,
	children,
}: FormFieldProps) {
	return (
		<>
			<label
				htmlFor={htmlFor}
				className="text-sm font-medium text-(--mantine-color-text) md:text-right"
			>
				{label}
				{required && (
					<span className="ml-0.5 text-(--mantine-color-error)">*</span>
				)}
			</label>
			<div>{children}</div>
		</>
	);
}
