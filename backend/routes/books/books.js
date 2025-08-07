const express=require('express');
const router=express.Router()
const path = require("path");
const fs = require("fs"); // Use promises version of fs
const app=express()
const multer = require("multer");

const books = require("../../sequelize/models/books.js");
const imageDirectory = path.join(__dirname, "../../images");
const bookDirectory = path.join(__dirname, "../../books");
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      const isImage = /image\/jpeg|image\/jpg|image\/png/.test(file.mimetype);
      const isPdf = /application\/pdf/.test(file.mimetype);
      if (isImage) {
        cb(null, path.join(__dirname,"../../images"));
      } else if (isPdf) {
        cb(null, path.join(__dirname,"../../books"));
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
router.post("/", upload, async (req, res) => {
    console.log('oooody',req.body)
    const {
      numOfCopies,
      ISBN,
      author,
      publisher,
      summary,
      category,
      target,
      title,
    } = req.body;
    const receivedBookFile = req.files["bookName"][0].filename;
    const receivedBookImage = req.files["imageName"]
      ? req.files["imageName"][0].filename
      : "";
    if (
      !numOfCopies ||
      !ISBN ||
      !author ||
      !publisher ||
      !summary ||
      !category ||
      !target ||
      !receivedBookFile ||
      !title
    ) {
      return res.status(400).send({ message: "Missing required fields" });
    }
  
    try {
      const oneBook = await books.create({
        imageName: receivedBookImage,
        numOfCopies,
        ISBN,
        author,
        publisher,
        summary,
        category,
        bookFileName: receivedBookFile,
        target,
        title,
      });
      return res
        .status(201)
        .send({ message: "Book has been saved successfully" });
    } catch (error) {
      return res
        .status(500)
        .send({ message: "Error saving the book", error: error.message });
    }
  });
  router.get("/:id", async (req, res) => {
    const uuid = req.params.id;
    try {
      const findBook = await books.findOne({
        where: { uuid },
      });
      // console.log('booooo',findBook)
      if (!findBook)
        return res.status(400).json({ message: "The book is not found" });
  
      return res.status(200).send(findBook.dataValues);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

router.get("/", async (req, res) => {
  console.log('yeeeeeeeeeeeeeee')
    try {
      const allBooks = await books.findAll({
        order: [["updatedAt", "DESC"]],
        attributes:{exclude:['target','summary','uuid','bookFileName','createdAt','updatedAt']},
      });
      console.log(allBooks)
      res.status(200).json(allBooks);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error processing the request", error: error.message });
    }
  });

  router.patch("/update-book/:id", upload, async (req, res) => {
    const uuid = req.params.id;
    const {
      numOfCopies,
      ISBN,
      author,
      publisher,
      summary,
      category,
      target,
      title,
      imageName,
      bookName,
    } = req.body;
  
    if (
      !numOfCopies ||
      !ISBN ||
      !author ||
      !publisher ||
      !summary ||
      !category ||
      !target ||
      !title
    ) {
      return res.status(400).send({ message: "Missing required fields" });
    }
  
    try {
      const findBook = await books.findOne({
        where: { uuid },
      });
  
      if (!findBook) {
        return res.status(404).json({ message: "Book is not found" });
      }
  
      const updatedBookFile = req.files["bookName"] ? [0].filename : "";
      const updatedImageFile = req.files["imageName"]
        ? req.files["imageName"][0].filename
        : "";
      const updatedData = { ...req.body };
  
      if (updatedBookFile) {
        updatedData.bookFileName = updatedBookFile;
        let imagePath = path.join(
          bookDirectory,
          findBook.dataValues.bookFileName
        );
        try {
          await fs.promises.access(imagePath);
          await fs.promises.unlink(imagePath);
        } catch (error) {
          return res.status(500).json({ message: error.message });
        }
      }
  
      if (updatedImageFile) {
        updatedData.imageName = updatedImageFile;
  
        if (findBook.dataValues.imageName) {
          try {
            let bookPath = path.join(
              imageDirectory,
              findBook.dataValues.imageName
            );
            await fs.promises.access(bookPath);
            await fs.promises.unlink(bookPath);
          } catch (error) {
            return res.status(500).json({ message: error.message });
          }
        }
      } else if (!imageName && findBook.dataValues.imageName) {
        updatedData.imageName = "";
        try {
          let bookPath = path.join(
            imageDirectory,
            findBook.dataValues.imageName
          );
          await fs.promises.access(bookPath);
          await fs.promises.unlink(bookPath);
        } catch (error) {
          return res.status(500).json({ message: error.message });
        }
      }
  
      const updateBook = await books.update(updatedData, {
        where: { uuid },
      });
      res.status(200).send(updateBook);
    } catch (error) {
      res
        .status(500)
        .send({ message: "Internal server error", error: error.message });
    }
  });

  router.delete("/:uuid", async (req, res) => {
    // console.log("uuuuuuuuuid", req.params.uuid);
  
    const uuid = req.params.uuid;
  
    try {
      const deleteBook = await books.findOne({
        where: { uuid },
        attributes: ["imageName", "bookFileName"],
      });
  
      if (!deleteBook) {
        return res.status(404).json({ message: "Book is not found" });
      }
  
      const { imageName, bookFileName } = deleteBook.dataValues;
      if (imageName) {
        let imagePath = path.join(imageDirectory, imageName);
        try {
          await fs.promises.access(imagePath);
          await fs.promises.unlink(imagePath);
        } catch (error) {
          return res.status(500).json({ message: error.message });
        }
      }
      if (bookFileName) {
        try {
          let bookPath = path.join(bookDirectory, bookFileName);
          await fs.promises.access(bookPath);
          await fs.promises.unlink(bookPath);
        } catch (error) {
          return res.status(500).json({ message: error.message });
        }
      }
  
      const deleted = await books.destroy({ where: { uuid: uuid } });
      if (deleted) {
        return res.status(200).json({ message: "Book deleted successfully" });
      } else {
        return res
          .status(500)
          .json({ message: "Errror deleting the book from the database" });
      }
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  });

  router.get("/details/:bookByName", (req, res) => {
    const filePath = path.join(__dirname, "../../books", req.params.bookByName);
    if (fs.existsSync(filePath)) {
      console.log("it is found");
      res.sendFile(filePath, (err) => {
        if (err) {
          res.status(500).send({
            message: "Error occured while sending the file",
          });
        }
      });
    } else {
      res.status(400).json({
        message: "File not found",
      });
    }
  });
 
  module.exports=router;