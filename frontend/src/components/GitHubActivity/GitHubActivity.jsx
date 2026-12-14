import React, { useEffect, useState } from "react";
import {
  Github,
  ExternalLink,
  GitFork,
  Star,
  Users,
  BookOpen,
} from "lucide-react";

import { profile } from "../../data/profile";
import "./GitHubActivity.css";

function GitHubActivity() {
  const [githubUser, setGithubUser] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Extract GitHub username from the profile URL
  const username = profile.github.split("/").filter(Boolean).pop();

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        const [userResponse, repoResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=4`,
          ),
        ]);

        if (!userResponse.ok || !repoResponse.ok) {
          throw new Error("Unable to fetch GitHub data");
        }

        const userData = await userResponse.json();
        const repoData = await repoResponse.json();

        setGithubUser(userData);
        setRepositories(repoData);
      } catch (error) {
        console.error("GitHub API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, [username]);

  return (
    <section className="section github-section reveal" id="github">
      <div className="section-title">
        <span className="eyebrow">OPEN SOURCE & DEVELOPMENT</span>
        <h2>GitHub Activity</h2>
        <p>
          Explore my coding projects, repositories, and development journey
          through GitHub.
        </p>
      </div>

      <div className="github-container">
        <div className="github-profile-card">
          {githubUser && (
            <img
              src={githubUser.avatar_url}
              alt={`${githubUser.login}'s GitHub avatar`}
              className="github-avatar"
            />
          )}

          <div className="github-profile-info">
            <h3>{githubUser?.name || username}</h3>
            <p>@{username}</p>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="button button-primary"
            >
              <Github size={16} />
              Visit GitHub Profile
              <ExternalLink size={14} />
            </a>
          </div>

          {loading ? (
            <p className="github-status">Loading GitHub information...</p>
          ) : githubUser ? (
            <div className="github-stats">
              <div className="github-stat">
                <BookOpen size={18} />
                <strong>{githubUser.public_repos}</strong>
                <span>Repositories</span>
              </div>

              <div className="github-stat">
                <Users size={18} />
                <strong>{githubUser.followers}</strong>
                <span>Followers</span>
              </div>

              <div className="github-stat">
                <Users size={18} />
                <strong>{githubUser.following}</strong>
                <span>Following</span>
              </div>
            </div>
          ) : (
            <p className="github-status">
              GitHub information is temporarily unavailable. Visit my profile to
              explore my repositories.
            </p>
          )}
        </div>

        <div className="github-repositories">
          <div className="github-repositories-heading">
            <h3>Recently Updated Repositories</h3>

            <a
              href={`${profile.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
            >
              View All <ExternalLink size={14} />
            </a>
          </div>

          {repositories.length > 0 ? (
            <div className="repository-grid">
              {repositories.map((repo) => (
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="repository-card"
                  key={repo.id}
                >
                  <div className="repository-title">
                    <Github size={17} />
                    <h4>{repo.name}</h4>
                    <ExternalLink size={13} />
                  </div>

                  <p>{repo.description || "No description provided."}</p>

                  <div className="repository-meta">
                    {repo.language && (
                      <span className="repo-language">{repo.language}</span>
                    )}

                    <span>
                      <Star size={13} />
                      {repo.stargazers_count}
                    </span>

                    <span>
                      <GitFork size={13} />
                      {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            !loading && (
              <p className="github-status">
                Repository information is currently unavailable. You can explore
                all repositories on my GitHub profile.
              </p>
            )
          )}
        </div>
      </div>
    </section>
  );
}

export default GitHubActivity;
