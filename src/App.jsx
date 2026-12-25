import { useState, useEffect } from "react"
import "./App.css"

const statusClassNames = {
  Gespeichert: "saved",
  Beworben: "applied",
  Interview: "interview",
  Angebot: "offer",
  Abgelehnt: "rejected"
}

const defaultApplications = [
  {
    id: 1,
    company: "SAP",
    position: "Software Engineering Intern",
    status: "Beworben",
    date: "28.09.2026"
  },
  {
    id: 2,
    company: "Siemens",
    position: "Java Developer Intern",
    status: "Interview",
    date: "25.09.2026"
  },
  {
    id: 3,
    company: "Bosch",
    position: "Software Developer Intern",
    status: "Gespeichert",
    date: "20.09.2026"
  },
  {
    id: 4,
    company: "BMW",
    position: "Software Developer Intern",
    status: "Gespeichert",
    date: "20.09.2026"
  }
]

function loadApplications() {
  try {
    const savedApplications = localStorage.getItem("applications")
    const parsedApplications = savedApplications
      ? JSON.parse(savedApplications)
      : null

    return Array.isArray(parsedApplications)
      ? parsedApplications
      : defaultApplications
  } catch {
    return defaultApplications
  }
}

function loadNextApplicationId() {
  const minimumNextId = loadApplications().reduce(
    (highestId, application) => Math.max(highestId, Number(application.id) || 0),
    0
  ) + 1

  try {
    const savedNextId = Number(localStorage.getItem("nextApplicationId"))
    return Number.isSafeInteger(savedNextId) && savedNextId >= minimumNextId
      ? savedNextId
      : minimumNextId
  } catch {
    return minimumNextId
  }
}

function App() {
  const [applications, setApplications] = useState(loadApplications)
  const [nextApplicationId, setNextApplicationId] = useState(loadNextApplicationId)

  // State für das Eingabefeld der Firma
  const [company, setCompany] = useState("")
  // State für das Eingabefeld der Position
  const [position, setPosition] = useState("")
  // State für das Eingabefeld des Status
  const [status, setStatus] = useState("Gespeichert")
  const [formError, setFormError] = useState("")
  const [filter, setFilter] = useState("Alle")
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications))
    localStorage.setItem("nextApplicationId", String(nextApplicationId))
  }, [applications, nextApplicationId])

  function addApplication(event) {
    event.preventDefault()

    const normalizedCompany = company.trim()
    const normalizedPosition = position.trim()

    if (normalizedCompany === "" || normalizedPosition === "") {
      setFormError("Firma und Position dürfen nicht nur aus Leerzeichen bestehen.")
      return
    }

    setFormError("")

    if (editingId !== null) {
      setApplications(applications.map((application) =>
        application.id === editingId
          ? { ...application, company: normalizedCompany, position: normalizedPosition, status }
          : application
      ))
      setEditingId(null)
    } else {
      const newApplication = {
        id: nextApplicationId,
        company: normalizedCompany,
        position: normalizedPosition,
        status: status,
        date: new Date().toLocaleDateString("de-DE")
      }

      setApplications([...applications, newApplication])
      setNextApplicationId(nextApplicationId + 1)
    }

    setCompany("")
    setPosition("")
    setStatus("Gespeichert")
  }

  function deleteApplication(id) {
    setApplications(
      applications.filter((application) => application.id !== id)
    )
  }

  function startEditing(application) {
    setEditingId(application.id)
    setCompany(application.company)
    setPosition(application.position)
    setStatus(application.status)
    setFormError("")
  }

  function cancelEditing() {
    setEditingId(null)
    setCompany("")
    setPosition("")
    setStatus("Gespeichert")
    setFormError("")
  }

  const filteredApplications = applications.filter((application) =>
    filter === "Alle" ? true : application.status === filter
  )

  // spanneder Teil: Diese Karte entscheidet wie die Infos aussgespielt werden sollen.
  return (
    <div className="app">
      <h1>Job Application Tracker</h1>
      <p className="application-count">
        Meine Bewerbungen: {applications.length}
      </p>
      {/* Filtert die angezeigten Bewerbungen nach Status */}
      <label className="sr-only" htmlFor="application-filter">
        Bewerbungen nach Status filtern
      </label>
      <select
        id="application-filter"
        className="filter-select"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      >
        <option value="Alle">Alle</option>
        <option value="Gespeichert">Gespeichert</option>
        <option value="Beworben">Beworben</option>
        <option value="Interview">Interview</option>
        <option value="Angebot">Angebot</option>
        <option value="Abgelehnt">Abgelehnt</option>
      </select>
      {/* Eingabefelder für Firma und Position + Button zum Hinzufügen einer Bewerbung */}
      <form className="application-form" onSubmit={addApplication}>
        <label className="sr-only" htmlFor="application-company">
          Firma
        </label>
      <input
  id="application-company"
  type="text"
  placeholder="Firma"
  required
  value={company}
  onChange={(event) => {
    setCompany(event.target.value)
    setFormError("")
  }}
/>

        <label className="sr-only" htmlFor="application-position">
          Position
        </label>
<input
  id="application-position"
  type="text"
  placeholder="Position"
  required
  value={position}
  onChange={(event) => {
    setPosition(event.target.value)
    setFormError("")
  }}
/>

    <label className="sr-only" htmlFor="application-status">
      Bewerbungsstatus
    </label>
    <select
      id="application-status"
      value={status}
      onChange={(event) => setStatus(event.target.value)}
    >
      <option value="Gespeichert">Gespeichert</option>
      <option value="Beworben">Beworben</option>
      <option value="Interview">Interview</option>
      <option value="Angebot">Angebot</option>
      <option value="Abgelehnt">Abgelehnt</option>
    </select>

        <div className="form-actions">
          <button className="button button--primary" type="submit">
            {editingId !== null ? "Änderungen speichern" : "Bewerbung hinzufügen"}
          </button>
          {editingId !== null && (
            <button
              className="button button--secondary"
              type="button"
              onClick={cancelEditing}
            >
              Abbrechen
            </button>
          )}
        </div>
        {formError && <p className="form-error" role="alert">{formError}</p>}
      </form>


    <div className="application-list">
      {filteredApplications.length === 0 ? (
        <div className="empty-state" role="status">
          <h2>
            {applications.length === 0
              ? "Noch keine Bewerbungen"
              : "Keine Bewerbungen gefunden"}
          </h2>
          <p>
            {applications.length === 0
              ? "Füge über das Formular deine erste Bewerbung hinzu."
              : `Für den Status „${filter}“ gibt es aktuell keine Bewerbungen.`}
          </p>
          {applications.length > 0 && (
            <button
              type="button"
              className="button button--secondary"
              onClick={() => setFilter("Alle")}
            >
              Alle Bewerbungen anzeigen
            </button>
          )}
        </div>
      ) : (
        filteredApplications.map((application) => (
          <article className="application-card" key={application.id}>
            <div className="application-card__content">
              <div className="application-card__heading">
                <h2>{application.company}</h2>
                <span className={`status-badge status-badge--${statusClassNames[application.status] || "saved"}`}>
                  {application.status}
                </span>
              </div>
              <p className="application-position">{application.position}</p>
              <p className="application-date">Datum: {application.date}</p>
            </div>
            <div className="application-card__actions">
              <button className="button button--secondary" type="button" onClick={() => startEditing(application)}>
                Bearbeiten
              </button>
              <button className="button button--danger" type="button" onClick={() => deleteApplication(application.id)}>
                Löschen
              </button>
            </div>
          </article>
        ))
      )}
    </div>
    </div>
  )
} 
export default App