import express from "express";
import users from "./MOCK_DATA.json" with { type: "json" };

const PORT = 5500;
const app = express();

app.use(express.json());




// Get all users
app.get("/api/users", (req, res) => {
     return res.json(users);
});

// Get user by id
app.get("/api/users/:id", (req, res) => {
     const userId = Number(req.params.id);

     if (!userId) {
          return res.status(400).json({ error: "ID query parameter is missing" });
     }
     const result = users.find((user) => user.id === userId);
     return res.json(result);
});

// Create/Add new user
app.post("/api/users", (req, res) => {
     const userData = req.body;
     const newUser = {
          id: users[users.length - 1].id + 1,
          ...userData
     };
     users.push(newUser);
     return res.status(201).json({
          status: true,
          message: "User created",
          data: newUser
     });
});

// Edit user by id
app.patch("/api/users/:id", (req, res) => {
     const userId = Number(req.params.id);
     let data = req.body;
     const user = users.find((user) => user.id === userId);

     if (!user) {
          return res.status(404).json({
               error: "User not found",
          });
     }
     Object.assign(user, data);
     return res.status(200).json({
          message: "User updated successfully",
          user,
     });
});

// Delete user by id
app.delete("/api/users/:id", (req, res) => {
     const userId = Number(req.params.id);
     if (!userId) {
          return res.status(400).json({ error: 'User not found' });
     }
     const deletedUser = users.filter(user => user.id !== userId);
     return res.status(200).json({
          message: "User delete success"
     })
})

app.get("/", (req, res) => {
     res.send("Hello world!");
});

app.listen(PORT, (req, res) => {
     console.log(`Server is runnig on port ${PORT}`);
});