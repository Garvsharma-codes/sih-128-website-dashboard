import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { H as Bell, l as Send, s as ShieldAlert, t as X, z as CheckCheck } from "../_libs/lucide-react.mjs";
import { m as PrototypeNote, p as PageHeader, r as AdminLayout, t as ALERTS, x as StatusChip } from "./mock-Vmw7iXFn.mjs";
import { t as KpiCard } from "./KpiCard-C2k-ZSWJ.mjs";
import { t as Checkbox } from "./checkbox-kt6FvQcE.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/alerts-CEn64m1q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var AUDIENCES = [
	"Farmers",
	"Veterinarians",
	"Field Workers",
	"Officials"
];
var CHANNELS = [
	"SMS",
	"App Notification",
	"Portal Alert"
];
function Alerts() {
	const [alerts, setAlerts] = (0, import_react.useState)(ALERTS);
	const [notifyFor, setNotifyFor] = (0, import_react.useState)(null);
	const [audience, setAudience] = (0, import_react.useState)(["Farmers", "Veterinarians"]);
	const [channels, setChannels] = (0, import_react.useState)(["SMS", "Portal Alert"]);
	const [message, setMessage] = (0, import_react.useState)("");
	const [sentToday, setSentToday] = (0, import_react.useState)(23);
	const toggle = (list, set, v) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
	const tone = (s) => s === "HIGH" ? "danger" : s === "MEDIUM" ? "warning" : "success";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Alert Management",
			subtitle: "Review and issue disease and compliance alerts.",
			right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrototypeNote, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Active Alerts",
					value: alerts.filter((a) => a.status === "Active").length + 13,
					sub: "Awaiting action",
					icon: Bell,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "High Priority",
					value: 6,
					sub: "Immediate response",
					icon: ShieldAlert,
					tone: "danger"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Sent Today",
					value: sentToday,
					sub: "Notifications issued",
					icon: Send
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Resolved",
					value: 11,
					sub: "Closed this week",
					icon: CheckCheck,
					tone: "success"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mt-4 grid gap-3",
			children: alerts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
				className: "gov-card border-l-4 p-4",
				style: { borderLeftColor: a.severity === "HIGH" ? "var(--danger)" : a.severity === "MEDIUM" ? "var(--warning)" : "var(--success)" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-navy text-base font-bold uppercase",
										children: a.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
										label: `Severity: ${a.severity}`,
										tone: tone(a.severity)
									}),
									!a.read && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
										label: "Unread",
										tone: "info"
									}),
									a.status === "Resolved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
										label: "Resolved",
										tone: "success"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground mt-1 text-sm",
								children: a.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground mt-1 text-xs",
								children: [
									a.id,
									" • Location: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground font-semibold",
										children: a.location
									}),
									" ",
									"• ",
									a.time
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => {
								setAlerts((prev) => prev.map((x) => x.id === a.id ? {
									...x,
									read: true
								} : x));
								toast.info(`Alert ${a.id} marked as read.`);
							},
							children: "Review"
						}), a.status === "Active" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							className: "bg-navy hover:bg-govblue",
							onClick: () => {
								setNotifyFor(a);
								setMessage(`${a.title}: ${a.description} Location: ${a.location}.`);
							},
							children: "Notify"
						})]
					})]
				})
			}, a.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: !!notifyFor,
			onOpenChange: (o) => !o && setNotifyFor(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "max-w-lg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Send Alert" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Demonstration only — no real messages are sent from this prototype." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "section-title mb-1",
							children: "Audience"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2",
							children: AUDIENCES.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: audience.includes(a),
									onCheckedChange: () => toggle(audience, setAudience, a)
								}), a]
							}, a))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "section-title mb-1",
							children: "Channel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-4",
							children: CHANNELS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									checked: channels.includes(c),
									onCheckedChange: () => toggle(channels, setChannels, c)
								}), c]
							}, c))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "alertMessage",
							children: "Message"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "alertMessage",
							rows: 4,
							value: message,
							onChange: (e) => setMessage(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						onClick: () => setNotifyFor(null),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "bg-navy hover:bg-govblue",
						onClick: () => {
							setSentToday((n) => n + 1);
							setAlerts((prev) => prev.map((x) => x.id === notifyFor?.id ? {
								...x,
								read: true
							} : x));
							setNotifyFor(null);
							toast.success("Demo alert generated successfully.");
						},
						children: "SEND DEMO ALERT"
					})] })
				]
			})
		})
	] });
}
//#endregion
export { Alerts as component };
