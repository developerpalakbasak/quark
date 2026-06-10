
import axios from "axios";
import jwt from "jsonwebtoken";
import catchAsync from "../utils/catchAsync.js";
import crypto from "crypto";
import AppError from "../utils/AppError.js";
import User from './../model/user.model.js';
import Sendtoken from "../helpers/Sendtoken.js";



// ========================
// Github OAuth
// ========================

export const authGithub = catchAsync((req, res, next) => {
  const redirectUrl =
    `https://github.com/login/oauth/authorize` +
    `?client_id=${process.env.GITHUB_CLIENT_ID}` +
    `&scope=repo read:user user:email`;

  res.redirect(redirectUrl);
});


export const authGithubCallback = catchAsync(async (req, res, next) => {
  const { code } = req.query;
  if (!code) return next(new AppError("Code not provided", 400));

  // Exchange code for token
  const tokenResponse = await axios.post(
    "https://github.com/login/oauth/access_token",
    {
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
    },
    { headers: { Accept: "application/json" } }
  );

  const { access_token, scope } = tokenResponse.data;
  if (!access_token) return next(new AppError("Failed to get access token", 400));

  // Get GitHub user
  const userResponse = await axios.get("https://api.github.com/user", {
    headers: { Authorization: `Bearer ${access_token}` },
  });
  const githubUser = userResponse.data;

  // Get email
  let email = githubUser.email;
  if (!email) {
    const emailResponse = await axios.get("https://api.github.com/user/emails", {
      headers: { Authorization: `Bearer ${access_token}` },
    });
    const primaryEmail = emailResponse.data.find((e) => e.primary && e.verified);
    email = primaryEmail?.email || `${githubUser.login}@github.com`;
  }

  // Create or update user
  let user = await User.findOne({ "github.id": githubUser.id.toString() });
  console.log("user", user)
  if (!user) {
    user = await User.create({
      github: {
        id: githubUser.id.toString(),
        username: githubUser.login,
        avatarUrl: githubUser.avatar_url,
        profileUrl: githubUser.html_url,
        accessToken: access_token,
        scope,
      },
      email,
    });
  } else {
    user.github.accessToken = access_token;
    user.github.scope = scope;
    user.github.username = githubUser.login;
    user.github.avatarUrl = githubUser.avatar_url;
    user.github.profileUrl = githubUser.html_url;
    await user.save();
  }

  // Sign JWT
  if (!process.env.JWT_SECRET) throw new AppError("JWT_SECRET not defined", 500);
  const appToken = jwt.sign({ userId: user._id, username: user.github.username, avatarUrl: user.github.avatarUrl }, process.env.JWT_SECRET, { expiresIn: "7d" });

  Sendtoken(res, 201, appToken)

});

export const profile = catchAsync(async (req, res) => {
  // get cookies from nextjs middleware.js
  const rawCookie = req.headers.cookie || "";

  // Split cookies into key=value pairs
  const cookies = rawCookie.split("; ").reduce((acc, cookieStr) => {
    const [key, value] = cookieStr.split("=");
    acc[key] = value;
    return acc;
  }, {});

  const accessToken = cookies.accessToken;
  console.log("AccessToken:", accessToken);
  if (!accessToken) {
    return res.status(401).json({ loggedIn: false });
  }
  const user = jwt.verify(accessToken, process.env.JWT_SECRET);
  res.json({ loggedIn: true, username: user.username });
})





export const getGithubRepos = catchAsync(async (req, res) => {
  const accessToken = process.env.GITHUB_AUTH_ACCESS_TOKEN;
  const cursor = req.query.cursor || null;
  const query = `
  query ($cursor: String) {
    viewer {
      repositories(
        first: 3
        after: $cursor
        ownerAffiliations: OWNER
        orderBy: { field: UPDATED_AT, direction: DESC }
      ) {
        nodes {
          name
          nameWithOwner
          isPrivate

          object(expression: "HEAD:package.json") {
            ... on Blob {
              text
            }
          }

          defaultBranchRef {
            target {
              ... on Commit {
                message
                committedDate
                author {
                  name
                }
              }
            }
          }
        }

        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  }
  `;

  const response = await axios.post(
    "https://api.github.com/graphql",
    {
      query,
      variables: { cursor },
    },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  const reposData = response.data.data.viewer.repositories;

  const formattedRepos = reposData.nodes.map((repo) => {

    // Parse package.json
    let framework = "Unknown";

    try {
      const pkg = JSON.parse(repo.object?.text || "{}");

      const deps = {
        ...pkg.dependencies,
        ...pkg.devDependencies,
      };

      if (deps?.next) framework = "Next.js";
      else if (deps?.vite) framework = "Vite";
      else if (deps?.express) framework = "Express.js";
      else if (deps?.react) framework = "React";
      else if (deps?.["@nestjs/core"]) framework = "NestJS";

    } catch {
      framework = "Not Node Project";
    }

    return {
      name: repo.name,
      full_name: repo.nameWithOwner,
      private: repo.isPrivate,
      framework,
      lastCommit: repo.defaultBranchRef
        ? {
          name: repo.defaultBranchRef.target.author?.name,
          date: repo.defaultBranchRef.target.committedDate,
          message: repo.defaultBranchRef.target.message,
        }
        : null,
    };
  });

  res.json({
    success: true,
    repos: formattedRepos,
    nextCursor: reposData.pageInfo.endCursor,
    hasNextPage: reposData.pageInfo.hasNextPage,
  });
});