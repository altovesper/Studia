import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { Footer } from "../layout/Footer";

describe("PromoDialog", () => {
  it("tidak menutupi layar pertama", () => {
    render(<MemoryRouter><Footer /></MemoryRouter>);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("dibuka dari footer dan bisa ditutup lagi", async () => {
    render(<MemoryRouter><Footer /></MemoryRouter>);
    await userEvent.click(screen.getByRole("button", { name: "Kenalan dengan SCRIPTA" }));
    expect(screen.getByRole("dialog", { name: "SCRIPTA Team" })).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "Tutup" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
