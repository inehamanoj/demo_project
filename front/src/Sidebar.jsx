import { useState } from 'react'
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
  {
    label: 'Dashboard',
    icon: IconHome,
    value: 'dashboard',
  },
  {
    label: 'Mark Attendance',
    icon: IconCheck,
    value: 'mark',
  },
  {
    label: 'View Report',
    icon: IconChartBar,
    value: 'report',
  },
]

const bottomNavItems = [
  {
    label: 'Settings',
    icon: IconSettings,
    value: 'settings',
  },
  {
    label: 'Help',
    icon: IconHelp,
    value: 'help',
  },
  {
    label: 'About',
    icon: IconInfoCircle,
    value: 'about',
  },
]

export default function Sidebar({ activeTab, onTabChange }) {
  return (
    <AppShell.Navbar
      p="md"
      width={{ base: 260 }}
      style={{
        background: 'linear-gradient(180deg, #1a1b2e 0%, #16213e 100%)',
        borderRight: 'none',
      }}
    >
      {/* Logo / Brand */}
      <Box
        p="md"
        mb="md"
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <Group gap="sm">
          <ThemeIcon
            size="xl"
            variant="gradient"
            gradient={{ from: 'blue', to: 'purple' }}
            radius="md"
          >
            <IconCheck size={24} />
          </ThemeIcon>
          <div>
            <Text
              fw={700}
              size="lg"
              style={{ color: '#fff' }}
            >
              Attendance
            </Text>
            <Text
              size="xs"
              style={{ color: 'rgba(255, 255, 255, 0.6)' }}
            >
              Management System
            </Text>
          </div>
        </Group>
      </Box>

      {/* Main Navigation */}
      <ScrollArea style={{ flex: 1 }}>
        <Stack gap="xs">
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
                  size="md"
                  radius="md"
                >
                  <item.icon size={18} />
                </ThemeIcon>
              }
              label={
                <Text
                  size="sm"
                  fw={activeTab === item.value ? 600 : 400}
                  style={{
                    color: activeTab === item.value
                      ? '#fff'
                      : 'rgba(255, 255, 255, 0.7)',
                  }}
                >
                  {item.label}
                </Text>
              }
              style={{
                borderRadius: '8px',
                marginBottom: '4px',
                backgroundColor:
                  activeTab === item.value
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'transparent',
              }}
              color="white"
            />
          ))}
        </Stack>

        <Divider
          my="md"
          style={{
            borderColor: 'rgba(255, 255, 255, 0.1)',
          }}
          label={
            <Text
              size="xs"
              style={{ color: 'rgba(255, 255, 255, 0.4)' }}
            >
              MORE
            </Text>
          }
          labelPosition="center"
        />

        {/* Bottom Navigation */}
        <Stack gap="xs">
          {bottomNavItems.map((item) => (
            <NavLink
              key={item.value}
              active={activeTab === item.value}
              onClick={() => onTabChange(item.value)}
              leftSection={
                <item.icon
                  size={18}
                  style={{
                    color:
                      activeTab === item.value
                        ? '#fff'
                        : 'rgba(255, 255, 255, 0.5)',
                  }}
                />
              }
              label={
                <Text
                  size="sm"
                  fw={activeTab === item.value ? 600 : 400}
                  style={{
                    color: activeTab === item.value
                      ? '#fff'
                      : 'rgba(255, 255, 255, 0.7)',
                  }}
                >
                  {item.label}
                </Text>
              }
              style={{
                borderRadius: '8px',
                marginBottom: '4px',
                backgroundColor:
                  activeTab === item.value
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'transparent',
              }}
            />
          ))}
        </Stack>
      </ScrollArea>

      {/* Footer / Version */}
      <Box
        pt="md"
        mt="md"
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <Text
          size="xs"
          ta="center"
          style={{ color: 'rgba(255, 255, 255, 0.3)' }}
        >
          v1.0.0 · Codebuff
        </Text>
      </Box>
    </AppShell.Navbar>
  )
}
