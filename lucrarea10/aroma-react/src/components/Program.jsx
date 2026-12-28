function Program({ program }) {
    return (
        <table>
            <caption>Programul cafenelei</caption>
            <thead>
                <tr>
                    <th scope="col">Zile</th>
                    <th scope="col">Deschis</th>
                    <th scope="col">Inchis</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <th scope="row">Luni - Vineri</th>
                    <td>{program.deschidere}:00</td>
                    <td>{program.inchidere}:00</td>
                </tr>
                <tr>
                    <th scope="row">Sambata - Duminica</th>
                    <td>{program.deschidereWeekend}:00</td>
                    <td>{program.inchidereWeekend}:00</td>
                </tr>
            </tbody>
        </table>
    );
}

export default Program;
