
const moduleService = require('../services/moduleService');

exports.getAllModules = async (req, res, next) => {
  try {
    const modules = await moduleService.getAllModules(req.query.courseId);

    res.status(200).json({
      success: true,
      count: modules.length,
      data: modules,
    });
  } catch (error) {
    next(error);
  }
};

exports.getModuleById = async (req, res, next) => {
  try {
    const module = await moduleService.getModuleById(req.params.id);

    res.status(200).json({
      success: true,
      data: module,
    });
  } catch (error) {
    next(error);
  }
};

exports.createModule = async (req, res, next) => {
  try {
    const module = await moduleService.createModule(req.body);

    res.status(201).json({
      success: true,
      message: 'Module created successfully.',
      data: module,
    });
  } catch (error) {
    next(error);
  }
};

exports.updateModule = async (req, res, next) => {
  try {
    const module = await moduleService.updateModule(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Module updated successfully.',
      data: module,
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteModule = async (req, res, next) => {
  try {
    await moduleService.deleteModule(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Module deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
