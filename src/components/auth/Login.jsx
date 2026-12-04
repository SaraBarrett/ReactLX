import { useState } from 'react';
import ButtonComponent from '../ButtonComponent';
import './Auth.css';


export default function Login() {
  const [myName, setName] =useState();

  function hello(name) {
    setName(name);
    alert(`Hello ${name}`);

    console.log(myName);
  }

  return (
    <div>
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
      <ButtonComponent isActive={myName == 'Sara'} functionForClick={()=>hello('Sara')}>Login</ButtonComponent>
      </p>
    </div>
  );
}