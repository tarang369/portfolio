import { useEffect, useState } from "react";

import { navLinks } from "../constants";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 12);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
            <div className="shell-inner site-header__inner">
                <a className="brand-mark" href="#home" aria-label="Go to the top of the page">
                    <span className="brand-mark__primary">TJ</span>
                    <span className="brand-mark__accent">_</span>
                </a>

                <nav aria-label="Section navigation">
                    <ul className="site-nav">
                        {navLinks.map((nav) => (
                            <li key={nav.id}>
                                <a className="site-nav__link" href={`#${nav.id}`}>
                                    {nav.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
