import React, { useEffect, useState } from 'react';
import '../Style/Addtask.css'
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const UpdateTask = () => {
  const { register, handleSubmit, reset, formState:{ isSubmitting } } = useForm();
  const navigate = useNavigate();
  const { id } = useParams();

 

  useEffect(() => {
    getonetask(id);
  }, []);

  // Fetch one task
  const getonetask = async (id) => {
    try {
      const response = await axios.get(`http://localhost:4000/task/${id}`,{withCredentials:true});
      console.log(response);
      
      const data = response.data.data;

      

      // Set default values in react-hook-form
      reset({
         _id: data._id,
        title: data.title,
        description: data.description
      });
    } catch (error) {
      console.log("Get One Task Error:", error);
    }
  };

  // Update submit handler
 const onsubmit = async (formData) => {
  try {
    await axios.put(`http://localhost:4000/update-task/${formData._id}`, formData,{withCredentials:true});
    navigate('/');
  } catch (error) {
    console.log("Update Error:", error);
  }
};


  return (
    <div className="container">
      <h1>Update Your Task</h1>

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
          {isSubmitting ? 'loading...' : 'Update task'}
        </button>
      </form>
    </div>
  );
};

export default UpdateTask;
