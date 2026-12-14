import React from 'react'

export function Entry({ item: { title, role, dates, description, url, note, repoUrl } }) {
  return (
    <li className="entry">
      <div className="entry-heading">
        <h3>
          {url ? <a href={url}>{title}</a> : title}
          {role && <>{' '}<span className="role">{role}</span></>}
        </h3>
        <span className="meta">
          {repoUrl ? <a href={repoUrl} aria-label={`GitHub repository for ${title}`}>GitHub</a> : dates || note}
        </span>
      </div>
      <p>{description}</p>
    </li>
  )
}
