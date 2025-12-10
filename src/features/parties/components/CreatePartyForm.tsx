import { Avatar, Button, Group, Stack } from "@mantine/core";
import { IconMail, IconPhone } from "@tabler/icons-react";
import { vCreatePartyRequest } from "@/.gen/valibot.gen";
import { FormField, FormGroup } from "@/components/form/FormField";
import { useAppForm } from "@/libs/tanstack/tanstack-form/form";

export function CreatePartyForm() {
	const form = useAppForm({
		defaultValues: {
			partyType: "company",
			displayName: "",
			email: "",
			phone: "",
			legalName: "",
			tin: "",
			registrationNumber: "",
		},
		validators: {
			onBlur: vCreatePartyRequest,
		},
	});

	return (
		<form>
			{/* Header: Avatar + Party Type & Name */}
			<div className="flex gap-x-6 gap-y-0 mb-6">
				<Avatar size={130} radius="md" />
				<Stack gap="xs" className="flex-1">
					<form.AppField name="partyType">
						{(field) => (
							<field.Radio.Group>
								<Group>
									<field.Radio value="company" label="Doanh nghiệp" />
									<field.Radio value="person" label="Cá nhân" />
								</Group>
							</field.Radio.Group>
						)}
					</form.AppField>

					<form.AppField name="displayName">
						{(field) => (
							<field.TextInput
								id={field.name}
								placeholder="Tên hiển thị"
								variant="underline"
								size="xl"
								classNames={{ input: "!text-4xl" }}
							/>
						)}
					</form.AppField>

					<div className="flex gap-4">
						<form.AppField name="email">
							{(field) => (
								<field.TextInput
									id={field.name}
									placeholder="Email"
									variant="underline"
									className="flex-1"
									leftSection={<IconMail size={16} />}
								/>
							)}
						</form.AppField>

						<form.AppField name="phone">
							{(field) => (
								<field.TextInput
									id={field.name}
									placeholder="Số điện thoại"
									variant="underline"
									className="flex-1"
									leftSection={<IconPhone size={16} />}
								/>
							)}
						</form.AppField>
					</div>
				</Stack>
			</div>

			{/* Other fields */}
			<FormGroup>
				<form.AppField name="legalName">
					{(field) => (
						<FormField label="Tên pháp lý" htmlFor={field.name}>
							<field.TextInput
								id={field.name}
								placeholder="Tên đăng ký kinh doanh"
								variant="underline"
							/>
						</FormField>
					)}
				</form.AppField>

				<form.AppField name="tin">
					{(field) => (
						<FormField label="Mã số thuế" htmlFor={field.name}>
							<field.TextInput
								id={field.name}
								placeholder="VD: 0123456789"
								variant="underline"
							/>
						</FormField>
					)}
				</form.AppField>

				<form.AppField name="registrationNumber">
					{(field) => (
						<FormField label="Số ĐKKD" htmlFor={field.name}>
							<field.TextInput
								id={field.name}
								placeholder="Số đăng ký kinh doanh"
								variant="underline"
							/>
						</FormField>
					)}
				</form.AppField>
			</FormGroup>

			<div className="flex justify-end mt-6">
				<Button type="submit" size="sm">
					Tạo đối tác
				</Button>
			</div>
		</form>
	);
}
