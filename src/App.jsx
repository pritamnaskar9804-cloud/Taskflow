import { TaskProvider } from './context/TaskContext';
import Dashboard from './pages/Dashboard';
import Toast from './components/Toast';

function App() {
  return (
    <TaskProvider>
      <div className="app">
        <Dashboard />
        <Toast />
      </div>
    </TaskProvider>
  );
}

export default App;
