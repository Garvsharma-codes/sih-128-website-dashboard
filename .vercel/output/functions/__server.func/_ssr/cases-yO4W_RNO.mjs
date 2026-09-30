import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { E as FileSearch, R as Check, t as X } from "../_libs/lucide-react.mjs";
import { C as riskTone, a as CASE_STAGES, i as CASES, l as DISTRICTS, m as PrototypeNote, p as PageHeader, r as AdminLayout, s as DISEASES, w as statusTone, x as StatusChip } from "./mock-Vmw7iXFn.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cases-yO4W_RNO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Cases() {
	const [q, setQ] = (0, import_react.useState)("");
	const [disease, setDisease] = (0, import_react.useState)("all");
	const [district, setDistrict] = (0, import_react.useState)("all");
	const [status, setStatus] = (0, import_react.useState)("all");
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const rows = (0, import_react.useMemo)(() => CASES.filter((c) => (q === "" || c.id.toLowerCase().includes(q.toLowerCase())) && (disease === "all" || c.disease.includes(disease === "FMD" ? "Foot" : disease)) && (district === "all" || c.district === district) && (status === "all" || c.status === status)), [
		q,
		disease,
		district,
		status
	]);
	const active = CASES.find((c) => c.id === openId) ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Case Investigation",
			subtitle: "Review reported livestock disease cases and track investigation progress.",
			right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrototypeNote, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "gov-card mb-4 p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 md:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "caseId",
							children: "Case ID"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "caseId",
							className: "bg-white",
							placeholder: "Search e.g. JS-10482",
							value: q,
							onChange: (e) => setQ(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Picker, {
						id: "c-disease",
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
						id: "c-district",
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
						id: "c-status",
						label: "Status",
						value: status,
						onChange: setStatus,
						options: [
							{
								value: "all",
								label: "All Statuses"
							},
							{
								value: "Awaiting Lab",
								label: "Awaiting Lab"
							},
							{
								value: "Under Review",
								label: "Under Review"
							},
							{
								value: "Verified",
								label: "Verified"
							},
							{
								value: "Closed",
								label: "Closed"
							}
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "gov-card overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-border flex items-center justify-between border-b px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "section-title",
					children: [
						"Case Register (",
						rows.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground text-xs",
					children: "Select a row to open case details"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						className: "bg-surface",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Case ID" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Animal" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Disease" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Location" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Risk" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Updated" })
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [rows.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						tabIndex: 0,
						onClick: () => setOpenId(c.id),
						onKeyDown: (e) => e.key === "Enter" && setOpenId(c.id),
						className: cn("cursor-pointer", i % 2 === 1 && "bg-surface/60"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-govblue font-semibold",
								children: c.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [c.animal, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground block text-xs",
								children: c.animalId
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: c.disease }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [c.location, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground block text-xs",
								children: c.district
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
								label: c.risk,
								tone: riskTone(c.risk)
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
								label: c.status,
								tone: statusTone(c.status)
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "whitespace-nowrap",
								children: c.updated
							})
						]
					}, c.id)), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 7,
						className: "text-muted-foreground py-8 text-center",
						children: "No cases match the selected filters."
					}) })] })]
				})
			})]
		}),
		active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "gov-card mt-4 p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSearch, {
							className: "text-govblue size-5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-navy text-xl font-bold",
							children: ["CASE #", active.id]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setOpenId(null),
						"aria-label": "Close case details",
						className: "text-muted-foreground hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Animal",
							value: `${active.animal} (${active.animalId})`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Disease",
							value: active.disease
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Location",
							value: `${active.location}, ${active.district}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Reported By",
							value: active.reportedBy
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted-foreground text-xs tracking-wider uppercase",
							children: "Risk"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
								label: active.risk.toUpperCase(),
								tone: riskTone(active.risk)
							})
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "section-title mt-6",
					children: "Case Timeline"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-3 flex flex-col gap-4 md:flex-row md:items-start",
					children: CASE_STAGES.map((stage, idx) => {
						const done = idx + 1 < active.stage;
						const current = idx + 1 === active.stage;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-1 items-start gap-3 md:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 md:mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold", done && "bg-success text-white border-success", current && "bg-warning text-white border-warning", !done && !current && "bg-muted text-muted-foreground border-border"),
									"aria-hidden": "true",
									children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }) : idx + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("hidden h-0.5 flex-1 md:block", done ? "bg-success" : "bg-border"),
									"aria-hidden": "true"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("text-sm font-semibold", current ? "text-warning" : done ? "text-success" : "text-muted-foreground"),
								children: stage
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground text-xs",
								children: done ? "Completed" : current ? "In progress" : "Pending"
							})] })]
						}, stage);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
						label: `Current status: ${active.status.toUpperCase()}`,
						tone: statusTone(active.status)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => toast.info("Animal record opened (demo)."),
								children: "View Animal Record"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => toast.info("Lab report opened (demo)."),
								children: "View Lab Report"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "bg-navy hover:bg-govblue",
								onClick: () => toast.success("Demo alert generated successfully."),
								children: "Generate Alert"
							})
						]
					})]
				})
			]
		})
	] });
}
function Field({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-muted-foreground text-xs tracking-wider uppercase",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-1 text-sm font-semibold",
		children: value
	})] });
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
export { Cases as component };
