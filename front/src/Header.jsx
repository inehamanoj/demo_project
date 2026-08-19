import {
  AppShell,
  Group,
  TextInput,
  ActionIcon,
  Avatar,
  Text,
  Badge,
  Menu,
  Button,
  ThemeIcon,
  Box,
  Divider,
  useMantineTheme,
} from '@mantine/core'
import {
  IconSearch,
  IconBell,
  IconUser,
  IconSettings,
  IconLogout,
  IconMenu2,
  IconSun,
  IconMoon,
  IconCalendar,
} from '@tabler/icons-react'

export default function Header({ onToggleSidebar }) {
  const theme = useMantineTheme()

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <AppShell.Header
      p="md"
      style={{
        background: '#fff',
        borderBottom: '1px solid #e9ecef',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Group justify="space-between" style={{ width: '100%' }} align="center">
        {/* Left Section: Menu toggle + Search */}
        <Group gap="md" style={{ flex: 1 }}>
          <ActionIcon
            variant="subtle"
            color="gray"
            size="lg"
            onClick={onToggleSidebar}
            visibleFrom="md"
          >
            <IconMenu2 size={20} />
          </ActionIcon>

          <TextInput
            placeholder="Search students, dates..."
            leftSection={<IconSearch size={16} />}
            size="sm"
            style={{ maxWidth: 320 }}
            variant="filled"
          />
        </Group>

        {/* Center Section: Date */}
        <Group
          gap="sm"
          visibleFrom="lg"
          style={{
            background: '#f8f9fa',
            padding: '6px 14px',
            borderRadius: '8px',
          }}
        >
          <IconCalendar size={16} style={{ color: '#5c7cfa' }} />
          <Text size="sm" fw={500} c="dimmed">
            {today}
          </Text>
        </Group>

        {/* Right Section: Actions + User */}
        <Group gap="sm">
          {/* Notification Bell */}
          <ActionIcon variant="subtle" color="gray" size="lg" pos="relative">
            <IconBell size={20} />
            <Badge
              size="xs"
              color="red"
              variant="filled"
              style={{
                position: 'absolute',
                top: 4,
                right: 4,
                pointerEvents: 'none',
              }}
            >
              3
            </Badge>
          </ActionIcon>

          <Divider />

          {/* User Menu */}
          <Menu shadow="md" width={200}>
            <Menu.Target>
              <Button
                variant="subtle"
                color="gray"
                p={4}
                style={{
                  borderRadius: '12px',
                }}
              >
                <Group gap="sm">
                  <Avatar
                    size="md"
                    radius="xl"
                    color="blue"
                  >
                    AD
                  </Avatar>
                  <Box visibleFrom="sm">
                    <Text size="sm" fw={600}>
                      Admin
                    </Text>
                    <Text size="xs" c="dimmed">
                      admin@school.edu
                    </Text>
                  </Box>
                </Group>
              </Button>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Label>Account</Menu.Label>
              <Menu.Item leftSection={<IconUser size={14} />}>
                Profile
              </Menu.Item>
              <Menu.Item leftSection={<IconSettings size={14} />}>
                Settings
              </Menu.Item>

              <Menu.Divider />

              <Menu.Item
                leftSection={<IconLogout size={14} />}
                color="red"
              >
                Sign Out
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Group>
    </AppShell.Header>
  )
}


