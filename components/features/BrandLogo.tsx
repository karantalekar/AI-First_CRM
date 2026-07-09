import Image from 'next/image'

type BrandLogoProps = {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  tone?: 'default' | 'sidebar'
}

const sizes = {
  sm: { image: 32, title: 'text-sm', subtitle: 'text-[11px]' },
  md: { image: 44, title: 'text-lg', subtitle: 'text-xs' },
  lg: { image: 64, title: 'text-2xl', subtitle: 'text-sm' },
}

export function BrandLogo({
  size = 'md',
  showText = true,
  tone = 'default',
}: BrandLogoProps) {
  const config = sizes[size]
  const titleColor =
    tone === 'sidebar' ? 'text-sidebar-foreground' : 'text-foreground'
  const subtitleColor =
    tone === 'sidebar'
      ? 'text-sidebar-accent-foreground'
      : 'text-muted-foreground'

  return (
    <div className="flex items-center gap-3">
      <div
        className="relative shrink-0 overflow-hidden rounded-lg bg-card"
        style={{ width: config.image, height: config.image }}
      >
        <Image
          src="/logo.png"
          alt="AI-First CRM logo"
          fill
          sizes={`${config.image}px`}
          className="object-cover"
          priority={size === 'lg'}
        />
      </div>
      {showText && (
        <div className="min-w-0">
          <p className={`font-bold leading-tight ${titleColor} ${config.title}`}>
            AI-First CRM
          </p>
          <p className={`${subtitleColor} leading-tight ${config.subtitle}`}>
            HCP Intelligence
          </p>
        </div>
      )}
    </div>
  )
}
