import React from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa/index.js'
import { FiMapPin } from 'react-icons/fi/index.js'
import { Entry } from './components/ProjectCard.jsx'
import { projects, work } from './data.js'

function Profiles() {
  return (
    <nav aria-label="Profiles">
      <a href="https://github.com/adityaranganathan">
        <FaGithub aria-hidden="true" />GitHub
      </a>
      <a href="https://www.linkedin.com/in/adityaranganathan/">
        <FaLinkedin aria-hidden="true" />LinkedIn
      </a>
    </nav>
  )
}

function Section({ title, items }) {
  const id = title.toLowerCase()
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul>{items.map(item => <Entry key={item.title} item={item} />)}</ul>
    </section>
  )
}

export default function App() {
  return (
    <>
      <header>
        <span className="location"><FiMapPin aria-hidden="true" />Hamburg, Germany</span>
        <Profiles />
      </header>
      <main>
        <div className="intro">
          <div className="bio">
            <h1>Aditya <br />Ranganathan</h1>
            <p className="position">Senior Backend Engineer</p>
            <p>I build real-time bidding systems and ML infrastructure at adjoe, mostly in Go.</p>
          </div>
          <img className="harbour" src="/hamburg.svg" width="640" height="390" alt="" />
        </div>
        <Section title="Work" items={work} />
        <Section title="Projects" items={projects} />
      </main>
      <footer>
        <span>Aditya Ranganathan</span>
        <Profiles />
      </footer>
    </>
  )
}
