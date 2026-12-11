import {type FormEvent, type ReactNode, useEffect, useRef, useState} from "react";
import clsx from "clsx";
import {contactConfig, getWhatsAppUrl} from "../data/contact.ts";
import {useLanguage} from "../i18n/LanguageContext.ts";
import Eyebrow from "./Eyebrow.tsx";
import Reveal from "./Reveal.tsx";
import {
    ArrowUpRightIcon,
    CheckIcon,
    ChevronDownIcon,
    CopyIcon,
    DiscordIcon,
    MailIcon,
    SendIcon,
    WhatsAppIcon,
} from "./Icons.tsx";

type ServiceKey = "" | "web" | "minecraft" | "video" | "discord" | "other";
type FormStatus = "idle" | "submitting" | "success" | "error";

const cardClasses =
    "group flex w-full items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-left transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05] sm:p-6";

const fieldClasses =
    "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors duration-200 focus:border-accent-soft/60 focus:bg-white/[0.06] focus:outline-none";

const labelClasses = "mb-2 block text-sm font-medium text-zinc-300";

function ChannelCardContent({
    icon,
    label,
    value,
    trailing,
    copied = false,
}: {
    icon: ReactNode;
    label: string;
    value: string;
    trailing: ReactNode;
    copied?: boolean;
}) {
    return (
        <>
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent-soft ring-1 ring-accent/20 ring-inset transition-transform duration-300 group-hover:-translate-y-0.5">
                {icon}
            </span>
            <span className="min-w-0 flex-1">
                <span className="block font-semibold text-white">{label}</span>
                <span className={clsx("mt-0.5 block truncate text-sm transition-colors", copied ? "text-accent-soft" : "text-zinc-400")}>
                    {value}
                </span>
            </span>
            <span
                aria-hidden="true"
                className={clsx(
                    "grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-300",
                    copied
                        ? "border-accent-soft/40 bg-accent/15 text-accent-soft"
                        : "border-white/10 text-zinc-400 group-hover:border-transparent group-hover:bg-white group-hover:text-neutral-950",
                )}
            >
                {trailing}
            </span>
        </>
    );
}

