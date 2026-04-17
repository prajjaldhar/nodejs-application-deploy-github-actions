import express from "express";
const app = express();
const PORT = process.env.PORT ?? 8080;
app.get("/", (req, res) => {
  return res.json({
    msg: "Hello from the server",
    status: "ok",
  });
});
app.listen(PORT, () => {
  console.log(`Server is up & running on PORT ${PORT}`);
});
