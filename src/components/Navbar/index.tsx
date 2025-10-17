import { useNavbar } from '@/hooks/useNavbar'
import { useLingui } from '@lingui/react'
import { Box, Group, Image, Paper, UnstyledButton } from '@mantine/core'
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
      <UnstyledButton
        component={Link}
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        {/* Logo icon box */}
        <Box
          h={{ base: 28, sm: 40, lg: 50 }}
          w={{ base: 28, sm: 40, lg: 50 }}
          style={{
            backgroundColor: "#fff", // nền trắng
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #E5E7EB", // viền xám nhạt
          }}
        >
          <Image
            src="/assets/Subtract.png"
            alt="logo"
            fit="contain"
            w="60%"
            h="60%"
            style={{
              filter: "invert(0)", // giữ màu đen
            }}
          />
        </Box>

        {/* Logo text */}
        <span
          style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            color: "#111827", // chữ đen nhẹ
            fontFamily: "Inter, sans-serif",
            letterSpacing: "-0.5px",
          }}
        >
          FasterUI
        </span>
      </UnstyledButton>


      <Group justify="center" style={{ flex: 1 }}>

        {/* <Group ml="xl" gap={0} visibleFrom="sm">
          {navbar.map((item) => (
            <NavbarItem key={item.label} {...item} />
          ))}
        </Group> */}
        <Paper
          shadow="xs"
          radius="lg"
          withBorder
          p="sm" // giảm padding
          className={classes.navbarPaper} // 👈 thêm dòng này
          style={{
            width: "fit-content", // tự co theo nội dung
            maxWidth: "90%", // không vượt quá khung
            background: "white", // tuỳ chọn
          }}
        >
          <Group
            ml="md"
            gap={0}
            visibleFrom="sm"
            style={{ position: "relative" }}
          >
            <GooeyNav
              items={navbar.map((i) => ({ label: i.label, href: i.href }))}
              particleCount={15}
              particleDistances={[90, 10]}
              particleR={100}
              animationTime={600}
              timeVariance={300}
              colors={[1, 2, 3, 1, 2, 3, 1, 4]}


            />
          </Group>
        </Paper>
      </Group>
      <Box visibleFrom="sm">
        <UnstyledButton
          component={Link}
          href="/sign-in"
          className="flex items-center justify-center font-medium text-gray-500 hover:text-gray-600 hover:underline underline-offset-4 transition-colors duration-300"
          w={90}
          h={45}
          style={{
            background: "transparent",
            border: "none",
            cursor: "Raleway",
            fontWeight: 500,
          }}
        >
          {i18n._("Sign In")}
        </UnstyledButton>
      </Box>

      <Box visibleFrom="sm">
        <BorderButton
          as="div"
          containerClassName="rounded-lg overflow-hidden"
          className="bg-violet-500 text-white border-violet-500 shadow-md hover:shadow-xl hover:bg-violet-600 transition-all duration-300 w-[150px] h-[45px] flex items-center justify-center"
          style={{
            cursor: "Raleway",
          }}
        >
          <UnstyledButton
            component={Link}
            href="/contact-us"
            w="100%"
            h="100%"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "0.5rem",
              fontWeight: 600,
            }}
          >
            {i18n._("Sign Up")}
          </UnstyledButton>
        </BorderButton>
      </Box>
    </Group>
  )
}
