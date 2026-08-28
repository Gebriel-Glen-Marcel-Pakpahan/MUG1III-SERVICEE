import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Gauge, c as ArrowDownRight, i as MessageCircle, n as Thermometer, o as Fan, r as Shield, s as Check } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C6Mr_LKE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BRAND = "MUG1III";
var WHATSAPP_DISPLAY = "0821-4122-9204";
var WHATSAPP_E164 = "6282141229204";
var PACKAGES = [
	{
		id: "deep",
		name: "Deep Clean",
		price: 75e3,
		priceLabel: "75.000",
		tag: null,
		blurb: "Laptop berdebu, fan mulai berisik.",
		items: [
			"Bongkar interior",
			"Bersih debu fan & heatsink",
			"Bersih ventilasi",
			"Rakit kembali"
		]
	},
	{
		id: "combo",
		name: "Clean + Repasta",
		price: 13e4,
		priceLabel: "130.000",
		tag: "Paling dipilih",
		blurb: "Laptop panas, throttle, atau lama tidak servis.",
		items: [
			"Semua isi Deep Clean",
			"Bersih sisa pasta lama",
			"Ganti thermal paste baru",
			"Cek suhu setelah rakit"
		]
	},
	{
		id: "gaming",
		name: "Laptop Gaming",
		price: 15e4,
		priceLabel: "150.000",
		tag: null,
		blurb: "Laptop gaming / workstation — heatsink lebih rumit.",
		items: [
			"Deep clean + repasta",
			"Bongkaran lebih kompleks",
			"Pasta lebih banyak",
			"Perhatian ekstra heatpipe"
		]
	}
];
var BENEFITS = [
	{
		title: "Suhu lebih rendah",
		body: "Pasta baru menghantar panas ke heatsink lebih baik."
	},
	{
		title: "Fan lebih senyap",
		body: "Panas terbuang, fan tidak perlu putar kencang terus."
	},
	{
		title: "Performa stabil",
		body: "CPU/GPU jarang turun kecepatan karena panas."
	},
	{
		title: "Komponen awet",
		body: "Suhu terkontrol, umur mesin lebih panjang."
	}
];
var STEPS = [
	{
		n: "01",
		title: "Cek kondisi",
		body: "Tipe laptop, keluhan, paket yang pas."
	},
	{
		n: "02",
		title: "Bongkar & clean",
		body: "Debu fan, heatsink, ventilasi dibersihkan."
	},
	{
		n: "03",
		title: "Repasta",
		body: "Pasta lama dibersihkan, diganti yang baru."
	},
	{
		n: "04",
		title: "Rakit & cek",
		body: "Dirakit rapi, dicek suhu dan kipas."
	}
];
var DISCLAIMER = "Tidak ada garansi. Setiap laptop beda kondisi debu, pasta, dan hardware. Kami kerjakan teliti — hasil menyesuaikan unit.";
function formatBookingMessage(input) {
	const pkg = PACKAGES.find((p) => p.id === input.packageId) ?? PACKAGES[1];
	const name = input.name.trim() || "—";
	const phone = input.phone.trim() || "—";
	const laptop = input.laptop.trim() || "—";
	const note = input.note.trim();
	return `Halo ${BRAND}, saya mau booking.

Nama: ${name}
Nomor: ${phone}
Laptop: ${laptop}
Paket: ${pkg.name} (Rp${pkg.priceLabel})${note ? `\nKeluhan: ${note}` : ""}`;
}
function whatsappUrl(message) {
	return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(message)}`;
}
function normalizePhone(input) {
	const digits = input.replace(/\D/g, "");
	if (digits.startsWith("62")) return `0${digits.slice(2)}`;
	if (digits.startsWith("8") && !digits.startsWith("08")) return `0${digits}`;
	return digits;
}
function isValidPhone(input) {
	return /^08[0-9]{8,12}$/.test(normalizePhone(input));
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function useInView(opts) {
	const ref = (0, import_react.useRef)(null);
	const [inView, setInView] = (0, import_react.useState)(false);
	const [ready, setReady] = (0, import_react.useState)(false);
	const threshold = opts?.threshold ?? .2;
	const rootMargin = opts?.rootMargin ?? "0px 0px -8% 0px";
	(0, import_react.useEffect)(() => {
		const node = ref.current;
		if (!node) {
			setReady(true);
			return;
		}
		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) {
				setInView(true);
				observer.disconnect();
			}
			setReady(true);
		}, {
			threshold,
			rootMargin
		});
		observer.observe(node);
		return () => observer.disconnect();
	}, [threshold, rootMargin]);
	return {
		ref,
		inView,
		ready,
		shown: !ready || inView
	};
}
function Reveal({ children, className, delay = 0 }) {
	const { ref, shown } = useInView();
	const style = delay ? { transitionDelay: `${delay}ms` } : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: cn("reveal", shown && "is-in", className),
		style,
		children
	});
}
function SectionHead({ kicker, title, body, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker",
			children: kicker
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-4xl leading-none text-fg sm:text-5xl",
			children: title
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "max-w-md text-sm leading-relaxed text-muted",
			children: body
		})]
	});
}
var ICONS = [
	Thermometer,
	Fan,
	Gauge,
	Shield
];
function Benefits() {
	const { ref: railRef, shown: railIn } = useInView({ threshold: .25 });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "manfaat",
		className: "scroll-mt-14 border-b border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					kicker: "Repasta",
					title: "Kenapa perlu ganti pasta",
					body: "Pasta menghantar panas ke heatsink. Lama-lama mengering, panas tertahan, fan kerja keras."
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
					children: BENEFITS.map((item, i) => {
						const Icon = ICONS[i] ?? Thermometer;
						const spin = i === 1;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * 70,
							className: "h-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "surface-card h-full rounded-xl p-4 hover:-translate-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-9 place-items-center rounded-md bg-elevated text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											className: cn("size-4", spin && "animate-spin-slow"),
											strokeWidth: 1.75
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-4 text-sm font-medium text-fg",
										children: item.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1.5 text-sm leading-relaxed text-muted",
										children: item.body
									})
								]
							})
						}) }, item.title);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: railRef,
					className: "relative mt-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("rail-line pointer-events-none absolute top-4 right-6 left-6 hidden h-px bg-border lg:block", railIn && "is-in"),
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8",
						children: STEPS.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
							delay: 120 + i * 90,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "relative z-10 w-fit bg-bg pe-3 font-display text-3xl leading-none text-primary",
									children: step.n
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 text-sm font-medium text-fg",
									children: step.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-sm leading-relaxed text-muted",
									children: step.body
								})
							]
						}) }, step.n))
					})]
				})
			]
		})
	});
}
var useBookingStore = create((set) => ({
	packageId: "combo",
	setPackageId: (packageId) => set({ packageId })
}));
function goToBooking(packageId) {
	if (packageId) useBookingStore.getState().setPackageId(packageId);
	document.getElementById("booking")?.scrollIntoView({
		behavior: "smooth",
		block: "start"
	});
	window.setTimeout(() => {
		document.getElementById("booking-name")?.focus();
	}, 280);
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-[opacity,transform,background-color,color,box-shadow] duration-quick ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:opacity-50 active:not-disabled:scale-[0.96]", {
	variants: {
		variant: {
			primary: "bg-primary text-primary-fg hover:opacity-90",
			secondary: "bg-transparent text-fg shadow-border hover:bg-elevated",
			ghost: "text-muted hover:text-fg"
		},
		size: {
			sm: "h-9 rounded-sm px-3 text-xs",
			md: "h-11 rounded-md px-5 text-sm",
			lg: "h-12 rounded-md px-6 text-sm"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
function Input({ className, type = "text", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		suppressHydrationWarning: true,
		className: cn("h-11 w-full rounded-md bg-bg px-3 text-sm text-fg shadow-border outline-none transition-[box-shadow,background-color] duration-quick ease-out placeholder:text-subtle focus:shadow-[0_0_0_1px_var(--color-primary),0_0_0_4px_color-mix(in_oklab,var(--color-primary)_28%,transparent)] disabled:opacity-50", className),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: cn("text-sm font-medium text-fg", className),
		...props
	});
}
function Booking() {
	const packageId = useBookingStore((s) => s.packageId);
	const setPackageId = useBookingStore((s) => s.setPackageId);
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [laptop, setLaptop] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [errors, setErrors] = (0, import_react.useState)({});
	const [shake, setShake] = (0, import_react.useState)(false);
	const message = (0, import_react.useMemo)(() => formatBookingMessage({
		name,
		phone: phone.trim() ? normalizePhone(phone) : phone,
		laptop,
		packageId,
		note
	}), [
		name,
		phone,
		laptop,
		packageId,
		note
	]);
	function validate() {
		const next = {};
		if (!name.trim()) next.name = "Nama wajib diisi.";
		if (!phone.trim()) next.phone = "Nomor HP wajib diisi.";
		else if (!isValidPhone(phone)) next.phone = "Nomor tidak valid. Contoh: 081234567890.";
		if (!laptop.trim()) next.laptop = "Tipe laptop wajib diisi.";
		return next;
	}
	function onSubmit(e) {
		e.preventDefault();
		const next = validate();
		setErrors(next);
		if (Object.keys(next).length > 0) {
			setShake(true);
			window.setTimeout(() => setShake(false), 420);
			toast.error("Lengkapi data dulu sebelum kirim.");
			const first = next.name ? "booking-name" : next.phone ? "booking-phone" : "booking-laptop";
			document.getElementById(first)?.focus();
			return;
		}
		const url = whatsappUrl(formatBookingMessage({
			name: name.trim(),
			phone: normalizePhone(phone),
			laptop: laptop.trim(),
			packageId,
			note: note.trim()
		}));
		if (window.open(url, "_blank", "noopener,noreferrer") == null) {
			const anchor = document.createElement("a");
			anchor.href = url;
			anchor.target = "_blank";
			anchor.rel = "noopener noreferrer";
			document.body.appendChild(anchor);
			anchor.click();
			anchor.remove();
		}
		toast.success("Membuka WhatsApp…");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "booking",
		className: "scroll-mt-14 border-b border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				kicker: "Booking",
				title: "Isi data, kirim WA",
				body: `Lengkapi nama, nomor, laptop, dan paket. Submit membuka chat WhatsApp ke ${WHATSAPP_DISPLAY}.`
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit,
				className: "grid gap-6 rounded-2xl bg-surface p-5 shadow-border sm:p-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:p-7",
				noValidate: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "booking-name",
								label: "Nama",
								error: errors.name,
								shake,
								value: name,
								onChange: (v) => {
									setName(v);
									if (errors.name) setErrors((e) => ({
										...e,
										name: void 0
									}));
								},
								placeholder: "Nama pemesan",
								autoComplete: "name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "booking-phone",
								label: "Nomor HP",
								error: errors.phone,
								shake,
								value: phone,
								onChange: (v) => {
									setPhone(v);
									if (errors.phone) setErrors((e) => ({
										...e,
										phone: void 0
									}));
								},
								placeholder: "08xxxxxxxxxx",
								type: "tel",
								inputMode: "tel",
								autoComplete: "tel"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "booking-laptop",
								label: "Tipe laptop",
								error: errors.laptop,
								shake,
								value: laptop,
								onChange: (v) => {
									setLaptop(v);
									if (errors.laptop) setErrors((e) => ({
										...e,
										laptop: void 0
									}));
								},
								placeholder: "Contoh: Asus TUF F15"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "booking-note",
								label: "Keluhan (opsional)",
								value: note,
								onChange: setNote,
								placeholder: "Panas, fan berisik…"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "mb-2.5 text-sm font-medium text-fg",
							children: "Paket"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-2",
							children: PACKAGES.map((pkg) => {
								const selected = packageId === pkg.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: cn("flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-sm transition-[background-color,box-shadow,color] duration-fast ease-smooth-out", selected ? "bg-primary/10 text-fg shadow-[0_0_0_1px_var(--color-primary)]" : "text-muted shadow-border hover:bg-elevated"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn("grid size-4 shrink-0 place-items-center rounded-full transition-[background-color,box-shadow] duration-fast ease-out", selected ? "bg-primary" : "shadow-[inset_0_0_0_1px_var(--color-border)]"),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
													className: cn("size-2.5 text-primary-fg transition-[opacity,transform,filter] duration-fast ease-smooth-out", selected ? "scale-100 opacity-100 blur-none" : "scale-[0.25] opacity-0 blur-[4px]"),
													strokeWidth: 3
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "radio",
												name: "paket",
												value: pkg.id,
												checked: selected,
												onChange: () => setPackageId(pkg.id),
												className: "sr-only",
												suppressHydrationWarning: true
											}),
											pkg.name
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums text-fg",
										children: pkg.priceLabel
									})]
								}, pkg.id);
							})
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-fg",
							children: "Pratinjau pesan"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-2 min-h-40 flex-1 whitespace-pre-wrap rounded-lg bg-bg px-4 py-3 font-sans text-sm leading-relaxed text-muted shadow-border",
							children: message
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							size: "lg",
							className: "mt-4 w-full",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
								className: "size-4",
								strokeWidth: 2
							}), "Kirim ke WhatsApp"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-xs leading-relaxed text-subtle",
							children: [
								"Chat langsung ke ",
								WHATSAPP_DISPLAY,
								". ",
								DISCLAIMER
							]
						})
					]
				})]
			}) })]
		})
	});
}
function Field({ id, label, value, onChange, placeholder, error, shake, type = "text", inputMode, autoComplete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex flex-col gap-1.5", error && shake && "field-shake"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: id,
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id,
				value,
				onChange: (e) => onChange(e.target.value),
				placeholder,
				type,
				inputMode,
				autoComplete,
				"aria-invalid": error ? true : void 0,
				"aria-describedby": error ? `${id}-error` : void 0
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `${id}-error`,
				className: "text-xs text-warn",
				children: error
			}) : null
		]
	});
}
var HEIGHTS = Array.from({ length: 64 }, (_, i) => {
	const wave = 38 + Math.sin(i * .38) * 30 + Math.sin(i * 1.15) * 14;
	return Math.round(wave);
});
function FinStrip() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-10 overflow-hidden border-b border-border bg-bg",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex h-full items-end gap-px px-px",
			children: HEIGHTS.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fin-bar min-w-0 flex-1 rounded-t-sm bg-primary/45",
				style: {
					height: `${h}%`,
					animationDelay: `${i % 16 * 80}ms`
				}
			}, i))
		})
	});
}
var FINS = [
	42,
	68,
	54,
	88,
	60,
	78,
	48,
	94,
	64,
	76,
	52,
	84,
	46,
	72,
	58,
	90
];
function useCount(target, active, duration = 900, delay = 0) {
	const [value, setValue] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!active) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setValue(target);
			return;
		}
		let raf = 0;
		let start = 0;
		const wait = window.setTimeout(() => {
			start = performance.now();
			const tick = (now) => {
				const p = Math.min(1, (now - start) / duration);
				const eased = 1 - (1 - p) ** 3;
				setValue(Math.round(target * eased));
				if (p < 1) raf = requestAnimationFrame(tick);
			};
			raf = requestAnimationFrame(tick);
		}, delay);
		return () => {
			window.clearTimeout(wait);
			cancelAnimationFrame(raf);
		};
	}, [
		active,
		target,
		duration,
		delay
	]);
	return value;
}
function TempPanel() {
	const { ref, inView } = useInView({
		threshold: .35,
		rootMargin: "0px"
	});
	const before = useCount(94, inView, 700, 80);
	const after = useCount(61, inView, 1100, 280);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: "relative overflow-hidden rounded-2xl bg-surface p-5 shadow-border sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 fin-grid opacity-40" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "kicker",
					children: "Diagnostik suhu"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-flex size-8 items-center justify-center rounded-md bg-elevated text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fan, {
						className: "size-4 animate-spin-slow",
						strokeWidth: 1.75
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mt-5 grid grid-cols-2 gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TempStat, {
					label: "Sebelum",
					value: before,
					fill: 94,
					tone: "hot",
					active: inView
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TempStat, {
					label: "Sesudah",
					value: after,
					fill: 61,
					tone: "cool",
					active: inView
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mt-6 flex h-24 items-end gap-1 sm:h-28",
				"aria-hidden": "true",
				children: FINS.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fin-bar flex-1 rounded-sm bg-primary/70",
					style: {
						height: `${h}%`,
						animationDelay: `${i * 90}ms`,
						opacity: .35 + h / 100 * .65
					}
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "relative mt-4 text-xs leading-relaxed text-muted",
				children: "Debu dan pasta kering menahan panas. Setelah clean + repasta, suhu turun dan fan tidak perlu kerja keras."
			})
		]
	});
}
function TempStat({ label, value, fill, tone, active }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-medium text-subtle",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: cn("mt-1 font-display text-4xl leading-none tabular-nums sm:text-5xl", tone === "hot" ? "text-warn" : "text-primary"),
			children: [value, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-0.5 text-lg text-muted",
				children: "°C"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 h-1 overflow-hidden rounded-full bg-elevated",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("temp-fill h-full rounded-full", tone === "hot" ? "bg-warn" : "bg-primary", active && "is-in"),
				style: { width: `${fill}%` }
			})
		})
	] });
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "relative overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 hero-wash" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 fin-grid opacity-70" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "stagger-in kicker sm:whitespace-nowrap",
							children: "Jasa cleaning + repasta laptop"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stagger-in",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-6xl leading-display text-fg sm:text-7xl lg:text-8xl",
								children: BRAND
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-xl font-display text-3xl leading-none text-fg sm:text-4xl lg:text-5xl",
								children: "Laptop panas bukan nasib."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "stagger-in max-w-lg text-sm leading-relaxed text-muted sm:text-base",
							children: "Interior dibongkar, debu fan dan heatsink dibersihkan, thermal paste diganti. Harga jelas. Tanpa garansi."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stagger-in flex flex-col gap-2.5 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#booking",
								className: "inline-flex h-12 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-fg transition-[opacity,transform] duration-quick ease-out hover:opacity-90 active:scale-[0.96]",
								children: "Booking via WhatsApp"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#paket",
								className: "inline-flex h-12 items-center justify-center gap-1.5 rounded-md px-5 text-sm font-medium text-fg shadow-border transition-[background-color,transform] duration-quick ease-out hover:bg-elevated active:scale-[0.96]",
								children: ["Lihat paket", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownRight, {
									className: "size-4",
									strokeWidth: 1.75
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "stagger-in flex flex-wrap gap-2",
							children: PACKAGES.map((pkg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-full bg-elevated px-3 py-1 text-xs tabular-nums text-muted shadow-border",
								children: [pkg.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-1.5 text-fg",
									children: pkg.priceLabel
								})]
							}, pkg.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "stagger-in",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TempPanel, {})
				})]
			})
		]
	});
}
function MobileCta() {
	const packageId = useBookingStore((s) => s.packageId);
	const pkg = PACKAGES.find((p) => p.id === packageId) ?? PACKAGES[1];
	const [hidden, setHidden] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const node = document.getElementById("booking");
		if (!node) return;
		const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: .18 });
		observer.observe(node);
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/92 px-4 py-3 pr-20 backdrop-blur-md transition-transform duration-fast ease-smooth-out md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]", hidden ? "translate-y-full" : "translate-y-0"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-xs text-muted",
					children: pkg.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "tabular-nums text-sm font-medium text-fg",
					children: ["Rp ", pkg.priceLabel]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#booking",
				className: "inline-flex h-11 shrink-0 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg transition-[opacity,transform] duration-quick ease-out hover:opacity-90 active:scale-[0.96]",
				children: "Booking WA"
			})]
		})
	});
}
function Packages() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "paket",
		className: "scroll-mt-14 border-b border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					kicker: "Harga",
					title: "Paket",
					body: "Pilih sesuai kondisi. Kalau ragu, ambil Clean + Repasta."
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid gap-3 lg:grid-cols-3 lg:gap-4",
					children: PACKAGES.map((pkg, i) => {
						const featured = pkg.id === "combo";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * 80,
							className: "h-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: cn("surface-card flex h-full flex-col rounded-2xl p-5", featured ? "bg-elevated lg:-translate-y-1" : "hover:-translate-y-1"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-medium text-fg",
											children: pkg.name
										}), pkg.tag ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-fg",
											children: pkg.tag
										}) : null]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-4 font-display text-5xl leading-none text-fg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mr-1 align-top text-base text-muted",
											children: "Rp"
										}), pkg.priceLabel]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm leading-relaxed text-muted",
										children: pkg.blurb
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-5 flex flex-1 flex-col gap-2",
										children: pkg.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2 text-sm text-fg",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-primary/15 text-primary",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
													className: "size-2.5",
													strokeWidth: 3
												})
											}), item]
										}, item))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => goToBooking(pkg.id),
										className: cn("mt-6 inline-flex h-11 items-center justify-center rounded-md text-sm font-medium transition-[opacity,background-color,transform] duration-quick ease-out active:scale-[0.96]", featured ? "bg-primary text-primary-fg hover:opacity-90" : "text-fg shadow-border hover:bg-elevated"),
										children: "Booking paket ini"
									})
								]
							})
						}) }, pkg.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xs text-subtle",
					children: "Semua harga dalam Rupiah. Tidak ada garansi."
				})
			]
		})
	});
}
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className: cn(className),
		"aria-hidden": "true",
		fill: "currentColor",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				className: "mark-fin",
				x: "3",
				y: "12",
				width: "5",
				height: "16",
				rx: "0.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				className: "mark-fin",
				x: "10",
				y: "4",
				width: "5",
				height: "24",
				rx: "0.6",
				opacity: "0.72",
				style: { animationDelay: "180ms" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				className: "mark-fin",
				x: "17",
				y: "8",
				width: "5",
				height: "20",
				rx: "0.6",
				style: { animationDelay: "360ms" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				className: "mark-fin",
				x: "24",
				y: "14",
				width: "5",
				height: "14",
				rx: "0.6",
				opacity: "0.42",
				style: { animationDelay: "540ms" }
			})
		]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "bg-surface pb-24 md:pb-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-6 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-2xl leading-none tracking-wide",
						children: BRAND
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: ["WhatsApp ", WHATSAPP_DISPLAY]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-sm text-sm leading-relaxed text-muted",
					children: DISCLAIMER
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 border-t border-border pt-5 text-xs text-subtle sm:flex-row sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Cleaning + repasta laptop" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Deep clean 75k · Combo 130k · Gaming 150k" })]
			})]
		})
	});
}
var LINKS = [
	{
		href: "#paket",
		id: "paket",
		label: "Paket"
	},
	{
		href: "#manfaat",
		id: "manfaat",
		label: "Manfaat"
	},
	{
		href: "#booking",
		id: "booking",
		label: "Booking"
	}
];
function SiteHeader() {
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)("top");
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		const ids = [
			"top",
			"paket",
			"manfaat",
			"booking"
		];
		const observer = new IntersectionObserver((entries) => {
			const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
			if (visible?.target.id) setActive(visible.target.id);
		}, {
			rootMargin: "-28% 0px -58% 0px",
			threshold: [
				.1,
				.3,
				.6
			]
		});
		for (const id of ids) {
			const node = document.getElementById(id);
			if (node) observer.observe(node);
		}
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: cn("sticky top-0 z-40 border-b bg-bg/80 backdrop-blur-md transition-[border-color,background-color] duration-fast ease-out", scrolled ? "border-border" : "border-transparent"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-12 max-w-6xl items-center justify-between gap-4 px-5 sm:h-14 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#top",
					className: "flex items-center gap-2 text-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-6 text-primary sm:size-7" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xl leading-none tracking-wide sm:text-2xl",
						children: BRAND
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-1 text-sm md:flex",
					children: LINKS.map((link) => {
						const isActive = active === link.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: link.href,
							className: cn("relative px-3 py-2 transition-colors duration-quick ease-out", isActive ? "text-fg" : "text-muted hover:text-fg"),
							children: [link.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("absolute inset-x-3 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-fast ease-smooth-out", isActive ? "scale-x-100" : "scale-x-0") })]
						}, link.href);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#booking",
					className: "inline-flex h-9 items-center rounded-sm bg-primary px-3.5 text-xs font-medium text-primary-fg transition-[opacity,transform] duration-quick ease-out hover:opacity-90 active:scale-[0.96] sm:text-sm",
					children: "Booking WA"
				})
			]
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-dvh bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "page-grain",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinStrip, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Packages, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Benefits, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Booking, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileCta, {})
		]
	});
}
//#endregion
export { Home as component };
