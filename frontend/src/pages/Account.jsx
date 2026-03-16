function Account({ registerForm, loginForm, handleRegisterChange, handleLoginChange, handleRegister, handleLogin, token }) {
  return (
    <section className="page">
      <div className="page-head">
        <div>
          <h1>Account access</h1>
          <p>Register or log in to unlock carts, orders, and checkout.</p>
        </div>
      </div>

      <section className="section account" id="account">
        <div className="account-grid">
          <div className="account-card">
            <h3>Create account</h3>
            <input
              type="text"
              placeholder="Username"
              value={registerForm.username}
              onChange={handleRegisterChange('username')}
            />
            <input
              type="email"
              placeholder="Email"
              value={registerForm.email}
              onChange={handleRegisterChange('email')}
            />
            <input
              type="password"
              placeholder="Password"
              value={registerForm.password}
              onChange={handleRegisterChange('password')}
            />
            <button className="btn primary" onClick={handleRegister}>
              Create account
            </button>
          </div>
          <div className="account-card">
            <h3>Log in</h3>
            <input
              type="text"
              placeholder="Username"
              value={loginForm.username}
              onChange={handleLoginChange('username')}
            />
            <input
              type="password"
              placeholder="Password"
              value={loginForm.password}
              onChange={handleLoginChange('password')}
            />
            <button className="btn primary" onClick={handleLogin}>
              Sign in
            </button>
            {token && <p className="helper">Session active. Use cart + orders.</p>}
          </div>
        </div>
      </section>
    </section>
  )
}

export default Account
