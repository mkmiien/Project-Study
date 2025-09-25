import { useNavbar } from '@/hooks/useNavbar'
import { useLingui } from '@lingui/react'
import { Box, Group, Image, UnstyledButton } from '@mantine/core'
import Link from 'next/link'
import { BorderButton } from '../Ui/BorderButton'
// import { NavbarItem } from './NavbarItem'
import GooeyNav from '../Ui/GooeyNav'
import classes from './Navbar.module.css'

export const Navbar: React.FC = () => {
  const navbar = useNavbar()
  const { i18n } = useLingui()
  return (
    <Group justify="space-between" style={{ flex: 1 }} wrap="nowrap">
      <Group justify="flex-start">
        <UnstyledButton component={Link} href="/">
          <Box
            h={{ base: 28, sm: 40, lg: 54 }}
            w={{ base: 45, sm: 65, lg: 'auto' }}
          >
            <Image
              src="/assets/LogoBoom.png"
              alt="logo"
              fit="contain"
              w="100%"
              h="100%"
            />
          </Box>
        </UnstyledButton>

        {/* <Group ml="xl" gap={0} visibleFrom="sm">
          {navbar.map((item) => (
            <NavbarItem key={item.label} {...item} />
          ))}
        </Group> */}
        <Group
          ml="xl"
          gap={0}
          visibleFrom="sm"
          style={{ position: 'relative' }}
        >
          <GooeyNav
            items={navbar.map((i) => ({ label: i.label, href: i.href }))}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          // initialActiveIndex={0}
          />
        </Group>
      </Group>
      <Box visibleFrom="sm">
        <BorderButton
          className="bg-white text-black border-black w-full h-full flex items-center justify-center"
          containerClassName="rounded-full"
          as="div"
          style={{ width: '150px', height: '50px', cursor: 'pointer' }}
        >
          <UnstyledButton
            component={Link}
            href="/contact-us"
            w="100%"
            h="100%"
            className={classes.buttonContact}
          >
            {i18n._('Get Start')}
          </UnstyledButton>
        </BorderButton>
      </Box>
    </Group>
  )
}
