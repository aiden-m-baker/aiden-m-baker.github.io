import { siteDefaults } from "../../data/config";

interface FooterProps { }

const Footer: React.FC<FooterProps> = () => {

    return (
        <footer className="center-content-row content-margin" style={{gap: '1em'}}>
            <p>&copy; 2026 Aiden Baker. All rights reserved.</p>
            <a href={siteDefaults.socialLinks.github.href} target="_blank" rel="noopener noreferrer">
                {siteDefaults.socialLinks.github.label}
            </a>
            <a href={siteDefaults.socialLinks.linkedin.href} target="_blank" rel="noopener noreferrer">
                {siteDefaults.socialLinks.linkedin.label}
            </a>
        </footer>
    );
}

export default Footer;