import React from 'react'

export function Entry({ item: { title, role, dates, description, url, note } }) {
  return (
    <li className="entry">
      <div className="entry-heading">
        <h3>
          {url ? <a href={url}>{title}</a> : title}
          {role && <>{' '}<span className="role">{role}</span></>}
        </h3>
        <span className="meta">{dates || note || (url && 'GitHub')}</span>
      </div>
      <p>{description}</p>
    </li>
  )
}
