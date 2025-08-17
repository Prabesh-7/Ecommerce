import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Contact from './Pages/Contact.jsx';
import Product from './Pages/Product.jsx';
import About from './Pages/About.jsx';
import Cart from './Pages/Cart.jsx';
import { SearchProvider } from './Context/SearchContext.jsx';
import { CartProvider } from './Context/CartContext.jsx';
import Login from './Pages/Login.jsx';
import FrontendLayout from './Layout/FrontendLayout.jsx';
import LoginLayout from './Layout/LoginLayout.jsx';
import Register from './Pages/Register.jsx';
import RegisterLayout from './Layout/RegisterLayout.jsx';
import Profile from './Pages/Profile.jsx';
import AddProduct from './Pages/AddProduct.jsx';
const router = createBrowserRouter([

  {
    path: '/',
    element: <FrontendLayout/>,

    children: [

      
   {path: 'contact',element: <Contact />},
    {path: 'product',element: <Product />},
      {path: 'cart',element: <Cart />},
    
      {path: 'about',element: <About />},

        {path: 'addProduct',element: <AddProduct />},
      
      
      {path: 'profile',element: <Profile />}


    
    ],

      
  },

{
  path:'/',
  element:<LoginLayout/>,

  children: [
    {path:'Login',element:<Login/>}],
},

{
  path:'/',
  element:<RegisterLayout/>,

  children: [
    {path:'register',element:<Register/>}],
},



]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SearchProvider>
      <CartProvider>
      <RouterProvider router={router} />
      </CartProvider>
     
    </SearchProvider>
  </StrictMode>
);