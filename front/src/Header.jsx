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
  Box,
  Divider,
} from '@mantine/core'
import {
  IconSearch,
  IconBell,
  IconUser,
  IconSettings,
  IconLogout,
  IconMenu2,
  IconCalendar,
} from '@tabler/icons-react'

export default function Header({ onToggleSidebar }) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

  return (
    <AppShell.Header
      px="sm"
      py="xs"
      style={{
        background: '#fff',
        borderBottom: '1px solid #e9ecef',
      }}
    >
      <Group justify="space-between" style={{ width: '100%' }} align="center">
        {/* Left: Menu + Search */}
        <Group gap="xs" style={{ flex: 1 }}>
          <ActionIcon
            variant="subtle"
            color="gray"
            size="sm"
            onClick={onToggleSidebar}
            visibleFrom="md"
          >
            <IconMenu2 size={16} />
          </ActionIcon>

          <TextInput
            placeholder="Search..."
            leftSection={<IconSearch size={14} />}
            size="xs"
            style={{ maxWidth: 220 }}
            variant="filled"
          />
        </Group>

        {/* Center: Date */}
        <Group
          gap={6}
          visibleFrom="lg"
          style={{
            background: '#f8f9fa',
            padding: '4px 10px',
            borderRadius: '6px',
          }}
        >
          <IconCalendar size={13} style={{ color: '#5c7cfa' }} />
          <Text size="xs" fw={500} c="dimmed">
            {today}
          </Text>
        </Group>

        {/* Right: Actions + User */}
        <Group gap="xs">
          <ActionIcon variant="subtle" color="gray" size="sm" pos="relative">
            <IconBell size={16} />
            <Badge
              size="xs"
              color="red"
              variant="filled"
              style={{
                position: 'absolute',
                top: 2,
                right: 2,
                pointerEvents: 'none',
                minWidth: 14,
                height: 14,
                fontSize: 9,
              }}
            >
              3
            </Badge>
          </ActionIcon>

          <Divider orientation="vertical" />

          <Menu shadow="md" width={180}>
            <Menu.Target>
              <Button
                variant="subtle"
                color="gray"
                p={2}
                style={{ borderRadius: '8px' }}
              >
                <Group gap={6}>
                  <Avatar size="sm" radius="xl" color="blue">
                    AD
                  </Avatar>
                  <Box visibleFrom="sm">
                    <Text size="xs" fw={600}>
                      Admin
                    </Text>
                  </Box>
                </Group>
              </Button>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Label>Account</Menu.Label>
              <Menu.Item leftSection={<IconUser size={12} />}>
                Profile
              </Menu.Item>
              <Menu.Item leftSection={<IconSettings size={12} />}>
                Settings
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item leftSection={<IconLogout size={12} />} color="red">
                Sign Out
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Group>
    </AppShell.Header>
  )
}
