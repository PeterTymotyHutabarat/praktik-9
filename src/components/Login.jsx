export default function Login() {
  return (
    <div className="login-box">
      <h3>Login</h3>

      <label>Email:</label>
      <input type="text" className="input"/>

      <label>Password:</label>
      <input type="password" className="input"/>

      <button className="btn-blue">Login</button>

      <div className="demo">
        <b>Demo:</b> Use any email and password
      </div>
    </div>
  );
}
