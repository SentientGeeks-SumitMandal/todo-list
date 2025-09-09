import './App.css'
import { Provider, defaultTheme, lightTheme } from '@adobe/react-spectrum'
import TodoApp from './TodoApp'

// Custom theme with modern colors
const customTheme = {
  ...lightTheme,
  global: {
    ...lightTheme.global,
    colors: {
      ...lightTheme.global.colors,
      'accent-1': '#6366f1',
      'accent-2': '#10b981',
      'accent-3': '#f59e0b',
      'accent-4': '#ef4444',
    }
  }
}

function App() {
  return (
    <Provider theme={customTheme} colorScheme="light">
      <TodoApp />
    </Provider>
  )
}

export default App
