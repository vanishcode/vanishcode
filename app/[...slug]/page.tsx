import { allPages } from "contentlayer/generated"
import { Mdx } from "@/components/mdx-components"
import { createContentRoute, type ContentProps } from "@/lib/content"

const { getDocument, generateMetadata, generateStaticParams } = createContentRoute(allPages)
export { generateMetadata, generateStaticParams }

export default function Page(props: ContentProps) {
  const page = getDocument(props)

  return (
    <article className="mx-auto max-w-4xl">
      <Mdx code={page.body.code} />
    </article>
  )
}
