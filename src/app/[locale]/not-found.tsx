import { NotFound } from '@/components/NotFound'
import { Container, rem } from '@mantine/core'

export default function NotFoundPage() {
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
        padding: rem(20),
      }}
    >
      <NotFound />
    </Container>
  )
}
