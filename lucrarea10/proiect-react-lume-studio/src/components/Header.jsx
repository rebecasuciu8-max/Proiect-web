function Header({ links }) {
    return (
        <header className="site-header">
            <a className="wordmark" href="#home" aria-label="Lume Studio home">
                LUMÉ<span>STUDIO</span>
            </a>
            <nav aria-label="Main navigation">
                <ul className="nav-links">
                    {links.map((link) => (
                        <li key={link.href}>
                            <a href={link.href}>{link.label}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export default Header;
