const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { ensureAuth } = require('../middleware/auth');

router.get('/', ensureAuth, productController.list);
router.get('/new', ensureAuth, productController.getForm);
router.post('/', ensureAuth, productController.create);
router.get('/:id/edit', ensureAuth, productController.editForm);
router.post('/:id', ensureAuth, productController.update);
router.delete('/:id', ensureAuth, productController.delete);

module.exports = router;
