import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DatePicker } from "@/components/DatePicker";
import { expandShortYear, maskDateBR, parseDateBR } from "@/lib/date-input";

describe("máscara e leitura da data", () => {
  it.each([
    ["09092026", "09/09/2026"],
    ["9/9/2026", "09/09/2026"],
    ["09-09-2026", "09/09/2026"],
    ["9/", "09/"],
    ["0909", "09/09"],
    ["09/09/20261", "09/09/2026"],
    ["abc", ""],
  ])("%s vira %s", (raw, expected) => {
    expect(maskDateBR(raw)).toBe(expected);
  });

  it("recusa datas que não existem", () => {
    expect(parseDateBR("31/02/2026")).toBeNull();
    expect(parseDateBR("29/02/2025")).toBeNull();
    expect(parseDateBR("00/01/2026")).toBeNull();
    expect(parseDateBR("01/13/2026")).toBeNull();
    expect(parseDateBR("01/01/0206")).toBeNull();
    expect(parseDateBR("1/1/2026")).toBeNull();
  });

  it("lê dia e mês na ordem brasileira", () => {
    expect(parseDateBR("29/02/2028")).toEqual(new Date(2028, 1, 29));
    expect(parseDateBR("03/04/2026")).toEqual(new Date(2026, 3, 3));
  });

  it("completa o ano de dois dígitos", () => {
    expect(expandShortYear("09/09/26")).toBe("09/09/2026");
    expect(expandShortYear("09/09/2")).toBe("09/09/2");
  });
});

describe("campo de data", () => {
  const onSelect = vi.fn();

  function Field({ initial }: { initial?: Date }) {
    const [date, setDate] = useState<Date | undefined>(initial);
    return (
      <>
        <DatePicker
          label="DUM"
          date={date}
          onSelect={(next) => {
            onSelect(next);
            setDate(next);
          }}
          disabled={(candidate) => candidate > new Date(2026, 11, 10)}
        />
        <button onClick={() => setDate(undefined)}>limpar</button>
      </>
    );
  }

  const field = () => screen.getByRole("textbox", { name: "DUM" });

  it("aceita a data digitada", async () => {
    onSelect.mockClear();
    render(<Field />);
    await userEvent.type(field(), "09092026");
    expect(field()).toHaveValue("09/09/2026");
    expect(onSelect).toHaveBeenLastCalledWith(new Date(2026, 8, 9));
  });

  it("descarta a data anterior quando a nova é inválida", async () => {
    onSelect.mockClear();
    render(<Field initial={new Date(2026, 8, 9)} />);
    await userEvent.clear(field());
    await userEvent.type(field(), "31022026");
    expect(screen.getByRole("alert")).toHaveTextContent("Data inválida");
    expect(onSelect).toHaveBeenLastCalledWith(undefined);
  });

  it("recusa data fora do intervalo", async () => {
    onSelect.mockClear();
    render(<Field />);
    await userEvent.type(field(), "11122026");
    expect(screen.getByRole("alert")).toHaveTextContent("fora do intervalo");
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("acompanha a limpeza feita pela calculadora", async () => {
    render(<Field initial={new Date(2026, 8, 9)} />);
    expect(field()).toHaveValue("09/09/2026");
    await userEvent.click(screen.getByText("limpar"));
    expect(field()).toHaveValue("");
  });
});
