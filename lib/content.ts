import type { DocumentTypes } from "contentlayer/generated"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

export type ContentProps = { params: { slug: string[] } }

export function createContentRoute<T extends DocumentTypes>(documents: readonly T[]) {
  const bySlug = new Map(documents.map((doc) => [doc.slugAsParams, doc]))

  function getDocument({ params }: ContentProps) {
    return bySlug.get(params.slug.join("/")) ?? notFound()
  }

  function generateStaticParams() {
    return documents.map(({ slugAsParams }) => ({ slug: slugAsParams.split("/") }))
  }

  function generateMetadata(props: ContentProps): Metadata {
    const doc = getDocument(props)
    return {
      title: doc.title,
      description: doc.description,
      robots: doc.type === "Page" && doc.noindex
        ? { index: false, follow: false, nocache: true }
        : undefined,
    }
  }

  return { getDocument, generateStaticParams, generateMetadata }
}
