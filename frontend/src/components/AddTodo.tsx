import { useState } from 'react'
import { graphql, useMutation } from 'react-relay'
import { TextField, TextArea, Button, Flex, Well, ProgressCircle } from '@adobe/react-spectrum'

const CreateTaskMutation = graphql`
  mutation AddTodoCreateTaskMutation($input: CreateTaskInput!) {
    createTask(input: $input) {
      id
      title
      description
      status
    }
  }
`

export default function AddTodo() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [commit, isInFlight] = useMutation(CreateTaskMutation)

  const submit = () => {
    if (!title.trim()) return

    const trimmedTitle = title.trim()

    try {
      commit({
        variables: { input: { title: trimmedTitle, description: description.trim() || null } },
        updater: (store) => {
          // Get the root field
          const rootField = store.getRoot()
          const allTasks = rootField?.getLinkedRecords('allTasks') || []
          
          // Get the new task from the mutation response
          const newTask = store.getRootField('createTask')
          if (newTask) {
            // Add the new task to the beginning of the list
            const updatedTasks = [newTask, ...allTasks]
            rootField?.setLinkedRecords(updatedTasks, 'allTasks')
          }
        },
        onCompleted: () => {
          setTitle('')
          setDescription('')
        },
        onError: (err) => {
          console.error('Create failed', err)
          alert(err?.message ?? 'Create failed')
        },
      })
    } catch (err: any) {
      console.error('Create failed', err)
      alert(err?.message ?? 'Create failed')
    }
  }

  return (
    <Well
      UNSAFE_style={{
        backgroundColor: '#f8fafc',
        borderRadius: '0.5rem',
        padding: '1.5rem',
        border: '1px solid #e2e8f0',
        transition: 'all 0.2s ease'
      }}
    >
      <Flex direction="column" gap="size-200">
        <TextField
          label="Task Title"
          placeholder="What needs to be done?"
          value={title}
          onChange={setTitle}
          isRequired
          width="100%"
          UNSAFE_style={{
            '--spectrum-textfield-border-color': '#e2e8f0',
            '--spectrum-textfield-border-color-hover': '#6366f1',
            '--spectrum-textfield-border-color-focus': '#6366f1'
          }}
        />
        
        <TextArea
          label="Description (Optional)"
          placeholder="Add more details..."
          value={description}
          onChange={setDescription}
          width="100%"
          UNSAFE_style={{
            minHeight: '80px',
            '--spectrum-textarea-border-color': '#e2e8f0',
            '--spectrum-textarea-border-color-hover': '#6366f1',
            '--spectrum-textarea-border-color-focus': '#6366f1'
          }}
        />
        
        <Button
          variant="cta"
          onPress={submit}
          isDisabled={isInFlight || !title.trim()}
          UNSAFE_style={{
            alignSelf: 'flex-start',
            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            border: 'none',
            borderRadius: '0.5rem',
            padding: '0.5rem 1rem',
            fontSize: '0.875rem',
            fontWeight: '500',
            color: 'white',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        >
          {isInFlight ? (
            <Flex direction="row" alignItems="center" gap="size-100">
              <ProgressCircle size="S" />
              <span>Adding...</span>
            </Flex>
          ) : (
            <Flex direction="row" alignItems="center" gap="size-100">
              <span>+</span>
              <span>Add Task</span>
            </Flex>
          )}
        </Button>
      </Flex>
    </Well>
  )
}
