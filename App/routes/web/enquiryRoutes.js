let express = require('express');
let enquiryRouter = express.Router();

enquiryRouter.post('/insert', enquiryInsert);

module.exports = enquiryRouter;