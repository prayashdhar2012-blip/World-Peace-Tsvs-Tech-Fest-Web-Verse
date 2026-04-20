import { ContactCard } from "@/components/ui/contact-card";
import { MailIcon, PhoneIcon, MapPinIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function DefaultDemo() {
	return (
		<main className="relative flex size-full min-h-screen w-full items-center justify-center p-4">
			<div className="mx-auto max-w-5xl">
				<ContactCard
					title="Get in touch"
					description="If you have any questions regarding our Services or need help, please fill out the form here. We do our best to respond within 1 business day."
					contactInfo={[
						{
							icon: MailIcon,
							label: 'Email',
							value: 'contact@21st.dev',
						},
						{
							icon: PhoneIcon,
							label: 'Phone',
							value: '+92 312 1234567',
						},
						{
							icon: MapPinIcon,
							label: 'Address',
							value: 'Faisalabad, Pakistan',
							className: 'col-span-2',
						}
					]}
				>
					<form action="https://formspree.io/f/xkokvwab" method="POST" className="w-full space-y-4">
						<div className="flex flex-col gap-2">
							<Label>Name</Label>
							<Input name="name" type="text" />
						</div>
						<div className="flex flex-col gap-2">
							<Label>Email</Label>
							<Input name="email" type="email" />
						</div>
						<div className="flex flex-col gap-2">
							<Label>Phone</Label>
							<Input name="phone" type="phone" />
						</div>
						<div className="flex flex-col gap-2">
							<Label>Message</Label>
							<Textarea name="message" />
						</div>
						<Button className="w-full" type="submit">
							Submit
						</Button>
					</form>
				</ContactCard>
			</div>
		</main>
	);
}
