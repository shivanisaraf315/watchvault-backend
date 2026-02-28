// // 'use strict';

// // const AppError = require('../utils/AppError');

// // /**
// //  * Role-based access control middleware factory.
// //  * Must be used AFTER authMiddleware so req.user is already set.
// //  *
// //  * @param {...string} roles - Allowed roles (e.g., 'admin', 'user')
// //  * @returns {Function} Express middleware
// //  *
// //  * Usage: router.get('/admin', authMiddleware, requireRole('admin'), controller)
// //  */
// // const requireRole = (...roles) => (req, res, next) => {
// //   if (!req.user) {
// //     return next(new AppError('Authentication required.', 401));
// //   }

// //   if (!roles.includes(req.user.role)) {
// //     return next(
// //       new AppError(
// //         `Access denied. Required role(s): ${roles.join(', ')}.`,
// //         403
// //       )
// //     );
// //   }

// //   return next();
// // };

// // module.exports = requireRole;


// const supabase = require('../config/supabase');

// const checkVendor = async (req, res, next) => {
//   try {
//     const firebaseUid = req.user.uid;

//     const { data: user, error } = await supabase
//       .from('users')
//       .select('*')
//       .eq('id', firebaseUid)
//       .single();

//     if (error || !user) {
//       return res.status(403).json({ message: 'User not found' });
//     }

//     if (user.role !== 'vendor') {
//       return res.status(403).json({ message: 'Only vendors allowed' });
//     }

//     next();
//   } catch (err) {
//     return res.status(500).json({ message: 'Role check failed' });
//   }
// };

// module.exports = checkVendor;

// 'use strict';

// const supabase = require('../config/supabase');

// const roleMiddleware = (requiredRole) => {
//   return async (req, res, next) => {
//     try {
//       const firebaseUid = req.user.uid;  // from auth middleware

//       const { data: user, error } = await supabase
//         .from('users')
//         .select('*')
//         .eq('id', firebaseUid)
//         .single();

//       if (error || !user) {
//         return res.status(403).json({ message: 'User not found' });
//       }

//       if (user.role !== requiredRole) {
//         return res.status(403).json({ message: 'Access denied' });
//       }

//       next();
//     } catch (err) {
//       console.error(err);
//       return res.status(500).json({ message: 'Role check failed' });
//     }
//   };
// };

// module.exports = roleMiddleware;

'use strict';

const { supabaseAdmin } = require('../config/supabase');

const roleMiddleware = (requiredRole) => {
  return async (req, res, next) => {
    try {
      const firebaseUid = req.user.uid;

      const { data: user, error } = await supabaseAdmin
        .from('users')
        .select('*')
        .eq('id', firebaseUid)
        .single();

      if (error || !user) {
        return res.status(403).json({ message: 'User not found' });
      }

      if (user.role !== requiredRole) {
        return res.status(403).json({ message: 'Access denied' });
      }

      next();
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Role check failed' });
    }
  };
};

module.exports = roleMiddleware;