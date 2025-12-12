const express = require('express');
const router = express.Router();
const {
    getArticles,
    getArticle,
    createArticle,
    updateArticle,
    deleteArticle,
    getMyArticles
} = require('../controllers/articleController');
const { protect } = require('../middleware/auth');
const { authorize, checkArticleOwnership } = require('../middleware/authorize');

// Public routes (no authentication required)
router.get('/', getArticles);

// ⚠️ IMPORTANT: Define specific routes BEFORE parameterized routes
// Route for "my-articles" must come BEFORE "/:id"
router.get('/my-articles', protect, authorize('member', 'admin'), getMyArticles);

// Parameterized routes (must come AFTER specific routes)
router.get('/:id', getArticle);

// Protected routes (authentication required)
router.use(protect); // All routes below this will use protect middleware

// Create article
router.post('/', authorize('member', 'admin'), createArticle);

// Routes with ownership check (member can only manage their own articles)
router.put('/:id', authorize('member', 'admin'), checkArticleOwnership, updateArticle);
router.delete('/:id', authorize('member', 'admin'), checkArticleOwnership, deleteArticle);

// Admin only routes (example: admin can manage all articles without ownership check)
router.put('/admin/:id', authorize('admin'), updateArticle);
router.delete('/admin/:id', authorize('admin'), deleteArticle);

module.exports = router;