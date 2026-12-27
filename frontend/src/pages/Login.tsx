import "./Login.css";

function Login() {
  return (
    <>
      <div className="loginContainer">
        <div className="loginBoxLeft">
          <div className="logoImage">
            <img src="../../public/organiza-logo.png" />
          </div>
          <div className="loginTitle">
            <h1>Sistema de Gestão de Serviços</h1>
          </div>
        </div>
        <div className="loginBoxRight">
          <div className="loginHeader">
            <h2>Seja Bem-Vindo ao Organiza</h2>
            <p> Realize o Login</p>
          </div>
          <div className="loginForm">
            <form>
              <label>
                Usuário
                <input type="text" name="username" />
              </label>
              <label>
                Senha
                <input type="password" name="password" />
              </label>
              <input type="submit" value="Enviar" />
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
