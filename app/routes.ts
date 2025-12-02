import {type RouteConfig, index, route} from "@react-router/dev/routes";

export default [
    index("routes/ProductListPage.tsx"),
    // route("/products", "routes/ProductListPage.tsx"),
    route("/product-detail/:id", "routes/ProductDetailPage.tsx")
] satisfies RouteConfig;
