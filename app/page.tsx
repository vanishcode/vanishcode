import { allPosts } from "contentlayer/generated"
import Link from "next/link"
import { GitHubIcon, Icon } from "@/components/icons"
import { PostDate } from "@/components/post-date"

const projects = [
  {
    name: "ERC-8010 Demo",
    category: "Ethereum · Signature Verification",
    description: (
      <>
        交互式演示 EIP-7702 账户在委托交易上链前，如何通过{" "}
        <span className="whitespace-nowrap">ERC-8010</span> 包装签名并完成链下验证。
      </>
    ),
    image: "/projects/erc-8010.svg",
    demo: "https://8010.vanish.codes/",
    source: "https://github.com/vanishcode/erc8010",
  },
  {
    name: "my-7702",
    category: "EIP-7702 · Smart Account",
    description:
      "从合约到测试 DApp 的最小化智能账户实现，演示 Passkey、Session\u00a0Key、多签、插件和原子批量执行。",
    image: "/projects/my-7702.svg",
    demo: "https://7702.vanish.codes/",
    source: "https://github.com/vanishcode/my-7702",
  },
]

const posts = [...allPosts].sort((a, b) => b.date.localeCompare(a.date))

function Project({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="project">
      <span
        aria-hidden="true"
        className="project-art"
        style={{ backgroundImage: `url(${project.image})` }}
      />
      <div className="project-heading">
        <h3 className="text-xl font-bold tracking-tight text-title sm:text-[22px]">
          {project.name}
        </h3>
        <p className="mt-1.5 text-xs text-muted">{project.category}</p>
      </div>
      <p className="project-description text-sm leading-6">{project.description}</p>
      <div className="project-links">
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} 在线演示`}
          className="text-accent hover:text-accent-strong"
        >
          在线演示
          <Icon name="external" />
        </a>
        <a
          href={project.source}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} GitHub 源码`}
        >
          <GitHubIcon size={16} />
          源码
        </a>
      </div>
    </article>
  )
}

export default function Home() {
  return (
    <>
      <h1 className="sr-only">vanishcode 的项目与文章</h1>
      <section id="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="section-heading mb-5">
          <Icon name="projects" size={22} className="text-accent" />
          我的项目
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <Project key={project.name} project={project} />
          ))}
        </div>
      </section>
      <section id="posts" aria-labelledby="posts-heading" className="mt-10 sm:mt-12">
        <h2 id="posts-heading" className="section-heading mb-2">
          <Icon name="posts" size={22} className="text-accent" />
          技术文章
        </h2>
        <ul className="divide-y divide-line">
          {posts.map((post) => (
            <li key={post._id}>
              <Link
                href={post.slug}
                prefetch={false}
                className="group flex items-center gap-4 py-4 sm:gap-6 sm:py-5"
              >
                <span className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <span className="post-title">
                    {post.title}
                  </span>
                  <PostDate date={post.date} />
                </span>
                <Icon
                  name="forward"
                  size={17}
                  className="shrink-0 text-muted group-hover:text-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
