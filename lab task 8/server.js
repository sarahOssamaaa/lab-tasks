const express = require("express");
const app = express();

app.use(express.json());

// Array to store posts
const posts = [];

// Get all posts
app.get("/posts", (req, res) => {
    res.json(posts);
});

// Create a post
app.post("/posts", (req, res) => {
    const post = {
        id: posts.length + 1,
        name: req.body.name,
        content: req.body.content
    };

    posts.push(post);

    res.status(201).json(post);
});

// Get one post by ID
app.get("/posts/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const post = posts.find((post) => post.id === id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.json(post);
});

// Start the server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});

