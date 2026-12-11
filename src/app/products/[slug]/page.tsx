import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, productBySlug } from "@/lib/site";
import DetailContent from "./DetailContent";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.filter((p) => p.detail).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  return {
    title: p.name.en,
    description: p.one.en,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { images: p.image ? [p.image] : undefined },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p?.detail) notFound();
  return <DetailContent slug={slug} />;
}
