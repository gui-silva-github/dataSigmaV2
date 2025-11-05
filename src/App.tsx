import { Outlet } from 'react-router-dom';
import './App.css';
import { StatsProvider } from './context/StatsContext';
import AppHeader from './components/AppHeader';

export default function App() {
  return (
    <StatsProvider>
      <AppHeader />
      <main>
        <Outlet />
      </main>
    </StatsProvider>
  );
}
