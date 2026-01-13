const express = require("express");
const router = express.Router();

const {
    createBlog,
    getUserBlogs,
    getSingleBlog,
    updateBlog,
    deleteBlog,
} = require("../controllers/blogController");

router.post("/", createBlog);
router.get("/", getUserBlogs);
router.get("/:id", getSingleBlog);
router.patch("/:id", updateBlog);
router.delete("/:id", deleteBlog);

module.exports = router;