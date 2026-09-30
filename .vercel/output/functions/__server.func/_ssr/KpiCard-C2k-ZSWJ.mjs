import { t as cn } from "./utils-C_uf36nf.mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/KpiCard-C2k-ZSWJ.js
var import_jsx_runtime = require_jsx_runtime();
function KpiCard({ label, value, sub, icon: Icon, tone = "navy" }) {
	const accent = {
		navy: "bg-govblue",
		danger: "bg-danger",
		warning: "bg-warning",
		success: "bg-success"
	}[tone];
	const iconTone = {
		navy: "text-govblue bg-info-soft",
		danger: "text-danger bg-danger-soft",
		warning: "text-warning bg-warning-soft",
		success: "text-success bg-success-soft"
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "gov-card relative overflow-hidden p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("absolute top-0 bottom-0 left-0 w-1", accent),
			"aria-hidden": true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between gap-3 pl-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-[12px] font-bold tracking-wider uppercase",
						children: label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-navy mt-1.5 text-3xl leading-none font-bold tabular-nums",
						children: value
					}),
					sub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground mt-1.5 text-xs",
						children: sub
					})
				]
			}), Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("rounded-sm p-2", iconTone),
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
			})]
		})]
	});
}
//#endregion
export { KpiCard as t };
