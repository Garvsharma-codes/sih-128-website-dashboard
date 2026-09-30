import { t as cn } from "./utils-C_uf36nf.mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { P as CircleCheck, W as AlarmClock, a as Syringe, i as TriangleAlert } from "../_libs/lucide-react.mjs";
import { S as VACCINATION, m as PrototypeNote, p as PageHeader, r as AdminLayout, w as statusTone, x as StatusChip } from "./mock-Vmw7iXFn.mjs";
import { t as KpiCard } from "./KpiCard-C2k-ZSWJ.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
import { c as Cell, i as XAxis, l as ResponsiveContainer, o as CartesianGrid, r as YAxis, s as Bar, t as BarChart, u as Tooltip } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/vaccination-DSjQ6-GK.js
var import_jsx_runtime = require_jsx_runtime();
var statusColour = {
	Good: "var(--success)",
	"Needs Attention": "var(--warning)",
	Priority: "var(--danger)"
};
function Vaccination() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Vaccination Coverage",
			subtitle: "Track district-wise vaccination progress against departmental targets.",
			right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrototypeNote, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Total Vaccinated",
					value: "96,200",
					sub: "Animals covered",
					icon: Syringe,
					tone: "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Coverage",
					value: "78%",
					sub: "Against target",
					icon: CircleCheck
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Due",
					value: "8,430",
					sub: "Scheduled doses",
					icon: AlarmClock,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Overdue",
					value: "2,140",
					sub: "Follow-up required",
					icon: TriangleAlert,
					tone: "danger"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "gov-card mt-4 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title mb-3",
					children: "Vaccination Coverage by District"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-80",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: VACCINATION,
							margin: {
								top: 10,
								right: 12,
								bottom: 30,
								left: -16
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									stroke: "var(--border)",
									vertical: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "district",
									stroke: "var(--muted-foreground)",
									fontSize: 12,
									angle: -25,
									textAnchor: "end",
									interval: 0
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									stroke: "var(--muted-foreground)",
									fontSize: 12,
									domain: [0, 100],
									unit: "%"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									formatter: (v) => [`${v}%`, "Coverage"],
									contentStyle: {
										border: "1px solid var(--border)",
										borderRadius: 6,
										fontSize: 13
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "coverage",
									isAnimationActive: false,
									radius: [
										2,
										2,
										0,
										0
									],
									children: VACCINATION.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: statusColour[d.status] }, d.district))
								})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-4 text-xs",
					children: Object.entries(statusColour).map(([label, colour]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block size-3 rounded-sm",
							style: { backgroundColor: colour },
							"aria-hidden": true
						}), label]
					}, label))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "gov-card mt-4 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-border border-b px-4 py-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title",
					children: "District Vaccination Register"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						className: "bg-surface",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "District" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
								className: "text-right",
								children: "Target Animals"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
								className: "text-right",
								children: "Vaccinated"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
								className: "text-right",
								children: "Coverage"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: VACCINATION.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						className: cn(i % 2 === 1 && "bg-surface/60"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "font-semibold",
								children: v.district
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-right tabular-nums",
								children: v.target.toLocaleString("en-IN")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-right tabular-nums",
								children: v.vaccinated.toLocaleString("en-IN")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
								className: "text-right font-semibold tabular-nums",
								children: [v.coverage, "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
								label: v.status,
								tone: statusTone(v.status)
							}) })
						]
					}, v.district)) })]
				})
			})]
		})
	] });
}
//#endregion
export { Vaccination as component };
