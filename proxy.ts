import { NextResponse, type NextRequest } from "next/server";
import { products } from "@/lib/products";

const SLUGS = new Set(products.map((p) => p.slug));

// With Cache Components the page streams a 200 before notFound() can run,
// so unknown product URLs are answered here, before streaming starts.
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  if (!SLUGS.has(slug)) {
    return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
  }
}

export const config = {
  matcher: "/products/:slug",
};
