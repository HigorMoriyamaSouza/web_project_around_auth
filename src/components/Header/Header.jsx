import logo from '../../images/logo.svg'

export default function Header() {
    return(
        <header className="header page__section">
            <img
                alt="Logo Around The U.S."
                className="logo header__logo"
                src={logo}
            />

            {/* <h1 className="header__title">Login</h1> */}
        </header>
    );
}