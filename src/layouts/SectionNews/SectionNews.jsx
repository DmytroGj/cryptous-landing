import React from 'react';
import newsStyles from './sectionNews.module.css';
import clsx from "clsx";
import newsImage1 from "/src/assets/images/news1.svg";
import newsImage2 from "/src/assets/images/news2.svg";
import newsImage3 from "/src/assets/images/img3.svg";

const SectionNews = () => {
    return (
        <section className={newsStyles.section}>
            <div className={clsx("container", newsStyles.container)}>
                <h4 className={newsStyles.title}>Learn to thrive</h4>

                <div className={newsStyles.cardContainer}>

                    <div className={newsStyles.card}>

                        <img src={clsx(newsImage1)} className={newsStyles.newsImage} alt=""/>

                        <div className={newsStyles.cardContent}>
                            <h1>New Leveraged Pairs Added to Margin Trading on the Crypto.com Exchange</h1>
                            <p>We urge everyone adopt good cybersecurity habits, and to have unique passwords on every site they use...</p>

                            <div className={newsStyles.infoWrapper}>
                                <p>By: Jennia Peris</p>
                                <p>15/07/2021</p>
                                <p>5 Min to read</p>
                            </div>
                        </div>

                    </div>

                    <div className={newsStyles.card}>

                        <img src={clsx(newsImage2)} className={newsStyles.newsImage} alt=""/>

                        <div className={newsStyles.cardContent}>
                            <h1>New Leveraged Pairs Added to Margin Trading on the Crypto.com Exchange</h1>
                            <p>We urge everyone adopt good cybersecurity habits, and to have unique passwords on every site they use...</p>

                            <div className={newsStyles.infoWrapper}>
                                <p>By: Jennia Peris</p>
                                <p>15/07/2021</p>
                                <p>5 Min to read</p>
                            </div>
                        </div>

                    </div>

                    <div className={newsStyles.card}>

                        <img src={clsx(newsImage3)} className={newsStyles.newsImage} alt=""/>

                        <div className={newsStyles.cardContent}>
                            <h1>New Leveraged Pairs Added to Margin Trading on the Crypto.com Exchange</h1>
                            <p>We urge everyone adopt good cybersecurity habits, and to have unique passwords on every site they use...</p>

                            <div className={newsStyles.infoWrapper}>
                                <p>By: Jennia Peris</p>
                                <p>15/07/2021</p>
                                <p>5 Min to read</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default SectionNews;