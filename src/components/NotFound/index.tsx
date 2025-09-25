'use client'
import { useLingui } from '@lingui/react'
import { Button, Group, Image, Stack, Text, Title } from '@mantine/core'
import { IconArrowLeft } from '@tabler/icons-react'
import Link from 'next/link'

export const NotFound: React.FC = () => {
  const { i18n } = useLingui()
  return (
    <Stack align="center">
      <Image src="/assets/not-found.svg" alt="not-found" />
      <Stack>
        <Title order={2} fz={32}>
          {i18n._('Page not found')}
        </Title>

        <Text c="dimmed" size="lg" maw={500} ta="center">
          {i18n._('The page you are looking for does not exist.')}
        </Text>
      </Stack>

      <Group justify="center">
        <Button
          component={Link}
          href="/"
          leftSection={<IconArrowLeft size={20} />}
          size="md"
          color="black"
          c="white"
        >
          {i18n._('Go to home')}
        </Button>
      </Group>
    </Stack>
  )
}
