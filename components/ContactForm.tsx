'use client';

import { ContactCard } from "@/components/ui/contact-card";
import { MailIcon, PhoneIcon, MapPinIcon, SendIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from "react";

export default function ContactForm() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("loading");

        const form = e.currentTarget;
        const data = new FormData(form);

        try {
            const response = await fetch("https://formspree.io/f/xkokvwab", {
                method: "POST",
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setStatus("success");
                form.reset();
            } else {
                setStatus("error");
            }
        } catch (error) {
            setStatus("error");
        }
    }

    return (
        <section id="contact" className="relative w-full py-20 px-4 md:px-8">
            <div className="mx-auto max-w-6xl">
                <ContactCard
                    title="Get in touch"
                    description="If you have any questions regarding the Aethelgard ecosystem or our services, please reach out. We strive to respond within one stellar cycle."
                    contactInfo={[
                        {
                            icon: MailIcon,
                            label: 'Email',
                            value: 'prayashdhar.2013@gmail.com',
                        },
                        {
                            icon: PhoneIcon,
                            label: 'Phone',
                            value: '+91 9012232564',
                        },
                        {
                            icon: MapPinIcon,
                            label: 'Location',
                            value: 'Billabong High International School, Khasra No. 184, Neelbad, Bhopal – 462044, MP',
                            className: 'col-span-1 md:col-span-2',
                        }
                    ]}
                >
                    <form onSubmit={handleSubmit} className="w-full space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-brand-soft">Name</Label>
                            <Input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Your name"
                                required
                                className="bg-brand-blue/5 border-brand-soft/20 focus:border-brand-sky/50 text-brand-white placeholder:text-brand-soft/30 h-12"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-brand-soft">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="ethereal@resonance.io"
                                required
                                className="bg-brand-blue/5 border-brand-soft/20 focus:border-brand-sky/50 text-brand-white placeholder:text-brand-soft/30 h-12"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="message" className="text-brand-soft">Intent</Label>
                            <Textarea
                                id="message"
                                name="message"
                                placeholder="Describe your frequency..."
                                required
                                className="bg-brand-blue/5 border-brand-soft/20 focus:border-brand-sky/50 text-brand-white placeholder:text-brand-soft/30 min-h-[120px] resize-none"
                            />
                        </div>
                        <Button
                            className="w-full h-12 bg-gradient-to-r from-brand-blue to-brand-sky hover:from-brand-sky hover:to-brand-blue text-white font-bold transition-all duration-300 shadow-lg shadow-brand-blue/20 flex items-center justify-center gap-2 group"
                            type="submit"
                            disabled={status === "loading"}
                        >
                            {status === "loading" ? "Transmitting..." : (
                                <>
                                    <span>Transmit Intent</span>
                                    <SendIcon className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </>
                            )}
                        </Button>

                        {status === "success" && (
                            <p className="text-brand-peace text-center text-sm font-medium animate-pulse">
                                Resonance received. Your intent is being processed.
                            </p>
                        )}
                        {status === "error" && (
                            <p className="text-red-400 text-center text-sm font-medium">
                                Transmission failed. Please realign your connection.
                            </p>
                        )}
                    </form>
                </ContactCard>
            </div>
        </section>
    );
}
