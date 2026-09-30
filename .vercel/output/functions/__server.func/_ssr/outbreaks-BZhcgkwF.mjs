import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { N as CircleDot, s as ShieldAlert, t as X, u as SearchCheck } from "../_libs/lucide-react.mjs";
import { C as riskTone, l as DISTRICTS, m as PrototypeNote, o as CLUSTERS, p as PageHeader, r as AdminLayout, w as statusTone, x as StatusChip } from "./mock-Vmw7iXFn.mjs";
import { t as KpiCard } from "./KpiCard-C2k-ZSWJ.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as MaharashtraMap } from "./MaharashtraMap-BRyGdP_r.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/outbreaks-BZhcgkwF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Outbreaks() {
	const navigate = useNavigate();
	const [selected, setSelected] = (0, import_react.useState)("JS-1048");
	const cluster = CLUSTERS.find((c) => c.id === selected) ?? null;
	const markers = CLUSTERS.map((c) => {
		const d = DISTRICTS.find((x) => x.name === c.district);
		return {
			id: c.id,
			name: `#${c.id}`,
			x: d?.x ?? 400,
			y: d?.y ?? 250,
			risk: c.risk,
			value: c.cases,
			radius: c.radius
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Outbreak Intelligence",
			subtitle: "Identify disease clusters and prioritize field response.",
			right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrototypeNote, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Detected Clusters",
					value: CLUSTERS.length,
					icon: CircleDot
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "High Priority",
					value: CLUSTERS.filter((c) => c.priority === "High Priority").length,
					icon: ShieldAlert,
					tone: "danger"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Under Investigation",
					value: CLUSTERS.filter((c) => c.priority === "Under Investigation").length,
					icon: SearchCheck,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Resolved",
					value: CLUSTERS.filter((c) => c.priority === "Resolved").length,
					icon: CircleDot,
					tone: "success"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-4 xl:grid-cols-[1fr_320px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "gov-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title mb-3",
					children: "Outbreak Cluster Map"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MaharashtraMap, {
					markers,
					mode: "cluster",
					selectedId: selected,
					onSelect: setSelected,
					title: "Outbreak Cluster Map",
					height: "h-[520px]"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "gov-card h-fit p-4",
				children: cluster ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "Cluster Details"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSelected(null),
							"aria-label": "Close cluster details",
							className: "text-muted-foreground hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-navy mt-2 text-lg font-bold",
						children: ["Cluster #", cluster.id]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-3 space-y-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Disease",
								value: cluster.disease
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Area",
								value: cluster.area
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "District",
								value: cluster.district
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Reported Cases",
								value: `${cluster.cases} suspected`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Last Updated",
								value: cluster.updated
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
							label: `Risk: ${cluster.risk}`,
							tone: riskTone(cluster.risk)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
							label: cluster.priority,
							tone: statusTone(cluster.priority)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "bg-navy hover:bg-govblue",
							onClick: () => navigate({ to: "/admin/cases" }),
							children: "Open Cases"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => toast.success(`Demo alert generated for cluster #${cluster.id}.`),
							children: "Generate Alert"
						})]
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground text-sm",
					children: "Select a cluster on the map or in the list below to open the investigation panel."
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "gov-card mt-4 p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "section-title mb-3",
				children: "Detected Clusters"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-2 xl:grid-cols-3",
				children: CLUSTERS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setSelected(c.id),
					className: `border-border rounded-sm border border-l-4 p-3 text-left transition-colors duration-150 ${selected === c.id ? "bg-info-soft" : "bg-card hover:bg-surface"}`,
					style: { borderLeftColor: c.risk === "High" ? "var(--danger)" : c.risk === "Medium" ? "var(--warning)" : "var(--success)" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-navy font-bold",
								children: ["Cluster #", c.id]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
								label: `${c.risk} Risk`,
								tone: riskTone(c.risk)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-semibold",
							children: c.disease
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-muted-foreground text-xs",
							children: [
								c.cases,
								" suspected cases • ",
								c.area
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-govblue mt-2 inline-block text-xs font-semibold underline-offset-2",
							children: "Investigate →"
						})
					]
				}, c.id))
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
export { Outbreaks as component };
