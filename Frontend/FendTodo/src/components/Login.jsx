import React, { useEffect } from 'react';
import '../Style/Login.css';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('login')) {
      navigate('/')
    }
  })

  const onsubmit = async (data) => {
    try {
      const response = await axios.post("http://localhost:4000/login", {
        Email: data.Email,
        Password: data.Password
      });

      alert(response.data.message);
      document.cookie = `token=${response.data.token}`;
      localStorage.setItem('login', data.Email)
      window.dispatchEvent(new Event('local-storage-change'))
      navigate('/'); // Redirect on success

    } catch (error) {
      if (error.response) {
        alert(error.response.data.message || "Login failed");
      } else {
        alert("Something went wrong. Try again.");
      }
    }
  };

  return (
    <div className="container">
      <h1>Enter Your Login Information</h1>

      <form onSubmit={handleSubmit(onsubmit)}>

        <label htmlFor="Email">Email</label>
        <input
          id="Email"
          type="text"
          placeholder="Write your Email"
          {...register('Email', { required: true })}
        />

        <label htmlFor="Password">Password</label>
        <input
          id="Password"
          type="password"
          placeholder="Write your Password"
          {...register('Password', { required: true })}
        />

        <button type="submit" disabled={isSubmitting} className='submitbutton'>
          {isSubmitting ? 'loading...' : 'Login'}
        </button>

      </form>
      <Link to='/signup' className='signupButton'>SignUp</Link>
    </div>
  );
};

export default Login;
