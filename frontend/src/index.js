import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

import Index from './components/Blog/Index';
import Detail from './components/Blog/Detail';
import Register from './components/member/Register';
import IndexMB from './components/member/Index';
import Home from './components/member/Home';


import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';
import Account from './components/member/Account';
import MyProduct from './components/Product/MyProduct';
import AddProduct from './components/Product/AddProduct';
import UpdateProduct from './components/Product/UpdateProduct';
import ProductDetail from './components/member/ProductDetail';
import Cart from './components/Product/Cart';
// import { CartProvider } from './components/Context/CartContext';
import { Provider } from 'react-redux';
import { store } from './redux/store';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      {/* <CartProvider> */}
        <BrowserRouter>
          <App>
            <Routes>
              <Route path='/blog/list' element={<Index />} />
              <Route path='/blog/detail/:id' element={<Detail />} />
              <Route path='/member/register' element={<IndexMB />} />
              <Route path='/member/home' element={<Home />} />
              <Route path='/member/account' element={<Account />} />
              <Route path='/member/account/product' element={<MyProduct />} />
              <Route path='/member/account/product/add' element={<AddProduct />} />
              <Route path='/member/account/product/update/:id' element={<UpdateProduct />} />
              <Route path='/member/product-detail/:id' element={<ProductDetail />} />
              <Route path='/member/product/cart' element={<Cart />} />
            </Routes>
          </App>
        </BrowserRouter>
      {/* </CartProvider> */}
    </Provider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
