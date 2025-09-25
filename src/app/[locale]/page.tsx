import { Home } from '@/components/Home'
import { AppLayout } from '@/layout/AppLayout'
import { Box } from '@mantine/core'
import { Suspense } from 'react'

export default function HomePage() {
  return (
    <AppLayout>
      <Suspense fallback={<Box>Loading...</Box>}>
        <Home />
      </Suspense>
    </AppLayout>
  )
}
