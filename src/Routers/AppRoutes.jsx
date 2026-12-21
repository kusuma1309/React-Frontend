import { Route, Routes } from "react-router-dom";
import LittleJoyHome from "../Components/Navbar";
import About from "../Components/About";
import Contact from "../Components/Contact";
import FAQ from "../Components/FAQ";
import Terms from "../Components/Terms";
import Privacy from "../Components/Privacy";
import Login from "../Components/Login";
import Signup from "../Components/Signup";
import ForgotPassword from "../Components/ForgotPassword";
import Cart from "../Components/Cart";
import Wishlist from "../Components/Wishlist";


function AppRoutes(){
    return(
        <Routes>
            <Route path="/" element={<LittleJoyHome/>} />
            <Route path="/about" element={<About/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/faq" element={<FAQ/>}/>
            <Route path="/terms" element={<Terms/>}/>
            <Route path="/privacy" element={<Privacy/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/signup" element={<Signup/>}/>
            <Route path="/forgot-password" element={<ForgotPassword/>}/>
            <Route path="/cart" element={<Cart/>}/>
            <Route path="/wishlist" element={<Wishlist/>}/>
        </Routes>
    );
}
export default AppRoutes;
