import Contact from '../models/contact.model.js'

function handleError(res, error) {
  if (error.name === 'CastError' || error.name === 'ValidationError') {
    return res.status(400).json({ message: 'Invalid contact data or ID.' })
  }

  return res.status(500).json({ message: 'The contact operation failed.' })
}

function getContactFields(body) {
  const { firstname, lastname, contactNumber, email, message } = body
  return { firstname, lastname, contactNumber, email, message }
}

async function list(req, res) {
  try {
    const contacts = await Contact.find()
    return res.json(contacts)
  } catch (error) {
    return handleError(res, error)
  }
}

async function read(req, res) {
  try {
    const contact = await Contact.findById(req.params.id)

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found.' })
    }

    return res.json(contact)
  } catch (error) {
    return handleError(res, error)
  }
}

async function create(req, res) {
  try {
    const contact = await Contact.create(getContactFields(req.body))
    return res.status(201).json(contact)
  } catch (error) {
    return handleError(res, error)
  }
}

async function update(req, res) {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      getContactFields(req.body),
      { new: true, runValidators: true }
    )

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found.' })
    }

    return res.json(contact)
  } catch (error) {
    return handleError(res, error)
  }
}

async function remove(req, res) {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id)

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found.' })
    }

    return res.json({ message: 'Contact deleted.' })
  } catch (error) {
    return handleError(res, error)
  }
}

async function removeAll(req, res) {
  try {
    const result = await Contact.deleteMany({})
    return res.json({ deletedCount: result.deletedCount })
  } catch (error) {
    return handleError(res, error)
  }
}

export default { list, read, create, update, remove, removeAll }