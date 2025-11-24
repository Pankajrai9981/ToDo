import axios from 'axios';
import React, { useEffect, useState } from 'react';
import '../Style/list.css';
import { Link } from 'react-router-dom'

const List = () => {
  const [listdata, setlistdata] = useState([]);
  const [selectedtask, setselectedtask] = useState([]);
  useEffect(() => {
    getlistdata();
  }, []);

  const getlistdata = async () => {
    const Email=localStorage.getItem('login')
    try {
      let data = await (await axios.get('http://localhost:4000/task',{withCredentials:true})).data;
      setlistdata(data.data);
    } catch (error) {
      console.log('get list error', error);
    }
  };

  const deletetask = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:4000/delete/${id}`,{withCredentials:true});
      console.log('Item deleted:', response.data);
      getlistdata()
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const selectall = (e) => {
    console.log(e.target.checked);

    if (e.target.checked) {
      let chechItem = listdata.map((item) =>
        item._id
      )
      setselectedtask(chechItem)
    } else {
      setselectedtask([])
    }
  }
  const selectSingleItem = (id) => {
    console.log(id);
    if (selectedtask.includes(id)) {
      let items = selectedtask.filter((item) => item !== id);
      setselectedtask(items)
    } else {
      setselectedtask([id, ...selectedtask])
    }

  }
  console.log(selectedtask);

 const deleteMultiple = async () => {
  try {
    const response = await axios.delete(
      "http://localhost:4000/delete-multiple",
      {
        data: { ids: selectedtask },
        withCredentials:true,   // body
        headers: {
          "Content-Type": "application/json",
          "x-client": "react-app",    // example custom header
        }
      }
    );

    console.log("Item deleted:", response.data);
    getlistdata();
  } catch (error) {
    console.error("Error deleting item:", error);
  }
};

  


  return (
    <div className='listcontainer'>
      <h1>Todo List</h1>

      <ul className="taskList">
        <button onClick={deleteMultiple} className='delete-multiple'>Delete All</button>
        <div className="task-row">
          <li className="listheader"><input onChange={selectall} type="checkbox" /></li>
          <li className="listheader">S.No</li>
          <li className="listheader">Title</li>
          <li className="listheader">Description</li>
          <li>Action</li>
        </div>

        


        {listdata.map((item, index) => (
          <div className="task-row" key={item._id}>

            <li className="listheader">
              <input
                type="checkbox"
                checked={selectedtask.includes(item._id)}   // FIXED
                onChange={()=>selectSingleItem(item._id)}
              />
            </li>

            <li className="listItem">{index + 1}</li>
            <li className="listItem">{item.title}</li>
            <li className="listItem">{item.description}</li>

            <li>
              <button className="deleteItem" onClick={() => deletetask(item._id)}>
                Delete
              </button>
              <Link className="updateBtn" to={`/update/${item._id}`}>
                Update
              </Link>
            </li>

          </div>
        ))}


      </ul>

    </div>
  );
};

export default List;





{/* {listdata.map((item, index) => (
          <div className="task-row" key={item._id}>
            <li className="listheader"><input checked={selectedtask.includes(chechItem._id)} type="checkbox" /></li>
            <li className="listItem">{index + 1}</li>
            <li className="listItem">{item.title}</li>
            <li className="listItem">{item.description}</li>
            <li>
              <button className='deleteItem' onClick={()=>deletetask(item._id)}>Delete</button>
              <Link className='updateBtn' to={`/update/${item._id}`}>Update</Link>
            </li>
          </div>
        ))} */}
