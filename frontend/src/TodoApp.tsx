import { Suspense } from 'react'
import { View, Heading, Text, Flex, ProgressCircle, Well } from '@adobe/react-spectrum'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'

export default function TodoApp() {
  return (
    <View 
      backgroundColor="gray-50" 
      minHeight="100vh" 
      padding="size-200"
      UNSAFE_style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Well
        maxWidth="1800px"
        width="100%"
        UNSAFE_style={{
          backgroundColor: 'white',
          borderRadius: '1rem',
          padding: '3rem',
          minHeight: '80vh',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        <Flex direction="column" gap="size-500" height="100%">
          {/* Header */}
          <View>
            <Heading 
              level={1} 
              UNSAFE_style={{
                background: 'linear-gradient(135deg, #6366f1, #10b981)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontSize: '3rem',
                fontWeight: '700',
                letterSpacing: '-0.02em',
                textAlign: 'center',
                margin: 0
              }}
            >
              Todo List
            </Heading>
            <Text 
              UNSAFE_style={{ 
                textAlign: 'center', 
                color: '#64748b',
                marginTop: '0.5rem',
                fontSize: '1.125rem',
                display: 'block'
              }}
            >
              Stay organized and get things done
            </Text>
            <View 
              UNSAFE_style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, #6366f1, #10b981)',
                borderRadius: '0.375rem',
                margin: '1.5rem auto 0'
              }}
            />
          </View>
          
          <Suspense fallback={
            <Flex direction="row" alignItems="center" justifyContent="center" gap="size-100">
              <ProgressCircle size="S" />
              <Text>Loading your tasks...</Text>
            </Flex>
          }>
            <Flex 
              direction={{ base: 'column', M: 'row' }} 
              gap="size-600" 
              alignItems="stretch"
              flex="1"
            >
              <View flex="1" minWidth="400px" maxWidth="600px">
                <AddTodo />
              </View>
              <View flex="3" minWidth="700px" UNSAFE_style={{ minHeight: '500px' }}>
                <TodoList />
              </View>
            </Flex>
          </Suspense>
        </Flex>
      </Well>
    </View>
  )
}
