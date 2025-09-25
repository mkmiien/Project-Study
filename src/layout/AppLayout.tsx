'use client'
import { Navbar } from '@/components/Navbar'
import { NavbarMobile } from '@/components/Navbar/NavbarMobile'
import { AppShell, Burger, Container, Group } from '@mantine/core'
import { useDisclosure, useMediaQuery } from '@mantine/hooks'
import type { PropsWithChildren } from 'react'
import classes from './AppLayout.module.css'

export const AppLayout: React.FC<PropsWithChildren> = ({ children }) => {
  const [opened, { toggle }] = useDisclosure()
  const isMobile = useMediaQuery('(max-width: 768px)')

  return (
    <AppShell
      header={{ height: isMobile ? 60 : 103 }}
      navbar={{
        width: 300,
        breakpoint: 'sm',
        collapsed: { desktop: true, mobile: !opened },
      }}
      padding="md"
      className={classes.body}
    >
      <AppShell.Header className={classes.header}>
        <Container size={1596} h="100%">
          <Group h="100%">
            <Navbar />
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
              color="white.0"
            />
          </Group>
        </Container>
      </AppShell.Header>

      <NavbarMobile />

      <AppShell.Main p={0} pb="md">
        {children}
      </AppShell.Main>


    </AppShell>
  )
}
