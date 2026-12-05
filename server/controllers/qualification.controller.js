import QualificationModel from '../models/qualification.model.js'

function handleError(res, error) {
  console.error(error)

  if (error.name === 'CastError' || error.name === 'ValidationError') {
    return res.status(400).json({ message: 'Invalid qualification data or ID.' })
  }

  return res.status(500).json({ message: 'The qualification operation failed.' })
}

async function list(req, res) {
  try {
    const qualifications = await QualificationModel.find()
    return res.json(qualifications)
  } catch (error) {
    return handleError(res, error)
  }
}

async function read(req, res) {
  try {
    const qualification = await QualificationModel.findById(req.params.id)

    if (!qualification) {
      return res.status(404).json({ message: 'Qualification not found.' })
    }

    return res.json(qualification)
  } catch (error) {
    return handleError(res, error)
  }
}

async function create(req, res) {
  try {
    const { title, firstname, lastname, email, completion, description } = req.body
    const qualification = await QualificationModel.create({
      title,
      firstname,
      lastname,
      email,
      completion,
      description,
    })

    return res.status(201).json(qualification)
  } catch (error) {
    return handleError(res, error)
  }
}

async function update(req, res) {
  try {
    const { title, firstname, lastname, email, completion, description } = req.body
    const qualification = await QualificationModel.findByIdAndUpdate(
      req.params.id,
      { title, firstname, lastname, email, completion, description },
      { new: true, runValidators: true }
    )

    if (!qualification) {
      return res.status(404).json({ message: 'Qualification not found.' })
    }

    return res.json(qualification)
  } catch (error) {
    return handleError(res, error)
  }
}

async function remove(req, res) {
  try {
    const qualification = await QualificationModel.findByIdAndDelete(req.params.id)

    if (!qualification) {
      return res.status(404).json({ message: 'Qualification not found.' })
    }

    return res.json({ message: 'Qualification deleted.' })
  } catch (error) {
    return handleError(res, error)
  }
}

async function removeAll(req, res) {
  try {
    const result = await QualificationModel.deleteMany({})
    return res.json({ deletedCount: result.deletedCount })
  } catch (error) {
    return handleError(res, error)
  }
}

export default { list, read, create, update, remove, removeAll }