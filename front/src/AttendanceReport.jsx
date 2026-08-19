import { useState, useEffect } from 'react'
import {
  Paper,
  Text,
  TextInput,
  Button,
  Group,
  Stack,
  Table,
  Badge,
  Loader,
  Alert,
  SimpleGrid,
  Card,
  ThemeIcon,
  Progress,
  Select,
} from '@mantine/core'
import {
  IconCalendar,
  IconSearch,
  IconCheck,
  IconX,
  IconChartBar,
  IconUser,
  IconHelp,
} from '@tabler/icons-react'

const API_BASE = '/api'

function AttendanceReport() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [students, setStudents] = useState([])
  const [attendanceData, setAttendanceData] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => { fetchStudents() }, [])

  const fetchStudents = async () => {
    try {
      const res = await fetch(`${API_BASE}/students`)
      setStudents(await res.json())
    } catch (error) {}
  }

  const showMessage = (text, type) => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 3000)
  }

  const fetchReport = async () => {
    if (!selectedDate) { showMessage('Select a date', 'error'); return }
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/attendance/report/${selectedDate}`)
      if (res.ok) {
        const data = await res.json()
        setAttendanceData(data)
        if (data.length === 0) showMessage('No records found', 'error')
      } else {
        showMessage('Failed to fetch report', 'error')
      }
    } catch (error) {
      showMessage('Failed to fetch report', 'error')
    }
    setLoading(false)
  }

  const mergedData = students.map(student => {
    const record = attendanceData.find(a => a.student_id === student.id)
    return { ...student, status: record ? record.status : 'not_marked' }
  })

  const presentCount = mergedData.filter(r => r.status === 'present').length
  const absentCount = mergedData.filter(r => r.status === 'absent').length
  const notMarkedCount = mergedData.filter(r => r.status === 'not_marked').length
  const totalStudents = students.length
  const markedStudents = totalStudents - notMarkedCount
  const percentage = markedStudents > 0 ? Math.round((presentCount / markedStudents) * 100) : 0

  const generateDateOptions = () => {
    const dates = []
    const today = new Date()
    for (let i = 0; i < 30; i++) {
      const d = new Date(today)
      d.setDate(today.getDate() - i)
      dates.push(d.toISOString().split('T')[0])
    }
    return dates
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'present':
        return <Badge color="green" variant="light" size="xs">Present</Badge>
      case 'absent':
        return <Badge color="red" variant="light" size="xs">Absent</Badge>
      default:
        return <Badge color="gray" variant="light" size="xs">Not Marked</Badge>
    }
  }

  return (
    <Stack gap="xs">
      {/* Filter */}
      <Paper shadow="xs" radius="sm" p="sm">
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xs">
          <TextInput
            label="Date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            leftSection={<IconCalendar size={14} />}
            max={new Date().toISOString().split('T')[0]}
            size="xs"
          />
          <Select
            label="Quick Select"
            data={generateDateOptions().map(date => ({
              value: date,
              label: new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
                weekday: 'short', month: 'short', day: 'numeric',
              }),
            }))}
            value={selectedDate}
            onChange={(v) => v && setSelectedDate(v)}
            size="xs"
          />
          <Group align="flex-end">
            <Button
              variant="gradient"
              gradient={{ from: 'teal', to: 'blue' }}
              onClick={fetchReport}
              loading={loading}
              leftSection={<IconSearch size={14} />}
              size="xs"
            >
              Generate
            </Button>
          </Group>
        </SimpleGrid>
      </Paper>

      {message && (
        <Alert
          color={message.type === 'success' ? 'green' : 'red'}
          icon={message.type === 'success' ? <IconCheck size={12} /> : <IconX size={12} />}
          p="xs"
          style={{ fontSize: 13 }}
        >
          {message.text}
        </Alert>
      )}

      {mergedData.length > 0 && (
        <>
          {/* Stats */}
          <Paper shadow="xs" radius="sm" p="sm">
            <Group justify="space-between" mb="xs">
              <Text fw={600} size="xs">
                {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                  weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
                })}
              </Text>
              {notMarkedCount > 0 && (
                <Text size="xs" c="dimmed">* {markedStudents} marked</Text>
              )}
            </Group>

            <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="xs">
              {[
                { icon: IconUser, color: 'blue', label: 'Total', value: totalStudents },
                { icon: IconCheck, color: 'green', label: 'Present', value: presentCount },
                { icon: IconX, color: 'red', label: 'Absent', value: absentCount },
                { icon: IconHelp, color: 'gray', label: 'Not Marked', value: notMarkedCount },
              ].map((stat) => (
                <Card key={stat.label} withBorder padding="xs" radius="sm">
                  <Group gap="xs">
                    <ThemeIcon color={stat.color} variant="light" size="sm" radius="sm">
                      <stat.icon size={14} />
                    </ThemeIcon>
                    <div>
                      <Text size="xs" c="dimmed">{stat.label}</Text>
                      <Text fw={700} size="sm">{stat.value}</Text>
                    </div>
                  </Group>
                </Card>
              ))}
            </SimpleGrid>

            <Group mt="xs">
              <div style={{ flex: 1 }}>
                <Text size="xs" mb={2}>{percentage}% attendance</Text>
                <Progress
                  value={percentage}
                  color={percentage >= 75 ? 'green' : percentage >= 50 ? 'yellow' : 'red'}
                  size="sm"
                />
              </div>
            </Group>
          </Paper>

          {/* Table */}
          <Paper shadow="xs" radius="sm" p={0}>
            <Table striped highlightOnHover fontSize="xs">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Roll</Table.Th>
                  <Table.Th>Name</Table.Th>
                  <Table.Th>Status</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {mergedData.map(student => (
                  <Table.Tr
                    key={student.id}
                    style={{ opacity: student.status === 'not_marked' ? 0.5 : 1 }}
                  >
                    <Table.Td>{student.roll_number}</Table.Td>
                    <Table.Td fw={500}>{student.name}</Table.Td>
                    <Table.Td>{getStatusBadge(student.status)}</Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Paper>
        </>
      )}

      {!loading && students.length === 0 && !message && (
        <Paper shadow="xs" radius="sm" p="md">
          <Text c="dimmed" size="xs" ta="center">No students found</Text>
        </Paper>
      )}

      {loading && (
        <Paper shadow="xs" radius="sm" p="md">
          <Group justify="center" py="sm"><Loader size="sm" /></Group>
        </Paper>
      )}
    </Stack>
  )
}

export default AttendanceReport
