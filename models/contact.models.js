// const mongoose = require("mongoose");
import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";
const contactSchema = mongoose.Schema({
  first_name: {
    type: String,
  },
  last_name: {
    type: String,
  },
  email: {
    type: String,
  },
  phone: {
    type: String,
  },
  address: {
    type: String,
  },
});

contactSchema.plugin(mongoosePaginate);

// ?is schema ko kis collection me dale uske liye algse model hota hai mongoose ka model
const contact = mongoose.model("Contact", contactSchema);
// ?schema ka name kya hota first parameter (Contact)
// ?contact Schema me Schema kya laga na hai second perimeter

// module.exports = contact;
export default contact;
