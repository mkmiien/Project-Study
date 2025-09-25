'use client'
import { AboutSection } from '@/components/AboutSection/index'
import { AppLayout } from '@/layout/AppLayout'
import { Box } from '@mantine/core'
import { Suspense } from 'react'

export default function ServicesPage() {
  return (
    <AppLayout>
      <Suspense fallback={<Box>Loading...</Box>}>
        <AboutSection />{' '}
      </Suspense>
    </AppLayout>
  )
}
