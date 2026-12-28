function Footer({ studio, year }) {
    return (
        <footer className="site-footer">
            <a className="wordmark" href="#home">LUMÉ<span>STUDIO</span></a>
            <p>Photography with intention. Stories with feeling.</p>
            <small>© {year} {studio}. All rights reserved.</small>
        </footer>
    );
}

export default Footer;
