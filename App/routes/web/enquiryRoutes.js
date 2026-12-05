let express = require('express');
let enquiryRouter = express.Router();
const { enquiryInsert, enquiryList, enquiryUpdate, enquiryDelete } = require("../../controllers/web/enquiryController");

enquiryRouter.post('/insert', enquiryInsert);
enquiryRouter.get("/view", enquiryList);
enquiryRouter.put("/update/:id", enquiryUpdate);
enquiryRouter.delete("/delete/:id", enquiryDelete);
module.exports = enquiryRouter;
