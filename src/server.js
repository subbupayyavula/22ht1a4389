
const express = require("express");
const { Client } = require("pg");

const app = express();
app.use(express.json());
const client = new Client({
  user: "postgres",           
  host: "localhost",
  database: "urlshortener",   
  password: "postgres", 
  port: 5432,
});
client.connect()
  .then(() => console.log(" Connected to PostgreSQL"))
function generateShortCode() {
  return Math.random().toString(36).substring(2, 8);
}
app.post("/shorturls", (req, res) => {
  const { url } = req.body;
  if (!url) 
  {
    return res.status(400).json({ error: "URL is required" })
  }
  const shortcode = generateShortCode();
  const expiry = new Date();
  expiry.setDate(expiry.getDate() + 7); 
  const query = ` INSERT INTO shorturls (url, shortcode, expiry) VALUES ($1, $2, $3)`;
  const values = [url, shortcode, expiry];
  client.query(query, values)
    .then((result) => {
      res.json({
        shortlink:' http://localhost:${port}/${shortcode}',
        expiry: result.rows[0].expiry,
      });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ error: "Something went wrong" })
    });
});
app.get("/:shortcode", (req, res) => {
  const query = "SELECT * FROM shorturls WHERE shortcode = $1";
  const values = [req.params.shortcode];
  client .query(query, values)
    .then((result) => {
      if (result.rows.length === 0) {
        return res.send("Short URL not found");
      }
      const data = result.rows[0];
      if (new Date() > data.expiry) {
        return res.status(410).send("Short URL expired");
      }
      res.redirect(data.url);
    })
    .catch((err) => {
      console.error(err);
      res.status(500).send("Server error");
    });
});
app.listen(4000, () => {
  console.log("Server running on port 4000");
});
