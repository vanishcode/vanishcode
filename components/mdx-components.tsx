import NextImage, { type ImageProps } from "next/image"
import { getMDXComponent } from "next-contentlayer/hooks"

const components = {
  // MDX's development runtime inspects propTypes, which a client component proxy disallows.
  Image: ({ alt, ...props }: ImageProps) => <NextImage {...props} alt={alt} unoptimized />,
}

interface MdxProps {
  code: string
}

export function Mdx({ code }: MdxProps) {
  const Component = getMDXComponent(code)

  return (
    <div className="prose max-w-none">
      <Component components={components} />
    </div>
  )
}
