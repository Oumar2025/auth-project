const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized to access this route'
            });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `User role ${req.user.role} is not authorized to access this route`
            });
        }

        next();
    };
};

// Middleware to check article ownership
const checkArticleOwnership = async (req, res, next) => {
    try {
        const Article = require('../models/Article');
        const article = await Article.findById(req.params.id);

        if (!article) {
            return res.status(404).json({
                success: false,
                message: 'Article not found'
            });
        }

        // Admin can access all articles
        if (req.user.role === 'admin') {
            req.article = article;
            return next();
        }

        // Check if the logged-in user is the author
        if (article.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to modify this article'
            });
        }

        req.article = article;
        next();
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

module.exports = { authorize, checkArticleOwnership };