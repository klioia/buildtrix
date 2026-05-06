import { prisma } from "@buildtrix/database";
import { notFound } from "next/navigation";

export default async function PublishedPage({ params }: { params: { slug: string } }) {
  const page = await prisma.publishedPage.findUnique({
    where: { slug: params.slug },
    select: {
      title: true,
      html: true
    }
  });

  if (!page) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <iframe title={page.title} srcDoc={page.html} className="h-screen w-full border-0" />
    </main>
  );
}
