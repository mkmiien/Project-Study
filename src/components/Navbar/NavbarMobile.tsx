import { useNavbar } from '@/hooks/useNavbar'
import { AppShell } from '@mantine/core'
import { NavbarItem } from './NavbarItem'

export const NavbarMobile: React.FC = () => {
  const navbar = useNavbar()
  return (
    <AppShell.Navbar
      py="md"
      px="md"
      bd="none"
      bg="var(--mantine-color-black-1)"
    >
      {navbar.map((item) => (
        <NavbarItem key={item.label} {...item} />
      ))}
    </AppShell.Navbar>
  )
}
