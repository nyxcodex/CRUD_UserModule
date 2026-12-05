const enquiryModel = require("../../models/enquiry.model.js");

let enquiryInsert = (req, res) => {
  let { name, email, phone, message } = req.body;

  let enquiry = new enquiryModel({
    name,
    email,
    phone,
    message
  });

  enquiry
    .save()
    .then(() => {
      res.send({
        status: 1,
        message: "Enquiry submitted successfully",
      });
    })
    .catch((err) => {
      const status = err.name === "ValidationError" || err.code === 11000 ? 400 : 500;
      const message = err.code === 11000
        ? "An enquiry with this email already exists"
        : err.name === "ValidationError"
          ? err.message
          : "Could not save enquiry";
      res.status(status).send({ status: 0, message });
    });
};

let enquiryList = async (req, res) => {
  try {
    const enquiries = await enquiryModel.find();
    res.send({ status: 1, enquiryList: enquiries });
  } catch (err) {
    res.status(500).send({ status: 0, message: "Could not load enquiries" });
  }
}

let enquiryUpdate = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    const enquiry = await enquiryModel.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, message },
      { new: true, runValidators: true }
    );

    if (!enquiry) {
      return res.status(404).send({ status: 0, message: "Enquiry not found" });
    }
    res.send({ status: 1, message: "Enquiry updated successfully", enquiry });
  } catch (err) {
    const status = ["ValidationError", "CastError"].includes(err.name) || err.code === 11000 ? 400 : 500;
    const message = err.code === 11000
      ? "An enquiry with this email already exists"
      : err.name === "ValidationError"
        ? err.message
        : err.name === "CastError"
          ? "Invalid enquiry ID"
          : "Could not update enquiry";
    res.status(status).send({ status: 0, message });
  }
};

let enquiryDelete = async (req, res) => {
  try {
    const enquiry = await enquiryModel.findByIdAndDelete(req.params.id);
    if (!enquiry) {
      return res.status(404).send({ status: 0, message: "Enquiry not found" });
    }
    res.send({ status: 1, message: "Enquiry deleted successfully" });
  } catch (err) {
    const invalidId = err.name === "CastError";
    res.status(invalidId ? 400 : 500).send({
      status: 0,
      message: invalidId ? "Invalid enquiry ID" : "Could not delete enquiry",
    });
  }
};

module.exports = { enquiryInsert, enquiryList, enquiryUpdate, enquiryDelete };
