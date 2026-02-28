// const supabase = require('../../config/supabase');

// exports.createOrder = async (req, res) => {
//   try {
//     const { customer_id, vendor_id, items, total } = req.body;

//     const { data: order, error } = await supabase
//       .from('orders')
//       .insert([
//         {
//           customer_id,
//           vendor_id,
//           total_amount: total,
//         },
//       ])
//       .select()
//       .single();

//     if (error) return res.status(400).json(error);

//     const orderItems = items.map((item) => ({
//       order_id: order.id,
//       product_id: item.product_id,
//       quantity: item.quantity,
//       price: item.price,
//     }));

//     await supabase.from('order_items').insert(orderItems);

//     res.json({ success: true, order });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// exports.getCustomerOrders = async (req, res) => {
//   const { data, error } = await supabase
//     .from('orders')
//     .select('*')
//     .eq('customer_id', req.params.id);

//   if (error) return res.status(400).json(error);

//   res.json({ success: true, data });
// };

// exports.getVendorOrders = async (req, res) => {
//   const { data, error } = await supabase
//     .from('orders')
//     .select('*')
//     .eq('vendor_id', req.params.id);

//   if (error) return res.status(400).json(error);

//   res.json({ success: true, data });
// };

// exports.updateOrderStatus = async (req, res) => {
//   const { status } = req.body;

//   const { data, error } = await supabase
//     .from('orders')
//     .update({ status })
//     .eq('id', req.params.id)
//     .select();

//   if (error) return res.status(400).json(error);

//   res.json({ success: true, data });
// };

const supabase = require('../../config/supabase');

exports.createOrder = async (req, res) => {
  try {
    const { customer_id, vendor_id, items, total } = req.body;

    const { data: order, error } = await supabase
      .from('orders')
      .insert([
        {
          customer_id,
          vendor_id,
          total_amount: total,
          status: 'pending'
        },
      ])
      .select()
      .single();

    if (error) return res.status(400).json(error);

    const orderItems = items.map(item => ({
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price,
    }));

    await supabase.from('order_items').insert(orderItems);

    res.json({ success: true, order });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCustomerOrders = async (req, res) => {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        *,
        watches (*)
      )
    `)
    .eq('customer_id', req.params.id)
    .order('created_at', { ascending: false });

  if (error) return res.status(400).json(error);

  res.json({ success: true, data });
};

exports.getVendorOrders = async (req, res) => {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        *,
        watches (*)
      )
    `)
    .eq('vendor_id', req.params.id)
    .order('created_at', { ascending: false });

  if (error) return res.status(400).json(error);

  res.json({ success: true, data });
};

exports.updateOrderStatus = async (req, res) => {
  const { status } = req.body;

  const { data, error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', req.params.id)
    .select();

  if (error) return res.status(400).json(error);

  res.json({ success: true, data });
};
