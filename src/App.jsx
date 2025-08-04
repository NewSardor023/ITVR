import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import News from './pages/news';
import NotFound from './pages/404';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path="/news/*" element={<News />} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  );
}

export default App;
