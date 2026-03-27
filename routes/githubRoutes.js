import express from"express";
const router = express.Router();
import controller from "../controllers/githubController.js";

router.get("/repos/:username", controller.getRepos);
router.get("/issues/:owner/:repo", controller.listIssues);
router.post("/issues/:owner/:repo", controller.createIssue);

export default router;