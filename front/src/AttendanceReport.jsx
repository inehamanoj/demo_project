import { useState, useEffect } from 'react'
import {
  Paper,
  Title,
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

  // Fetch all students on mount
  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const res = await fetch(`${API_BASE}/students`)
      const data = await res.json()
      setStudents(data)
    } catch (error) {
      console.error('Error fetching students:', error)
    }
  }

  const showMessage = (text, type) => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 3000)
  }

  const fetchReport = async () => {
    if (!selectedDate) {
      showMessage('Please select a date', 'error')
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/attendance/report/${selectedDate}`)
      
      if (res.ok) {
        const data = await res.json()
        setAttendanceData(data)
        
        if (data.length === 0) {
          showMessage('No attendance records found for this date - all students are Not Marked', 'error')
        }
      } else {
        showMessage('Failed to fetch report data', 'error')
      }
    } catch (error) {
      console.error('Error fetching report:', error)
      showMessage('Failed to fetch report', 'error')
    } finally {
      setLoading(false)
    }
  }

  // Merge students with attendance data
  // Students without records will have status: 'not_marked'
  const mergedData = students.map(student => {
    const record = attendanceData.find(a => a.student_id === student.id)
    return {
      ...student,
      status: record ? record.status : 'not_marked',
      hasRecord: !!record
    }
  })

  // Calculate stats
  const presentCount = mergedData.filter(r => r.status === 'present').length
  const absentCount = mergedData.filter(r => r.status === 'absent').length
  const notMarkedCount = mergedData.filter(r => r.status === 'not_marked').length
  const totalStudents = students.length
  
  // For percentage, only count marked students
  const markedStudents = totalStudents - notMarkedCount
  const percentage = markedStudents > 0 ? Math.round((presentCount / markedStudents) * 100) : 0

  // Generate date options for the last 30 days
  const generateDateOptions = () => {
    const dates = []
    const today = new Date()
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() - i)
      dates.push(date.toISOString().split('T')[0])
    }
    
    return dates
  }

  // Get status badge based on status
  const getStatusBadge = (status) => {
    switch (status) {
      case 'present':
        return (
          <Badge color="green" variant="light" size="lg">
            <IconCheck size={14} /> Present
          </Badge>
        )
      case 'absent':
        return (
          <Badge color="red" variant="light" size="lg">
            <IconX size={14} /> Absent
          </Badge>
        )
      case 'not_marked':
      default:
        return (
          <Badge color="gray" variant="light" size="lg">
            <IconHelp size={14} /> Not Marked
          </Badge>
        )
    }
  }

  return (
    <Stack gap="xl">
      {/* Filter Section */}
      <Paper shadow="md" radius="lg" p="xl">
        <Group gap="md" mb="md">
          <ThemeIcon size="lg" variant="gradient" gradient={{ from: 'teal', to: 'blue' }}>
            <IconChartBar size={24} />
          </ThemeIcon>
          <div>
            <Title order={4}>Attendance Report</Title>
            <Text size="sm" c="dimmed">View attendance for a specific date</Text>
          </div>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
          <TextInput
            label="Select Date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            leftSection={<IconCalendar size={18} />}
            max={new Date().toISOString().split('T')[0]}
          />

          <Select
            label="Quick Select"
            data={generateDateOptions().map(date => ({
              value: date,
              label: new Date(date + 'T00:00:00').toLocaleDateString('en-US', { 
                weekday: 'short', 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
              })
            }))}
            value={selectedDate}
            onChange={(value) => value && setSelectedDate(value)}
          />

          <Group align="flex-end">
            <Button
              variant="gradient"
              gradient={{ from: 'teal', to: 'blue' }}
              onClick={fetchReport}
              loading={loading}
              leftSection={<IconSearch size={18} />}
            >
              Generate Report
            </Button>
          </Group>
        </SimpleGrid>
      </Paper>

      {message && (
        <Alert
          color={message.type === 'success' ? 'green' : 'red'}
          title={message.type === 'success' ? 'Success' : 'Info'}
          icon={message.type === 'success' ? <IconCheck size={16} /> : <IconX size={16} />}
        >
          {message.text}
        </Alert>
      )}

      {/* Summary Stats */}
      {mergedData.length > 0 && (
        <>
          <Paper shadow="md" radius="lg" p="xl">
            <Title order={5} mb="md">
              {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </Title>

            <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="md">
              <Card withBorder padding="lg">
                <Group>
                  <ThemeIcon color="blue" variant="light" size="xl">
                    <IconUser size={24} />
                  </ThemeIcon>
                  <div>
                    <Text size="xs" c="dimmed">Total Students</Text>
                    <Text fw={700} size="xl">{totalStudents}</Text>
                  </div>
                </Group>
              </Card>
              <Card withBorder padding="lg">
                <Group>
                  <ThemeIcon color="green" variant="light" size="xl">
                    <IconCheck size={24} />
                  </ThemeIcon>
                  <div>
                    <Text size="xs" c="dimmed">Present</Text>
                    <Text fw={700} size="xl">{presentCount}</Text>
                  </div>
                </Group>
              </Card>
              <Card withBorder padding="lg">
                <Group>
                  <ThemeIcon color="red" variant="light" size="xl">
                    <IconX size={24} />
                  </ThemeIcon>
                  <div>
                    <Text size="xs" c="dimmed">Absent</Text>
                    <Text fw={700} size="xl">{absentCount}</Text>
                  </div>
                </Group>
              </Card>
              <Card withBorder padding="lg">
                <Group>
                  <ThemeIcon color="gray" variant="light" size="xl">
                    <IconHelp size={24} />
                  </ThemeIcon>
                  <div>
                    <Text size="xs" c="dimmed">Not Marked</Text>
                    <Text fw={700} size="xl">{notMarkedCount}</Text>
                  </div>
                </Group>
              </Card>
            </SimpleGrid>

            <Group mt="md" gap="xl">
              <div style={{ flex: 1 }}>
                <Text size="sm" mb={4}>Marked Attendance: {percentage}%</Text>
                <Progress 
                  value={percentage} 
                  color={percentage >= 75 ? 'green' : percentage >= 50 ? 'yellow' : 'red'}
                  size="xl"
                />
              </div>
              {notMarkedCount > 0 && (
                <Text size="sm" c="dimmed">
                  * Percentage calculated from {markedStudents} marked students only
                </Text>
              )}
            </Group>
          </Paper>

          {/* Attendance Table */}
          <Paper shadow="md" radius="lg" p="md">
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Roll Number</Table.Th>
                  <Table.Th>Student Name</Table.Th>
                  <Table.Th>Status</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {mergedData.map(student => (
                  <Table.Tr 
                    key={student.id}
                    style={{
                      opacity: student.status === 'not_marked' ? 0.6 : 1
                    }}
                  >
                    <Table.Td>{student.roll_number}</Table.Td>
                    <Table.Td fw={500}>{student.name}</Table.Td>
                    <Table.Td>
                      {getStatusBadge(student.status)}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Paper>
        </>
      )}

      {/* Empty State */}
      {!loading && students.length === 0 && !message && (
        <Paper shadow="md" radius="lg" p="xl">
          <Stack align="center" py="xl">
            <ThemeIcon size="xl" variant="light" color="gray">
              <IconChartBar size={32} />
            </ThemeIcon>
            <Title order={5}>No Students Found</Title>
            <Text c="dimmed">Please add students to the database</Text>
          </Stack>
        </Paper>
      )}

      {/* Loading State */}
      {loading && (
        <Paper shadow="md" radius="lg" p="xl">
          <Group justify="center" py="xl">
            <Loader size="lg" />
          </Group>
        </Paper>
      )}
    </Stack>
  )
}

export default AttendanceReport
