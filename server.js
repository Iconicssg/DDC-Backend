const express = require("express");
const multer = require("multer");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* FILE UPLOAD SETUP */

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage: storage });

/* EMAIL SETUP */

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "yourgmail@gmail.com",
    pass: "qaxk cgxq haqh asli"
  }
});

/* API ROUTE */

app.post("/apply", upload.single("resume"), async (req, res) => {

  try {

    const data = req.body;

    await transporter.sendMail({
      from: "yourgmail@gmail.com",
      to: "yourgmail@gmail.com",
      subject: "New Job Application",
      text: `
Name: ${data.fullName}
Email: ${data.email}
Phone: ${data.phone}
City: ${data.city}
Experience: ${data.experience}
Position: ${data.position}

Message:
${data.message}
`,
      attachments: [
        {
          filename: req.file.originalname,
          path: req.file.path
        }
      ]
    });

    res.json({ message: "Application Submitted Successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).send("Error sending application");
  }

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});