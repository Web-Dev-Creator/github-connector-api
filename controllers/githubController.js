import githubService from "../services/githubService.js";

// GET repos
const getRepos = async (req, res) => {
  try {
    const { username } = req.params;
    const data = await githubService.getRepos(username);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET issues
const listIssues = async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const data = await githubService.listIssues(owner, repo);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST create issue
const createIssue = async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const data = await githubService.createIssue(owner, repo, req.body);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export default {
    getRepos,
    listIssues,
  createIssue
};