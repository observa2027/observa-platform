
import { useState } from "react";
import "./Header.scss";

interface NavigationItem {
    label: string;
    path: string;
}

const navigationItems: NavigationItem[] = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "Documentation", path: "/documentation" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
];

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="header">
            <div className="header__container">

                <a href="/" className="header__brand" onClick={closeMenu}>
                    <span className="header__logo">O</span>
                    <span className="header__brand-name">observa</span>
                </a>

                <button
                    className="header__menu-toggle"
                    type="button"
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <nav
                    className={`header__navigation ${
                        menuOpen ? "header__navigation--open" : ""
                    }`}
                >
                    {navigationItems.map((item) => (
                        <a
                            key={item.path}
                            href={item.path}
                            className="header__nav-link"
                            onClick={closeMenu}
                        >
                            {item.label}
                        </a>
                    ))}

                    <a
                        href="/products"
                        className="header__cta"
                        onClick={closeMenu}
                    >
                        Explore Products
                    </a>
                </nav>

            </div>
        </header>
    );
};

export default Header;
