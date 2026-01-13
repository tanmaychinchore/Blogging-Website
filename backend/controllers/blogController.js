const Blog = require("../models/Blog");

exports.createBlog = async (req, res) => {
    try {
        const { title, content } = req.body;
        const { id } = req.user;
        const blog = await Blog.create({ title, content, author: id });
        return res.status(201).json(blog);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUserBlogs = async (req, res) => {
    try {
        const {id} = req.user;
        const blogs = await Blog.find({author: id}).sort({ createdAt: -1 });
        return res.json(blogs);
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

exports.getSingleBlog = async (req, res) => {
    try {
        const blogId = req.params.id;
        const blog = await Blog.findById(blogId).populate("author","name email");
        return res.json(blog);
    }
    catch (error) {
        return res.status(500).json({ message: error.message })
    }
};

exports.updateBlog = async (req, res) => {
    try {
        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            {$set: req.body},
            { new: true }
        );
        res.json(updatedBlog);
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }

};

exports.deleteBlog = async (req, res) => {
    try {
        const deleteBlog = await Blog.deleteOne({_id: req.params.id});
        res.json(deleteBlog);
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
};