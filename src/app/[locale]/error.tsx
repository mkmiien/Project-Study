'use client'

import { useLingui } from '@lingui/react'
import {
  Alert,
  Button,
  Code,
  Container,
  Group,
  Text,
  Title,
  rem,
} from '@mantine/core'
import { IconAlertCircle, IconHome, IconReload } from '@tabler/icons-react'
import Link from 'next/link'
import { useEffect } from 'react'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const { i18n } = useLingui()
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <Container
      size="md"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        textAlign: 'center',
        padding: `${rem(40)} ${rem(20)}`,
      }}
    >
      <div style={{ maxWidth: rem(600), width: '100%' }}>
        <div style={{ marginBottom: rem(40), textAlign: 'center' }}>
          <Title
            order={1}
            style={{
              fontSize: rem(100),
              fontWeight: 900,
              lineHeight: 1,
              marginBottom: rem(20),
              color: 'var(--mantine-color-red-6)',
            }}
          >
            {i18n._('Oops')}
          </Title>

          <Title
            order={2}
            style={{
              fontSize: rem(32),
              marginBottom: rem(20),
            }}
          >
            {i18n._('Something went wrong')}
          </Title>

          <Text
            c="dimmed"
            size="lg"
            style={{
              marginBottom: rem(30),
            }}
          >
            {i18n._(
              "We're sorry, but an unexpected error has occurred. Please try again later.",
            )}
          </Text>

          <Alert
            icon={<IconAlertCircle size="1rem" />}
            title="Error details"
            color="red"
            variant="outline"
            style={{
              textAlign: 'left',
              marginBottom: rem(30),
            }}
          >
            <Code
              block
              style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
            >
              {error.message}
            </Code>
          </Alert>

          <Group justify="center" gap="md">
            <Button
              leftSection={<IconReload size={18} />}
              onClick={() => reset()}
              size="md"
            >
              {i18n._('Try again')}
            </Button>

            <Button
              component={Link}
              href="/"
              leftSection={<IconHome size={18} />}
              size="md"
            >
              {i18n._('Back to Home')}
            </Button>
          </Group>
        </div>
      </div>
    </Container>
  )
}
