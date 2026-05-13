import * as dotenv from "dotenv";
dotenv.config({ path: `.env.${process.env.NODE_ENV ?? "development"}`, override: true });
import app from "./app";

const PORT = 8000;

app.listen(PORT, () => {
  console.log("production", process.env.NODE_ENV === "production");
  console.log(`Server running on ${PORT}`);
});
