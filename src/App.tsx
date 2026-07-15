import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from '@/pages/Home';
import { Calculator } from '@/pages/Calculator';
import { Result } from '@/pages/Result';
import { Plan } from '@/pages/Plan';
import { Comparison } from '@/pages/Comparison';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/result" element={<Result />} />
        <Route path="/plan" element={<Plan />} />
        <Route path="/comparison" element={<Comparison />} />
      </Routes>
    </Router>
  );
}

export default App;
