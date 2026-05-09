
import './App.css';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import MenuLeft from './components/Layout/MenuLeft';
import Register from './components/member/Register';
import { useLocation } from 'react-router-dom';
import MenuAccount from './components/Layout/MenuAccount';

function App(props) {
  let params1=useLocation();
  console.log(params1);
  return (
    <>
      <Header />
      <section>
        <div className='container'>
          <div className='row'>
            {/* <MenuLeft /> */}
            {params1['pathname'].includes("account") ? (<MenuAccount />) : params1['pathname'].includes("cart") ? ("" ) : (<MenuLeft />)}
            {props.children}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default App;
