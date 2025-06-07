import React from 'react';
import CTAStyles from './sectionCTA.module.css';
import clsx from "clsx";
import Button from "../../components/Button/Button.jsx";

const SectionCTA = () => {
    return (
        <section className={CTAStyles.section}>

            <div className={clsx("container", CTAStyles.container)}>

                <h5 className={CTAStyles.title}>Never miss a drop</h5>
                <p className={CTAStyles.text}>Subscribe for the latest news, drops & collectibles</p>

                <div className={CTAStyles.formWrapper}>
                    <form action="/submit" className={CTAStyles.form}>
                        <label className={clsx(CTAStyles.visuallyHidden)} for="email">Email</label>
                        <div className={CTAStyles.inputWrapper}>
                            <input id="email" type="email" name="email" placeholder="Enter your email address" />
                            <Button className={CTAStyles.button} variant={"buttonCTA"}>
                                Subscribe
                            </Button>
                        </div>
                    </form>
                </div>
            </div>

        </section>
    );
};

export default SectionCTA;