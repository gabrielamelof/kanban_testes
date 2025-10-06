import { render, screen } from "@testing-library/react";
import { CadTarefa } from "../Paginas/CadTarefa";
import { vi } from "vitest";

describe("CadTarefa", () => {
  it("deve renderizar o formulário corretamente", () => {
    render(<CadTarefa setTarefas={vi.fn()} />);

    // Verifica se os campos existem
    expect(screen.getByLabelText(/Descrição/i)).not.toBeNull();
    expect(screen.getByLabelText(/Nome do Setor/i)).not.toBeNull();
    expect(screen.getByLabelText(/Prioridade/i)).not.toBeNull();
    expect(screen.getByLabelText(/Usuário/i)).not.toBeNull();

    // Verifica se o botão existe
    const botao = screen.getByRole("button", { name: /Cadastrar/i });
    expect(botao).not.toBeNull();
  });

});
