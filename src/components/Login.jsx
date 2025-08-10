import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Пример успешной авторизации
    navigate("/main", {
      state: { welcome: "Вы успешно вошли!", fromLogin: true },
    });
  };

  return (
    <div>
      <h1>Страница входа</h1>
      <button onClick={handleLogin} onFocus={() => console.log("focus")}>
        Войти
      </button>
    </div>
  );
}
export default Login;
