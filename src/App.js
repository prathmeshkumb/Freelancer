import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Home from './components/Home';
import Lists from './components/lists';
import Tasklists from './components/tasklists';
import Myproject from './components/myproject';
import Services from './components/services';
import Feedback from './components/feedback';
import FreeCredit from './components/freecredit';
import { Route, Routes } from 'react-router-dom';
// import DownHeaders from './components/down-header';
function App() {
  return (

    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lists" element={<Lists />} />
        <Route path="/tasklists" element={<Tasklists />} />
        <Route path="/myproject" element={<Myproject />} />
        <Route path="/services" element={<Services />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/freecredit" element={<FreeCredit />} />
      </Routes>
    </div>
  );
}

export default App;
