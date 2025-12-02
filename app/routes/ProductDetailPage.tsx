import {Link, useNavigate, useParams, useViewTransitionState} from "react-router";
import {products} from "~/data/products";


export default function ProductDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const product = products.find((p) => p.id === id);

    const href = `/products/${id}`;
    const isTransitioning = useViewTransitionState(href);

    if (!product) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-100">
                <div className="text-center">
                    <p className="text-lg font-semibold">Product not found.</p>
                    <Link
                        to="/"
                        viewTransition
                        className="mt-4 inline-flex items-center rounded-full bg-emerald-500 px-4 py-2 text-sm font-medium text-emerald-950 hover:bg-emerald-400"
                    >
                        ← Back to products
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100">
            <div className="mx-auto max-w-6xl px-4 py-8">
                {/* Top bar */}
                <div className="mb-6 flex items-center justify-between gap-4">
                    <button
                        type="button"
                        onClick={() => navigate(-1, { viewTransition: true })}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-emerald-400 hover:text-emerald-300"
                    >
                        <span className="text-lg leading-none">←</span>
                        Back
                    </button>

                    <span className="text-xs text-slate-500">
            ID: {product.id}
          </span>
                </div>

                {/* Main content */}
                <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                    {/* Image / gallery */}
                    <div className="space-y-4">
                        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-xl shadow-black/40">
                            <img
                                src={product.imageUrl}
                                alt={product.name}
                                className={`w-full object-cover transition duration-500 ${
                                    isTransitioning ? "" : "hover:scale-105"
                                }`}
                                style={{ viewTransitionName: `product-image-${product.id}` }}
                            />
                        </div>
                        <div className="flex gap-3 text-xs text-slate-500">
              <span className="rounded-full bg-slate-900 px-3 py-1">
                Free shipping over $99
              </span>
                            <span className="rounded-full bg-slate-900 px-3 py-1">
                30‑day returns
              </span>
                        </div>
                    </div>

                    {/* Right column: info */}
                    <div className="flex flex-col gap-6">
                        <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-emerald-400">
                                Special offer
                            </p>
                            <h1
                                className="mt-2 text-2xl font-semibold tracking-tight text-slate-50"
                                style={{ viewTransitionName: `product-title-${product.id}` }}
                            >
                                {product.name}
                            </h1>
                        </div>

                        <div>
                            <div className="flex items-baseline gap-3">
                <span className="text-3xl font-semibold text-emerald-400">
                  ${product.price.toFixed(2)}
                </span>
                                {product.oldPrice && (
                                    <span className="text-sm text-slate-500 line-through">
                    ${product.oldPrice.toFixed(2)}
                  </span>
                                )}
                                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-300">
                  Includes tax
                </span>
                            </div>
                            <p className="mt-2 text-sm text-slate-400">
                                In stock · Ships in 1–2 business days
                            </p>
                        </div>

                        <div className="space-y-3">
                            <h2 className="text-sm font-semibold text-slate-100">
                                Description
                            </h2>
                            <p className="text-sm leading-relaxed text-slate-300">
                                {product.description}
                            </p>
                            <ul className="mt-2 space-y-1 text-sm text-slate-400">
                                <li>• Secure online payment</li>
                                <li>• 12‑month warranty</li>
                                <li>• Local support and service</li>
                            </ul>
                        </div>

                        <form className="space-y-4">
                            <div className="flex items-center gap-4">
                                <label className="text-sm text-slate-200">
                                    Quantity
                                    <select className="ml-2 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-sm outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400">
                                        <option>1</option>
                                        <option>2</option>
                                        <option>5</option>
                                        <option>10</option>
                                    </select>
                                </label>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <button
                                    type="button"
                                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-400 sm:flex-none sm:px-6"
                                >
                                    Add to cart
                                </button>
                                <button
                                    type="button"
                                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-100 hover:border-emerald-400 hover:text-emerald-300"
                                >
                                    Add to wishlist
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}
