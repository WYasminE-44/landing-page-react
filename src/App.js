import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';
import Sidebar from './Components/Sidebar/Sidebar';
import Stats from './Components/Stats/Stats';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <Hero/>
      <Stats/>
      <Sidebar/>
    </div>
  );
}

export default App;
