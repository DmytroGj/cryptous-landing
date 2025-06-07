import React from 'react';
import clsx from "clsx";
import appStyles from "./SectionApp.module.css";
import appStoreIcon from "/src/assets/icons/Group.svg"
import playMarketIcon from "/src/assets/icons/Vector.svg"
import smartphoneIcon from "/src/assets/images/app.svg"

const SectionApp = () => {
    return (
        <section className={clsx(appStyles.section)}>
            <div className={clsx("container", appStyles.container)}>
                
                <div className={clsx(appStyles.contentWrapper)}>
                    <div className={appStyles.textWrapper}>
                        <h3>Try the future, today.<br/>
                            Download Crypto</h3>
                        <p>Stay connected to the market with our mobile app. Featuring advanced order types and analytical tools for experienced traders, as well as a simple buy & sell interface for those just getting started.</p>
                    </div>
                    <div className={clsx(appStyles.buttonWrapper)}>
                        <a href=""><img src={clsx(appStoreIcon)} alt=""/></a>
                        <a href=""><img src={clsx(playMarketIcon)} alt=""/></a>
                    </div>
                </div>

                <img src={clsx(smartphoneIcon)} className={clsx(appStyles.phoneImage)} alt=""/>
            </div>
        </section>
    );
};

export default SectionApp;