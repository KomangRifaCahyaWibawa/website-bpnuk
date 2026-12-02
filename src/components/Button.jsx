import Icon from './Icon'

const variantClasses = {
  primary: 'btn-primary',
  dark: 'btn-dark',
  outlineLight: 'btn-outline-light',
  outlineDark: 'btn-outline-dark',
  crimson: 'btn-crimson',
}

export default function Button({
  children,
  href,
  variant = 'primary',
  icon,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const classes = `btn ${variantClasses[variant] ?? variantClasses.primary} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <Icon
          name={icon}
          size={16}
          strokeWidth={2}
          className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  )

  if (href) {
    return (
      <a href={href} className={`group ${classes}`} onClick={onClick} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={`group ${classes}`} onClick={onClick} {...props}>
      {content}
    </button>
  )
}
