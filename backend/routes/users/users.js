const express = require("express");
const router = express.Router();
const fs = require("fs"); // Use promises version of fs
const bcrypt = require("bcrypt");
const path = require("path");
const multer = require("multer");
const users = require("../../sequelize/models/users.js");
const imageDirectory = path.join(__dirname, "../../images");
const bookDirectory = path.join(__dirname, "../../books");
const { Op, where } = require("sequelize");
const { error } = require("console");
const saltRounds = 10;
const { v4: uuidv4 } = require("uuid");
const sequelize = require("../../sequelize/database.js");
const { parser, Parser } = require('json2csv');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const isImage = /image\/jpeg|image\/jpg|image\/png/.test(file.mimetype);
    const isPdf = /application\/pdf/.test(file.mimetype);
    if (isImage) {
      cb(null, path.join(__dirname, "../../images"));
    } else if (isPdf) {
      cb(null, path.join(__dirname, "../../books"));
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
router.get("/", async (req, res) => {
  try {
    const allUsers = await users.findAll({
      order: [["updatedAt", "DESC"]],
      attributes: [
        "imageName",
        "fName",
        "lName",
        "username",
        "role",
        "mPhone",
        "status",
        "uuid",
        // "DOB",
      ],
    });
    console.log('usssssssssssssser', allUsers)
    res.status(200).json(allUsers);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error processing the request", error: error.message });
  }
});

router.post("/add-new-user", upload, async (req, res) => {
  const users1 = Object.assign({}, req.body);
  if (req.files && req.files["imageName"]) {
    users1.imageName = req.files["imageName"]
      ? req.files["imageName"][0].filename
      : "";
  } else {
    users1.imageName = "";
  }
  const transaction = await sequelize.transaction();
  try {
    const password = await bcrypt.hash(users1.password, saltRounds);
    users1.uuid = uuidv4();
    console.log(users1);
    await sequelize.sync();
    await users.create(
      {
        fName: users1.fName,
        lName: users1.lName,
        password: password,
        mPhone: users1.mPhone,
        email: "algburi@gmail.com",
        imageName: users1.imageName,
        uuid: users1.uuid,
        username: users1.username,
        role: users1.role,
        DOB: users1.DOB == "" ? null : users1.DOB,
        gender: users1.gender,
      },
      { transaction }
    );
    await transaction.commit();
    res.status(201).json({ message: "User has been added sucessfully" });
  } catch (error) {
    console.log('ffff', error)
    await transaction.rollback();
    res.status(500).json({ message: "Error processing the request", error: error.message });
  }
});

router.delete("/delete-user/:uuid", async (req, res) => {
  console.log("ueeeeeeeeeeeeeeeeee");
  const uuid = req.params.uuid;

  try {
    const deletedUser = await users.findOne({
      where: { uuid },
      attributes: ["imageName"],
    });

    if (deletedUser) {
      const nameOfImage = deletedUser.dataValues.imageName;

      if (nameOfImage) {
        let oldImagePath = path.join(imageDirectory, nameOfImage);
        console.log(oldImagePath);

        try {
          await fs.promises.access(oldImagePath);
          await fs.promises.unlink(oldImagePath);
        } catch (error) {
          // return res.status(500).json({
          //   message: "Error deleting the image",
          //   messsage: error.message,
          // });
          console.log(error.message);
        }
      }

      await users.destroy({
        where: { uuid },
      });

      return res.status(200).json({ message: "User deleted successfully" });
    } else {
      return res.status(400).json({ message: "User is not found" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});
router.get("/user-by-id/:uuid", async (req, res) => {
  const uuid = req.params.uuid;
  try {
    const getUser = await users.findOne({
      where: { uuid },
      attributes: [
        "fName",
        "lName",
        "username",
        "password",
        "mPhone",
        "role",
        "uuid",
        "imageName",
        "gender",
        "DOB",
      ],
    });
    if (getUser) {
      res.status(200).json(getUser);
    } else {
      res.status(400).json({ message: "The user is not found" });
    }
  } catch (error) {
    res
      .status(500)
      .send({ message: "Internal server error" }, { error: error.message });
  }
});
router.patch("/update-user/:uuid", upload, async (req, res) => {
  const uuid = req.params.uuid;
  const updatedData = Object.assign({}, req.body);
  console.log(updatedData);

  try {
    const imageName = req.files["imageName"]
      ? req.files["imageName"][0].filename
      : "";
    if (imageName) {
      updatedData.imageName = imageName;
    }

    const user = await users.findOne({
      where: { uuid: updatedData.uuid },
      attributes: ["imageName"],
    });
    const oldImageName = user.dataValues.imageName;

    if (oldImageName && imageName) {
      let oldImagePath = path.join(imageDirectory, oldImageName);
      try {
        await fs.promises.access(oldImagePath);
        await fs.promises.unlink(oldImagePath);
      } catch (error) {
        //   res.status(500).json({
        //     message: "Error deleting the image",
        //     messsage: error.message,
        //   });
        console.log(error.message);
      }
    }
    const findUser = await users.update(updatedData, {
      where: { uuid },
    });
    return res.status(200).send(findUser);
  } catch (error) {
    return res
      .status(500)
      .send({ message: "Internal server error", error: error.message });
  }
});

router.patch("/user-status", async (req, res) => {
  const { uuid } = req.body;
  console.log("wer are heere", uuid);
  try {
    const findOne = await users.findOne({
      where: [{ uuid }],
    });
    if (!findOne) {
      res.status(400).send({ message: "User is not found" });
    }
    let status = 0;
    findOne.dataValues.status == 1 ? (status = 0) : (status = 1);

    const update = await users.update(
      { status: status },
      { where: [{ uuid }] }
    );
    if (!update) {
      res
        .status(500)
        .send({ message: "Internal server error please try again" });
    }
    res.status(200).send({ message: "Status has been updated" });
  } catch (error) {
    console.log(error);
  }
});

router.get("/username/:uuid/:value", async (req, res, err) => {
  const { uuid, value } = req.params;

  console.log("useeeeeeree nameeeeeee");
  try {
    const findUser = await users.findOne({
      where: {
        [Op.and]: [{ username: value }, { uuid: { [Op.ne]: uuid } }],
      },
    });
    if (findUser) {
      res.status(200).send({ message: "The user is found" });
    } else {
      res.sendStatus(204);
    }
  } catch (error) {
    res
      .status(500)
      .send({ message: "Internal server error", error: error.message });
  }
});

router.get("/username/:value", async (req, res, err) => {
  const value = req.params.value;
  console.log("valueeeeeee", value);
  try {
    const user = await users.findOne({
      where: {
        username: value,
      },
    });

    if (user) {
      res.status(200).send(true);
    } else {
      res.send(false);
    }
  } catch (error) {
    res
      .status(500)
      .send({ message: "Internal server error", error: error.message });
  }
});

router.post("/username/bulk-upload", async (req, res, err) => {
  console.log("mybodyyyyyyyyyyyyyyyyyy", req.body);
  const receivedUsers = req.body;

  const transaction = await sequelize.transaction();
  try {
    for (let user of receivedUsers) {
      user.uuid = uuidv4();
      // user.password = user.password.bcrypt.hash(user.password, saltRounds);
      const password = await bcrypt.hash(user.password, saltRounds);
      user.password = password;
      await users.create(
        {
          fName: user.fName,
          lName: user.lName,
          uuid: user.uuid,
          password: user.password,
          mPhone: user.mPhone,
          gender: user.gender,
          role: user.role,
          username: user.username,
          email: "algburi89@gmail.com",
          DOB: user.DOB == "" ? null : user.DOB,
        },
        { transaction }
      );
    }

    await transaction.commit();
    res.status(201).send({ message: "Users have been added sucessfully!!" });
  } catch (error) {
    await transaction.rollback();
    console.log(error.message);
    res.send({ message: "Internal server error", error: error.message });
  }
});

router.get("/get-users-data", async (req, res, err) => {
  console.log("iaaaam here");
  const transaction = await sequelize.transaction();
  try {
    const user = await users.findAll(
      {
        attributes: ['fName', 'lName', 'email', 'gender', 'mPhone', 'role', 'username', 'DOB'],
      },
      { transaction }
    );
    await transaction.commit();
    const extractedUsers = user.map(user => user.get({ plain: true }))
    console.log("usseeree", extractedUsers);
    const fields = ['fName', 'lName', 'email', 'gender', 'mPhone', 'role', 'username', 'DOB'];
    const json2csv = new Parser({ fields })
    const csv = json2csv.parse(extractedUsers)
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=data.csv')



    res.status(200).send(csv);
  } catch (error) {
    await transaction.rollback();
    res
      .status(500)
      .send({ message: "Internal server error", error: error.message });
  }
});

module.exports = router;
