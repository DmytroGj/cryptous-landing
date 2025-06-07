import React from 'react';
import headerStyles from './header.module.css';
import "../../styles/base.css";
import LogoHeader from "../../assets/icons/logo.svg";
import Button from "../../components/Button/Button.jsx";
import ill from "../../assets/images/ill.svg";
import frame from "../../assets/images/Frame.svg";


const Header = () => {
    return (
        <header className={headerStyles.header}>
            <div className={`container ${headerStyles.headerContainer}`}>

                <div className={`${headerStyles.logoWrapper}`}>
                    <a href="#!"><img src={`${LogoHeader}`} alt=""/></a>
                </div>
                <nav className={`${headerStyles.navbar}`}>
                    <ul className={`${headerStyles.navbarList}`}>
                        <li><a href="">Home</a></li>
                        <li><a href="">Company</a></li>
                        <li><a href="">About</a></li>
                        <li><a href="">Pricing</a></li>
                        <li><a href="">Team</a></li>
                        <li><a href="">Contact</a></li>
                        <li><a href="">Blog</a></li>
                    </ul>
                </nav>
                <Button variant="headerButton1" className={`${headerStyles.headerButton1}`}>
                    Trade Now
                </Button>

                <nav className={headerStyles.burgerNav}>
                    <div className={headerStyles.burgerMenu}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </nav>
            </div>

            <div className={`container ${headerStyles.contentContainer}`}>
                <div className={headerStyles.contentWrapper}>
                    <h1>Make better businees<br/>with Cryptocurrency</h1>
                    <p>We offers users a fully operational long-term rental platform.<br/>It plans to leverages blockchain technology.</p>
                </div>
                <Button variant="headerButton2" className={headerStyles.headerButton}>
                    Get Whitelisted
                </Button>
            </div>

            <div className={headerStyles.imageWrapper}>
                <img src={`${ill}`} alt=""/>
                <img src={`${frame}`} alt=""/>
            </div>


        </header>
    );
};

export default Header;