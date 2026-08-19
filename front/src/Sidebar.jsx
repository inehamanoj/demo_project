import {
  AppShell,
  NavLink,
  Stack,
  Text,
  ThemeIcon,
  Group,
  Box,
  Divider,
  ScrollArea,
} from '@mantine/core'
import {
  IconCheck,
  IconChartBar,
  IconHome,
  IconSettings,
  IconHelp,
  IconInfoCircle,
} from '@tabler/icons-react'

const navItems = [
  { label: 'Dashboard', icon: IconHome, value: 'dashboard' },
  { label: 'Mark Attendance', icon: IconCheck, value: 'mark' },
  { label: 'View Report', icon: IconChartBar, value: 'report' },
]

const bottomNavItems = [
  { label: 'Settings', icon: IconSettings, value: 'settings' },
  { label: 'Help', icon: IconHelp, value: 'help' },
  { label: 'About', icon: IconInfoCircle, value: 'about' },
]

export default function Sidebar({ activeTab, onTabChange }) {
  return (
    <AppShell.Navbar
      p="xs"
      width={{ base: 220 }}
      style={{
        background: 'linear-gradient(180deg, #1a1b2e 0%, #16213e 100%)',
        borderRight: 'none',
      }}
    >
      {/* Logo / Brand */}
      <Box
        p="sm"
        mb="xs"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
      >
        <Group gap="xs">
          <ThemeIcon
            size="md"
            variant="gradient"
            gradient={{ from: 'blue', to: 'purple' }}
            radius="sm"
          >
            <IconCheck size={16} />
          </ThemeIcon>
          <Text fw={700} size="sm" style={{ color: '#fff' }}>
            Attendance
          </Text>
        </Group>
      </Box>

      {/* Main Navigation */}
      <ScrollArea style={{ flex: 1 }}>
        <Stack gap={2}>
          {navItems.map((item) => (
            <NavLink
              key={item.value}
              active={activeTab === item.value}
              onClick={() => onTabChange(item.value)}
              leftSection={
                <ThemeIcon
                  variant={activeTab === item.value ? 'gradient' : 'subtle'}
                  gradient={{ from: 'blue', to: 'purple' }}
                  color={activeTab === item.value ? undefined : 'gray'}
                  size="sm"
                  radius="sm"
                >
                  <item.icon size={14} />
                </ThemeIcon>
              }
              label={
                <Text
                  size="xs"
                  fw={activeTab === item.value ? 600 : 400}
                  style={{
                    color: activeTab === item.value
                      ? '#fff'
                      : 'rgba(255,255,255,0.6)',
                  }}
                >
                  {item.label}
                </Text>
              }
              style={{
                borderRadius: '6px',
                marginBottom: '2px',
                backgroundColor:
                  activeTab === item.value
                    ? 'rgba(255,255,255,0.1)'
                    : 'transparent',
              }}
              color="white"
            />
          ))}
        </Stack>

        <Divider
          my="xs"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        />

        {/* Bottom Navigation */}
        <Stack gap={2}>
          {bottomNavItems.map((item) => (
            <NavLink
              key={item.value}
              active={activeTab === item.value}
              onClick={() => onTabChange(item.value)}
              leftSection={
                <item.icon
                  size={14}
                  style={{
                    color:
                      activeTab === item.value
                        ? '#fff'
                        : 'rgba(255,255,255,0.4)',
                  }}
                />
              }
              label={
                <Text
                  size="xs"
                  fw={activeTab === item.value ? 600 : 400}
                  style={{
                    color: activeTab === item.value
                      ? '#fff'
                      : 'rgba(255,255,255,0.6)',
                  }}
                >
                  {item.label}
                </Text>
              }
              style={{
                borderRadius: '6px',
                marginBottom: '2px',
                backgroundColor:
                  activeTab === item.value
                    ? 'rgba(255,255,255,0.1)'
                    : 'transparent',
              }}
            />
          ))}
        </Stack>
      </ScrollArea>

      {/* Footer */}
      <Box
        pt="xs"
        mt="xs"
        style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
      >
        <Text
          size="xs"
          ta="center"
          style={{ color: 'rgba(255,255,255,0.25)' }}
        >
          v1.0.0
        </Text>
      </Box>
    </AppShell.Navbar>
  )
}
