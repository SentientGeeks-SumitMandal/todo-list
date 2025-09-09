import { graphql, useLazyLoadQuery, useMutation } from 'react-relay'
import { 
  View, 
  Text, 
  Heading, 
  Flex, 
  Button, 
  Well, 
  Checkbox, 
  StatusLight,
  Divider,
  ProgressCircle
} from '@adobe/react-spectrum'

const AllTasksQuery = graphql`
  query TodoListAllTasksQuery {
    allTasks {
      id
      title
      description
      status
    }
  }
`

const UpdateTaskStatusMutation = graphql`
  mutation TodoListUpdateTaskStatusMutation($input: UpdateTaskStatusInput!) {
    updateTaskStatus(input: $input) {
      id
      status
    }
  }
`

type TaskItem = {
  id: number | string
  title: string
  description?: string | null
  status: string
}

export default function TodoList() {
  const data = useLazyLoadQuery(AllTasksQuery, {}) as { allTasks?: TaskItem[] }
  const [commit, isInFlight] = useMutation(UpdateTaskStatusMutation)

  const toggleStatus = (task: TaskItem) => {
    const newStatus = task.status === 'Pending' ? 'Done' : 'Pending'
    commit({
      variables: { input: { id: Number(task.id), status: newStatus } },
      optimisticResponse: {
        updateTaskStatus: { id: task.id, status: newStatus },
      },
      updater: (store) => {
        // Get the root field and all tasks
        const rootField = store.getRoot()
        const allTasks = rootField?.getLinkedRecords('allTasks') || []
        
        // Find and update the specific task
        const updatedTasks = allTasks.map(taskRecord => {
          if (taskRecord?.getDataID() === String(task.id)) {
            // Create a new record with updated status
            const updatedTask = store.get(taskRecord.getDataID())
            if (updatedTask) {
              updatedTask.setValue(newStatus, 'status')
            }
            return updatedTask || taskRecord
          }
          return taskRecord
        })
        
        rootField?.setLinkedRecords(updatedTasks, 'allTasks')
      },
      onError: (err) => console.error('Update failed', err),
    })
  }

  const tasks = data.allTasks || []
  const completedTasks = tasks.filter(task => task.status === 'Done').length
  const totalTasks = tasks.length

  if (totalTasks === 0) {
    return (
      <Well
        UNSAFE_style={{
          backgroundColor: '#f8fafc',
          borderRadius: '0.5rem',
          padding: '2rem',
          border: '1px solid #e2e8f0',
          textAlign: 'center'
        }}
      >
        <Flex direction="column" alignItems="center" gap="size-200">
          <Text UNSAFE_style={{ fontSize: '3rem', opacity: 0.5 }}>📝</Text>
          <Heading level={3} UNSAFE_style={{ color: '#64748b', margin: 0 }}>
            No tasks yet
          </Heading>
          <Text UNSAFE_style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
            Add your first task above to get started!
          </Text>
        </Flex>
      </Well>
    )
  }

  return (
    <Well
      UNSAFE_style={{
        backgroundColor: '#f8fafc',
        borderRadius: '0.5rem',
        padding: '0',
        border: '1px solid #e2e8f0',
        overflow: 'hidden'
      }}
    >
      {/* Header */}
      <View
        backgroundColor="gray-200"
        padding="size-200"
        borderBottomWidth="thin"
        borderBottomColor="gray-300"
      >
        <Flex direction="row" justifyContent="space-between" alignItems="center">
          <Heading level={3} UNSAFE_style={{ margin: 0, fontSize: '1.125rem', fontWeight: '600' }}>
            Your Tasks
          </Heading>
          <View
            borderRadius="small"
            paddingX="size-100"
            paddingY="size-50"
            UNSAFE_style={{
              backgroundColor: '#6366f1'
            }}
          >
            <Text UNSAFE_style={{ color: 'white', fontSize: '0.875rem', fontWeight: '500' }}>
              {completedTasks}/{totalTasks} completed
            </Text>
          </View>
        </Flex>
      </View>
      
      {/* Task List */}
      <View>
        {tasks.map((task, index) => (
          <View key={task.id}>
            <View
              padding="size-300"
              UNSAFE_style={{
                transition: 'all 0.2s ease',
                opacity: task.status === 'Done' ? 0.7 : 1,
                backgroundColor: task.status === 'Done' ? '#f8fafc' : 'transparent'
              }}
            >
              <Flex direction="row" alignItems="start" gap="size-200">
                {/* Checkbox */}
                <Checkbox
                  isSelected={task.status === 'Done'}
                  onChange={() => toggleStatus(task)}
                  isDisabled={isInFlight}
                  UNSAFE_style={{
                    marginTop: '0.125rem'
                  }}
                />
                
                {/* Task Details */}
                <Flex direction="column" flex="1" gap="size-50">
                  <Text
                    UNSAFE_style={{
                      textDecoration: task.status === 'Done' ? 'line-through' : 'none',
                      color: task.status === 'Done' ? '#94a3b8' : '#1e293b',
                      fontSize: '1rem',
                      fontWeight: '500',
                      lineHeight: '1.4',
                      margin: 0
                    }}
                  >
                    {task.title}
                  </Text>
                  {task.description && (
                    <Text
                      UNSAFE_style={{
                        color: '#64748b',
                        fontSize: '0.875rem',
                        lineHeight: '1.4',
                        margin: 0
                      }}
                    >
                      {task.description}
                    </Text>
                  )}
                </Flex>
                
                {/* Actions */}
                <Flex direction="row" alignItems="center" gap="size-100">
                  <StatusLight
                    variant={task.status === 'Done' ? 'positive' : 'notice'}
                    UNSAFE_style={{
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}
                  >
                    {task.status}
                  </StatusLight>
                  <Button
                    variant="secondary"
                    onPress={() => toggleStatus(task)}
                    isDisabled={isInFlight}
                    UNSAFE_style={{
                      fontSize: '0.75rem',
                      padding: '0.25rem 0.5rem'
                    }}
                  >
                    {isInFlight ? (
                      <ProgressCircle size="S" />
                    ) : task.status === 'Pending' ? (
                      '✓ Complete'
                    ) : (
                      '↻ Undo'
                    )}
                  </Button>
                </Flex>
              </Flex>
            </View>
            {index < tasks.length - 1 && <Divider />}
          </View>
        ))}
      </View>
    </Well>
  )
}
