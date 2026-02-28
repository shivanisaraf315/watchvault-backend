const supabase = require('../../config/supabase');

exports.addReview = async (req, res) => {
  try {
    const { product_id, customer_id, rating, comment } = req.body;

    const { data, error } = await supabase
      .from('reviews')
      .insert([
        {
          product_id,
          customer_id,
          rating,
          comment,
        },
      ]);

    if (error) return res.status(400).json(error);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getReviews = async (req, res) => {
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('product_id', req.params.productId);

  if (error) return res.status(400).json(error);

  res.json({ success: true, data });
};