
import { Outlet } from 'react-router-dom';
import BackgroundImage from '../src/assets/background.jpg'
import './App.css'
import Footer from './shared/footer';
import Header from './shared/Header';


function App() {

  return (
    <div className='App' style={{backgroundImage:`url(${BackgroundImage})`, backgroundAttachment:'fixed', backgroundSize: 'cover'}}>
    <Header />
    <Outlet />
    <Footer/>
   </div>
  );
}

export default App;
