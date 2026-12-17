
import LoginForm from '../../components/forms/LoginForm';

function AdminLogin() {
  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <div className="login-logo">O</div>
          <h1>Online Course Academy</h1>
          <p>Administration Portal</p>
        </div>

        <div className="login-heading">
          <h2>Welcome Back!</h2>
          <p>Sign in to manage your learning platform.</p>
        </div>

        <LoginForm />

        <div className="login-footer">
          Secure administrator access · OCA
        </div>
      </section>
    </main>
  );
}

export default AdminLogin;
