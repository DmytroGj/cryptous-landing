import React from 'react';
import styles from "./button.module.css";

const Button = ({ children, className= "", variant = "" }) => {
    const variantClass = variant ? styles[variant] : '';

    return (
            <button  className={`${styles.button} ${variantClass} ${className}`}>
                {children}
            </button>
    );
};

export default Button;