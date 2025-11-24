import express from "express";
import connectdb from "./db.js";
import task from "./models/task.js";
import users from "./models/users.js";
import cors from 'cors'
import jwt from 'jsonwebtoken'
import cookieParser from "cookie-parser";
import client from "./models/rediclient.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(cookieParser())


connectdb();

const SECRETKEY = 'MYSECRETKEY';


const verifyJwtToken=(req,res,next)=>{
  // console.log("verifyJwtToken",req.cookies.token);
  const token=req.cookies.token;
  const decoded=jwt.verify(token,SECRETKEY)
  // console.log(decoded);
  
  next()

}


app.get('/task',verifyJwtToken, async (req, res) => {
  // console.log(req.header.Email);
  
  try {
    
    let alltask = await task.find(); 
    
    // console.log(alltask);
    
    res.send({ message: "all task list fetched", data: alltask });
    
    

  } catch (error) {
    res.status(400).send(error);
  }
});


app.get('/task/:id',verifyJwtToken, async (req, res) => {
  try {
    const id = req.params.id;

    const onetask = await task.findById(id);

    if (!onetask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({
      message: "Single task fetched successfully",
      data: onetask
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});


app.put('/update-task/:id',verifyJwtToken, async (req, res) => {
  try {
    const id = req.params.id;
    const updated = await task.findByIdAndUpdate(id, req.body, { new: true });

    if (!updated) {
      return res.status(404).send({ message: "Task not found" });
    }

    res.send({ message: "Task updated successfully", data: updated });
  } catch (error) {
    res.status(400).send(error);
  }
});





app.delete('/delete/:id',verifyJwtToken, async (req, res) => {
  try {
    const deleted = await task.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


app.delete('/delete-multiple',verifyJwtToken, async (req, res) => {
  try {
    const { ids } = req.body;   // extract ids array

    // console.log("Received IDs:", ids);

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: "No IDs provided" });
    }

    // Delete all IDs in the array
    const result = await task.deleteMany({ _id: { $in: ids } });

    return res.status(200).json({
      message: "Tasks deleted successfully",
      deletedCount: result.deletedCount
    });

  } catch (error) {
    console.log("Delete-multiple error:", error);
    return res.status(500).json({ message: "Server Error" });
  }
});







app.post('/addtask',verifyJwtToken, async (req, res) => {
  try {
    let newTask = await task.create(req.body);
    res.send({ message: "Task Added", data: newTask });

  } catch (error) {
    res.status(400).send(error);

  }

})

app.post('/adduser', async (req, res) => {
  let reqData = req.body


  if (reqData.Email && reqData.Password) {
    try {
      let newUser = await users.create(reqData);
      let token = jwt.sign({ email: reqData.Email }, SECRETKEY, { expiresIn: '1h' })
      // console.log(token);
      res.send({ message: "user Added", data: newUser, token: token });

    } catch (error) {
      res.status(400).send(error);

    }
  }



})

app.post('/login', async (req, res) => {
  try {
    const { Email, Password } = req.body;

    // 1. Validate input
    if (!Email || !Password) {
      return res.status(400).send({ message: "Email and Password are required" });
    }

    // 2. Check if user exists
    const user = await users.findOne({ Email });

    if (!user) {
      return res.status(404).send({ message: "User not found" });
    }

    // 3. Compare password (plain text)
    if (user.Password !== Password) {
      return res.status(401).send({ message: "Incorrect password" });
    }

    // 4. Success
    let token = jwt.sign({ email: Email }, SECRETKEY, { expiresIn: '1h' })

    res.send({
      message: "Login successful",
      user: {
        id: user._id,
        FullName: user.FullName,
        Email: user.Email
      },
      token
    });

  } catch (error) {
    res.status(500).send({ message: "Server error", error });
  }
});








app.listen(4000, () => {
  console.log(`server listing on port 4000`);

})