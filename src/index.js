const express = require("express");
const proxy = require("express-http-proxy");
const morgan = require("morgan");
const dotenv = require("dotenv");
dotenv.config();


//Creating the application instance.
const app = express();

//Creating the logs isntance.
morgan.token("time", () => new Date().toISOString());
app.use(morgan(":time | :method :url | :status | :response-time ms"));


//Now, routing the requests to the desired services. 
// CSR
app.use("/csr", proxy(process.env.CSR_SERVICE));
// AMS
app.use("/ams", proxy(process.env.AMS_SERVICE));
// DL
app.use("/dl", proxy(process.env.DL_SERVICE));
// DMS
app.use("/dms", proxy(process.env.DMS_SERVICE));
// HRMS
app.use("/hrms", proxy(process.env.HRMS_SERVICE));
// Finance
app.use("/finance", proxy(process.env.FINANCE_SERVICE));
// Inventory
app.use("/inventory", proxy(process.env.INVENTORY_SERVICE));
// CRM
app.use("/crm", proxy(process.env.CRM_SERVICE));


//Fetch the ENV variables from ENV file to run the application.
const PORT = process.env.PORT
const HOME_DOMAIN = process.env.HOME_DOMAIN

//Listing to the application on the specific port.
app.listen(PORT, () => {
    console.log(`Sevak Digital Tech API Gateway is running at the port: ${PORT}`);
    console.log(`Domain: ${HOME_DOMAIN}`);
})