import React from "react";
import { aboutMe } from "../../data/config";

interface AboutSectionProps { }

const AboutSection: React.FC<AboutSectionProps> = () => {
    return (
        <section id="about" className="container">
            <div className="content-margin">
                <div className="center-content-row" style={{minHeight: '80vh'}}>
                    <div id="hero-content" style={{padding: '1em'}}>
                        <h1>{aboutMe.heroContent.headline}</h1>
                        <q>{aboutMe.heroContent.tagline}</q>
                    </div>
                    <div style={{padding: '1em'}}>
                        <p style={{paddingRight: '1.5em'}}>{aboutMe.bio}</p>
                        <p>{aboutMe.currentStatus}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;