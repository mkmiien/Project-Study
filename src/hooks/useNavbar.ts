import { useLocale } from '@/i18n/hook'
import { useLingui } from '@lingui/react'
import { usePathname } from 'next/navigation'

export const useNavbar = () => {
  const { i18n } = useLingui()
  const { path } = useLocale()
  const pathname = usePathname()

  return [
    {
      label: i18n._('Home'),
      href: `${path}/`,
      isActive: pathname.endsWith('/'),
    },
    {
      label: i18n._('Services'),
      href: `${path}/services`,
      isActive: pathname.endsWith('/services'),
    },
    {
      label: i18n._('Projects'),
      href: `${path}/projects`,
      isActive: pathname.endsWith('/projects'),
    },
    {
      label: i18n._('About Us'),
      href: `${path}/about-us`,
      isActive: pathname.endsWith('/about-us'),
    },
    {
      label: i18n._('Contact Us'),
      href: `${path}/contact-us`,
      isActive: pathname.endsWith('/contact-us'),
    },
    // {
    //   label: i18n._('Careers'),
    //   href: `${path}/careers`,
    //   isActive: pathname.endsWith('/careers'),
    // },
    {
      label: i18n._('Blogs'),
      href: `${path}/blogs`,
      isActive: pathname.endsWith('/blogs'),
    },
  ]
}
