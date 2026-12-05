import Project from '../models/project.model.js'

function handleError(res, error) {
  if (error.name === 'CastError' || error.name === 'ValidationError') {
    return res.status(400).json({ message: 'Invalid project data or ID.' })
  }

  return res.status(500).json({ message: 'The project operation failed.' })
}

async function list(req, res) {
  try {
    const projects = await Project.find()
    return res.json(projects)
  } catch (error) {
    return handleError(res, error)
  }
}

async function read(req, res) {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' })
    }

    return res.json(project)
  } catch (error) {
    return handleError(res, error)
  }
}

async function create(req, res) {
  try {
    const { title, firstname, lastname, email, completion, description } = req.body
    const project = await Project.create({
      title,
      firstname,
      lastname,
      email,
      completion,
      description,
    })

    return res.status(201).json(project)
  } catch (error) {
    return handleError(res, error)
  }
}

async function update(req, res) {
  try {
    const { title, firstname, lastname, email, completion, description } = req.body
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { title, firstname, lastname, email, completion, description },
      { new: true, runValidators: true }
    )

    if (!project) {
      return res.status(404).json({ message: 'Project not found.' })
    }

    return res.json(project)
  } catch (error) {
    return handleError(res, error)
  }
}

async function remove(req, res) {
  try {
    const project = await Project.findByIdAndDelete(req.params.id)
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' })
    }

    return res.json({ message: 'Project deleted.' })
  } catch (error) {
    return handleError(res, error)
  }
}

async function removeAll(req, res) {
  try {
    const result = await Project.deleteMany({})
    return res.json({ deletedCount: result.deletedCount })
  } catch (error) {
    return handleError(res, error)
  }
}

export default { list, read, create, update, remove, removeAll }