const express = require("express");
const path = require("path");
const { fileURLToPath } = require("url");
const multer = require("multer");
const fs = require("fs"); // Use promises version of fs
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const saltRounds = 10;
const booksRouter = require("./routes/books/books.js");
const usersRouter = require("./routes/users/users.js");
const sequelize = require("./sequelize/database.js");
const users = require("./sequelize/models/users.js");
const books = require("./sequelize/models/books.js");

const { Op, where } = require("sequelize");

const app = express();
const port = 4000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// const __filename = fileURLToPath(require.resolve(__filename)); // Convert filename to path if necessary
// const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const isImage = /image\/jpeg|image\/jpg|image\/png/.test(file.mimetype);
    const isPdf = /application\/pdf/.test(file.mimetype);
    if (isImage) {
      cb(null, "images");
    } else if (isPdf) {
      cb(null, "books");
    } else {
      cb(new Error("unsupported file type"), false);
    }
  },
  filename: function (req, file, cb) {
    const timestamp = Date.now();
    cb(
      null,
      file.fieldname + "-" + timestamp + path.extname(file.originalname)
    );
  },
});
const fileFilter = (req, file, cb) => {
  if (file.fieldname == "imageName") {
    const allowedTypes = /image\/jpeg|image\/jpg|image\/png/;
    const isValidImage = allowedTypes.test(file.mimetype);
    console.log("image", file.mimetype);
    if (isValidImage) {
      cb(null, true);
    } else {
      cb(new Error("The uploaded image is invalid"));
    }
  }
  if (file.fieldname == "bookName") {
    const allowedTypes = /application\/pdf/;
    const isValidPDF = allowedTypes.test(file.mimetype);
    console.log("pdf", file.mimetype);
    if (isValidPDF) {
      cb(null, true);
    } else {
      cb(new Error("The uploaded file is invalid"));
    }
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 2024 * 2024 * 5 },
}).fields([
  { name: "imageName", maxCount: 1 },
  { name: "bookName", maxCount: 1 },
]);

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET,POST, PUT, DELETE,PATCH",
    "OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization"); // Include any other headers your requests might use
  res.setHeader("Access-Control-Allow-Credentials", "true"); // Allow credentials if needed
  // Handle preflight requests
  if (req.method === "OPTIONS") {
    return res.sendStatus(204); // Respond with a 204 No Content status
  }
  next(); // Proceed to the next middleware/route handler
});

app.use("/images", express.static(path.join(__dirname, "images"))); ///this is used to be compatible with cors to make localhost/images come to the backend and display the image correctly.

app.use("/book", booksRouter);
app.use("/books", booksRouter);

app.get("/username/:value", async (req, res) => {
  const value = req.params.value;
  console.log("withoutuuid", value);

  try {
    const findUser = await users.findOne({
      where: {
        username: value,
      },
    });
    if (findUser) {
      res.status(200).send({ message: "the username is available" });
    } else {
      res.sendStatus(204);
    }
  } catch (error) {
    res
      .status(500)
      .send({ message: "Internal server error", error: error.message });
  }
});

// app.get("/username/:uuid/:value", async (req, res, err) => {
//   const { uuid, value } = req.params;

//   console.log('useeeeeeree nameeeeeee')
//   try {
//     const findUser = await users.findOne({
//       where: {
//         [Op.and]: [{ username: value }, { uuid: { [Op.ne]: uuid } }],
//       },
//     });
//     if (findUser) {
//       res.status(200).send({ message: "The user is found" });
//     } else {
//       res.sendStatus(204);
//     }
//   } catch (error) {
//     res
//       .status(500)
//       .send({ message: "Internal server error", error: error.message });
//   }
// });

app.use("/users", usersRouter);
// app.use("/users", usersRouter);

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await users.findOne({
      where: { username },
    });
    if (!user) {
      return res
        .status(400)
        .send({ message: "username or password are not correct" });
    }
    console.log(user);

    const isPasswordValid = await bcrypt.compare(
      password,
      user.dataValues.password
    );

    if(user.dataValues.status===0)
    {
      return res.status(400).send({message:'Your account is blocked call the administration'})
    }

    if (!isPasswordValid) {
      return res
        .status(400)
        .send({ message: "username or password are not correct" });
    } else {
      const token = jwt.sign(
        { id: user.dataValues.uuid, username: user.dataValues.username },
        "your_secret_key",
        { expiresIn: "10h" }
      );
      res.status(200).send({
        message: "Login succesfull",
        token: token,
        role: user.dataValues.role,
      });
    }
  } catch (error) {
    res.status(500).send({ message: "Internal server error please try again" });
  }
});

sequelize
  .sync()
  .then(() => {
    console.log("database and table has been created");
  })
  .catch((error) => {
    console.log(error);
  });

app.listen(port, () => {
  console.log("I am listening");
});
