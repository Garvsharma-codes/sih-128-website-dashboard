import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { B as CalendarClock, P as CircleCheck, a as Syringe, m as Pill, s as ShieldAlert } from "../_libs/lucide-react.mjs";
import { m as PrototypeNote, p as PageHeader, r as AdminLayout, u as DRUG_RECORDS, w as statusTone, x as StatusChip } from "./mock-Vmw7iXFn.mjs";
import { t as KpiCard } from "./KpiCard-C2k-ZSWJ.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/drug-monitoring-Zv0mur7k.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DrugMonitoring() {
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [selected, setSelected] = (0, import_react.useState)("COW-1024");
	const rows = (0, import_react.useMemo)(() => DRUG_RECORDS.filter((r) => filter === "all" || r.status === filter), [filter]);
	const active = DRUG_RECORDS.find((r) => r.animalId === selected) ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Drug & MRL Compliance Monitoring",
			subtitle: "Monitor veterinary medicine usage and withdrawal-period status.",
			right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrototypeNote, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Active Treatments",
					value: "186",
					sub: "Under veterinary care",
					icon: Syringe
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Withdrawal Active",
					value: "32",
					sub: "Not cleared for food chain",
					icon: CalendarClock,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "High-Risk Medicine Use",
					value: "8",
					sub: "Requires review",
					icon: ShieldAlert,
					tone: "danger"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Due for Clearance",
					value: "14",
					sub: "Within next 48 hours",
					icon: CircleCheck,
					tone: "success"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-4 xl:grid-cols-[1fr_330px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "gov-card overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-border flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "section-title",
						children: "Treatment & Withdrawal Register"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: [
							"all",
							"ACTIVE WITHDRAWAL",
							"CLEARED",
							"REVIEW REQUIRED"
						].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: filter === f ? "default" : "outline",
							onClick: () => setFilter(f),
							children: f === "all" ? "All" : f
						}, f))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
						className: "text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							className: "bg-surface",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Animal ID" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Species" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Medicine" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Dose" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Prescription Date" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Withdrawal Period" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
							tabIndex: 0,
							onClick: () => setSelected(r.animalId),
							onKeyDown: (e) => e.key === "Enter" && setSelected(r.animalId),
							className: cn("cursor-pointer", i % 2 === 1 && "bg-surface/60", selected === r.animalId && "bg-info-soft"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "text-govblue font-semibold",
									children: r.animalId
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.species }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.medicine }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.dose }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
									className: "whitespace-nowrap",
									children: r.prescribed
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.withdrawal }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
									label: r.status,
									tone: statusTone(r.status)
								}) })
							]
						}, r.animalId)) })]
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "gov-card border-l-warning h-fit border-l-4 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
							className: "text-warning size-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "Withdrawal Alert"
						})]
					}),
					active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-3 space-y-2.5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Animal",
									value: active.animalId
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Species",
									value: active.species
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Medicine",
									value: active.medicine
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Prescribed By",
									value: active.vet
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "District",
									value: active.district
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Withdrawal Remaining",
									value: active.remainingDays > 0 ? `${active.remainingDays} Days` : "None — completed"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
								label: active.status,
								tone: statusTone(active.status)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "bg-surface border-border mt-3 rounded-sm border p-3 text-xs",
							children: active.status === "CLEARED" ? "Withdrawal period has been completed. Food-chain clearance conditions are met for this prototype record." : "Withdrawal period is currently active. Food-chain clearance is not yet due."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "bg-navy hover:bg-govblue",
								onClick: () => toast.info("Prescription record opened (demo)."),
								children: "View Prescription"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => toast.info("Animal record opened (demo)."),
								children: "View Animal Record"
							})]
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-3 text-sm",
						children: "Select a row to view details."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-4 text-xs",
						children: "This screen monitors withdrawal and compliance status only. No residue laboratory measurements are claimed."
					})
				]
			})]
		})
	] });
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "text-right font-semibold",
			children: value
		})]
	});
}
//#endregion
export { DrugMonitoring as component };
