import { useState, useEffect } from 'react'
import { Github, Star, ExternalLink, Code } from 'lucide-react'
import { GITHUB_CONFIG, GITHUB_FALLBACK_DATA } from '../data/github'
import ScrollReveal from './ScrollReveal'

export default function GithubActivity() {
  const [data, setData] = useState(GITHUB_FALLBACK_DATA)

  useEffect(() => {
    let isCancelled = false

    async function fetchGitHubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_CONFIG.username}`),
          fetch(`https://api.github.com/users/${GITHUB_CONFIG.username}/repos?per_page=10&sort=updated`),
        ])

        if (!userRes.ok || !reposRes.ok) return

        const userData = await userRes.json()
        const reposData = await reposRes.json()

        if (!isCancelled) {
          const mappedRepos = reposData
            .filter((r) => !r.fork)
            .slice(0, 6)
            .map((r) => ({
              name: r.name,
              description: r.description || 'Public repository.',
              language: r.language || 'Code',
              stars: r.stargazers_count,
              forks: r.forks_count,
              url: r.html_url,
              topics: r.topics || [],
            }))

          setData((prev) => ({
            ...prev,
            publicRepos: userData.public_repos || prev.publicRepos,
            popularRepos: mappedRepos.length > 0 ? mappedRepos : prev.popularRepos,
          }))
        }
      } catch {
        // Fallback already in place
      }
    }

    fetchGitHubData()
    return () => {
      isCancelled = true
    }
  }, [])

  return (
    <section id="github" className="py-20 bg-[#0B0F14] border-t border-[#26313D]" aria-label="GitHub Repositories">
      <div className="section-container">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#F1F5F9]">
                GitHub Activity
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#A1AAB5]">
                My public repositories and code contributions on GitHub.
              </p>
            </div>

            <a
              href={GITHUB_CONFIG.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md bg-[#151C25] border border-[#26313D] text-xs sm:text-sm font-medium text-[#F1F5F9] hover:border-[#384858] transition inline-flex items-center gap-2 self-start sm:self-auto"
            >
              <Github size={15} />
              <span>View @{GITHUB_CONFIG.username}</span>
              <ExternalLink size={13} className="text-[#39D98A]" />
            </a>
          </div>
        </ScrollReveal>

        {/* Language Summary Bar */}
        <ScrollReveal delay={0.1}>
          <div className="clean-card p-5 mb-8">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F1F5F9]">
                <Code size={16} className="text-[#39D98A]" />
                <span>Languages Across My Repositories</span>
              </div>
              <span className="text-xs text-[#6B7785] font-mono">
                {data.publicRepos} Public Repos
              </span>
            </div>

            {/* Clean Progress bar */}
            <div className="h-2 w-full bg-[#10151C] rounded-full overflow-hidden flex mb-3">
              {data.languages.map((lang) => (
                <div
                  key={lang.name}
                  style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>

            <div className="flex flex-wrap gap-4 text-xs">
              {data.languages.map((lang) => (
                <div key={lang.name} className="flex items-center gap-1.5 text-[#A1AAB5]">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                  <span>{lang.name}</span>
                  <span className="text-[#6B7785]">({lang.percentage}%)</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.popularRepos.map((repo, idx) => (
            <ScrollReveal key={repo.name} delay={(idx % 3) * 0.08} className="h-full">
              <div
                className="clean-card p-5 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#6B7785] font-mono mb-2">
                    <span>{repo.language}</span>
                    {repo.stars > 0 && (
                      <span className="flex items-center gap-1 text-[#39D98A]">
                        <Star size={12} />
                        <span>{repo.stars}</span>
                      </span>
                    )}
                  </div>

                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold font-heading text-[#F1F5F9] hover:text-[#39D98A] transition block mb-2"
                  >
                    {repo.name}
                  </a>

                  <p className="text-xs sm:text-sm text-[#A1AAB5] leading-relaxed line-clamp-3 mb-4">
                    {repo.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#26313D] flex items-center justify-between text-xs">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#39D98A] hover:underline inline-flex items-center gap-1 font-medium"
                  >
                    <span>Open Repo</span>
                    <ExternalLink size={12} />
                  </a>
                  <span className="text-[#6B7785] text-[11px] font-mono">public</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
