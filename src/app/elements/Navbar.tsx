import { relativeLinks } from "../../data/config";

interface NavbarProps { }

const Navbar: React.FC<NavbarProps> = () => {

    return (
        <nav className="navbar top-navbar container-secondary" style={{position: 'fixed', top: '0.5em', width: 'calc(100% - 1em)'}}>
            <div className="content-margin">
                <div className="center-content-vertical-row">
                    {relativeLinks.map((link) => (
                        <div key={"relLink-" + link.label} style={{padding: '1em'}}>
                            <a href={link.href}>{link.label}</a>
                        </div>
                    ))}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;