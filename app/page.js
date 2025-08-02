import './globals.css'
export default function HomePage() {
 return (
    <div className="home-container">
      <h1>📚 Welcome to Class Scheduler</h1>
      <p>This app helps you create, manage, and export your class routines easily!</p>
      <div className="button-group">
        <a href="/login"><button>Login</button></a>
        <a href="/signup"><button>Signup</button></a>
      </div>
    </div>
  );
}