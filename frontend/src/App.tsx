import './App.css'
import { Provider, lightTheme } from '@adobe/react-spectrum'
import TodoApp from './TodoApp'

function App() {
  return (
    <Provider theme={lightTheme} colorScheme="light">
      <TodoApp />
    </Provider>
  )
}

export default App
