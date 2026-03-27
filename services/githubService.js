import getGithubApi from "../config/github.js";

const getRepos = async (username) => {
  const githubApi = getGithubApi();
  const res = await githubApi.get(`/users/${username}/repos`);
  return res.data;
};

const listIssues = async (owner, repo) => {
   const githubApi = getGithubApi();
  const res = await githubApi.get(`/repos/${owner}/${repo}/issues`);
  return res.data;
};

const createIssue = async (owner, repo, data) => {
   const githubApi = getGithubApi();
  const res = await githubApi.post(`/repos/${owner}/${repo}/issues`, data);
  return res.data;
};

export default {
  getRepos,
  listIssues,
  createIssue
};