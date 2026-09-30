import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { m as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { r as TooltipProvider } from "./tooltip-0uxD0LRD.mjs";
import { A as redirect, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DSfq10ns.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BhXHtRsy.css";
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		console.error("Application error boundary triggered", error);
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$12 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "JeevSarthi — Livestock Health & Disease Monitoring Portal" },
			{
				name: "description",
				content: "JeevSarthi admin portal prototype for livestock disease surveillance, outbreak intelligence and veterinary drug compliance monitoring."
			},
			{
				property: "og:title",
				content: "JeevSarthi — Livestock Health Monitoring Portal"
			},
			{
				property: "og:description",
				content: "Prototype command centre for livestock disease surveillance, outbreaks and drug withdrawal compliance."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$12.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TooltipProvider, {
			delayDuration: 200,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
				position: "top-right",
				richColors: true
			})]
		})
	});
}
var $$splitComponentImporter$11 = () => import("./routes-DTEZEvkE.mjs");
var Route$11 = createFileRoute("/")({
	beforeLoad: () => {
		throw redirect({ to: "/admin/login" });
	},
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./alerts-CEn64m1q.mjs");
var Route$10 = createFileRoute("/admin/alerts")({
	head: () => ({ meta: [
		{ title: "Alert Management | JeevSarthi" },
		{
			name: "description",
			content: "Review and issue livestock disease and drug compliance alerts to field teams."
		},
		{
			property: "og:title",
			content: "Alert Management | JeevSarthi"
		},
		{
			property: "og:description",
			content: "Issue demo alerts to farmers, veterinarians, field workers and officials."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./cases-yO4W_RNO.mjs");
var Route$9 = createFileRoute("/admin/cases")({
	head: () => ({ meta: [
		{ title: "Case Investigation | JeevSarthi" },
		{
			name: "description",
			content: "Track reported livestock disease cases from field report through laboratory result and response action."
		},
		{
			property: "og:title",
			content: "Case Investigation | JeevSarthi"
		},
		{
			property: "og:description",
			content: "Searchable case register with a full veterinary investigation timeline."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./dashboard-DCtjbWW5.mjs");
var Route$8 = createFileRoute("/admin/dashboard")({
	head: () => ({ meta: [
		{ title: "Livestock Health Command Dashboard | JeevSarthi" },
		{
			name: "description",
			content: "State-wide livestock disease surveillance overview with risk map, active alerts and disease trends."
		},
		{
			property: "og:title",
			content: "Livestock Health Command Dashboard | JeevSarthi"
		},
		{
			property: "og:description",
			content: "Risk map, KPIs, alerts and disease trends for livestock health monitoring."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./drug-monitoring-Zv0mur7k.mjs");
var Route$7 = createFileRoute("/admin/drug-monitoring")({
	head: () => ({ meta: [
		{ title: "Drug & MRL Compliance Monitoring | JeevSarthi" },
		{
			name: "description",
			content: "Monitor veterinary medicine usage and withdrawal-period status before food-chain clearance."
		},
		{
			property: "og:title",
			content: "Drug & MRL Compliance Monitoring | JeevSarthi"
		},
		{
			property: "og:description",
			content: "Withdrawal-period tracking for treated livestock across monitored districts."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./laboratory-C64CiJoZ.mjs");
var Route$6 = createFileRoute("/admin/laboratory")({
	head: () => ({ meta: [
		{ title: "Laboratory Monitoring | JeevSarthi" },
		{
			name: "description",
			content: "Track livestock disease sample collection, laboratory testing progress and verified results."
		},
		{
			property: "og:title",
			content: "Laboratory Monitoring | JeevSarthi"
		},
		{
			property: "og:description",
			content: "Sample register and result verification for district and regional laboratories."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./login-CmHsXK3C.mjs");
var Route$5 = createFileRoute("/admin/login")({
	head: () => ({ meta: [
		{ title: "Administrator Login | JeevSarthi Portal" },
		{
			name: "description",
			content: "Administrator login for the JeevSarthi livestock health and disease monitoring prototype portal."
		},
		{
			property: "og:title",
			content: "Administrator Login | JeevSarthi Portal"
		},
		{
			property: "og:description",
			content: "Secure demo login for the JeevSarthi livestock disease surveillance portal."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./outbreaks-BZhcgkwF.mjs");
var Route$4 = createFileRoute("/admin/outbreaks")({
	head: () => ({ meta: [
		{ title: "Outbreak Intelligence | JeevSarthi" },
		{
			name: "description",
			content: "Identify livestock disease clusters and prioritise field response teams."
		},
		{
			property: "og:title",
			content: "Outbreak Intelligence | JeevSarthi"
		},
		{
			property: "og:description",
			content: "Cluster map and investigation panel for livestock disease outbreaks."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./reports-B5p0aE3z.mjs");
var Route$3 = createFileRoute("/admin/reports")({
	head: () => ({ meta: [
		{ title: "Reports & Analytics | JeevSarthi" },
		{
			name: "description",
			content: "Generate livestock disease surveillance, vaccination and drug compliance reports for review."
		},
		{
			property: "og:title",
			content: "Reports & Analytics | JeevSarthi"
		},
		{
			property: "og:description",
			content: "Report builder and recent report register for the JeevSarthi prototype portal."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./risk-analysis-24O86Vtw.mjs");
var Route$2 = createFileRoute("/admin/risk-analysis")({
	head: () => ({ meta: [
		{ title: "AI Disease Risk Analysis | JeevSarthi" },
		{
			name: "description",
			content: "Decision-support risk assessment for livestock disease spread across districts."
		},
		{
			property: "og:title",
			content: "AI Disease Risk Analysis | JeevSarthi"
		},
		{
			property: "og:description",
			content: "Risk factors, recommendations and a seven-day prototype risk forecast."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./surveillance-DtaMyZIL.mjs");
var Route$1 = createFileRoute("/admin/surveillance")({
	head: () => ({ meta: [
		{ title: "Live Disease Surveillance | JeevSarthi" },
		{
			name: "description",
			content: "Monitor reported livestock disease activity across monitored districts of Maharashtra."
		},
		{
			property: "og:title",
			content: "Live Disease Surveillance | JeevSarthi"
		},
		{
			property: "og:description",
			content: "Filterable surveillance map of reported livestock disease activity."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./vaccination-DSjQ6-GK.mjs");
var Route = createFileRoute("/admin/vaccination")({
	head: () => ({ meta: [
		{ title: "Vaccination Coverage | JeevSarthi" },
		{
			name: "description",
			content: "District-wise livestock vaccination coverage, due doses and overdue follow-up tracking."
		},
		{
			property: "og:title",
			content: "Vaccination Coverage | JeevSarthi"
		},
		{
			property: "og:description",
			content: "Coverage chart and district register for livestock vaccination drives."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$11.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$12
	}),
	AdminAlertsRoute: Route$10.update({
		id: "/admin/alerts",
		path: "/admin/alerts",
		getParentRoute: () => Route$12
	}),
	AdminCasesRoute: Route$9.update({
		id: "/admin/cases",
		path: "/admin/cases",
		getParentRoute: () => Route$12
	}),
	AdminDashboardRoute: Route$8.update({
		id: "/admin/dashboard",
		path: "/admin/dashboard",
		getParentRoute: () => Route$12
	}),
	AdminDrugMonitoringRoute: Route$7.update({
		id: "/admin/drug-monitoring",
		path: "/admin/drug-monitoring",
		getParentRoute: () => Route$12
	}),
	AdminLaboratoryRoute: Route$6.update({
		id: "/admin/laboratory",
		path: "/admin/laboratory",
		getParentRoute: () => Route$12
	}),
	AdminLoginRoute: Route$5.update({
		id: "/admin/login",
		path: "/admin/login",
		getParentRoute: () => Route$12
	}),
	AdminOutbreaksRoute: Route$4.update({
		id: "/admin/outbreaks",
		path: "/admin/outbreaks",
		getParentRoute: () => Route$12
	}),
	AdminReportsRoute: Route$3.update({
		id: "/admin/reports",
		path: "/admin/reports",
		getParentRoute: () => Route$12
	}),
	AdminRiskAnalysisRoute: Route$2.update({
		id: "/admin/risk-analysis",
		path: "/admin/risk-analysis",
		getParentRoute: () => Route$12
	}),
	AdminSurveillanceRoute: Route$1.update({
		id: "/admin/surveillance",
		path: "/admin/surveillance",
		getParentRoute: () => Route$12
	}),
	AdminVaccinationRoute: Route.update({
		id: "/admin/vaccination",
		path: "/admin/vaccination",
		getParentRoute: () => Route$12
	})
};
var routeTree = Route$12._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
