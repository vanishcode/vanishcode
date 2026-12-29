import { Icon } from "@/components/icons"

export const metadata = { title: "页面未找到 | vanishcode" }

export default function NotFound() {
  return (
    <section className="py-[15vh] text-center">
      <p className="text-sm font-medium text-muted">404</p>
      <h1 className="mt-3 text-2xl font-bold text-title">找不到这个页面</h1>
      <a href="/" className="mt-6 inline-flex items-center gap-2 text-accent hover:text-accent-strong">
        <Icon name="back" />
        返回首页
      </a>
    </section>
  )
}
