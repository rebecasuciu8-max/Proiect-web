function Subsol({ nume, email }) {
    return (
        <footer>
            <p>
                &copy; {new Date().getFullYear()} {nume} ·{" "}
                <a href={`mailto:${email}`}>{email}</a>
            </p>
        </footer>
    );
}

export default Subsol;
