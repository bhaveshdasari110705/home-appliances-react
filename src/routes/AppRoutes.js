import {BrowserRouter ,Routes,Route} from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
//client pages
import Home from "../ecommerce/client/Home";
import Login from "../ecommerce/client/Login";
import Register from "../ecommerce/client/Register";
import Products from "../ecommerce/client/Products";
import ProductDetails from "../ecommerce/client/ProductDetails";    
import Cart from "../ecommerce/client/Cart";
import Checkout from "../ecommerce/client/Checkout";
import Orders from "../ecommerce/client/Orders";
import Profile from "../ecommerce/client/Profile";

//Admin Pages
import AdminLogin from "../ecommerce/admin/Login";
import AdminProfile from "../ecommerce/admin/AdminProfile";
import AdminDashboard from "../ecommerce/admin/AdminDashboard";
import AddProduct from "../ecommerce/admin/AddProduct";
import EditProduct from "../ecommerce/admin/EditProduct";
import Categories from "../ecommerce/admin/Categories";
import Customers from "../ecommerce/admin/Customers";
import AdminProducts from "../ecommerce/admin/Product";
import AdminOrders from "../ecommerce/admin/Orders"; 

function AppRoutes() {
    return(
        <BrowserRouter>
        <Routes>
            {/* Client Routes */}
            <Route path="/" element={<Home/>}/>
            <Route path="/Login" element={<Login/>} />
            <Route path="/Register" element={<Register/>} />
            <Route path="/Products" element={<Products/>} />
            <Route path="/Products/:id" element={<ProductDetails/>} />
            <Route path="/Cart" element={<Cart/>} />
            <Route
                path="/checkout"
                element={
               <ProtectedRoute>
                  <Checkout />
               </ProtectedRoute>
              }
            />

            <Route
                path="/orders"
                element={
               <ProtectedRoute>
                  <Orders />
               </ProtectedRoute>
              }
            />

            <Route
                path="/profile"
                element={
               <ProtectedRoute>
                  <Profile />
               </ProtectedRoute>
              }
            />


            {/* Admin Routes  */}
          <Route path="/admin/login" element={<AdminLogin/>} />
           <Route path="/admin/admindashboard" element={<AdminDashboard/>} /> 
            <Route path="/admin/addproduct" element={<AddProduct/>} />
            <Route path="/admin/editproduct/:id" element={<EditProduct/>} />
            <Route path="/admin/categories" element={<Categories/>} />
            <Route path="/admin/customers" element={<Customers/>} />
            <Route path="/admin/product" element={<AdminProducts/>} />
            <Route path="/admin/orders" element={<AdminOrders/>} />
            <Route path="/admin/profile" element={<AdminProfile/>} />

        </Routes>
        </BrowserRouter>
    );
}
export default AppRoutes;