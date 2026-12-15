import { MasterStripLayout } from "@/components/MasterStripLayout";
import { SiteNav } from "@/components/SiteNav";
import { designSectionLabel, resolveProjectSection } from "@/lib/content";
import { resolveDesignProjects, resolvePublishedProjectBySlug } from "@/lib/resolve-design-projects";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string; group: string }>;
};

export async function generateStaticParams() {
  return resolveDesignProjects().flatMap((project) =>
    (project.imageGroups ?? []).map((group) => ({
      slug: project.slug,
      group: group.slug
    }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, group: groupSlug } = await params;
  const project = resolvePublishedProjectBySlug(slug);
  const group = project?.imageGroups?.find((item) => item.slug === groupSlug);

  if (!project || !group) {
    return { title: "Design Project" };
  }

  return {
    title: `${group.label} | ${project.title}`
  };
}

export default async function DesignImageGroupPage({ params }: PageProps) {
  const { slug, group: groupSlug } = await params;
  const project = resolvePublishedProjectBySlug(slug);
  const group = project?.imageGroups?.find((item) => item.slug === groupSlug);

  if (!project || !group) {
    notFound();
  }

  const images = group.images.map((image) => image.trim()).filter(Boolean);

  return (
    <div className="design-project-shell">
      <SiteNav active="design" />
      <main className="site-main design-page design-project-page design-project-page--strip pb-28 pt-10 md:pt-14">
        <Link className="design-project-back" href={`/design/${project.slug}`}>
          ← {project.title}
        </Link>

        <MasterStripLayout
          compactTitle
          description=""
          heroImages={[]}
          keywordList=""
          largeSansTitle
          matchImageHeights
          portfolioImages={images}
          section={designSectionLabel(resolveProjectSection(project))}
          title={group.label}
          year=""
        />
      </main>
    </div>
  );
}
