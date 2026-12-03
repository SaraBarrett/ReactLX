import ButtonComponent from '../ButtonComponent';
import './Auth.css';


export default function Login() {

  function hello(name) {
    alert(`Hello ${name}`);
  }

  return (
    <form>
      <h2>Login</h2>
      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input />
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" />
        </div>
      </div>

      <p className="form-actions">
      <ButtonComponent functionForClick={()=>hello('Sara')}>Login</ButtonComponent>
      </p>
    </form>
  );
}