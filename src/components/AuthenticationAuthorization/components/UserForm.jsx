export default function UserForm(props) {
    return(
        <form
                className="login__form"
                name="login-form"
                id="user-login-form"
                noValidate
                // onSubmit={handleSubmit}
            >
                <h1 className="login__form-title">Login</h1>

                { 
                    //Email Field
                }
                <label className="login__form-field" for="user-email">
                    <input
                        className="login__form-input login__form-input_type_email"
                        id="user-email"
                        maxLength="30"
                        minLength="1"
                        name="user-email"
                        placeholder="E-mail"
                        required
                        type="email"
                        // value={userEmail}
                        // onChange={handleEmailChange}
                    />
                    <span className="popup__input-error place-email-input-error" id="card-name-error"></span>
                </label>

                { 
                    //Password Field
                }
                <label className="login__form-field" for="user-password">
                    <input
                        className="login__form-input login__form-input_type_password"
                        id="user-password"
                        maxLength="30"
                        minLength="1"
                        name="user-password"
                        placeholder="Password"
                        required
                        type="password"
                        // value={userPassword}
                        // onChange={handlePasswordChange}
                    />
                    <span className="popup__input-error place-email-input-error" id="card-name-error"></span>
                </label>

                <button className="button login__form-button" type="submit">Login</button>

                <a>Not a member yet? Sign up here!</a>
            </form>
    );
}