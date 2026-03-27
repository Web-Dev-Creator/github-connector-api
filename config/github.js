import dotenv from "dotenv";
dotenv.config();

import axios from "axios";

const getGithubApi = () => {
  return axios.create({
    baseURL: "https://api.github.com",
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
    },
  });
};
console.log("GITHUB_TOKEN in config:", process.env.GITHUB_TOKEN);
export default getGithubApi;