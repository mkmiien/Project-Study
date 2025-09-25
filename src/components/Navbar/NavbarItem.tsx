import { UnstyledButton } from '@mantine/core'
import Link from 'next/link'
import classes from './Navbar.module.css'

export const NavbarItem: React.FC<{
  label: string
  href: string
  isActive: boolean
}> = ({ label, isActive, href }) => {
  return (
    <UnstyledButton
      fz={{ base: 14, lg: 18 }}
      component={Link}
      href={href}
      mod={{ active: isActive }}
      p={{ base: '12px 16px', lg: '16px 24px' }}
      className={classes.item}
    >
      {label}
    </UnstyledButton>
  )
}
