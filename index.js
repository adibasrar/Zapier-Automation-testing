import express from "express";

const app = express();
const port = 3000;
app.use(express.static("public"));
app.set("view engine", "ejs");


app.use(express.urlencoded({ extended: true }));

var postTitle = [];
var postContent = [];

app.get("/", (req, res) => {
    res.render("index.ejs", {
        postTitle: postTitle,
        postContent: postContent
    });
});

app.get("/create", (req, res) => {
    res.render("create.ejs");
});


app.post("/submit", (req, res) => {
    console.log(req.body);

    postTitle.push(req.body.title);
    postContent.push(req.body.blog);
    res.redirect("/");
});

app.get("/loadedit", (req, res) => {
    res.render("loadedit.ejs", {
    });
});

app.post("/loadEdit", (req, res) => {
    console.log(req.body);
    const index = postTitle.indexOf(req.body.title);
    if (index !== -1) {
        res.render("editblog.ejs", {
            blogIndex: index,
            title: postTitle[index],
            blog: postContent[index]
        });
    }
});

app.post("/saveEdit", (req, res) => {
    const index = req.body.blogIndex;
    postTitle[index] = req.body.editedTitle;
    postContent[index] = req.body.editedBlog;
    res.render("index.ejs", {
        postTitle: postTitle,
        postContent: postContent,
    });
})

app.post("/delete", (req, res) => {
    const index = Number(req.body.blogIndex);
    postTitle.splice(index, 1);
    postContent.splice(index, 1);
    res.redirect("/");
});




app.listen(port, () => {
    console.log(`Server is running on port:: ${port}`);
})
