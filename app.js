// External module
const express = require('express');

const app = express();

const path = require('path');

app.use(express.static("public"));

// Local modules
const userRouter = require("./routes/userRouter");
const hostRouter = require("./routes/hostRouter");
const rootDir = require("./utils/pathUtils");
console.log("RootDir =", rootDir);

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

//Base paths (VERY IMPORTANT)
app.use('/host', hostRouter);
app.use(userRouter);

//404 handler (always last)

app.use(express.static(path.join(rootDir, 'public')));


app.use((req, res) => {
    res
        .status(404)
        .sendFile(path.join(rootDir, "views", "404.html"));
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
});

