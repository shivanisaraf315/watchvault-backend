// 'use strict';

// const admin = require('firebase-admin');
// const AppError = require('../utils/AppError');

// if (!admin.apps.length) {
//   admin.initializeApp({
//     credential: admin.credential.cert({
//       projectId: process.env.FIREBASE_PROJECT_ID,
//       clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
//       privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
//     }),
//   });
// }

// const authMiddleware = async (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;

//     if (!authHeader || !authHeader.startsWith('Bearer ')) {
//       return next(new AppError('Authorization token is required.', 401));
//     }

//     const token = authHeader.split(' ')[1];

//     const decodedToken = await admin.auth().verifyIdToken(token);

//     req.user = {
//       id: decodedToken.uid,
//       email: decodedToken.email,
//       role: 'user',
//     };

//     next();
//   } catch (error) {
//     console.error('Token verification error:', error);
//     return next(new AppError('Invalid or expired token.', 401));
//   }
// };

// module.exports = authMiddleware;

'use strict';

const admin = require('firebase-admin');
const AppError = require('../utils/AppError');

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    }),
  });
}

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError('Authorization token is required.', 401));
    }

    const token = authHeader.split(' ')[1];

    const decodedToken = await admin.auth().verifyIdToken(token);

    // ✅ ONLY attach Firebase info
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
    };

    next();
  } catch (error) {
    console.error('Token verification error:', error);
    return next(new AppError('Invalid or expired token.', 401));
  }
};

module.exports = authMiddleware;