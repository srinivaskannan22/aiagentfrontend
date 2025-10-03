
import './App.css';

function  login(event){
    event.preventDefault();
    const name=document.getElementById('first');
    const pass=document.getElementById('password');
    fetch('http://127.0.0.1:8000/login',{
      method:'POST',
      header:{
        'Content-Type': 'application/json'
      },
      body:JSON.stringify({
        username:name,
        password:pass
      })
    }).then(response=>response.json())
    .then(data=>{
      const authtoken=data.token;
      localStorage.setItem('token',authtoken)
    })
  
}

function App() {
  return (
    <>
      <div className="main">
        <h1>Ai Agents</h1>
        <h3>Enter your login credentials</h3>

        <form>
          <label htmlFor="first">
            Username:
          </label>
          <input
            type="text"
            id="first"
            name="first"
            placeholder="Enter your Username"
            required
          />

          <label htmlFor="password">
            Password:
          </label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your Password"
            required
          />

          <div className="wrap">
            <button type="submit" onClick={login}>
              Submit
            </button>
          </div>
        </form>

        <p>
          Ai agent
        </p>
      </div>
    </>
  );
}

export default App;

