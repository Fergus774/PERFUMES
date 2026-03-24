import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import {BrowserRouter as Router,Routes,Route,Link} from'react-router-dom'
import Signup from './components/Signup';
import Signin from './components/Signin';
import Getproducts from './components/Getproducts';
import Addproducts from './components/Addproducts';
import Mpesapayment from './components/Mpesapayment'
import Footer from './components/Footer';
function App() {
  return (
    <Router>
    <div className="App">
      <div className='App-header'>
        <h1 className='text-primary'>WELCOME TO FRANK PERFUMES</h1>
      </div>
      {/* linking routes */}
      <nav>
        <Link to="/signup" className='btn btn-outline-danger m-2' id='btn-color'>Signup</Link>
        <Link to="/signin" className='btn btn-outline-danger m-2' id='btn-color'>Signin</Link>
        <Link to="/addproducts" className='btn btn-outline-danger m-2' id='btn-color'>Addproducts</Link>
        <Link to="/" className='btn btn-outline-danger m-2' id='btn-color'>Getproducts</Link>
        
      </nav>
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/' element={<Getproducts/>}/>
        <Route path='/addproducts' element={<Addproducts/>}/>
        <Route path='/makepayment' element={<Mpesapayment/>}/>
      </Routes>
      
    </div>
    <Footer/>
    </Router>
  );
}

export default App;