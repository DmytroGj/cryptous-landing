import React from 'react';
import clsx from "clsx";
import FeatureStyles from "./SeactionFeature.module.css";
import icon1 from "/src/assets/icons/icon.svg"
import icon2 from "/src/assets/icons/icon2.svg"
import icon3 from "/src/assets/icons/icon3.svg"


const SectionFeature = () => {
    return (
        <section className={clsx(FeatureStyles.section)}>
            <div className={clsx("container", FeatureStyles.featureContainer)}>
                <h3 className={clsx(FeatureStyles.h3)}>
                    The most trusted cryptocurrency platform
                </h3>
                <div className={clsx(FeatureStyles.contentWrapper)}>
                    <div>
                        <img src={clsx(icon1)} alt=""/>
                        <h3>Ease of Trading</h3>
                        <div className={FeatureStyles.wrapperP}>
                            <p>Intuitive interface</p>
                            <p>Instant deposit options</p>
                            <p>Cash out directly to your bank account</p>
                        </div>
                    </div>
                    <div>
                        <img src={clsx(icon2)} alt=""/>
                        <h3>Institutional-grade Security</h3>
                        <div className={FeatureStyles.wrapperP}>
                            <p>98% of assets stored safely offline</p>
                            <p>Highly encrypted personal data</p>
                            <p>Whitelisting and transaction confirmations</p>
                        </div>
                    </div>
                    <div>
                        <img src={clsx(icon3)} alt=""/>
                        <h3>Proven Reliability</h3>
                        <div className={FeatureStyles.wrapperP}>
                            <p>Exchanging bitcoin since 2011</p>
                            <p>Industry-leading uptime</p>
                            <p>24/7 dedicated support</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SectionFeature;