import { Component } from "react";
import styled from "./Navbar.module.css";



class Navbar extends Component{
    render(){
        const {cartCount}=this.props;
        return (
            <>
            <div className={styled.nav}>
                <div className={styled.title}>
                    Movie App
                </div>
                <div className={styled.cartIconContainer}>
                    <img src="https://cdn-icons-png.flaticon.com/128/891/891462.png" alt="cart-icon"  className={styled.cartImg}/>
                    <span className={styled.cartCount}>{cartCount}</span>
                </div>
            </div>
            </>
        )

    }
}
export default Navbar;