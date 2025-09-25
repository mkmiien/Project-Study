import { cn } from '@/lib/utils'
import { Avatar, Box, Card, Center, Text, ThemeIcon } from '@mantine/core'
import classes from './CardHoverEffect.module.css'

export const CardBackground = ({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) => {
  return (
    <Card
      h={{ base: 400, sm: 450, md: 400, lg: 550 }}
      bg="black.1"
      bd="1px solid var(--mantine-color-black-3)"
      radius="md"
      className={cn(
        'rounded-2xl h-full w-full p-4 overflow-hidden bg-black border border-transparent dark:border-white/[0.2] group-hover:border-slate-700 relative z-20',
        className,
      )}
    >
      <Box className="relative z-50">
        <Box className="p-4">{children}</Box>
      </Box>
    </Card>
  )
}

export const CardImage = ({
  className,
  src,
}: {
  className?: string
  src: string
}) => {
  return (
    <Center>
      <ThemeIcon className={classes.icon} size={92}>
        <Avatar
          src={src}
          alt="generate"
          size={44}
          className={cn('h-12 w-12 rounded-full', className)}
        />
      </ThemeIcon>
    </Center>
  )
}
export const CardTitle = ({
  children,
}: {
  className?: string
  children: React.ReactNode
}) => {
  return (
    <Text
      fz={{ base: 18, sm: 20, lg: 24 }}
      h={{ base: 40, sm: 48, lg: 57 }}
      c="white.0"
      fw={600}
      lh={1.2}
      ta="center"
    >
      {children}
    </Text>
  )
}
export const CardDescription = ({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) => {
  return (
    <Text
      lh={1.2}
      c="white.7"
      ta="center"
      fz={{ base: 14, sm: 16, lg: 18 }}
      className={cn(
        'mt-8 text-zinc-400 tracking-wide leading-relaxed text-sm',
        className,
      )}
    >
      {children}{' '}
    </Text>
  )
}
