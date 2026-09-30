import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { a as Label2, c as Root2, d as SubTrigger2, f as Trigger, i as ItemIndicator2, l as Separator2, n as Content2, o as Portal2, r as Item2, s as RadioItem2, t as CheckboxItem2, u as SubContent2 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
import { i as TooltipTrigger, n as TooltipContent, t as Tooltip } from "./tooltip-0uxD0LRD.mjs";
import { _ as useNavigate, g as Link, l as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Circle, D as FileChartColumnIncreasing, E as FileSearch, G as Activity, H as Bell, I as ChevronRight, M as CircleQuestionMark, N as CircleDot, P as CircleCheck, R as Check, a as Syringe, c as ServerCog, g as Menu, i as TriangleAlert, j as CircleUserRound, k as Clock, m as Pill, o as ShieldCheck, s as ShieldAlert, t as X, v as Map, w as FlaskConical, x as LayoutDashboard, y as LogOut } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mock-Vmw7iXFn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DropdownMenu = Root2;
var DropdownMenuTrigger = Trigger;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SubTrigger2, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = SubTrigger2.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubContent2, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = SubContent2.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = Content2.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = Item2.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CheckboxItem2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIndicator2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = CheckboxItem2.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioItem2, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemIndicator2, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = RadioItem2.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label2, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = Label2.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator2, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = Separator2.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
var NAV = [
	{
		to: "/admin/dashboard",
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/admin/surveillance",
		label: "Disease Surveillance",
		icon: Activity
	},
	{
		to: "/admin/outbreaks",
		label: "Outbreaks",
		icon: Map
	},
	{
		to: "/admin/risk-analysis",
		label: "AI Risk Analysis",
		icon: TriangleAlert
	},
	{
		to: "/admin/cases",
		label: "Cases",
		icon: FileSearch
	},
	{
		to: "/admin/laboratory",
		label: "Laboratory",
		icon: FlaskConical
	},
	{
		to: "/admin/drug-monitoring",
		label: "Drug & MRL Monitoring",
		icon: Pill
	},
	{
		to: "/admin/vaccination",
		label: "Vaccination",
		icon: Syringe
	},
	{
		to: "/admin/alerts",
		label: "Alerts",
		icon: Bell
	},
	{
		to: "/admin/reports",
		label: "Reports",
		icon: FileChartColumnIncreasing
	}
];
function JeevSarthiMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-navy-foreground/10 ring-1 ring-navy-foreground/25", className),
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-6 text-saffron" })
	});
}
function TopStrip() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-navy/95 text-navy-foreground/85 text-xs",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-2 px-4 py-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Government Digital Livestock Health Initiative" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				"aria-label": "Utility",
				className: "flex items-center gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "hover:text-saffron underline-offset-2 hover:underline",
						children: "Accessibility"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "hover:text-saffron underline-offset-2 hover:underline",
						children: "हिंदी"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "hover:text-saffron underline-offset-2 hover:underline",
						children: "Help"
					})
				]
			})]
		})
	});
}
function Header({ onMenu }) {
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopStrip, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-navy text-navy-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-[1800px] items-center gap-3 px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							className: "text-navy-foreground hover:bg-navy-foreground/10 lg:hidden",
							onClick: onMenu,
							"aria-label": "Open navigation menu",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JeevSarthiMark, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-xl leading-none font-bold tracking-wide",
									children: "JEEVSARTHI"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden text-xs opacity-80 sm:inline",
									children: "Livestock Health & Disease Monitoring"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 truncate text-xs opacity-75",
								children: "AI-Enabled Livestock Health & Drug Compliance Platform"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "border-saffron/60 text-saffron hidden rounded-sm border px-2 py-1 text-[11px] font-bold tracking-widest md:inline",
									children: "ADMIN PORTAL"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "hover:bg-navy-foreground/10 flex items-center gap-2 rounded-md px-2 py-1 text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUserRound, {
											className: "size-8",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "hidden text-xs leading-tight sm:block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block font-semibold",
												children: "District Animal Husbandry Officer"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block opacity-75",
												children: "Amravati Division"
											})]
										})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
									align: "end",
									className: "w-60",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel, { children: "District Animal Husbandry Officer" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, { children: "Administrator Profile" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, { children: "System Status" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, { children: "Help & Support" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
											onSelect: () => navigate({ to: "/admin/login" }),
											children: "Logout"
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									className: "text-navy hidden bg-white md:inline-flex",
									onClick: () => navigate({ to: "/admin/login" }),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), " Logout"]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tricolour-rule" })
		]
	});
}
function SidebarNav({ onNavigate }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-sidebar-border border-b px-4 py-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sidebar-foreground/70 text-[11px] font-bold tracking-[0.18em]",
					children: "JEEVSARTHI ADMIN"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Main",
				className: "flex-1 overflow-y-auto py-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: NAV.map((item) => {
					const active = pathname === item.to;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						onClick: onNavigate,
						className: cn("relative flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150", active ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold" : "text-sidebar-foreground/85 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"),
						children: [
							active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "bg-saffron absolute top-0 bottom-0 left-0 w-1",
								"aria-hidden": true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
								className: "size-4 shrink-0",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: item.label
							})
						]
					}) }, item.to);
				}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-sidebar-border text-sidebar-foreground/80 border-t py-2 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 px-4 py-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServerCog, {
								className: "size-4",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "System Status" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "bg-india-green ml-auto size-2 rounded-full",
								"aria-hidden": true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px]",
								children: "Online"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "hover:bg-sidebar-accent/60 flex w-full items-center gap-3 px-4 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, {
							className: "size-4",
							"aria-hidden": "true"
						}), "Help & Support"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "hover:bg-sidebar-accent/60 flex w-full items-center gap-3 px-4 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleUserRound, {
							className: "size-4",
							"aria-hidden": "true"
						}), "Administrator Profile"]
					})
				]
			})
		]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-border bg-navy text-navy-foreground mt-8 border-t",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tricolour-rule" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-[1800px] gap-6 px-4 py-6 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JeevSarthiMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-base font-bold",
						children: "JeevSarthi"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs opacity-80",
						children: "Livestock Health & Disease Monitoring"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Footer",
					className: "flex flex-wrap gap-x-6 gap-y-2 text-sm md:justify-end",
					children: [
						"About JeevSarthi",
						"Accessibility",
						"Privacy",
						"Terms",
						"Help",
						"Contact"
					].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "hover:text-saffron underline-offset-2 hover:underline",
						children: l
					}, l))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-navy-foreground/15 border-t",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1800px] px-4 py-3 text-xs opacity-80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Smart India Hackathon 2026 Prototype" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Demonstration interface — not an official government service." })]
				})
			})
		]
	});
}
function PageHeader({ title, subtitle, right }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-5 flex flex-wrap items-end justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "page-title",
			children: title
		}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground mt-1 text-sm",
			children: subtitle
		})] }), right && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: right
		})]
	});
}
function PrototypeNote({ label = "Prototype interface • Demonstration data" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "bg-warning-soft text-warning border-warning/30 inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-[11px] font-semibold",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
				className: "size-3.5",
				"aria-hidden": "true"
			}), label]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, { children: "All figures shown are demonstration data for a hackathon prototype." })] });
}
function AdminLayout({ children }) {
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-background flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, { onMenu: () => setMobileOpen(true) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex w-full max-w-[1800px] flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
						className: "bg-sidebar sticky top-[104px] hidden h-[calc(100vh-104px)] w-64 shrink-0 lg:block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarNav, {})
					}),
					mobileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fixed inset-0 z-50 lg:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "bg-navy/50 absolute inset-0",
							"aria-label": "Close navigation",
							onClick: () => setMobileOpen(false)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-sidebar absolute top-0 bottom-0 left-0 w-72 shadow-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-end p-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "text-sidebar-foreground",
									onClick: () => setMobileOpen(false),
									"aria-label": "Close navigation menu",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarNav, { onNavigate: () => setMobileOpen(false) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						className: "min-w-0 flex-1 px-4 py-5 lg:px-6",
						children
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
var toneClasses = {
	danger: "bg-danger-soft text-danger border-danger/30",
	warning: "bg-warning-soft text-warning border-warning/30",
	success: "bg-success-soft text-success border-success/30",
	info: "bg-info-soft text-govblue border-govblue/30",
	neutral: "bg-muted text-muted-foreground border-border"
};
var toneIcon = {
	danger: ShieldAlert,
	warning: TriangleAlert,
	success: CircleCheck,
	info: Clock,
	neutral: CircleDot
};
/** Status is always conveyed with an icon AND text, never colour alone. */
function StatusChip({ label, tone = "neutral", className, icon: IconOverride }) {
	const Icon = IconOverride ?? toneIcon[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-xs font-semibold whitespace-nowrap", toneClasses[tone], className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "size-3.5 shrink-0",
			"aria-hidden": "true"
		}), label]
	});
}
function riskTone(risk) {
	const r = risk.toLowerCase();
	if (r.startsWith("high")) return "danger";
	if (r.startsWith("medium")) return "warning";
	if (r.startsWith("low")) return "success";
	return "neutral";
}
function statusTone(status) {
	switch (status) {
		case "Positive":
		case "ACTIVE WITHDRAWAL":
		case "Priority":
		case "High Priority": return "danger";
		case "Testing":
		case "Pending":
		case "Awaiting Lab":
		case "Under Review":
		case "Under Investigation":
		case "REVIEW REQUIRED":
		case "Needs Attention": return "warning";
		case "Completed":
		case "Negative":
		case "Verified":
		case "Resolved":
		case "CLEARED":
		case "Good":
		case "Ready": return "success";
		default: return "neutral";
	}
}
var LAST_UPDATED = "30 Sep 2026 | 14:30 IST";
var DISEASES = [
	{
		code: "FMD",
		name: "Foot and Mouth Disease"
	},
	{
		code: "LSD",
		name: "Lumpy Skin Disease"
	},
	{
		code: "HS",
		name: "Haemorrhagic Septicaemia"
	},
	{
		code: "PPR",
		name: "Peste des Petits Ruminants"
	}
];
var ANIMALS = [
	"Cow",
	"Buffalo",
	"Goat",
	"Sheep"
];
/** Marker coordinates are laid out on the 800x500 stylised state map. */
var DISTRICTS = [
	{
		id: "amravati",
		name: "Amravati",
		x: 520,
		y: 175,
		risk: "High",
		activeCases: 18,
		highRisk: 5,
		vaccination: 73,
		majorRisk: "LSD"
	},
	{
		id: "nagpur",
		name: "Nagpur",
		x: 620,
		y: 175,
		risk: "Medium",
		activeCases: 12,
		highRisk: 3,
		vaccination: 81,
		majorRisk: "FMD"
	},
	{
		id: "yavatmal",
		name: "Yavatmal",
		x: 530,
		y: 255,
		risk: "High",
		activeCases: 16,
		highRisk: 4,
		vaccination: 68,
		majorRisk: "LSD"
	},
	{
		id: "nanded",
		name: "Nanded",
		x: 480,
		y: 300,
		risk: "Medium",
		activeCases: 9,
		highRisk: 2,
		vaccination: 76,
		majorRisk: "PPR"
	},
	{
		id: "latur",
		name: "Latur",
		x: 430,
		y: 320,
		risk: "Medium",
		activeCases: 11,
		highRisk: 2,
		vaccination: 74,
		majorRisk: "HS"
	},
	{
		id: "solapur",
		name: "Solapur",
		x: 320,
		y: 350,
		risk: "Low",
		activeCases: 5,
		highRisk: 0,
		vaccination: 88,
		majorRisk: "FMD"
	},
	{
		id: "pune",
		name: "Pune",
		x: 215,
		y: 300,
		risk: "Low",
		activeCases: 6,
		highRisk: 1,
		vaccination: 90,
		majorRisk: "FMD"
	},
	{
		id: "nashik",
		name: "Nashik",
		x: 200,
		y: 210,
		risk: "Medium",
		activeCases: 10,
		highRisk: 2,
		vaccination: 79,
		majorRisk: "LSD"
	},
	{
		id: "jalgaon",
		name: "Jalgaon",
		x: 330,
		y: 160,
		risk: "High",
		activeCases: 14,
		highRisk: 4,
		vaccination: 66,
		majorRisk: "FMD"
	},
	{
		id: "dhule",
		name: "Dhule",
		x: 250,
		y: 150,
		risk: "Medium",
		activeCases: 8,
		highRisk: 1,
		vaccination: 72,
		majorRisk: "HS"
	},
	{
		id: "nandurbar",
		name: "Nandurbar",
		x: 200,
		y: 128,
		risk: "Medium",
		activeCases: 7,
		highRisk: 1,
		vaccination: 70,
		majorRisk: "PPR"
	},
	{
		id: "aurangabad",
		name: "Chh. Sambhajinagar",
		x: 330,
		y: 230,
		risk: "Medium",
		activeCases: 13,
		highRisk: 3,
		vaccination: 75,
		majorRisk: "LSD"
	},
	{
		id: "beed",
		name: "Beed",
		x: 355,
		y: 300,
		risk: "Low",
		activeCases: 4,
		highRisk: 0,
		vaccination: 84,
		majorRisk: "HS"
	},
	{
		id: "akola",
		name: "Akola",
		x: 470,
		y: 198,
		risk: "High",
		activeCases: 15,
		highRisk: 4,
		vaccination: 69,
		majorRisk: "LSD"
	},
	{
		id: "buldhana",
		name: "Buldhana",
		x: 420,
		y: 192,
		risk: "Medium",
		activeCases: 9,
		highRisk: 2,
		vaccination: 77,
		majorRisk: "FMD"
	},
	{
		id: "wardha",
		name: "Wardha",
		x: 580,
		y: 215,
		risk: "Low",
		activeCases: 3,
		highRisk: 0,
		vaccination: 86,
		majorRisk: "FMD"
	},
	{
		id: "chandrapur",
		name: "Chandrapur",
		x: 620,
		y: 272,
		risk: "Medium",
		activeCases: 8,
		highRisk: 1,
		vaccination: 73,
		majorRisk: "PPR"
	},
	{
		id: "gadchiroli",
		name: "Gadchiroli",
		x: 678,
		y: 290,
		risk: "Low",
		activeCases: 2,
		highRisk: 0,
		vaccination: 82,
		majorRisk: "HS"
	},
	{
		id: "bhandara",
		name: "Bhandara",
		x: 668,
		y: 176,
		risk: "Low",
		activeCases: 3,
		highRisk: 0,
		vaccination: 87,
		majorRisk: "FMD"
	},
	{
		id: "kolhapur",
		name: "Kolhapur",
		x: 235,
		y: 398,
		risk: "Low",
		activeCases: 4,
		highRisk: 1,
		vaccination: 91,
		majorRisk: "FMD"
	},
	{
		id: "sangli",
		name: "Sangli",
		x: 268,
		y: 380,
		risk: "Low",
		activeCases: 3,
		highRisk: 0,
		vaccination: 89,
		majorRisk: "HS"
	},
	{
		id: "satara",
		name: "Satara",
		x: 215,
		y: 348,
		risk: "Low",
		activeCases: 5,
		highRisk: 1,
		vaccination: 85,
		majorRisk: "FMD"
	},
	{
		id: "ratnagiri",
		name: "Ratnagiri",
		x: 152,
		y: 358,
		risk: "Low",
		activeCases: 2,
		highRisk: 0,
		vaccination: 83,
		majorRisk: "PPR"
	},
	{
		id: "raigad",
		name: "Raigad",
		x: 142,
		y: 300,
		risk: "Low",
		activeCases: 3,
		highRisk: 0,
		vaccination: 80,
		majorRisk: "HS"
	},
	{
		id: "thane",
		name: "Thane",
		x: 130,
		y: 238,
		risk: "Medium",
		activeCases: 7,
		highRisk: 1,
		vaccination: 78,
		majorRisk: "LSD"
	},
	{
		id: "palghar",
		name: "Palghar",
		x: 112,
		y: 202,
		risk: "Medium",
		activeCases: 6,
		highRisk: 1,
		vaccination: 76,
		majorRisk: "LSD"
	},
	{
		id: "ahmednagar",
		name: "Ahilyanagar",
		x: 275,
		y: 270,
		risk: "Medium",
		activeCases: 10,
		highRisk: 2,
		vaccination: 79,
		majorRisk: "FMD"
	},
	{
		id: "parbhani",
		name: "Parbhani",
		x: 420,
		y: 265,
		risk: "Medium",
		activeCases: 8,
		highRisk: 2,
		vaccination: 71,
		majorRisk: "PPR"
	}
];
/** Simplified, stylised outline of Maharashtra (viewBox 0 0 800 500). */
var MAHARASHTRA_PATH = "M60,152 L118,112 L188,122 L236,96 L300,112 L352,86 L420,96 L470,72 L540,86 L600,70 L662,96 L722,122 L742,172 L702,216 L722,266 L682,302 L620,302 L580,336 L520,330 L470,360 L430,342 L380,372 L330,400 L300,440 L250,430 L214,390 L180,360 L150,300 L110,270 L80,216 Z";
var ALERTS = [
	{
		id: "ALT-2041",
		title: "Disease Cluster Detected",
		description: "12 suspected cases identified within the monitored area.",
		severity: "HIGH",
		location: "Amravati",
		time: "30 Sep 2026, 13:10 IST",
		read: false,
		status: "Active"
	},
	{
		id: "ALT-2040",
		title: "Low Vaccination Coverage",
		description: "Vaccination coverage below the target threshold for this quarter.",
		severity: "MEDIUM",
		location: "Yavatmal",
		time: "30 Sep 2026, 11:45 IST",
		read: false,
		status: "Active"
	},
	{
		id: "ALT-2039",
		title: "Drug Withdrawal Alert",
		description: "3 animals are currently under an active withdrawal period.",
		severity: "HIGH",
		location: "Akola",
		time: "30 Sep 2026, 09:20 IST",
		read: false,
		status: "Active"
	},
	{
		id: "ALT-2038",
		title: "Sample Backlog at District Laboratory",
		description: "24 samples are pending processing beyond the standard turnaround.",
		severity: "MEDIUM",
		location: "Nagpur",
		time: "29 Sep 2026, 17:05 IST",
		read: true,
		status: "Active"
	},
	{
		id: "ALT-2035",
		title: "FMD Ring Vaccination Completed",
		description: "Response action closed for the reported cluster.",
		severity: "LOW",
		location: "Jalgaon",
		time: "28 Sep 2026, 15:30 IST",
		read: true,
		status: "Resolved"
	}
];
var DISEASE_TREND = {
	FMD: [
		{
			year: "2021",
			cases: 340
		},
		{
			year: "2022",
			cases: 410
		},
		{
			year: "2023",
			cases: 286
		},
		{
			year: "2024",
			cases: 352
		},
		{
			year: "2025",
			cases: 298
		}
	],
	LSD: [
		{
			year: "2021",
			cases: 120
		},
		{
			year: "2022",
			cases: 480
		},
		{
			year: "2023",
			cases: 620
		},
		{
			year: "2024",
			cases: 505
		},
		{
			year: "2025",
			cases: 430
		}
	],
	HS: [
		{
			year: "2021",
			cases: 210
		},
		{
			year: "2022",
			cases: 185
		},
		{
			year: "2023",
			cases: 240
		},
		{
			year: "2024",
			cases: 198
		},
		{
			year: "2025",
			cases: 176
		}
	],
	PPR: [
		{
			year: "2021",
			cases: 265
		},
		{
			year: "2022",
			cases: 302
		},
		{
			year: "2023",
			cases: 278
		},
		{
			year: "2024",
			cases: 330
		},
		{
			year: "2025",
			cases: 289
		}
	]
};
var SURVEILLANCE = [
	{
		id: "SR-5101",
		disease: "LSD",
		district: "Amravati",
		animal: "Cow",
		cases: 18,
		risk: "High",
		lastReported: "30 Sep 2026",
		daysAgo: 0
	},
	{
		id: "SR-5102",
		disease: "LSD",
		district: "Akola",
		animal: "Buffalo",
		cases: 11,
		risk: "High",
		lastReported: "29 Sep 2026",
		daysAgo: 1
	},
	{
		id: "SR-5103",
		disease: "FMD",
		district: "Jalgaon",
		animal: "Cow",
		cases: 14,
		risk: "High",
		lastReported: "29 Sep 2026",
		daysAgo: 1
	},
	{
		id: "SR-5104",
		disease: "FMD",
		district: "Nashik",
		animal: "Buffalo",
		cases: 6,
		risk: "Medium",
		lastReported: "28 Sep 2026",
		daysAgo: 2
	},
	{
		id: "SR-5105",
		disease: "PPR",
		district: "Nanded",
		animal: "Goat",
		cases: 9,
		risk: "Medium",
		lastReported: "27 Sep 2026",
		daysAgo: 3
	},
	{
		id: "SR-5106",
		disease: "PPR",
		district: "Parbhani",
		animal: "Sheep",
		cases: 8,
		risk: "Medium",
		lastReported: "26 Sep 2026",
		daysAgo: 4
	},
	{
		id: "SR-5107",
		disease: "HS",
		district: "Latur",
		animal: "Buffalo",
		cases: 7,
		risk: "Medium",
		lastReported: "25 Sep 2026",
		daysAgo: 5
	},
	{
		id: "SR-5108",
		disease: "HS",
		district: "Beed",
		animal: "Cow",
		cases: 4,
		risk: "Low",
		lastReported: "22 Sep 2026",
		daysAgo: 8
	},
	{
		id: "SR-5109",
		disease: "LSD",
		district: "Yavatmal",
		animal: "Cow",
		cases: 12,
		risk: "High",
		lastReported: "30 Sep 2026",
		daysAgo: 0
	},
	{
		id: "SR-5110",
		disease: "FMD",
		district: "Pune",
		animal: "Cow",
		cases: 5,
		risk: "Low",
		lastReported: "18 Sep 2026",
		daysAgo: 12
	},
	{
		id: "SR-5111",
		disease: "PPR",
		district: "Solapur",
		animal: "Goat",
		cases: 6,
		risk: "Low",
		lastReported: "12 Sep 2026",
		daysAgo: 18
	},
	{
		id: "SR-5112",
		disease: "HS",
		district: "Nagpur",
		animal: "Buffalo",
		cases: 6,
		risk: "Medium",
		lastReported: "24 Sep 2026",
		daysAgo: 6
	}
];
var CLUSTERS = [
	{
		id: "JS-1048",
		disease: "Lumpy Skin Disease",
		district: "Amravati",
		area: "Chandur Bazar Village Cluster",
		cases: 12,
		risk: "High",
		priority: "High Priority",
		updated: "30 Sep 2026",
		radius: 34
	},
	{
		id: "JS-1049",
		disease: "Lumpy Skin Disease",
		district: "Akola",
		area: "Balapur Block Cluster",
		cases: 9,
		risk: "High",
		priority: "High Priority",
		updated: "30 Sep 2026",
		radius: 28
	},
	{
		id: "JS-1050",
		disease: "Foot and Mouth Disease",
		district: "Jalgaon",
		area: "Bhusawal Rural Cluster",
		cases: 11,
		risk: "High",
		priority: "High Priority",
		updated: "29 Sep 2026",
		radius: 30
	},
	{
		id: "JS-1051",
		disease: "Lumpy Skin Disease",
		district: "Yavatmal",
		area: "Pusad Village Cluster",
		cases: 8,
		risk: "High",
		priority: "Under Investigation",
		updated: "29 Sep 2026",
		radius: 26
	},
	{
		id: "JS-1052",
		disease: "Peste des Petits Ruminants",
		district: "Nanded",
		area: "Kandhar Block Cluster",
		cases: 7,
		risk: "Medium",
		priority: "Under Investigation",
		updated: "28 Sep 2026",
		radius: 24
	},
	{
		id: "JS-1053",
		disease: "Haemorrhagic Septicaemia",
		district: "Latur",
		area: "Ausa Village Cluster",
		cases: 6,
		risk: "Medium",
		priority: "Under Investigation",
		updated: "28 Sep 2026",
		radius: 22
	},
	{
		id: "JS-1054",
		disease: "Foot and Mouth Disease",
		district: "Nashik",
		area: "Dindori Block Cluster",
		cases: 5,
		risk: "Medium",
		priority: "Under Investigation",
		updated: "27 Sep 2026",
		radius: 22
	},
	{
		id: "JS-1055",
		disease: "Peste des Petits Ruminants",
		district: "Parbhani",
		area: "Jintur Village Cluster",
		cases: 5,
		risk: "Medium",
		priority: "High Priority",
		updated: "27 Sep 2026",
		radius: 20
	},
	{
		id: "JS-1056",
		disease: "Lumpy Skin Disease",
		district: "Nagpur",
		area: "Katol Rural Cluster",
		cases: 4,
		risk: "Medium",
		priority: "High Priority",
		updated: "26 Sep 2026",
		radius: 20
	},
	{
		id: "JS-1057",
		disease: "Foot and Mouth Disease",
		district: "Pune",
		area: "Junnar Block Cluster",
		cases: 3,
		risk: "Low",
		priority: "Resolved",
		updated: "24 Sep 2026",
		radius: 18
	},
	{
		id: "JS-1058",
		disease: "Haemorrhagic Septicaemia",
		district: "Kolhapur",
		area: "Shirol Village Cluster",
		cases: 3,
		risk: "Low",
		priority: "Resolved",
		updated: "22 Sep 2026",
		radius: 18
	},
	{
		id: "JS-1059",
		disease: "Peste des Petits Ruminants",
		district: "Solapur",
		area: "Barshi Block Cluster",
		cases: 2,
		risk: "Low",
		priority: "Resolved",
		updated: "20 Sep 2026",
		radius: 16
	}
];
var RISK_FACTORS = [
	{
		label: "Previous Outbreaks",
		level: "High",
		value: 85
	},
	{
		label: "Animal Density",
		level: "High",
		value: 78
	},
	{
		label: "Recent Cases",
		level: "Medium",
		value: 58
	},
	{
		label: "Weather Conditions",
		level: "Medium",
		value: 52
	},
	{
		label: "Vaccination Coverage",
		level: "Low",
		value: 31
	}
];
var RISK_FORECAST = [
	{
		day: "01 Oct",
		score: 72,
		band: "High"
	},
	{
		day: "02 Oct",
		score: 76,
		band: "High"
	},
	{
		day: "03 Oct",
		score: 68,
		band: "Medium"
	},
	{
		day: "04 Oct",
		score: 61,
		band: "Medium"
	},
	{
		day: "05 Oct",
		score: 58,
		band: "Medium"
	},
	{
		day: "06 Oct",
		score: 49,
		band: "Medium"
	},
	{
		day: "07 Oct",
		score: 38,
		band: "Low"
	}
];
var CASES = [
	{
		id: "JS-10482",
		animal: "Cow",
		animalId: "COW-1024",
		disease: "Suspected Lumpy Skin Disease",
		location: "Chandur Bazar",
		district: "Amravati",
		risk: "High",
		status: "Awaiting Lab",
		updated: "30 Sep 2026",
		stage: 3,
		reportedBy: "Field Worker — R. Patil"
	},
	{
		id: "JS-10483",
		animal: "Buffalo",
		animalId: "BUF-2041",
		disease: "Foot and Mouth Disease",
		location: "Bhusawal",
		district: "Jalgaon",
		risk: "Medium",
		status: "Under Review",
		updated: "30 Sep 2026",
		stage: 2,
		reportedBy: "Veterinarian — Dr. S. Kale"
	},
	{
		id: "JS-10484",
		animal: "Goat",
		animalId: "GOAT-1022",
		disease: "Peste des Petits Ruminants",
		location: "Kandhar",
		district: "Nanded",
		risk: "High",
		status: "Verified",
		updated: "29 Sep 2026",
		stage: 5,
		reportedBy: "Veterinarian — Dr. A. Deshmukh"
	},
	{
		id: "JS-10485",
		animal: "Cow",
		animalId: "COW-1188",
		disease: "Suspected Lumpy Skin Disease",
		location: "Balapur",
		district: "Akola",
		risk: "High",
		status: "Awaiting Lab",
		updated: "29 Sep 2026",
		stage: 4,
		reportedBy: "Field Worker — M. Shinde"
	},
	{
		id: "JS-10486",
		animal: "Sheep",
		animalId: "SHP-3012",
		disease: "Sheep Pox",
		location: "Jintur",
		district: "Parbhani",
		risk: "Medium",
		status: "Under Review",
		updated: "28 Sep 2026",
		stage: 2,
		reportedBy: "Farmer Report"
	},
	{
		id: "JS-10487",
		animal: "Buffalo",
		animalId: "BUF-2110",
		disease: "Haemorrhagic Septicaemia",
		location: "Ausa",
		district: "Latur",
		risk: "Medium",
		status: "Verified",
		updated: "28 Sep 2026",
		stage: 5,
		reportedBy: "Veterinarian — Dr. P. Jadhav"
	},
	{
		id: "JS-10488",
		animal: "Cow",
		animalId: "COW-1301",
		disease: "Foot and Mouth Disease",
		location: "Dindori",
		district: "Nashik",
		risk: "Low",
		status: "Closed",
		updated: "26 Sep 2026",
		stage: 6,
		reportedBy: "Field Worker — K. Bhosale"
	},
	{
		id: "JS-10489",
		animal: "Goat",
		animalId: "GOAT-1140",
		disease: "Enterotoxaemia",
		location: "Barshi",
		district: "Solapur",
		risk: "Low",
		status: "Closed",
		updated: "24 Sep 2026",
		stage: 6,
		reportedBy: "Farmer Report"
	}
];
var CASE_STAGES = [
	"Report Submitted",
	"Veterinary Verification",
	"Sample Collected",
	"Laboratory Testing",
	"Result",
	"Response Action"
];
var SAMPLES = [
	{
		id: "JS-1021",
		animalId: "COW-1024",
		disease: "LSD",
		collected: "28 Sep 2026",
		lab: "District Lab, Amravati",
		collectedBy: "Dr. S. Kale",
		status: "Testing",
		result: "Awaited"
	},
	{
		id: "JS-1022",
		animalId: "BUF-2011",
		disease: "FMD",
		collected: "27 Sep 2026",
		lab: "District Lab, Jalgaon",
		collectedBy: "Dr. R. Pawar",
		status: "Completed",
		result: "Negative"
	},
	{
		id: "JS-1023",
		animalId: "GOAT-1022",
		disease: "PPR",
		collected: "27 Sep 2026",
		lab: "Regional Lab, Pune",
		collectedBy: "Dr. A. Deshmukh",
		status: "Positive",
		result: "Positive — PPR antigen detected"
	},
	{
		id: "JS-1024",
		animalId: "COW-1188",
		disease: "LSD",
		collected: "29 Sep 2026",
		lab: "District Lab, Akola",
		collectedBy: "Dr. N. Wagh",
		status: "Pending",
		result: "Awaited"
	},
	{
		id: "JS-1025",
		animalId: "SHP-3012",
		disease: "Sheep Pox",
		collected: "26 Sep 2026",
		lab: "Regional Lab, Nagpur",
		collectedBy: "Dr. V. Rane",
		status: "Testing",
		result: "Awaited"
	},
	{
		id: "JS-1026",
		animalId: "BUF-2110",
		disease: "HS",
		collected: "25 Sep 2026",
		lab: "District Lab, Latur",
		collectedBy: "Dr. P. Jadhav",
		status: "Negative",
		result: "Negative"
	},
	{
		id: "JS-1027",
		animalId: "COW-1301",
		disease: "FMD",
		collected: "24 Sep 2026",
		lab: "District Lab, Nashik",
		collectedBy: "Dr. K. More",
		status: "Completed",
		result: "Negative"
	},
	{
		id: "JS-1028",
		animalId: "GOAT-1140",
		disease: "Enterotoxaemia",
		collected: "23 Sep 2026",
		lab: "Regional Lab, Pune",
		collectedBy: "Dr. S. Gaikwad",
		status: "Positive",
		result: "Positive — Clostridial toxin detected"
	}
];
var DRUG_RECORDS = [
	{
		animalId: "COW-1024",
		species: "Cow",
		medicine: "Oxytetracycline (Medicine A)",
		dose: "10 ml",
		prescribed: "28 Sep 2026",
		withdrawal: "5 Days",
		remainingDays: 5,
		status: "ACTIVE WITHDRAWAL",
		district: "Amravati",
		vet: "Dr. S. Kale"
	},
	{
		animalId: "BUF-2041",
		species: "Buffalo",
		medicine: "Enrofloxacin (Medicine B)",
		dose: "15 ml",
		prescribed: "29 Sep 2026",
		withdrawal: "3 Days",
		remainingDays: 3,
		status: "ACTIVE WITHDRAWAL",
		district: "Jalgaon",
		vet: "Dr. R. Pawar"
	},
	{
		animalId: "GOAT-1022",
		species: "Goat",
		medicine: "Sulphadimidine (Medicine C)",
		dose: "5 ml",
		prescribed: "27 Sep 2026",
		withdrawal: "Completed",
		remainingDays: 0,
		status: "CLEARED",
		district: "Nanded",
		vet: "Dr. A. Deshmukh"
	},
	{
		animalId: "COW-1188",
		species: "Cow",
		medicine: "Ceftiofur (Medicine D)",
		dose: "12 ml",
		prescribed: "29 Sep 2026",
		withdrawal: "7 Days",
		remainingDays: 7,
		status: "REVIEW REQUIRED",
		district: "Akola",
		vet: "Dr. N. Wagh"
	},
	{
		animalId: "BUF-2110",
		species: "Buffalo",
		medicine: "Oxytetracycline (Medicine A)",
		dose: "18 ml",
		prescribed: "26 Sep 2026",
		withdrawal: "2 Days",
		remainingDays: 2,
		status: "ACTIVE WITHDRAWAL",
		district: "Latur",
		vet: "Dr. P. Jadhav"
	},
	{
		animalId: "SHP-3012",
		species: "Sheep",
		medicine: "Ivermectin (Medicine E)",
		dose: "3 ml",
		prescribed: "25 Sep 2026",
		withdrawal: "Completed",
		remainingDays: 0,
		status: "CLEARED",
		district: "Parbhani",
		vet: "Dr. V. Rane"
	},
	{
		animalId: "COW-1301",
		species: "Cow",
		medicine: "Enrofloxacin (Medicine B)",
		dose: "14 ml",
		prescribed: "30 Sep 2026",
		withdrawal: "4 Days",
		remainingDays: 4,
		status: "ACTIVE WITHDRAWAL",
		district: "Nashik",
		vet: "Dr. K. More"
	},
	{
		animalId: "GOAT-1140",
		species: "Goat",
		medicine: "Tylosin (Medicine F)",
		dose: "4 ml",
		prescribed: "28 Sep 2026",
		withdrawal: "6 Days",
		remainingDays: 6,
		status: "REVIEW REQUIRED",
		district: "Solapur",
		vet: "Dr. S. Gaikwad"
	},
	{
		animalId: "BUF-2210",
		species: "Buffalo",
		medicine: "Sulphadimidine (Medicine C)",
		dose: "16 ml",
		prescribed: "24 Sep 2026",
		withdrawal: "Completed",
		remainingDays: 0,
		status: "CLEARED",
		district: "Nagpur",
		vet: "Dr. M. Thakre"
	}
];
var VACCINATION = [
	{
		district: "Pune",
		target: 12e3,
		vaccinated: 10400,
		coverage: 87,
		status: "Good"
	},
	{
		district: "Kolhapur",
		target: 9800,
		vaccinated: 8900,
		coverage: 91,
		status: "Good"
	},
	{
		district: "Nashik",
		target: 11500,
		vaccinated: 9100,
		coverage: 79,
		status: "Needs Attention"
	},
	{
		district: "Nagpur",
		target: 10200,
		vaccinated: 8260,
		coverage: 81,
		status: "Good"
	},
	{
		district: "Amravati",
		target: 9500,
		vaccinated: 6935,
		coverage: 73,
		status: "Needs Attention"
	},
	{
		district: "Akola",
		target: 8600,
		vaccinated: 5934,
		coverage: 69,
		status: "Priority"
	},
	{
		district: "Yavatmal",
		target: 9400,
		vaccinated: 6392,
		coverage: 68,
		status: "Priority"
	},
	{
		district: "Jalgaon",
		target: 14e3,
		vaccinated: 9240,
		coverage: 66,
		status: "Priority"
	},
	{
		district: "Latur",
		target: 7800,
		vaccinated: 5772,
		coverage: 74,
		status: "Needs Attention"
	},
	{
		district: "Solapur",
		target: 10500,
		vaccinated: 9240,
		coverage: 88,
		status: "Good"
	}
];
var REPORT_TYPES = [
	"Disease Surveillance",
	"Outbreak Report",
	"Vaccination Report",
	"Drug Usage Report",
	"Withdrawal Compliance Report",
	"District Health Report"
];
var RECENT_REPORTS = [
	{
		name: "Disease Surveillance Report",
		generated: "30 Sep 2026",
		type: "Disease",
		status: "Ready"
	},
	{
		name: "Vaccination Coverage",
		generated: "29 Sep 2026",
		type: "Vaccination",
		status: "Ready"
	},
	{
		name: "Drug Compliance Report",
		generated: "28 Sep 2026",
		type: "Compliance",
		status: "Ready"
	},
	{
		name: "Outbreak Intelligence Summary",
		generated: "27 Sep 2026",
		type: "Outbreak",
		status: "Ready"
	},
	{
		name: "District Health Report — Vidarbha",
		generated: "25 Sep 2026",
		type: "District",
		status: "Ready"
	}
];
DISTRICTS.map((d) => d.name).sort();
//#endregion
export { riskTone as C, VACCINATION as S, RISK_FACTORS as _, CASE_STAGES as a, SURVEILLANCE as b, DISEASE_TREND as c, LAST_UPDATED as d, MAHARASHTRA_PATH as f, REPORT_TYPES as g, RECENT_REPORTS as h, CASES as i, DISTRICTS as l, PrototypeNote as m, ANIMALS as n, CLUSTERS as o, PageHeader as p, AdminLayout as r, DISEASES as s, ALERTS as t, DRUG_RECORDS as u, RISK_FORECAST as v, statusTone as w, StatusChip as x, SAMPLES as y };
