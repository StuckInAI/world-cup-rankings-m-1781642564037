import { BrowserRouter, Routes, Route } from 'react-router-dom';
import StatsPage from '@/pages/StatsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StatsPage />} />
        <Route path="*" element={<StatsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
