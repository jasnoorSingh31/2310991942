const axios = require("axios");

let TOKEN = ""; // will set later

const setToken = (token) => {
  TOKEN = token;
};

const Log = async (stack, level, pkg, message) => {
  try {
    await axios.post(
      "http://20.207.122.201/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );
  } catch (err) {
    console.error("Log failed:", err.message);
  }
};

module.exports = { Log, setToken };