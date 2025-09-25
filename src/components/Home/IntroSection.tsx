import { useLingui } from '@lingui/react'
import { Box, Button, Container, Flex, Group, Stack, Text } from '@mantine/core'
import GlitchText from '../Ui/GlitchText'
import ShinyText from '../Ui/ShinyText'
import ThreeShockwave from '../Ui/ThreeShockwave'

export const IntroSection: React.FC = () => {
  const { i18n } = useLingui()

  return (
    <Box component="section" bg="black.0" style={{ overflow: 'hidden' }}>
      <Container size={1596} pt={{ base: 180, sm: 0 }} px={{ base: 0 }}>
        <Flex
          h={{ base: 'auto', sm: 'auto', md: '100vh' }}
          justify="center"
          align="center"
          pos="relative"
          mt={{ base: 230, sm: -300, md: 0 }}
          direction={{
            base: 'column-reverse',
            sm: 'column-reverse',
            md: 'row',
          }}
        >
          <Stack
            flex="50%"
            gap={20}
            style={{ zIndex: 1, padding: '20px 10px' }}
            bg={{ base: 'black.0', md: 'none' }}
          >
            <Text
              lh={1.2}
              fw={600}
              c="white.0"
              fz={{ base: 34, sm: 48, lg: 58 }}
              ta={{ base: 'center', sm: 'left' }}
            >
              <GlitchText
                speed={1}
                enableShadows={true}
                enableOnHover={true}
                className="custom-class"
              >
                {i18n._('Building Tomorrow’s')}
              </GlitchText>
              <Text span inherit c="white.9">
                {i18n._(' Digital World Today')}
              </Text>
            </Text>

            <ShinyText
              text={
                <Text
                  fw={400}
                  fz={{ base: 14, sm: 16, lg: 18 }}
                  ta={{ base: 'center', sm: 'left' }}
                >
                  {i18n._(
                    'At Apisus, we believe in the transformative power of digital solutions to unlock exceptional growth opportunities for your business. Our team of experts, with extensive experience in app design and DApp (decentralized application) development, is committed to delivering optimal solutions that help you not only maintain your position but also lead in an ever-evolving digital landscape.',
                  )}
                </Text>
              }
              disabled={false}
              speed={3}
              className="custom-class"
            />

            <Flex
              direction="column"
              gap={20}
              align={{ base: 'center', sm: 'flex-start' }}
            >
              <Text
                fz={{ base: 14, sm: 16, lg: 20 }}
                fw={400}
                c="white.0"
                lh={1.2}
              >
                {i18n._('Unlock Your Business Protential With Outsourcing!')}
              </Text>
              <Group gap={10}>
                <Button
                  fw={400}
                  c="black.2"
                  radius="xl"
                  color="white.0"
                  h={{ base: 48, md: 63 }}
                  fz={{ base: 14, sm: 16, lg: 18 }}
                >
                  {i18n._('Get Started')}
                </Button>
                <Button
                  fw={400}
                  radius="xl"
                  color="black.2"
                  h={{ base: 48, md: 63 }}
                  fz={{ base: 14, sm: 16, lg: 18 }}
                  bd="1px solid var(--mantine-color-black-4)"
                >
                  {i18n._('Free Consultation')}
                </Button>
              </Group>
            </Flex>
          </Stack>

          <Stack
            flex={{ base: 'auto', sm: '50%' }}
            align="center"
            bottom={{ base: '7%', md: 0 }}
            pos={{ base: 'absolute', sm: 'relative' }}
          >
            <ThreeShockwave />
          </Stack>
        </Flex>
      </Container>
    </Box>
  )
}
