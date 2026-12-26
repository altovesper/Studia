import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { App } from "../App";

function renderApp(path = "/") {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

describe("halaman utama", () => {
  beforeEach(() => localStorage.clear());

  it("menampilkan kartu mata kuliah yang sudah siap", () => {
    renderApp();
    expect(screen.getByRole("link", { name: "Mulai bab 1 Clean Code" })).toHaveAttribute("href", "/cleancode/materi/dasar-dan-prinsip");
    expect(screen.getByRole("link", { name: "Mulai bab 1 SQA" })).toBeInTheDocument();
  });

  it("dari halaman utama ke soal pertama dalam satu klik", async () => {
    renderApp();
    await userEvent.click(screen.getByRole("link", { name: "Latihan 10 soal Clean Code" }));
    expect(await screen.findByText(/Soal 1 dari 10/)).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /^[A-D]/ }).length).toBeGreaterThanOrEqual(2);
  });

  it("soal coba di layar pertama tercatat sebagai progres", async () => {
    renderApp();
    const sheet = screen.getByRole("region", { name: "Coba satu soal" });
    await userEvent.click(within(sheet).getAllByRole("button").find((b) => b.closest(".opts"))!);
    expect(within(sheet).getByText(/^(Kunci|Jawabanmu benar)$/)).toBeInTheDocument();
    expect(Object.keys(JSON.parse(localStorage.getItem("studia:progress:v1")!).subjects["clean-code"].pg)).toHaveLength(1);
    await userEvent.click(within(sheet).getByRole("button", { name: "Soal berikutnya" }));
    expect(within(sheet).getByText("Soal 2 dari 5")).toBeInTheDocument();
  });

  it("mendahulukan pelajaran yang terakhir dibuka dan bab yang belum selesai", async () => {
    const first = renderApp("/SQA/materi/peta-model-pengujian");
    await userEvent.click(await screen.findByRole("button", { name: "Selesai, lanjut ke bab 2" }));
    expect(await screen.findByRole("heading", { level: 1, name: /^Automation/ })).toBeInTheDocument();
    first.unmount();
    renderApp();
    expect(screen.getAllByRole("article")[0]).toContainElement(screen.getByRole("link", { name: "Lanjut bab 2 SQA" }));
  });

  it("peta kurikulum berganti bidang dan menunjuk silabus", async () => {
    renderApp();
    expect(screen.getByRole("link", { name: "Basis Data, silabus" })).toHaveAttribute("href", "/silabus/basis-data");
    await userEvent.click(screen.getByRole("button", { name: "Desain Grafis" }));
    expect(screen.getByRole("link", { name: "Tipografi, silabus" })).toBeInTheDocument();
  });

  it("latihan isian menampilkan satu soal per layar", async () => {
    renderApp("/SQA/latihan/isian");
    expect(await screen.findAllByRole("article")).toHaveLength(1);
    await userEvent.click(screen.getByRole("button", { name: "Lihat jawaban" }));
    await userEvent.click(screen.getByRole("button", { name: "Jawabanku benar" }));
    expect(screen.getByRole("button", { name: "Soal 1, benar" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Soal berikutnya" }));
    expect(screen.getByRole("button", { name: "Lihat jawaban" })).toBeInTheDocument();
  });

  it("rute fitur yang tidak terdaftar menampilkan 404", async () => {
    renderApp("/SQA/latihan/coding");
    expect(await screen.findByRole("heading", { level: 1, name: /tidak ada/ })).toBeInTheDocument();
  });

  it("memakai alamat /cleancode dan /SQA", async () => {
    renderApp("/cleancode/materi");
    const nav = await screen.findByRole("navigation", { name: "Isi Clean Code" });
    expect(within(nav).getByRole("link", { name: "Clean Code" })).toHaveAttribute("href", "/cleancode");
  });

  it("mengalihkan alamat lama dan salah huruf ke bentuk kanonis", async () => {
    renderApp("/clean-code/materi");
    const nav = await screen.findByRole("navigation", { name: "Isi Clean Code" });
    expect(within(nav).getByRole("link", { name: "Clean Code" })).toHaveAttribute("href", "/cleancode");
  });

  it("mengalihkan /sqa ke /SQA", async () => {
    renderApp("/sqa/latihan/pg");
    const nav = await screen.findByRole("navigation", { name: "Isi SQA" });
    expect(within(nav).getByRole("link", { name: "SQA" })).toHaveAttribute("href", "/SQA");
  });
});
