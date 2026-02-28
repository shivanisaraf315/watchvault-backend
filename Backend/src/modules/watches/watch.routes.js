// // // // 'use strict';

// // // // const { Router } = require('express');
// // // // const watchController = require('./watch.controller');
// // // // const authMiddleware = require('../../middleware/auth.middleware');
// // // // const requireRole = require('../../middleware/role.middleware');
// // // // const validate = require('../../middleware/validate.middleware');
// // // // const { generalLimiter, uploadLimiter } = require('../../middleware/rateLimiter.middleware');
// // // // const { uploadMultiple } = require('../../middleware/upload.middleware');
// // // // const { createWatchSchema, updateWatchSchema, watchQuerySchema, searchQuerySchema } = require('./watch.validator');
// // // // const { USER_ROLES } = require('../../utils/constants');

// // // // const router = Router();

// // // // router.use(generalLimiter);

// // // // // Public routes
// // // // router.get('/', validate(watchQuerySchema, 'query'), watchController.getAllWatches);
// // // // router.get('/featured', watchController.getFeaturedWatches);
// // // // router.get('/search', validate(searchQuerySchema, 'query'), watchController.searchWatches);
// // // // router.get('/:id', watchController.getWatchById);

// // // // // Admin-only routes
// // // // router.post('/', authMiddleware, requireRole(USER_ROLES.ADMIN), validate(createWatchSchema), watchController.createWatch);
// // // // router.put('/:id', authMiddleware, requireRole(USER_ROLES.ADMIN), validate(updateWatchSchema), watchController.updateWatch);
// // // // router.delete('/:id', authMiddleware, requireRole(USER_ROLES.ADMIN), watchController.deleteWatch);
// // // // router.post(
// // // //   '/:id/images',
// // // //   authMiddleware,
// // // //   requireRole(USER_ROLES.ADMIN),
// // // //   uploadLimiter,
// // // //   uploadMultiple('images', 5),
// // // //   watchController.uploadWatchImages
// // // // );

// // // // module.exports = router;
// // // // const express = require("express");
// // // // const router = express.Router();
// // // // const upload = require("../../middleware/upload.middleware");
// // // // const authMiddleware = require("../../middleware/auth.middleware");
// // // // const watchController = require("./watch.controller");

// // // // router.post(
// // // //   "/",
// // // //   authMiddleware,
// // // //   upload.single("image"),
// // // //   watchController.createWatch
// // // // );

// // // // router.get("/", watchController.getAllWatches);

// // // // module.exports = router;

// // // const express = require("express");
// // // const router = express.Router();

// // // const watchController = require("./watch.controller");
// // // const auth = require("../../middleware/auth.middleware");
// // // const role = require("../../middleware/role.middleware");
// // // const upload = require("../../middleware/upload.middleware");
// // // const validate = require("../../middleware/validate.middleware");
// // // const {
// // //   createWatchSchema,
// // //   updateWatchSchema,
// // // } = require("./watch.validator");

// // // router.post(
// // //   "/",
// // //   auth,
// // //   role("vendor"),
// // //   upload.single("image"),
// // //   validate(createWatchSchema),
// // //   watchController.createWatch
// // // );

// // // router.get(
// // //   "/vendor",
// // //   auth,
// // //   role("vendor"),
// // //   watchController.getVendorWatches
// // // );

// // // router.put(
// // //   "/:id",
// // //   auth,
// // //   role("vendor"),
// // //   upload.single("image"),
// // //   validate(updateWatchSchema),
// // //   watchController.updateWatch
// // // );

// // // router.delete(
// // //   "/:id",
// // //   auth,
// // //   role("vendor"),
// // //   watchController.deleteWatch
// // // );

// // // module.exports = router;

// // 'use strict';

// // const express = require("express");
// // const router = express.Router();

// // const watchController = require("./watch.controller");
// // const auth = require("../../middleware/auth.middleware");
// // const role = require("../../middleware/role.middleware");
// // const upload = require("../../middleware/upload.middleware");
// // const validate = require("../../middleware/validate.middleware");
// // const {
// //   createWatchSchema,
// //   updateWatchSchema,
// // } = require("./watch.validator");

// // /*
// // ========================================
// // PUBLIC ROUTES
// // ========================================
// // */

// // // Get all watches (VERY IMPORTANT – fixes your 404)
// // router.get("/", watchController.getAllWatches);

// // // Get single watch by ID
// // router.get("/:id", watchController.getWatchById);


// // /*
// // ========================================
// // VENDOR ROUTES
// // ========================================
// // */

// // // Create watch (Vendor only)
// // router.post(
// //   "/",
// //   auth,
// //   role("vendor"),
// //   upload.single("image"),
// //   validate(createWatchSchema),
// //   watchController.createWatch
// // );

// // // Get logged-in vendor's watches
// // router.get(
// //   "/vendor",
// //   auth,
// //   role("vendor"),
// //   watchController.getVendorWatches
// // );

// // // Update watch (Vendor only)
// // router.put(
// //   "/:id",
// //   auth,
// //   role("vendor"),
// //   upload.single("image"),
// //   validate(updateWatchSchema),
// //   watchController.updateWatch
// // );

// // // Delete watch (Vendor only)
// // router.delete(
// //   "/:id",
// //   auth,
// //   role("vendor"),
// //   watchController.deleteWatch
// // );

// // module.exports = router;

// 'use strict';

// const express = require("express");
// const router = express.Router();

// const watchController = require("./watch.controller");
// const auth = require("../../middleware/auth.middleware");
// const upload = require("../../middleware/upload.middleware");
// const validate = require("../../middleware/validate.middleware");
// const {
//   createWatchSchema,
//   updateWatchSchema,
// } = require("./watch.validator");

// /*
// ========================================
// PUBLIC ROUTES
// ========================================
// */

// // Get all watches
// router.get("/", watchController.getAllWatches);

// // Get single watch
// router.get("/:id", watchController.getWatchById);

// /*
// ========================================
// VENDOR ROUTES (AUTH ONLY – NO ROLE CHECK)
// ========================================
// */

// // Create watch
// router.post(
//   "/",
//   auth,
//   upload.single("image"),
//   watchController.createWatch
// );

// // Get vendor watches
// router.get(
//   "/vendor",
//   auth,
//   watchController.getVendorWatches
// );

// // Update watch
// router.put(
//   "/:id",
//   auth,
//   upload.single("image"),
//   validate(updateWatchSchema),
//   watchController.updateWatch
// );

// // Delete watch
// router.delete(
//   "/:id",
//   auth,
//   watchController.deleteWatch
// );

// module.exports = router;

'use strict';

const express = require("express");
const router = express.Router();

const watchController = require("./watch.controller");
const auth = require("../../middleware/auth.middleware");
const role = require("../../middleware/role.middleware");
const upload = require("../../middleware/upload.middleware");

/* PUBLIC */
router.get("/", watchController.getAllWatches);
router.get("/vendor", auth, role("vendor"), watchController.getVendorWatches);
router.get("/:id", watchController.getWatchById);

/* VENDOR */
router.post(
  "/",
  auth,
  role("vendor"),
  upload.single("image"),
  watchController.createWatch
);

router.put(
  "/:id",
  auth,
  role("vendor"),
  upload.single("image"),
  watchController.updateWatch
);

router.delete(
  "/:id",
  auth,
  role("vendor"),
  watchController.deleteWatch
);

module.exports = router;