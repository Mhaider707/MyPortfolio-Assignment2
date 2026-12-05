import express from "express";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

function requireBulkDeleteEnabled(req, res, next) {
  if (process.env.ALLOW_USER_BULK_DELETE !== "true") {
    return res.status(403).json({ error: "Bulk user deletion is disabled." });
  }

  return next();
}

router.param("userId", userCtrl.userByID);

router
  .route("/api/users")
  .get(authCtrl.requireSignin, userCtrl.list)
  .post(userCtrl.create)
  .delete(
    authCtrl.requireSignin,
    authCtrl.requireAdmin,
    requireBulkDeleteEnabled,
    userCtrl.removeAll
  );

router
  .route("/api/users/:userId")
  .get(authCtrl.requireSignin, userCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.requireAdmin, userCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.requireAdmin, userCtrl.remove);

export default router;