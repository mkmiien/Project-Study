import { useLingui } from '@lingui/react'
import { Group, Image, UnstyledButton } from '@mantine/core'

export const Header: React.FC = () => {
  const { i18n } = useLingui()
  return (
    <Group justify="space-between" style={{ flex: 1 }}>
      <UnstyledButton>
        <Image src="/assets/logo-dx.svg" alt="logo" h={54} />
      </UnstyledButton>
      <Group ml="xl" gap={0} visibleFrom="sm">
        <UnstyledButton p={16}>{i18n._('Home')}</UnstyledButton>
        <UnstyledButton p={16}>{i18n._('Services')}</UnstyledButton>
        <UnstyledButton p={16}>{i18n._('Projects')}</UnstyledButton>
        <UnstyledButton p={16}>{i18n._('About Us')}</UnstyledButton>
        <UnstyledButton p={16}>{i18n._('Contact Us')}</UnstyledButton>
        {/* <UnstyledButton p={16}>{i18n._('Careers')}</UnstyledButton> */}
        <UnstyledButton p={16}>{i18n._('Blogs')}</UnstyledButton>
      </Group>
    </Group>
  )
}
