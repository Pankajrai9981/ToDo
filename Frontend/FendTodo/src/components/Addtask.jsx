import React from 'react';
import '../Style/Addtask.css'
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'


const Addtask = () => {
  const { register, handleSubmit, formState:{ isSubmitting } } = useForm();
  const navigate = useNavigate();


  const onsubmit = async(data) => {
    data.Email=localStorage.getItem('login')
    console.log(data);

    
      try {
        const result= await axios.post('http://localhost:4000/addtask',data,{withCredentials:true})
        
      } catch (error) {
        console.log('add task error',error);
        
        
      }
    navigate('/');
  };

  return (
    <div className="container">
      <h1>Add Your Task</h1>
      <form onSubmit={handleSubmit(onsubmit)}>
        
        <label htmlFor="title">Title</label>
        <input 
          id="title"
          type="text"
          placeholder="Write your title"
          {...register('title')}
        />

        <label htmlFor="description">Description</label>
        <textarea 
          rows={4}
          id="description"
          placeholder="Write your task description"
          {...register("description")}
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'loading...' : 'Add task'}
        </button>
      </form>
    </div>
  );
}

export default Addtask;
