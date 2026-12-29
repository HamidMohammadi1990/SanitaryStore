import { redirect } from "next/navigation";
import { branches } from "@/data/branches";
import { pageMetadata } from "@/lib/seo";
import { catalogImage } from "@/lib/catalog-images";

export function generateStaticParams() {
  return branches.map((branch) => ({ slug: branch.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const branch = branches.find((item) => item.slug === slug);
  return pageMetadata({
    title: branch?.name ?? "شعبه",
    description: branch
      ? `${branch.address} — ساعت کاری ${branch.hours}. تلفن ${branch.phone}.`
      : "فهرست شعب فروشگاه خورشید.",
    path: "/branches",
    image: catalogImage.hero,
    imageAlt: "شعب خورشید",
  });
}

export default async function BranchDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  await params;
  redirect("/branches");
}
