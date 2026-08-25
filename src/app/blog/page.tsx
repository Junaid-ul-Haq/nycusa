import { PagePoster } from "@/components/sections/PagePoster";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { CTASection } from "@/components/sections/CTASection";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { BlogCard } from "@/components/ui/BlogCard";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { blogPosts, getFeaturedPost } from "@/lib/data/blog-posts";
import { blogBanner } from "@/lib/blog-images";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "NYC HVAC Blog & Expert Tips",
  description:
    "Expert HVAC advice for New York homeowners and renters. Emergency guides, AC tips, furnace maintenance, NYC cost guides and local heating and cooling advice.",
  path: "/blog",
  keywords: [
    "HVAC tips NYC",
    "HVAC blog New York",
    "emergency HVAC guide NYC",
    "AC repair advice NYC",
    "HVAC cost guide NYC",
  ],
});

export default function BlogPage() {
  const featured = getFeaturedPost();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
      />

      <PagePoster
        title="NYC HVAC Blog & Expert Tips"
        subtitle="Practical advice for New York homeowners — emergency procedures, AC and furnace maintenance, NYC cost guides and local HVAC tips that save you money."
        image={blogBanner}
        badge={`${blogPosts.length} Expert Articles`}
        showCallButton={false}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />

      {featured && (
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <AnimateIn animation="fade-up">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Featured Article
            </h2>
            <div className="mt-6">
              <BlogCard post={featured} variant="featured" />
            </div>
          </AnimateIn>
        </div>
      )}

      <BlogGrid posts={blogPosts} />

      <CTASection
        title="Need HVAC Help in NYC?"
        subtitle="Our licensed NYC technicians are available 24/7 across all boroughs. Call now for emergency heating, AC repair and furnace service."
        page="blog-index"
      />
    </>
  );
}
