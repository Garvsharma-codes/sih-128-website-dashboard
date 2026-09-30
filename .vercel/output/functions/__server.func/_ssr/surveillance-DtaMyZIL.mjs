import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Funnel, t as X } from "../_libs/lucide-react.mjs";
import { C as riskTone, b as SURVEILLANCE, l as DISTRICTS, m as PrototypeNote, n as ANIMALS, p as PageHeader, r as AdminLayout, s as DISEASES, x as StatusChip } from "./mock-Vmw7iXFn.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { t as MaharashtraMap } from "./MaharashtraMap-BRyGdP_r.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/surveillance-DtaMyZIL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var RANGES = [
	{
		label: "Last 7 Days",
		days: 7
	},
	{
		label: "Last 30 Days",
		days: 30
	},
	{
		label: "Last 90 Days",
		days: 90
	}
];
function Surveillance() {
	const navigate = useNavigate();
	const [disease, setDisease] = (0, import_react.useState)("all");
	const [district, setDistrict] = (0, import_react.useState)("all");
	const [animal, setAnimal] = (0, import_react.useState)("all");
	const [range, setRange] = (0, import_react.useState)("Last 30 Days");
	const [applied, setApplied] = (0, import_react.useState)({
		disease: "all",
		district: "all",
		animal: "all",
		range: "Last 30 Days"
	});
	const [selected, setSelected] = (0, import_react.useState)(null);
	const rows = (0, import_react.useMemo)(() => {
		const days = RANGES.find((r) => r.label === applied.range)?.days ?? 30;
		return SURVEILLANCE.filter((s) => (applied.disease === "all" || s.disease === applied.disease) && (applied.district === "all" || s.district === applied.district) && (applied.animal === "all" || s.animal === applied.animal) && s.daysAgo <= days);
	}, [applied]);
	const markers = rows.map((r) => {
		const d = DISTRICTS.find((x) => x.name === r.district);
		return {
			id: r.id,
			name: `${r.district} • ${r.disease}`,
			x: d?.x ?? 400,
			y: d?.y ?? 250,
			risk: r.risk,
			value: r.cases
		};
	});
	const active = rows.find((r) => r.id === selected) ?? null;
	const totals = DISEASES.map((d) => ({
		code: d.code,
		name: d.name,
		cases: rows.filter((r) => r.disease === d.code).reduce((a, b) => a + b.cases, 0)
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Live Disease Surveillance",
			subtitle: "Monitor reported livestock disease activity across monitored regions.",
			right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrototypeNote, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "gov-card mb-4 p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 md:grid-cols-2 xl:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterSelect, {
						id: "f-disease",
						label: "Disease",
						value: disease,
						onChange: setDisease,
						options: [{
							value: "all",
							label: "All Diseases"
						}, ...DISEASES.map((d) => ({
							value: d.code,
							label: `${d.code} — ${d.name}`
						}))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterSelect, {
						id: "f-district",
						label: "District",
						value: district,
						onChange: setDistrict,
						options: [{
							value: "all",
							label: "All Districts"
						}, ...DISTRICTS.map((d) => ({
							value: d.name,
							label: d.name
						}))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterSelect, {
						id: "f-animal",
						label: "Animal",
						value: animal,
						onChange: setAnimal,
						options: [{
							value: "all",
							label: "All Animals"
						}, ...ANIMALS.map((a) => ({
							value: a,
							label: a
						}))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterSelect, {
						id: "f-range",
						label: "Date Range",
						value: range,
						onChange: setRange,
						options: RANGES.map((r) => ({
							value: r.label,
							label: r.label
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "bg-navy hover:bg-govblue w-full",
							onClick: () => {
								setApplied({
									disease,
									district,
									animal,
									range
								});
								setSelected(null);
								toast.success("Filters applied to prototype data.");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "size-4" }), " Apply Filters"]
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "gov-card p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title",
					children: "Surveillance Map"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: applied.disease === "all" ? "default" : "outline",
						onClick: () => {
							setDisease("all");
							setApplied((a) => ({
								...a,
								disease: "all"
							}));
						},
						children: "All"
					}), DISEASES.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: applied.disease === d.code ? "default" : "outline",
						onClick: () => {
							setDisease(d.code);
							setApplied((a) => ({
								...a,
								disease: d.code
							}));
						},
						children: d.code
					}, d.code))]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 lg:grid-cols-[1fr_280px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MaharashtraMap, {
					markers,
					selectedId: selected,
					onSelect: setSelected,
					title: "Surveillance Map",
					height: "h-[520px]"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					className: "border-border bg-surface h-fit rounded-sm border p-3",
					children: active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "section-title",
								children: ["Report ", active.id]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSelected(null),
								"aria-label": "Close report details",
								className: "text-muted-foreground hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-3 space-y-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Disease",
									value: active.disease
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Location",
									value: active.district
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Animal",
									value: active.animal
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Cases",
									value: String(active.cases)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Last Reported",
									value: active.lastReported
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
								label: `${active.risk} Risk`,
								tone: riskTone(active.risk)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							className: "bg-navy hover:bg-govblue mt-3 w-full",
							onClick: () => navigate({ to: "/admin/cases" }),
							children: "Open Case"
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground text-sm",
						children: [
							"Select a map marker to view disease, location, case count, risk level and last reported date. Showing ",
							rows.length,
							" report",
							rows.length === 1 ? "" : "s",
							" for the selected filters."
						]
					})
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: totals.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "gov-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-navy text-sm font-bold",
						children: t.code
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-xs",
						children: t.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-navy mt-2 text-3xl font-bold tabular-nums",
						children: t.cases
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-xs",
						children: "Cases in selected period"
					})
				]
			}, t.code))
		})
	] });
}
function FilterSelect({ id, label, value, onChange, options }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: id,
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
			value,
			onValueChange: onChange,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
				id,
				className: "w-full bg-white",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: o.value,
				children: o.label
			}, o.value)) })]
		})]
	});
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-2",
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
export { Surveillance as component };
