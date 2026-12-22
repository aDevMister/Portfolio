import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import WorkedOn from "./index";
import Hero from "../Hero";

test("presents the four selected case studies in the requested order", () => {
  const { container } = render(<WorkedOn />);
  const titles = Array.from(
    container.querySelectorAll(".case-study-list h3"),
    (heading) => heading.textContent
  );

  expect(titles).toEqual(["SiteCanvas", "FoundSpec", "WorkProof", "ProofArk"]);
  expect(screen.queryByText(/AiNameIt/)).not.toBeInTheDocument();
  expect(screen.queryByText(/40%|30%|50\+/)).not.toBeInTheDocument();
});

test("provides a skip link, work CTA and downloadable CV", () => {
  render(<Hero />);

  expect(screen.getByRole("link", { name: "Skip to selected work" })).toHaveAttribute(
    "href",
    "#project"
  );
  expect(screen.getByRole("link", { name: /Explore selected work/ })).toHaveAttribute(
    "href",
    "#project"
  );
  expect(
    screen.getAllByRole("link", { name: /Download CV/ }).some((link) =>
      link.hasAttribute("download")
    )
  ).toBe(true);
});

test("supports opening the compact navigation with a keyboard-friendly button", () => {
  render(<Hero />);
  const toggle = screen.getByRole("button", { name: "Open navigation menu" });

  fireEvent.click(toggle);

  expect(toggle).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByRole("navigation", { name: "Main navigation" })).toHaveClass(
    "is-open"
  );
});
