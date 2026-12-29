"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Icon } from "@/components/icons"

const modes = [
  { value: "light", label: "浅色" },
  { value: "dark", label: "深色" },
  { value: "system", label: "跟随系统" },
] as const

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <fieldset className="flex rounded-full border border-line bg-subtle p-0.5">
      <legend className="sr-only">显示主题</legend>
      {modes.map(({ value, label }) => (
        <label key={value} title={label} className="cursor-pointer">
          <input
            type="radio"
            name="theme"
            className="peer sr-only"
            aria-label={label}
            value={value}
            checked={(mounted ? theme : "system") === value}
            onChange={() => setTheme(value)}
          />
          <span className="grid h-8 w-8 place-items-center rounded-full text-muted hover:text-title peer-checked:bg-panel peer-checked:text-accent peer-checked:shadow-sm peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-accent">
            <Icon name={value} size={17} />
          </span>
        </label>
      ))}
    </fieldset>
  )
}
