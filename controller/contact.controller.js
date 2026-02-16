import contact from "../models/contact.models.js";
import Contact from "../models/contact.models.js";
import mongoose from "mongoose";
export const getContacts = async (req, res) => {
  try {
    const { page = 1, limit = 3 } = req.query;
    const option = {
      page: parseInt(page),
      limit: parseInt(limit),
    };
    // const contacts = await Contact.find();
    const result = await Contact.paginate({}, option);
    // res.send(result);
    // return res.render("home", { contacts }); // real use
    return res.render("home", {
      totalDocs: result.totalDocs,
      limit: result.limit,
      totalPages: result.totalPages,
      currentPage: result.page,
      counter: result.pagingCounter,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      contacts: result.docs,
    });
  } catch (error) {
    return res.render("500", { message: error.message || error });
  }
};

// export const getContact = async (req, res) => {
//   if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
//     res.render("404", { message: "Invalid ID" });
//   }

//   try {
//     const contacts = await Contact.findById(req.params.id);
//     if (!contacts) return res.render("404", { message: "Contact Not Found." });
//     res.render("show-contact", { contacts });
//   } catch (error) {
//     res.render("500", { message: error });
//   }
// };
export const getContact = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.render("404", { message: "Invalid ID" });
  }

  try {
    const contacts = await Contact.findById(req.params.id);

    if (!contacts) return res.render("404", { message: "Contact Not Found." });

    return res.render("show-contact", { contacts });
  } catch (error) {
    return res.render("500", { message: error.message || error });
  }
};

export const addContactPage = (req, res) => {
  res.render("add-contact");
};

export const addContact = async (req, res) => {
  // const contact = await Contact.insertOne({
  //   first_name: req.body.first_name,
  //   last_name: req.body.last_name,
  //   email: req.body.email,
  //   phone: req.body.phone,
  //   address: req.body.address,
  // });

  try {
    await Contact.create(req.body);
    return res.redirect("/");
  } catch (error) {
    return res.render("500", { message: error.message || error });
  }
};

export const updateContactPAge = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.render("404", { message: "Invalid ID" });
  }
  try {
    const contacts = await Contact.findById(req.params.id);
    if (!contacts) return res.render("404", { message: "Contact Not Found." });
    return res.render("update-contact", { contacts });
  } catch (error) {
    return res.render("500", { message: error.message || error });
  }
};

export const updateContact = async (req, res) => {
  const paramID = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!paramID) {
    res.render("404", { message: "Invalid ID" });
  }
  try {
    const contacts = await Contact.findByIdAndUpdate(req.params.id, req.body);
    if (!contacts) return res.render("404", { message: "Contact Not Found." });
    // res.send(req.body);
    return res.redirect("/");
  } catch (error) {
    return res.render("500", { message: error.message || error });
  }
};

export const deleteContact = async (req, res) => {
  const paramID = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!paramID) {
    res.render("404", { message: "Invalid ID" });
  }
  try {
    const contacts = await Contact.findByIdAndDelete(req.params.id);
    if (!contacts) return res.render("404", { message: "Contact Not Found." });
    return res.redirect("/");
  } catch (error) {
    return res.render("500", { message: error.message || error });
  }
};
