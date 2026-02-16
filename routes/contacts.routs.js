import express from "express";

const route = express.Router();
import {
  getContacts,
  getContact,
  addContactPage,
  addContact,
  updateContactPAge,
  updateContact,
  deleteContact,
} from "../controller/contact.controller.js";
// ?home page
route.get("/", getContacts);
// ?single person data show page
route.get("/show-contact/:id", getContact);
// ?add data in person page
route.get("/add-contact", addContactPage);
// ?add data sever pe show kare
route.post("/add-contact", addContact);
// ?data update page
route.get("/update-contact/:id", updateContactPAge);
// ?update data server pe show kare and jaye
route.post("/update-contact/:id", updateContact);

// ?specific data delete kare
route.get("/delete-contact/:id", deleteContact);

export default route;
