// 'use strict';

// const { supabaseAdmin } = require('../../config/supabase');
// const AppError = require('../../utils/AppError');

// const getWishlist = async (userId) => {
//   const { data, error } = await supabaseAdmin
//     .from('wishlist_items')
//     .select(`
//       id,
//       watch_id,
//       created_at,
//       watches (
//         id,
//         name,
//         brand,
//         price,
//         image_url
//       )
//     `)
//     .eq('user_id', userId)
//     .order('created_at', { ascending: false });

//   if (error) throw new AppError(error.message, 500);

//   return data;
// };

// const toggleWishlist = async (userId, watchId) => {
//   const { data: existing } = await supabaseAdmin
//     .from('wishlist_items')
//     .select('id')
//     .eq('user_id', userId)
//     .eq('watch_id', watchId)
//     .maybeSingle();

//   if (existing) {
//     await supabaseAdmin
//       .from('wishlist_items')
//       .delete()
//       .eq('id', existing.id);

//     return { action: 'removed' };
//   }

//   const { data: watch } = await supabaseAdmin
//     .from('watches')
//     .select('id')
//     .eq('id', watchId)
//     .single();

//   if (!watch) throw new AppError('Watch not found.', 404);

//   await supabaseAdmin
//     .from('wishlist_items')
//     .insert({ user_id: userId, watch_id: watchId });

//   return { action: 'added' };
// };

// const removeFromWishlist = async (userId, watchId) => {
//   const { error } = await supabaseAdmin
//     .from('wishlist_items')
//     .delete()
//     .eq('user_id', userId)
//     .eq('watch_id', watchId);

//   if (error) throw new AppError(error.message, 500);

//   return true;
// };

// module.exports = { getWishlist, toggleWishlist, removeFromWishlist };

'use strict';

const { supabaseAdmin } = require('../../config/supabase');
const AppError = require('../../utils/AppError');

// Get Wishlist
const getWishlist = async (userId) => {
  const { data, error } = await supabaseAdmin
    .from('wishlist_items')
    .select(`
      id,
      watch_id,
      watches (
        id,
        name,
        brand,
        price,
        image_url
      )
    `)
    .eq('user_id', userId);

  if (error) {
    console.error(error);
    throw new AppError(error.message, 500);
  }

  return data;
};

// Toggle
const toggleWishlist = async (userId, watchId) => {
  const { data: existing } = await supabaseAdmin
    .from('wishlist_items')
    .select('id')
    .eq('user_id', userId)
    .eq('watch_id', watchId)
    .maybeSingle();

  if (existing) {
    await supabaseAdmin
      .from('wishlist_items')
      .delete()
      .eq('id', existing.id);

    return { action: 'removed' };
  }

  const { error } = await supabaseAdmin
    .from('wishlist_items')
    .insert({ user_id: userId, watch_id: watchId });

  if (error) {
    console.error(error);
    throw new AppError(error.message, 500);
  }

  return { action: 'added' };
};

module.exports = { getWishlist, toggleWishlist };