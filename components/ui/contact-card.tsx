import React from 'react';
import { cn } from '@/lib/utils';
import {
	LucideIcon,
	PlusIcon,
} from 'lucide-react';

type ContactInfoProps = React.ComponentProps<'div'> & {
	icon: LucideIcon;
	label: string;
	value: string;
};

type ContactCardProps = React.ComponentProps<'div'> & {
	// Content props
	title?: string;
	description?: string;
	contactInfo?: ContactInfoProps[];
	formSectionClassName?: string;
};

export function ContactCard({
	title = 'Contact With Us',
	description = 'If you have any questions regarding our Services or need help, please fill out the form here. We do our best to respond within 1 business day.',
	contactInfo,
	className,
	formSectionClassName,
	children,
	...props
}: ContactCardProps) {
	return (
		<div
			className={cn(
				'glass-panel relative grid h-full w-full shadow-2xl md:grid-cols-2 lg:grid-cols-3 overflow-hidden',
				className,
			)}
			{...props}
		>
			<PlusIcon className="absolute -top-3 -left-3 h-6 w-6 text-brand-sky opacity-50" />
			<PlusIcon className="absolute -top-3 -right-3 h-6 w-6 text-brand-sky opacity-50" />
			<PlusIcon className="absolute -bottom-3 -left-3 h-6 w-6 text-brand-sky opacity-50" />
			<PlusIcon className="absolute -right-3 -bottom-3 h-6 w-6 text-brand-sky opacity-50" />
			<div className="flex flex-col justify-between lg:col-span-2">
				<div className="relative h-full space-y-4 px-6 py-10 md:p-12">
					<h1 className="text-3xl font-bold md:text-4xl lg:text-5xl glow-text bg-gradient-to-r from-brand-sky to-brand-white bg-clip-text text-transparent">
						{title}
					</h1>
					<p className="text-brand-soft/80 max-w-xl text-sm md:text-base lg:text-lg leading-relaxed">
						{description}
					</p>
					<div className="grid gap-6 md:grid md:grid-cols-2 lg:grid-cols-2 mt-8">
						{contactInfo?.map((info, index) => (
							<ContactInfo key={index} {...info} />
						))}
					</div>
				</div>
			</div>
			<div
				className={cn(
					'bg-brand-blue/5 backdrop-blur-sm flex h-full w-full items-center border-t border-brand-soft/10 p-6 md:col-span-1 md:border-t-0 md:border-l',
					formSectionClassName,
				)}
			>
				{children}
			</div>
		</div>
	);
}

function ContactInfo({
	icon: Icon,
	label,
	value,
	className,
	...props
}: ContactInfoProps) {
	return (
		<div className={cn('flex items-center gap-4 py-4 group transition-all hover:translate-x-1', className)} {...props}>
			<div className="bg-brand-blue/10 rounded-xl p-3 border border-brand-soft/20 group-hover:border-brand-sky/40 transition-colors">
				<Icon className="h-6 w-6 text-brand-sky" />
			</div>
			<div>
				<p className="font-semibold text-brand-white text-sm uppercase tracking-wider">{label}</p>
				<p className="text-brand-soft text-sm md:text-base">{value}</p>
			</div>
		</div>
	);
}
