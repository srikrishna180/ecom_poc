// src/pages/ProductListPage.tsx
import {Link} from "react-router";
import {products} from "~/data/products";

export default function ProductListPage() {
    return (
        <main className="min-h-screen bg-slate-950 text-slate-100">
            <div className="mx-auto max-w-6xl px-4 py-10">
                {/* Header / filters */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight">
                            Special offers
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">
                            Browse discounted products and tap for full details.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <input
                            type="search"
                            placeholder="Search products"
                            className="h-10 w-full rounded-md border border-slate-700 bg-slate-900/70 px-3 text-sm outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 sm:w-64"
                        />
                        <select className="h-10 rounded-md border border-slate-700 bg-slate-900/70 px-3 text-sm outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400">
                            <option>Sort: Featured</option>
                            <option>Price: Low to high</option>
                            <option>Price: High to low</option>
                        </select>
                    </div>
                </div>

                {/* Grid */}
                <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            to={`/product-detail/${product.id}`}
                            viewTransition
                            className="group flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 shadow-lg shadow-black/40 ring-emerald-500/40 transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl"
                        >
                            <div className="relative overflow-hidden bg-slate-950">
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                                    style={{ viewTransitionName: `product-image-${product.id}` }}
                                />
                                {product.badge && (
                                    <span className="absolute left-3 top-3 rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-xs font-medium text-emerald-950">
                    {product.badge}
                  </span>
                                )}
                            </div>

                            <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
                                <h2
                                    className="line-clamp-2 text-sm font-medium tracking-tight text-slate-50 group-hover:text-emerald-300"
                                    style={{ viewTransitionName: `product-title-${product.id}` }}
                                >
                                    {product.name}
                                </h2>

                                <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                                    {product.description}
                                </p>

                                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-lg font-semibold text-emerald-400">
                    ${product.price.toFixed(2)}
                  </span>
                                    {product.oldPrice && (
                                        <span className="text-xs text-slate-500 line-through">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                                    )}
                                </div>

                                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                                    <span>In stock · Fast shipping</span>
                                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                    View details
                    <svg
                        className="h-3 w-3"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                    >
                      <path
                          d="M7 4l6 6-6 6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </section>
            </div>
        </main>
    );
}
