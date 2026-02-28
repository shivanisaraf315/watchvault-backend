'use strict';

const express = require('express');
const { addReview, getReviews } = require('./review.controller');

const router = express.Router();

router.post('/add', addReview);
router.get('/:productId', getReviews);

module.exports = router;