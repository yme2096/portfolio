require("dotenv").config()
const db = require("./config/db")
const express = require("express")
const cors = require("cors")
require("dotenv").config()

const app = express()

/* Middleware */

app.use(cors())

app.use(express.json())

/* Test Route */

app.get("/", (req, res) => {

  res.send("Backend Server Running 🚀")

})
/* Contact Route */

/* Contact Route */

app.post("/contact", (req, res) => {

  const { name, email, message } = req.body

  const sql =
    "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)"

  db.query(
    sql,
    [name, email, message],

    (err, result) => {

      if (err) {

        console.log(err)

        res.status(500).json({
          success: false,
          message: "Database Error"
        })

      } else {

        res.status(200).json({
          success: true,
          message: "Message Stored Successfully 🚀"
        })

      }

    }
  )

})

/* Server */

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`)

})