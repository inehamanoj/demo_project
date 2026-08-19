import { useState, useEffect } from 'react'
import {
  AppShell,
  Container,
  Paper,
  Title,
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
  Tabs,
} from '@mantine/core'
import { IconCheck, IconX, IconCalendar, IconUsers, IconTrash, IconChartBar } from '@tabler/icons-react'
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

  // Fetch students on mount
  useEffect(() => {
    fetchStudents()
    fetchExistingDates()
  }, [])

  // Fetch attendance when date changes
  useEffect(() => {
    if (selectedDate) {
      fetchAttendanceForDate(selectedDate)
    }
  }, [selectedDate])

  const fetchStudents = async () => {
    try {
      const res = await fetch(`${API_BASE}/students`)
      const data = await res.json()
      setStudents(data)
      // Initialize attendance state - all present by default
      const initialAttendance = {}
      data.forEach(student => {
        initialAttendance[student.id] = true
      })
      setAttendance(initialAttendance)
    } catch (error) {
      console.error('Error fetching students:', error)
      showMessage('Failed to fetch students', 'error')
    }
  }

  const fetchExistingDates = async () => {
    try {
      const res = await fetch(`${API_BASE}/attendance`)
      const data = await res.json()
      setExistingDates(data.map(d => d.date))
    } catch (error) {
      console.error('Error fetching dates:', error)
    }
  }

  const fetchAttendanceForDate = async (date) => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/attendance/${date}`)
      const data = await res.json()
      setExistingAttendance(data)
      
      // Update attendance state with existing records
      if (data.length > 0) {
        const attendanceState = {}
        data.forEach(record => {
          attendanceState[record.student_id] = record.status === 'present'
        })
        setAttendance(attendanceState)
      } else {
        // Reset to all present if no records for this date
        const initialAttendance = {}
        students.forEach(student => {
          initialAttendance[student.id] = true
        })
        setAttendance(initialAttendance)
      }
    } catch (error) {
      console.error('Error fetching attendance:', error)
    } finally {
      setLoading(false)
    }
  }

  const showMessage = (text, type) => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleCheckboxChange = (studentId) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: !prev[studentId]
    }))
  }

  const handleCheckAll = () => {
    const allCurrentlyChecked = students.length > 0 && Object.values(attendance).every(v => v)
    const newValue = !allCurrentlyChecked
    const updated = {}
    students.forEach(student => {
      updated[student.id] = newValue
    })
    setAttendance(updated)
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const attendanceArray = Object.entries(attendance).map(([studentId, isPresent]) => ({
        student_id: parseInt(studentId),
        status: isPresent ? 'present' : 'absent'
      }))

      const res = await fetch(`${API_BASE}/attendance`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          date: selectedDate,
          attendance: attendanceArray
        }),
      })

      if (res.ok) {
        showMessage('Attendance saved successfully!', 'success')
        fetchExistingDates()
        fetchAttendanceForDate(selectedDate)
      } else {
        showMessage('Failed to save attendance', 'error')
      }
    } catch (error) {
      console.error('Error saving attendance:', error)
      showMessage('Failed to save attendance', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteAttendance = async () => {
    if (!confirm('Are you sure you want to delete attendance for this date?')) {
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/attendance/${selectedDate}`, {
        method: 'DELETE',
      })

      if (res.ok) {
        showMessage('Attendance deleted successfully!', 'success')
        setExistingAttendance([])
        const initialAttendance = {}
        students.forEach(student => {
          initialAttendance[student.id] = true
        })
        setAttendance(initialAttendance)
        fetchExistingDates()
      } else {
        showMessage('Failed to delete attendance', 'error')
      }
    } catch (error) {
      console.error('Error deleting attendance:', error)
      showMessage('Failed to delete attendance', 'error')
    } finally {
      setLoading(false)
    }
  }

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

  const hasExistingAttendance = existingAttendance.length > 0

  // Count present/absent
  const presentCount = Object.values(attendance).filter(v => v).length
  const absentCount = students.length - presentCount
  const allChecked = students.length > 0 && presentCount === students.length

  // Get initials from name
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  // Get color based on initials
  const getColor = (name) => {
    const colors = ['blue', 'green', 'yellow', 'red', 'purple', 'cyan', 'pink', 'orange']
    const index = name.charCodeAt(0) % colors.length
    return colors[index]
  }

  return (
    <AppShell
      layout={{ navbar: { width: 260, breakpoint: 'md' } }}
      navbar={{
        width: 260,
        breakpoint: 'md',
        collapsed: { mobile: !sidebarOpened, desktop: !sidebarOpened },
      }}
      header={{ height: 60 }}
      padding="md"
    >
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <Header onToggleSidebar={() => setSidebarOpened(o => !o)} />

      <AppShell.Main
        style={{
          backgroundColor: '#f8f9fa',
        }}
      >
        <Container size="xl" py="xl">
          {/* Page Header */}
          <Paper shadow="sm" radius="lg" p="xl" mb="xl" style={{ background: '#fff' }}>
            <Group gap="md">
              <ThemeIcon size="xl" variant="gradient" gradient={{ from: 'blue', to: 'purple' }}>
                <IconUsers size={28} />
              </ThemeIcon>
              <div>
                <Title order={2}>Student Attendance System</Title>
                <Text c="dimmed">Mark and manage daily student attendance</Text>
              </div>
            </Group>
          </Paper>

          {/* Navigation Tabs */}
          <Paper shadow="sm" radius="lg" p="md" mb="xl" style={{ background: '#fff' }}>
            <Tabs value={activeTab} onChange={setActiveTab} variant="pills" color="blue">
              <Tabs.List grow>
                <Tabs.Tab 
                  value="mark" 
                  leftSection={<IconCheck size={18} />}
                >
                  Mark Attendance
                </Tabs.Tab>
                <Tabs.Tab 
                  value="report" 
                  leftSection={<IconChartBar size={18} />}
                >
                  View Report
                </Tabs.Tab>
              </Tabs.List>
            </Tabs>
          </Paper>

          {/* Mark Attendance Tab */}
          {activeTab === 'mark' && (
            <>
              {message && (
                <Alert
                  color={message.type === 'success' ? 'green' : 'red'}
                  title={message.type === 'success' ? 'Success' : 'Error'}
                  mb="md"
                  icon={message.type === 'success' ? <IconCheck size={16} /> : <IconX size={16} />}
                >
                  {message.text}
                </Alert>
              )}

              <Paper shadow="sm" radius="lg" p="xl" mb="xl" style={{ background: '#fff' }}>
                <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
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
                      }) + (existingDates.includes(date) ? ' ✓' : '')
                    }))}
                    value={selectedDate}
                    onChange={(value) => value && setSelectedDate(value)}
                  />

                  <Box>
                    <Text size="sm" fw={500} mb={4}>Summary</Text>
                    <Group gap="sm">
                      <Badge color="green" variant="light" size="lg">
                        <IconCheck size={14} /> {presentCount} Present
                      </Badge>
                      <Badge color="red" variant="light" size="lg">
                        <IconX size={14} /> {absentCount} Absent
                      </Badge>
                    </Group>
                  </Box>

                  <Group gap="sm" align="flex-end">
                    <Button
                      variant="gradient"
                      gradient={{ from: 'blue', to: 'purple' }}
                      onClick={handleSubmit}
                      loading={loading}
                      size="md"
                    >
                      {hasExistingAttendance ? 'Update Attendance' : 'Submit Attendance'}
                    </Button>

                    {hasExistingAttendance && (
                      <Button
                        color="red"
                        variant="light"
                        onClick={handleDeleteAttendance}
                        loading={loading}
                        leftSection={<IconTrash size={16} />}
                      >
                        Delete
                      </Button>
                    )}
                  </Group>
                </SimpleGrid>
              </Paper>

              <Paper shadow="sm" radius="lg" p="xl" style={{ background: '#fff' }}>
                <Title order={4} mb="md">
                  {hasExistingAttendance ? 'Update Attendance' : 'Mark Attendance'} - {selectedDate}
                  {hasExistingAttendance && (
                    <Text component="span" size="sm" c="dimmed" ml="sm">
                      (Existing records found - will update)
                    </Text>
                  )}
                </Title>
                
                {loading ? (
                  <Group justify="center" py="xl">
                    <Loader size="lg" />
                  </Group>
                ) : students.length === 0 ? (
                  <Stack align="center" py="xl">
                    <Title order={5}>No Students Found</Title>
                    <Text c="dimmed">Please add students to the database</Text>
                  </Stack>
                ) : (
                  <Stack gap="sm">
                    <Card padding="md" radius="md" withBorder mb="xs" style={{ background: '#f0f5ff' }}>
                      <Group justify="space-between">
                        <Text fw={600} size="sm">Select All Students</Text>
                        <Checkbox
                          checked={allChecked}
                          onChange={handleCheckAll}
                          label={
                            <Badge color="blue" variant="light" size="lg">
                              {allChecked ? 'Uncheck All' : 'Check All'}
                            </Badge>
                          }
                          size="lg"
                        />
                      </Group>
                    </Card>

                    {students.map(student => (
                      <Card
                        key={student.id}
                        padding="md"
                        radius="md"
                        withBorder
                        style={{
                          transition: 'transform 0.2s, box-shadow 0.2s',
                          cursor: 'pointer',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateX(5px)'
                          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateX(0)'
                          e.currentTarget.style.boxShadow = 'none'
                        }}
                      >
                        <Group justify="space-between">
                          <Group gap="md">
                            <Avatar
                              color={getColor(student.name)}
                              radius="xl"
                              size="md"
                            >
                              {getInitials(student.name)}
                            </Avatar>
                            <div>
                              <Text fw={600}>{student.name}</Text>
                              <Text size="sm" c="dimmed">{student.roll_number}</Text>
                            </div>
                          </Group>
                          
                          <Checkbox
                            checked={attendance[student.id] || false}
                            onChange={() => handleCheckboxChange(student.id)}
                            label={
                              <Badge
                                color={attendance[student.id] ? 'green' : 'red'}
                                variant="light"
                                size="lg"
                              >
                                {attendance[student.id] ? 'Present' : 'Absent'}
                              </Badge>
                            }
                            size="lg"
                          />
                        </Group>
                      </Card>
                    ))}
                  </Stack>
                )}
              </Paper>
            </>
          )}

          {/* Report Tab */}
          {activeTab === 'report' && (
            <AttendanceReport />
          )}

          {/* Dashboard Tab (Placeholder) */}
          {activeTab === 'dashboard' && (
            <Paper shadow="sm" radius="lg" p="xl" style={{ background: '#fff' }}>
              <Stack align="center" py="xl">
                <ThemeIcon size="xl" variant="light" color="blue">
                  <IconUsers size={32} />
                </ThemeIcon>
                <Title order={4}>Dashboard Overview</Title>
                <Text c="dimmed">
                  Welcome to the Student Attendance Management System
                </Text>
                <Text c="dimmed" size="sm" ta="center" maw={400}>
                  Use the sidebar to navigate between marking attendance and viewing reports.
                  The dashboard will show key statistics and recent activity.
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
