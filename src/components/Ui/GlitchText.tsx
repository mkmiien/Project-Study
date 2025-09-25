import './GlitchText.css'

interface GlitchTextProps {
  children: React.ReactNode
  speed?: number
  enableShadows?: boolean
  enableOnHover?: boolean
  className?: string
}

const GlitchText: React.FC<GlitchTextProps> = ({
  children,
  speed = 1,
  enableShadows = true,
  enableOnHover = true,
  className = '',
}) => {
  const inlineStyles = {
    '--after-duration': `${speed * 3}s`,
    '--before-duration': `${speed * 2}s`,
    '--after-shadow': enableShadows ? '-5px 0 #ffffff' : 'none',
    '--before-shadow': enableShadows ? '5px 0 #000000' : 'none',
  }

  const hoverClass = enableOnHover ? 'enable-on-hover' : ''

  return (
    <span
      className={`glitch ${hoverClass} ${className}`}
      style={inlineStyles as React.CSSProperties}
      data-text={children}
    >
      {children}
    </span>
  )
}

export default GlitchText
