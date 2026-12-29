import { allPosts } from "contentlayer/generated"
import { Icon } from "@/components/icons"
import { Mdx } from "@/components/mdx-components"
import { PostDate } from "@/components/post-date"
import { createContentRoute, type ContentProps } from "@/lib/content"

const { getDocument, generateMetadata, generateStaticParams } = createContentRoute(allPosts)
export { generateMetadata, generateStaticParams }

export default function PostPage(props: ContentProps) {
  const post = getDocument(props)

  return (
    <article className="mx-auto max-w-3xl">
      <header className="mb-8 border-b border-line pb-7">
        <div className="mb-5 flex items-center justify-between gap-3">
          <a
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent"
            href="/#posts"
          >
            <Icon name="back" />
            文章列表
          </a>
          <PostDate date={post.date} />
        </div>
        <h1 className="text-2xl font-bold leading-snug tracking-tight text-title sm:text-[32px]">
          {post.title}
        </h1>
      </header>
      <Mdx code={post.body.code} />
    </article>
  )
}
