import React,{useEffect} from 'react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

const SignUp = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('login')) {
      navigate('/')
    }
  })

  const onsubmit = async (data) => {
    try {
      const result = await axios.post('http://localhost:4000/adduser', data);
      if (result) {
        document.cookie = `token=${result.data.token}`
        localStorage.setItem('login', data.Email)
        navigate('/');

      }




    } catch (error) {
      console.log('add user error', error);


    }

  };

  return (
    <div className="container">
      <h1>Enter Your SignUp Information</h1>
      <form onSubmit={handleSubmit(onsubmit)}>


        <label htmlFor="FullName">Fullname</label>
        <input
          id="FullName"
          type="text"
          placeholder="Write your FullName"
          {...register('FullName')}
        />

        <label htmlFor="Email">Email</label>
        <input
          id="Email"
          type="text"
          placeholder="Write your Email"
          {...register('Email')}
        />

        <label htmlFor="Password">Password</label>
        <input
          id="Password"
          type="text"
          placeholder="Write your Password"
          {...register('Password')}
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'loading...' : 'SignUp'}
        </button>
      </form>

      <Link to='/login' className='loginbutton'>Login</Link>
    </div>
  );
}

export default SignUp;
