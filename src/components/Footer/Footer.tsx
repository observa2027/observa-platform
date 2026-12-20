
import "./Footer.scss";

interface FooterLink {
    label: string;
    path: string;
}

const products: FooterLink[] = [
    { label: "Observa Dashboard", path: "/products/observa" },
    { label: "Observa KubAdmin", path: "/products/kubadmin" },
];

const company: FooterLink[] = [
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
];

const resources: FooterLink[] = [
    { label: "Documentation", path: "/documentation" },
    { label: "GitHub", path: "https://github.com/observa2027" },
];

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__container">

                <div className="footer__main">

                    <div className="footer__brand">
                        <a href="/" className="footer__logo">
                            <span className="footer__logo-icon">O</span>
                            <span>observa</span>
                        </a>

                        <p>
                            Building practical software tools that simplify
                            application observability and infrastructure management.
                        </p>
                    </div>

                    <div className="footer__column">
                        <h3>Products</h3>
                        {products.map((item) => (
                            <a key={item.path} href={item.path}>
                                {item.label}
                            </a>
                        ))}
                    </div>

                    <div className="footer__column">
                        <h3>Company</h3>
                        {company.map((item) => (
                            <a key={item.path} href={item.path}>
                                {item.label}
                            </a>
                        ))}
                    </div>

                    <div className="footer__column">
                        <h3>Resources</h3>
                        {resources.map((item) => (
                            <a
                                key={item.path}
                                href={item.path}
                                target={item.path.startsWith("http") ? "_blank" : undefined}
                                rel={item.path.startsWith("http") ? "noopener noreferrer" : undefined}
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                </div>

                <div className="footer__bottom">
                    <p>
                        © {new Date().getFullYear()} Observa. All rights reserved.
                    </p>

                    <p className="footer__tagline">
                        Engineering tools. Simplified.
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
