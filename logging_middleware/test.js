const { Log, setToken } = require("./logger");

setToken("YOUR_TOKEN");

Log("backend", "info", "route", "Logger working test");
