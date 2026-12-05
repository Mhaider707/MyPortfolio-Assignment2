import mongoose from 'mongoose'

const ContactSchema = new mongoose.Schema({
  firstname: String,
  lastname: String,
  contactNumber: String,
  email: String,
  message: String,
})

export default mongoose.model('Contact', ContactSchema, 'contacts')