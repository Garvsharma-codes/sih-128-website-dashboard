import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { P as CircleCheck, S as Hourglass, r as Upload, t as X, w as FlaskConical } from "../_libs/lucide-react.mjs";
import { m as PrototypeNote, p as PageHeader, r as AdminLayout, w as statusTone, x as StatusChip, y as SAMPLES } from "./mock-Vmw7iXFn.mjs";
import { t as KpiCard } from "./KpiCard-C2k-ZSWJ.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./table-C0WYWEQX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/laboratory-C64CiJoZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Laboratory() {
	const [samples, setSamples] = (0, import_react.useState)(SAMPLES);
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const [verified, setVerified] = (0, import_react.useState)([]);
	const active = samples.find((s) => s.id === openId) ?? null;
	const count = (fn) => samples.filter(fn).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Laboratory Monitoring",
			subtitle: "Track sample collection, testing progress and confirmed results.",
			right: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrototypeNote, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Pending Samples",
					value: 24 + count((s) => s.status === "Pending") - 1,
					sub: "Awaiting processing",
					icon: Hourglass,
					tone: "warning"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Testing",
					value: 18,
					sub: "Currently in laboratory",
					icon: FlaskConical,
					tone: "navy"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Completed",
					value: 42,
					sub: "Results issued",
					icon: CircleCheck,
					tone: "success"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
					label: "Positive",
					value: 9,
					sub: "Confirmed detections",
					icon: FlaskConical,
					tone: "danger"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "gov-card mt-4 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-border flex items-center justify-between border-b px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title",
					children: "Sample Register"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground text-xs",
					children: "Select a sample to open details"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						className: "bg-surface",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Sample ID" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Animal ID" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Disease" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Collection Date" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Lab" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" })
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: samples.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						tabIndex: 0,
						onClick: () => setOpenId(s.id),
						onKeyDown: (e) => e.key === "Enter" && setOpenId(s.id),
						className: cn("cursor-pointer", i % 2 === 1 && "bg-surface/60"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-govblue font-semibold",
								children: s.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: s.animalId }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: s.disease }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "whitespace-nowrap",
								children: s.collected
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: s.lab }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
									label: s.status,
									tone: statusTone(s.status)
								}), verified.includes(s.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
									label: "Verified",
									tone: "success"
								})]
							}) })
						]
					}, s.id)) })]
				})
			})]
		}),
		active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50 flex justify-end",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "bg-navy/40 absolute inset-0",
				"aria-label": "Close sample details",
				onClick: () => setOpenId(null)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "bg-card border-border relative h-full w-full max-w-md overflow-y-auto border-l p-5 shadow-panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "Sample Details"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setOpenId(null),
							"aria-label": "Close",
							className: "text-muted-foreground hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-navy mt-2 text-2xl font-bold",
						children: active.id
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-4 space-y-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Animal ID",
								value: active.animalId
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Suspected Disease",
								value: active.disease
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Collection Date",
								value: active.collected
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Collected By",
								value: active.collectedBy
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Laboratory",
								value: active.lab
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Result",
								value: active.result
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
							label: active.status,
							tone: statusTone(active.status)
						}), verified.includes(active.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusChip, {
							label: "Verified",
							tone: "success"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "bg-navy hover:bg-govblue",
							onClick: () => {
								setSamples((prev) => prev.map((s) => s.id === active.id ? {
									...s,
									status: "Completed",
									result: "Negative (uploaded in demo)"
								} : s));
								toast.success(`Result uploaded for sample ${active.id}.`);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), " Upload Result"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => {
								setVerified((v) => v.includes(active.id) ? v : [...v, active.id]);
								toast.success(`Sample ${active.id} marked as verified.`);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }), " Mark Verified"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-4 text-xs",
						children: "Prototype actions update local screen state only."
					})
				]
			})]
		})
	] });
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-border flex items-start justify-between gap-3 border-b pb-2",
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
export { Laboratory as component };
