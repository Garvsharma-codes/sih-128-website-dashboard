import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { _ as Maximize2, d as RotateCcw, h as Minus, p as Plus } from "../_libs/lucide-react.mjs";
import { f as MAHARASHTRA_PATH } from "./mock-Vmw7iXFn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/MaharashtraMap-BRyGdP_r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var riskFill = {
	High: "var(--danger)",
	Medium: "var(--warning)",
	Low: "var(--success)"
};
function MapLegend() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-border bg-card flex flex-wrap items-center gap-4 rounded-sm border px-3 py-2 text-xs",
		children: [
			"High",
			"Medium",
			"Low"
		].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-1.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-block size-3 rounded-full",
					style: { backgroundColor: riskFill[r] },
					"aria-hidden": true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-semibold",
					children: [r.toUpperCase(), " RISK"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-muted-foreground",
					children: [
						"(",
						r,
						")"
					]
				})
			]
		}, r))
	});
}
function MaharashtraMap({ markers, selectedId, onSelect, mode = "marker", title = "Disease Risk Map", footer, height = "h-[460px]" }) {
	const [zoom, setZoom] = (0, import_react.useState)(1);
	const [full, setFull] = (0, import_react.useState)(false);
	const view = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("border-border bg-info-soft/60 relative overflow-hidden rounded-sm border", full ? "h-[calc(100vh-8rem)]" : height),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 800 500",
				className: "h-full w-full",
				role: "img",
				"aria-label": `${title} of Maharashtra showing district risk markers`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
						id: "grid",
						width: "40",
						height: "40",
						patternUnits: "userSpaceOnUse",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: "M40 0 L0 0 0 40",
							fill: "none",
							stroke: "var(--border)",
							strokeWidth: "0.6",
							opacity: "0.7"
						})
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						width: "800",
						height: "500",
						fill: "url(#grid)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						transform: `translate(400 250) scale(${zoom}) translate(-400 -250)`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: MAHARASHTRA_PATH,
								fill: "var(--card)",
								stroke: "var(--navy)",
								strokeWidth: "2.5",
								strokeLinejoin: "round"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "628",
								y: "118",
								fontSize: "13",
								fill: "var(--muted-foreground)",
								children: "Vidarbha"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "352",
								y: "268",
								fontSize: "13",
								fill: "var(--muted-foreground)",
								children: "Marathwada"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: "150",
								y: "330",
								fontSize: "13",
								fill: "var(--muted-foreground)",
								children: "Konkan"
							}),
							markers.map((m) => {
								const active = selectedId === m.id;
								const r = mode === "cluster" ? m.radius ?? 22 : active ? 11 : 8;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
									role: "button",
									tabIndex: 0,
									"aria-label": `${m.name}, ${m.risk} risk${m.value != null ? `, ${m.value} cases` : ""}`,
									onClick: () => onSelect?.(m.id),
									onKeyDown: (e) => {
										if (e.key === "Enter" || e.key === " ") {
											e.preventDefault();
											onSelect?.(m.id);
										}
									},
									className: "cursor-pointer outline-none",
									children: [
										mode === "cluster" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: m.x,
											cy: m.y,
											r,
											fill: riskFill[m.risk],
											opacity: active ? .35 : .2,
											stroke: riskFill[m.risk],
											strokeWidth: active ? 2.5 : 1.5
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: m.x,
											cy: m.y,
											r: mode === "cluster" ? 6 : r,
											fill: riskFill[m.risk],
											stroke: "var(--card)",
											strokeWidth: "2"
										}),
										active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: m.x,
											cy: m.y,
											r: (mode === "cluster" ? 6 : r) + 6,
											fill: "none",
											stroke: "var(--navy)",
											strokeWidth: "2"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
											x: m.x,
											y: m.y - (mode === "cluster" ? r + 6 : 13),
											fontSize: "12",
											textAnchor: "middle",
											fill: "var(--navy)",
											fontWeight: active ? 700 : 500,
											children: m.name
										}),
										m.value != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
											x: m.x,
											y: m.y + (mode === "cluster" ? r + 16 : 24),
											fontSize: "11",
											textAnchor: "middle",
											fill: "var(--muted-foreground)",
											children: [m.value, " cases"]
										})
									]
								}, m.id);
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-3 right-3 flex flex-col gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "icon",
						className: "bg-card size-8",
						"aria-label": "Zoom in",
						onClick: () => setZoom((z) => Math.min(2.5, +(z + .2).toFixed(2))),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "icon",
						className: "bg-card size-8",
						"aria-label": "Zoom out",
						onClick: () => setZoom((z) => Math.max(.6, +(z - .2).toFixed(2))),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "icon",
						className: "bg-card size-8",
						"aria-label": "Reset map view",
						onClick: () => setZoom(1),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "icon",
						className: "bg-card size-8",
						"aria-label": "Toggle fullscreen map",
						onClick: () => setFull((f) => !f),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "size-4" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "border-border bg-card/90 text-muted-foreground absolute bottom-3 left-3 rounded-sm border px-2 py-1 text-[11px]",
				children: "Stylised Maharashtra reference map • Demonstration data"
			})
		]
	});
	if (full) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-background fixed inset-0 z-50 p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "section-title",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "sm",
				onClick: () => setFull(false),
				children: "Exit fullscreen"
			})]
		}), view]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [view, footer ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLegend, {})]
	});
}
//#endregion
export { MaharashtraMap as t };
