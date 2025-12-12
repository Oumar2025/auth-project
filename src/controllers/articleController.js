const Article = require('../models/Article');

// @desc    Get all articles
// @route   GET /api/articles
const getArticles = async (req, res) => {
    try {
        const articles = await Article.find({ isPublished: true })
            .populate('author', 'username email')
            .sort('-createdAt');

        res.json({
            success: true,
            count: articles.length,
            data: articles
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

// @desc    Get single article
// @route   GET /api/articles/:id
const getArticle = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id)
            .populate('author', 'username email');

        if (!article || !article.isPublished) {
            return res.status(404).json({
                success: false,
                message: 'Article not found'
            });
        }

        res.json({
            success: true,
            data: article
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

// @desc    Create article
// @route   POST /api/articles
const createArticle = async (req, res) => {
    try {
        req.body.author = req.user._id;
        const article = await Article.create(req.body);

        res.status(201).json({
            success: true,
            data: article
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

// @desc    Update article
// @route   PUT /api/articles/:id
const updateArticle = async (req, res) => {
    try {
        const article = await Article.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article not found'
            });
        }

        res.json({
            success: true,
            data: article
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

// @desc    Delete article
// @route   DELETE /api/articles/:id
const deleteArticle = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article not found'
            });
        }

        await article.deleteOne();

        res.json({
            success: true,
            message: 'Article deleted successfully'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

// @desc    Get my articles (for logged in users)
// @route   GET /api/articles/my-articles
const getMyArticles = async (req, res) => {
    try {
        console.log('Getting articles for user:', req.user._id);

        const articles = await Article.find({ author: req.user._id })
            .sort('-createdAt');

        console.log(`Found ${articles.length} articles for user ${req.user._id}`);

        res.json({
            success: true,
            count: articles.length,
            data: articles
        });
    } catch (error) {
        console.error('Error in getMyArticles:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

module.exports = {
    getArticles,
    getArticle,
    createArticle,
    updateArticle,
    deleteArticle,
    getMyArticles
};