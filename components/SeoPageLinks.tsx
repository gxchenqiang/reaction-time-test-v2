import Link from "next/link";
import { SEO_PAGES, SeoPagePath } from "@/lib/seoPages";

export default function SeoPageLinks({ currentPath }: { currentPath?: SeoPagePath }) {
  return (
    <section aria-labelledby="explore-reaction-tools" className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
      <h2 id="explore-reaction-tools" className="mb-5 text-xl font-bold text-gray-900">Explore reaction speed and practice</h2>
      <ul className="grid gap-4 sm:grid-cols-3">
        {SEO_PAGES.filter((page) => page.path !== currentPath).map((page) => (
          <li key={page.path}>
            <Link href={page.path} className="font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900">{page.label}</Link>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{page.summary}</p>
          </li>
        ))}
      </ul>
      <Link href="/" className="mt-5 inline-block text-sm font-medium text-blue-700 underline underline-offset-4">Take the five-round reaction speed test</Link>
    </section>
  );
}
