import React from 'react';
import clsx from "clsx";
import footerStyles from "./footer.module.css";

// ТИМЧАСОВО ВИМКНУЛИ ІКОНКИ, ЩОБ ЗАПУСТИТИ САЙТ
// import FacebookIcon from "../../assets/icons/facebook.svg?react";
// import TwitterIcon from "../../assets/icons/twitter.svg?react";
// import LinkedInIcon from "../../assets/icons/linkedin.svg?react";
// import InstagramIcon from "../../assets/icons/instagram.svg?react";

const Footer = () => {
    return (
        <footer className={footerStyles.footer}>
            <div className={clsx("container", footerStyles.container)}>
                
                <div className={footerStyles.textContainer}>
                    <div className={footerStyles.textBlock}>
                        <h1>Company</h1>
                        <a href="#about">About us</a>
                        <a href="#terms">Terms of use</a>
                        <a href="#privacy">Privacy Policy</a>
                    </div>

                    <div className={footerStyles.textBlock}>
                        <h1>Resources</h1>
                        <a href="#prices">Prices</a>
                        <a href="#blog">Blog</a>
                    </div>
                </div>

                <hr className={footerStyles.line} />

                <div className={footerStyles.socialWrapper}>
                    <p>Copyright 2021, Cryptous</p>
                    <div className={footerStyles.listWrapper}>
                        <ul>
                            {/* ТЕКСТОВІ ПОСИЛАННЯ ЗАМІСТЬ ІКОНОК */}
                            <li><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
                            <li><a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a></li>
                            <li><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></li>
                            <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
                        </ul>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
