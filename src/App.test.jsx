import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { cleanup, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import "@testing-library/jest-dom/vitest"
import App from "./App"

function getSavedApplications() {
  return JSON.parse(localStorage.getItem("applications"))
}

describe("Job Application Tracker", () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it("loads valid applications from localStorage", () => {
    localStorage.setItem("applications", JSON.stringify([
      {
        id: 12,
        company: "Acme",
        position: "Frontend Developer",
        status: "Interview",
        date: "01.10.2026"
      }
    ]))

    render(<App />)

    expect(screen.getByRole("heading", { name: "Acme" })).toBeInTheDocument()
    expect(screen.getByText("Meine Bewerbungen: 1")).toBeInTheDocument()
  })

  it("falls back to example applications when saved data is invalid", () => {
    localStorage.setItem("applications", "{invalid json")

    render(<App />)

    expect(screen.getByRole("heading", { name: "SAP" })).toBeInTheDocument()
    expect(screen.getByText("Meine Bewerbungen: 4")).toBeInTheDocument()
  })

  it("adds and persists a normalized application when Enter is pressed", async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByRole("textbox", { name: "Firma" }), "  Acme  ")
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Bewerbungsstatus" }),
      "Interview"
    )
    await user.type(
      screen.getByRole("textbox", { name: "Position" }),
      "Frontend Developer{Enter}"
    )

    const card = screen.getByRole("heading", { name: "Acme" }).closest("article")
    expect(within(card).getByText("Interview")).toBeInTheDocument()
    expect(getSavedApplications()).toEqual(expect.arrayContaining([
      expect.objectContaining({
        id: 5,
        company: "Acme",
        position: "Frontend Developer",
        status: "Interview"
      })
    ]))
  })

  it("can cancel editing or save the edited application", async () => {
    const user = userEvent.setup()
    render(<App />)

    const sapCard = screen.getByRole("heading", { name: "SAP" }).closest("article")
    await user.click(within(sapCard).getByRole("button", { name: "Bearbeiten" }))

    expect(screen.getByRole("textbox", { name: "Firma" })).toHaveValue("SAP")
    await user.click(screen.getByRole("button", { name: "Abbrechen" }))
    expect(screen.getByRole("textbox", { name: "Firma" })).toHaveValue("")
    expect(screen.getByRole("heading", { name: "SAP" })).toBeInTheDocument()

    await user.click(within(sapCard).getByRole("button", { name: "Bearbeiten" }))
    await user.clear(screen.getByRole("textbox", { name: "Firma" }))
    await user.type(screen.getByRole("textbox", { name: "Firma" }), "SAP Careers")
    await user.click(screen.getByRole("button", { name: "Änderungen speichern" }))

    expect(screen.getByRole("heading", { name: "SAP Careers" })).toBeInTheDocument()
    expect(getSavedApplications()).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: 1, company: "SAP Careers" })
    ]))
  })

  it("uses an unused ID after deleting an application", async () => {
    const user = userEvent.setup()
    render(<App />)

    const bmwCard = screen.getByRole("heading", { name: "BMW" }).closest("article")
    await user.click(within(bmwCard).getByRole("button", { name: "Löschen" }))
    await user.type(screen.getByRole("textbox", { name: "Firma" }), "New Company")
    await user.type(screen.getByRole("textbox", { name: "Position" }), "Engineer{Enter}")

    expect(getSavedApplications().map((application) => application.id)).toEqual([1, 2, 3, 5])
  })

  it("shows and clears the no-results filter state", async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Bewerbungen nach Status filtern" }),
      "Angebot"
    )

    expect(screen.getByRole("heading", { name: "Keine Bewerbungen gefunden" })).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Alle Bewerbungen anzeigen" }))
    expect(screen.getAllByRole("article")).toHaveLength(4)
  })

  it("shows the empty state when there are no applications", () => {
    localStorage.setItem("applications", "[]")

    render(<App />)

    expect(screen.getByRole("heading", { name: "Noch keine Bewerbungen" })).toBeInTheDocument()
  })
})
