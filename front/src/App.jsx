import { useState, useEffect } from 'react'
import {
  AppShell,
  Container,
  Paper,
  Text,
  TextInput,
  Select,
  Button,
  Group,
  Stack,
  Card,
  Avatar,
  Checkbox,
  Badge,
  Loader,
  Alert,
  Box,
  SimpleGrid,
  ThemeIcon,
} from '@mantine/core'
import { IconCheck, IconX, IconCalendar, IconUsers, IconTrash } from '@tabler/icons-react'
import AttendanceReport from './AttendanceReport'
import Sidebar from './Sidebar'
import Header from './Header'

const API_BASE = '/api'

function App() {
  const [activeTab, setActiveTab] = useState('mark')
  const [students, setStudents] = useState([])
  const [attendance, setAttendance] = useState({})
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [existingDates, setExistingDates] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [existingAttendance, setExistingAttendance] = useState([])
  const [sidebarOpened, setSidebarOpened] = useState(true)

  useEffect(() => {
    fetchStudents()
    fetchExistingDates()
  }, [])

  useEffect(() => {
    if (selectedDate) fetchAttendanceForDate(selectedDate)
  }, [selectedDate])

  const fetchStudents = async () => {
    try {
      const res = await fetch(`${API_BASE}/students`)
      const data = await res.json()
      setStudents(data)
      const initial = {}
      data.forEach(s => { initial[s.id] = true })
      setAttendance(initial)
    } catch (error) {
      showMessage('Failed to fetch students', 'error')
    }
  }

  const fetchExistingDates = async () => {
    try {
      const res = await fetch(`${API_BASE}/attendance`)
      const data = await res.json()
      setExistingDates(data.map(d => d.date))
    } catch (error) {}
  }

  const fetchAttendanceForDate = async (date) => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/attendance/${date}`)
      const data = await res.json()
      setExistingAttendance(data)
      if (data.length > 0) {
        const state = {}
        data.forEach(r => { state[r.student_id] = r.status === 'present' })
        setAttendance(state)
      } else {
        const initial = {}
        students.forEach(s => { initial[s.id] = true })
        setAttendance(initial)
      }
    } catch (error) {}
    setLoading(false)
  }

  const showMessage = (text, type) => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleCheckboxChange = (id) => {
    setAttendance(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const handleCheckAll = () => {
    const allChecked = students.length > 0 && Object.values(attendance).every(v => v)
    const val = !allChecked
    const updated = {}
    students.forEach(s => { updated[s.id] = val })
    setAttendance(updated)
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const arr = Object.entries(attendance).map(([id, present]) => ({
        student_id: parseInt(id),
        status: present ? 'present' : 'absent',
      }))
      const res = await fetch(`${API_BASE}/attendance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: selectedDate, attendance: arr }),
      })
      if (res.ok) {
        showMessage('Attendance saved!', 'success')
        fetchExistingDates()
        fetchAttendanceForDate(selectedDate)
      } else {
        showMessage('Failed to save', 'error')
      }
    } catch (error) {
      showMessage('Failed to save', 'error')
    }
    setLoading(false)
  }

  const handleDeleteAttendance = async () => {
    if (!confirm('Delete attendance for this date?')) return
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/attendance/${selectedDate}`, { method: 'DELETE' })
      if (res.ok) {
        showMessage('Deleted!', 'success')
        setExistingAttendance([])
        const initial = {}
        students.forEach(s => { initial[s.id] = true })
        setAttendance(initial)
        fetchExistingDates()
      } else {
        showMessage('Failed to delete', 'error')
      }
    } catch (error) {
      showMessage('Failed to delete', 'error')
    }
    setLoading(false)
  }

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

  const hasExistingAttendance = existingAttendance.length > 0
  const presentCount = Object.values(attendance).filter(v => v).length
  const absentCount = students.length - presentCount
  const allChecked = students.length > 0 && presentCount === students.length

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase()
  const getColor = (name) => {
    const colors = ['blue', 'green', 'yellow', 'red', 'purple', 'cyan', 'pink', 'orange']
    return colors[name.charCodeAt(0) % colors.length]
  }

  return (
    <AppShell
      layout={{ navbar: { width: 220, breakpoint: 'md' } }}
      navbar={{
        width: 220,
        breakpoint: 'md',
        collapsed: { mobile: !sidebarOpened, desktop: !sidebarOpened },
      }}
      header={{ height: 44 }}
      padding="xs"
    >
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <Header onToggleSidebar={() => setSidebarOpened(o => !o)} />

      <AppShell.Main style={{ backgroundColor: '#f5f6f8' }}>
        <Container size="xl" py="sm" px="xs">
          {activeTab === 'mark' && (
            <>
              {message && (
                <Alert
                  color={message.type === 'success' ? 'green' : 'red'}
                  mb="xs"
                  icon={message.type === 'success' ? <IconCheck size={12} /> : <IconX size={12} />}
                  p="xs"
                  style={{ fontSize: 13 }}
                >
                  {message.text}
                </Alert>
              )}

              {/* Controls Row */}
              <Paper shadow="xs" radius="sm" p="sm" mb="sm" style={{ background: '#fff' }}>
                <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xs">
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
                      }) + (existingDates.includes(date) ? ' ✓' : ''),
                    }))}
                    value={selectedDate}
                    onChange={(v) => v && setSelectedDate(v)}
                    size="xs"
                  />
                  <Box>
                    <Text size="xs" fw={500} mb={2}>Summary</Text>
                    <Group gap={4}>
                      <Badge color="green" variant="light" size="sm">
                        {presentCount} Present
                      </Badge>
                      <Badge color="red" variant="light" size="sm">
                        {absentCount} Absent
                      </Badge>
                    </Group>
                  </Box>
                  <Group gap="xs" align="flex-end">
                    <Button
                      variant="gradient"
                      gradient={{ from: 'blue', to: 'purple' }}
                      onClick={handleSubmit}
                      loading={loading}
                      size="xs"
                    >
                      {hasExistingAttendance ? 'Update' : 'Submit'}
                    </Button>
                    {hasExistingAttendance && (
                      <Button
                        color="red"
                        variant="light"
                        onClick={handleDeleteAttendance}
                        loading={loading}
                        leftSection={<IconTrash size={12} />}
                        size="xs"
                      >
                        Delete
                      </Button>
                    )}
                  </Group>
                </SimpleGrid>
              </Paper>

              {/* Student List */}
              <Paper shadow="xs" radius="sm" p="sm" style={{ background: '#fff' }}>
                <Group justify="space-between" mb="xs">
                  <Text fw={600} size="xs">
                    {hasExistingAttendance ? 'Update' : 'Mark'} — {selectedDate}
                    {hasExistingAttendance && (
                      <Text component="span" size="xs" c="dimmed" ml={6}>
                        (existing records)
                      </Text>
                    )}
                  </Text>
                  <Checkbox
                    checked={allChecked}
                    onChange={handleCheckAll}
                    label={<Badge color="blue" variant="light" size="xs">{allChecked ? 'Uncheck All' : 'Check All'}</Badge>}
                    size="xs"
                  />
                </Group>

                {loading ? (
                  <Group justify="center" py="md"><Loader size="sm" /></Group>
                ) : students.length === 0 ? (
                  <Text c="dimmed" size="xs" ta="center" py="md">No students found</Text>
                ) : (
                  <Stack gap={4}>
                    {students.map(student => (
                      <Card
                        key={student.id}
                        p="xs"
                        radius="sm"
                        withBorder
                        style={{
                          transition: 'background 0.15s',
                          cursor: 'pointer',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#f8f9fa' }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = '#fff' }}
                      >
                        <Group justify="space-between" gap="xs">
                          <Group gap="xs">
                            <Avatar color={getColor(student.name)} radius="xl" size="sm">
                              {getInitials(student.name)}
                            </Avatar>
                            <div>
                              <Text fw={600} size="xs">{student.name}</Text>
                              <Text size="xs" c="dimmed">{student.roll_number}</Text>
                            </div>
                          </Group>
                          <Checkbox
                            checked={attendance[student.id] || false}
                            onChange={() => handleCheckboxChange(student.id)}
                            label={
                              <Badge
                                color={attendance[student.id] ? 'green' : 'red'}
                                variant="light"
                                size="xs"
                              >
                                {attendance[student.id] ? 'Present' : 'Absent'}
                              </Badge>
                            }
                            size="xs"
                          />
                        </Group>
                      </Card>
                    ))}
                  </Stack>
                )}
              </Paper>
            </>
          )}

          {activeTab === 'report' && <AttendanceReport />}

          {activeTab === 'dashboard' && (
            <Paper shadow="xs" radius="sm" p="md" style={{ background: '#fff' }}>
              <Stack align="center" py="lg" gap="xs">
                <ThemeIcon size="lg" variant="light" color="blue">
                  <IconUsers size={20} />
                </ThemeIcon>
                <Text fw={600} size="sm">Dashboard Overview</Text>
                <Text c="dimmed" size="xs" ta="center" maw={300}>
                  Use the sidebar to navigate.
                </Text>
              </Stack>
            </Paper>
          )}
        </Container>
      </AppShell.Main>
    </AppShell>
  )
}

export default App
