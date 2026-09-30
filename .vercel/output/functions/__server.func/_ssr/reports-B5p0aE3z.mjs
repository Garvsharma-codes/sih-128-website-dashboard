import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { D as FileChartColumnIncreasing, T as FileText } from "../_libs/lucide-react.mjs";
import { g as REPORT_TYPES, h as RECENT_REPORTS, l as DISTRICTS, m as PrototypeNote, n as ANIMALS, p as PageHeader, r as AdminLayout, s as DISEASES, w as statusTone, x as StatusChip } from "./mock-Vmw7iXFn.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reports-B5p0aE3z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Reports() {
	const [type, setType] = (0, import_react.useState)(REPORT_TYPES[0]);
	const [from, setFrom] = (0, import_react.useState)("2026-09-01");
	const [to, setTo] = (0, import_react.useState)("2026-09-30");
	const [district, setDistrict] = (0, import_react.useState)("all");
	const [disease, setDisease] = (0, import_react.useState)("all");
	const [animal, setAnimal] = (0, import_react.useState)("all");
	const [reports, setReports] = (0, import_react.useState)(RECENT_REPORTS);
	const [preview, setPreview] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Reports & Analytics",
			subtitle: "Generate surveillance and livestock health reports.",
			right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrototypeNote, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "gov-card p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileChartColumnIncreasing, {
						className: "text-govblue size-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "section-title",
						children: "Report Builder"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Picker, {
							id: "r-type",
							label: "Report Type",
							value: type,
							onChange: setType,
							options: REPORT_TYPES.map((t) => ({
								value: t,
								label: t
							}))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "r-from",
								children: "From"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "r-from",
								type: "date",
								className: "bg-white",
								value: from,
								onChange: (e) => setFrom(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "r-to",
								children: "To"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "r-to",
								type: "date",
								className: "bg-white",
								value: to,
								onChange: (e) => setTo(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Picker, {
							id: "r-district",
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Picker, {
							id: "r-disease",
							label: "Disease",
							value: disease,
							onChange: setDisease,
							options: [{
								value: "all",
								label: "All Diseases"
							}, ...DISEASES.map((d) => ({
								value: d.code,
								label: d.name
							}))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Picker, {
							id: "r-animal",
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
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "bg-navy hover:bg-govblue mt-4",
					onClick: () => {
						setPreview({
							type,
							from,
							to,
							district,
							disease,
							animal
						});
						setReports((prev) => [{
							name: `${type} Report`,
							generated: "30 Sep 2026",
							type,
							status: "Ready"
						}, ...prev]);
						toast.success("Prototype report generated.");
					},
					children: "GENERATE REPORT"
				})
			]
		}),
		preview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "gov-card mt-4 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-border flex flex-wrap items-start justify-between gap-3 border-b pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
							className: "text-govblue mt-1 size-6",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-navy text-xl font-bold",
							children: [preview.type, " — Report Preview"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-muted-foreground text-sm",
							children: [
								"Period: ",
								preview.from,
								" to ",
								preview.to,
								" • District:",
								" ",
								preview.district === "all" ? "All Districts" : preview.district,
								" • Disease:",
								" ",
								preview.disease === "all" ? "All Diseases" : preview.disease,
								" • Animal:",
								" ",
								preview.animal === "all" ? "All Animals" : preview.animal
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
						label: "Ready",
						tone: "success"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
					children: [
						{
							k: "Reports Analysed",
							v: "1,284"
						},
						{
							k: "Confirmed Cases",
							v: "328"
						},
						{
							k: "High-Risk Districts",
							v: "5"
						},
						{
							k: "Vaccination Coverage",
							v: "78%"
						}
					].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-border bg-surface rounded-sm border p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground text-xs tracking-wider uppercase",
							children: s.k
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-navy mt-1 text-2xl font-bold",
							children: s.v
						})]
					}, s.k))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "section-title mt-6",
					children: "Summary"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm",
					children: "During the selected period, lumpy skin disease activity remained concentrated in the Vidarbha districts of Amravati, Akola and Yavatmal. Vaccination coverage in these districts stayed below the state average, and withdrawal-period compliance requires follow-up in eight treatment records. Field verification is recommended before any response action."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground mt-4 text-xs",
					children: "Prototype interface • Demonstration data. This preview is not an official government report."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "gov-card mt-4 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-border border-b px-4 py-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title",
					children: "Recent Reports"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						className: "bg-surface",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Report Name" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Generated On" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Type" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Action" })
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: reports.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						className: cn(i % 2 === 1 && "bg-surface/60"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "font-semibold",
								children: r.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "whitespace-nowrap",
								children: r.generated
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.type }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
								label: r.status,
								tone: statusTone(r.status)
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => setPreview({
									type: r.type,
									from,
									to,
									district,
									disease,
									animal
								}),
								children: "View"
							}) })
						]
					}, `${r.name}-${i}`)) })]
				})
			})]
		})
	] });
}
function Picker({ id, label, value, onChange, options }) {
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
//#endregion
export { Reports as component };