export default function Contact() {
    const {t} = useLanguage();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [service, setService] = useState<ServiceKey>("");
    const [description, setDescription] = useState("");
    const [honeypot, setHoneypot] = useState("");
    const [status, setStatus] = useState<FormStatus>("idle");
    const [copiedDiscord, setCopiedDiscord] = useState(false);
    const copyTimerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (copyTimerRef.current !== null) {
                window.clearTimeout(copyTimerRef.current);
            }
        };
    }, []);

    const clearFeedback = () => {
        if (status === "success" || status === "error") {
            setStatus("idle");
        }
    };

    const handleCopyDiscord = async () => {
        try {
            await navigator.clipboard?.writeText(contactConfig.discord.display);
            setCopiedDiscord(true);
            if (copyTimerRef.current !== null) {
                window.clearTimeout(copyTimerRef.current);
            }
            copyTimerRef.current = window.setTimeout(() => {
                setCopiedDiscord(false);
                copyTimerRef.current = null;
            }, 2000);
        } catch {
            // Clipboard access may be unavailable in restricted contexts
        }
    };

    const serviceLabels: Record<Exclude<ServiceKey, "">, string> = {
        web: t.about.services.web.title,
        minecraft: t.about.services.minecraft.title,
        video: t.about.services.video.title,
        discord: t.about.services.discord.title,
        other: t.contact.form.otherService,
    };

    const resetForm = () => {
        setName("");
        setEmail("");
        setService("");
        setDescription("");
        setHoneypot("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedDescription = description.trim();

        if (!trimmedName || !trimmedEmail || !service || !trimmedDescription) {
            return;
        }

        if (honeypot) {
            resetForm();
            setStatus("success");
            return;
        }

        const serviceLabel = serviceLabels[service];
        setStatus("submitting");

        try {
            const response = await fetch(contactConfig.formSubmit.endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    name: trimmedName,
                    email: trimmedEmail,
                    service: serviceLabel,
                    description: trimmedDescription,
                    _subject: `Novo pedido de serviço (${serviceLabel}) — ${trimmedName}`,
                    _replyto: trimmedEmail,
                    _template: "table",
                    _captcha: "false",
                    _honey: honeypot,
                }),
            });

            const data: {success?: boolean | string} | null = await response.json().catch(() => null);
            const succeeded = response.ok && (data?.success === true || data?.success === "true");

            if (!succeeded) {
                setStatus("error");
                return;
            }

            resetForm();
            setStatus("success");
        } catch {
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="relative mx-auto max-w-6xl scroll-mt-12 px-4 py-24 sm:px-6 md:py-32">
            <div aria-hidden="true" className="absolute inset-x-4 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent sm:inset-x-6"/>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-48 -z-10 mx-auto h-80 max-w-4xl rounded-full bg-accent/10 blur-[120px]"/>

            <Reveal className="max-w-2xl">
                <Eyebrow>{t.contact.eyebrow}</Eyebrow>
                <h2 className="mt-5 text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">{t.contact.title}</h2>
                <p className="mt-5 text-pretty text-zinc-400 sm:text-lg">{t.contact.subtitle}</p>
            </Reveal>

            <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
                <Reveal delay={0.1} aria-label={t.contact.channelsLabel} className="flex flex-col gap-4">
                    <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.contact.actions.openWhatsApp}
                        className={cardClasses}
                    >
                        <ChannelCardContent
                            icon={<WhatsAppIcon className="size-5"/>}
                            label={t.contact.channels.whatsapp}
                            value={contactConfig.whatsapp.display}
                            trailing={<ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:rotate-45"/>}
                        />
                    </a>

                    {contactConfig.discord.url ? (
                        <a
                            href={contactConfig.discord.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={t.contact.actions.openDiscord}
                            className={cardClasses}
                        >
                            <ChannelCardContent
                                icon={<DiscordIcon className="size-5"/>}
                                label={t.contact.channels.discord}
                                value={contactConfig.discord.display}
                                trailing={<ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:rotate-45"/>}
                            />
                        </a>
                    ) : (
                        <button
                            type="button"
                            onClick={handleCopyDiscord}
                            aria-label={t.contact.actions.copyDiscord}
                            className={clsx(cardClasses, "hover:cursor-pointer")}
                        >
                            <ChannelCardContent
                                icon={<DiscordIcon className="size-5"/>}
                                label={t.contact.channels.discord}
                                value={copiedDiscord ? t.contact.actions.copied : contactConfig.discord.display}
                                copied={copiedDiscord}
                                trailing={copiedDiscord ? <CheckIcon className="size-4"/> : <CopyIcon className="size-4"/>}
                            />
                        </button>
                    )}

                    <a
                        href={`mailto:${contactConfig.email.address}`}
                        aria-label={t.contact.actions.sendEmail}
                        className={cardClasses}
                    >
                        <ChannelCardContent
                            icon={<MailIcon className="size-5"/>}
                            label={t.contact.channels.email}
                            value={contactConfig.email.address}
                            trailing={<ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:rotate-45"/>}
                        />
                    </a>
                </Reveal>

                <Reveal delay={0.15}>
                    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <input
                                type="text"
                                name="_honey"
                                value={honeypot}
                                onChange={(event) => setHoneypot(event.target.value)}
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                className="hidden"
                            />

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="contact-name" className={labelClasses}>
                                        {t.contact.form.nameLabel}
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        name="name"
                                        required
                                        autoComplete="name"
                                        value={name}
                                        onChange={(event) => {
                                            clearFeedback();
                                            setName(event.target.value);
                                        }}
                                        placeholder={t.contact.form.namePlaceholder}
                                        className={fieldClasses}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="contact-email" className={labelClasses}>
                                        {t.contact.form.emailLabel}
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        name="email"
                                        required
                                        autoComplete="email"
                                        value={email}
                                        onChange={(event) => {
                                            clearFeedback();
                                            setEmail(event.target.value);
                                        }}
                                        placeholder={t.contact.form.emailPlaceholder}
                                        className={fieldClasses}
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="contact-service" className={labelClasses}>
                                    {t.contact.form.serviceLabel}
                                </label>
                                <div className="relative">
                                    <select
                                        id="contact-service"
                                        name="service"
                                        required
                                        value={service}
                                        onChange={(event) => {
                                            clearFeedback();
                                            setService(event.target.value as ServiceKey);
                                        }}
                                        className={clsx(fieldClasses, "appearance-none pr-10", service === "" && "text-zinc-500")}
                                    >
                                        <option value="" disabled className="bg-neutral-950 text-zinc-500">
                                            {t.contact.form.servicePlaceholder}
                                        </option>
                                        <option value="web" className="bg-neutral-950 text-zinc-100">
                                            {t.about.services.web.title}
                                        </option>
                                        <option value="minecraft" className="bg-neutral-950 text-zinc-100">
                                            {t.about.services.minecraft.title}
                                        </option>
                                        <option value="video" className="bg-neutral-950 text-zinc-100">
                                            {t.about.services.video.title}
                                        </option>
                                        <option value="discord" className="bg-neutral-950 text-zinc-100">
                                            {t.about.services.discord.title}
                                        </option>
                                        <option value="other" className="bg-neutral-950 text-zinc-100">
                                            {t.contact.form.otherService}
                                        </option>
                                    </select>
                                    <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-zinc-400"/>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="contact-description" className={labelClasses}>
                                    {t.contact.form.descriptionLabel}
                                </label>
                                <textarea
                                    id="contact-description"
                                    name="description"
                                    rows={4}
                                    required
                                    value={description}
                                    onChange={(event) => {
                                        clearFeedback();
                                        setDescription(event.target.value);
                                    }}
                                    placeholder={t.contact.form.descriptionPlaceholder}
                                    className={clsx(fieldClasses, "resize-y")}
                                />
                            </div>

                            {status === "success" && (
                                <div role="status" aria-live="polite" className="flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                                    <CheckIcon className="mt-0.5 size-4 shrink-0"/>
                                    <div>
                                        <p className="font-medium">{t.contact.form.successTitle}</p>
                                        <p className="mt-0.5 text-emerald-200/80">{t.contact.form.successMessage}</p>
                                    </div>
                                </div>
                            )}

                            {status === "error" && (
                                <div role="alert" className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
                                    <p className="font-medium">{t.contact.form.errorTitle}</p>
                                    <p className="mt-0.5 text-rose-200/80">{t.contact.form.errorMessage}</p>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={status === "submitting"}
                                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-neutral-950 shadow-lg shadow-accent/20 transition-colors duration-300 hover:cursor-pointer hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                            >
                                {status === "submitting" ? t.contact.form.submitting : t.contact.form.submit}
                                <SendIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
                            </button>
                        </form>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
