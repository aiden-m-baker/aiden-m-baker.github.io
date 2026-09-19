import React from "react";
import { siteDefaults } from "../../data/config";

interface ContactSectionProps { }

const ContactSection: React.FC<ContactSectionProps> = () => {
    return (
        <section id="contact" className="container">
            <div className="content-margin content-padding">
                <div className="center-content-horizontal-column">
                    <h2>Lets Connect!</h2>
                    <a href={siteDefaults.socialLinks.email.href} target="_blank" rel="noopener noreferrer">{siteDefaults.socialLinks.email.label}</a>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;