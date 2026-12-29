import type { Metadata } from "next"
import { JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"
import { CurrentYear } from "@/components/current-year"
import { GitHubIcon, Icon } from "@/components/icons"
import { ModeToggle } from "@/components/mode-toggle"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "vanishcode 的博客",
  description: "vanishcode 的开源项目与技术文章，记录 Web 开发、区块链钱包和 AI 编程实践。",
}

const github = "https://github.com/vanishcode"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className={jetbrainsMono.variable} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-bg font-mono text-ink antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-panel focus:p-3"
          >
            跳到主要内容
          </a>
          <header className="border-b border-line">
            <div className="site-width flex h-16 items-center justify-between gap-2 sm:h-[72px]">
              <a
                href="/"
                className="flex items-center gap-2 font-bold tracking-tight text-title hover:text-accent min-[360px]:gap-2.5 min-[360px]:text-lg"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-on-brand">
                  <Icon name="terminal" size={23} />
                </span>
                vanishcode
              </a>
              <div className="flex items-center gap-2 sm:gap-6">
                <nav className="flex items-center gap-6 text-sm font-medium" aria-label="主导航">
                  <a className="hidden py-2 sm:block" href="/#projects">项目</a>
                  <a className="hidden py-2 sm:block" href="/#posts">文章</a>
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="vanishcode 的 GitHub"
                    className="grid h-9 w-7 place-items-center"
                  >
                    <GitHubIcon size={20} />
                  </a>
                </nav>
                <ModeToggle />
              </div>
            </div>
          </header>

          <main id="main" className="site-width flex-1 py-8 sm:py-12">{children}</main>

          <footer className="site-width">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line py-7 text-xs text-muted sm:text-[13px]">
              <span>
                © <CurrentYear initialYear={new Date().getFullYear()} />{" "}
                <a href={github} target="_blank" rel="noopener noreferrer">vanishcode</a>
              </span>
              <a href="mailto:me@vanish.codes" className="inline-flex items-center gap-2">
                <Icon name="mail" />
                me@vanish.codes
              </a>
            </div>
          </footer>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
