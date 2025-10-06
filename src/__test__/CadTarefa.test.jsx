import { render, screen, fireEvent, waitFor } from "@testing-library/react";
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

   it("deve exibir erro quando a descrição tem menos de 10 caracteres", async () => {
    render(<CadTarefa setTarefas={vi.fn()} />);

    fireEvent.change(screen.getByLabelText(/Descrição/i), {
      target: { value: "curta" }, // menos de 10 caracteres
    });

    // Envia o formulário (sem preencher os outros campos necessários)
    fireEvent.click(screen.getByRole("button", { name: /Cadastrar/i }));

    await waitFor(() => {
      expect(screen.getByText("Insira ao menos 10 caracteres")).toBeInTheDocument();
    });
  });

  

  it("deve exibir erro quando o nome do setor contém números", async () => {
    render(<CadTarefa setTarefas={vi.fn()} />);

    // Força a inserção de um option no select de usuário, porque está vazio
    const selectUsuario = screen.getByLabelText(/Usuário/i);
    const option = document.createElement("option");
    option.value = "1";
    option.textContent = "Usuário Teste";
    selectUsuario.appendChild(option);

    // Agora dispara as mudanças no form
    fireEvent.change(screen.getByLabelText(/Nome do Setor/i), {
      target: { value: "Setor12345" }, // contém números
    });
    fireEvent.change(screen.getByLabelText(/Descrição/i), {
      target: { value: "Descrição válida com mais de 10 caracteres" },
    });
    fireEvent.change(screen.getByLabelText(/Prioridade/i), {
      target: { value: "baixa" },
    });
    fireEvent.change(screen.getByLabelText(/Usuário/i), {
      target: { value: "1" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Cadastrar/i }));

    await waitFor(() => {
      expect(screen.getByText("Números não são permitidos nesse campo")).toBeInTheDocument();
    });
  });

 it("deve exibir erro quando a descrição ultrapassa 300 caracteres", async () => {
  render(<CadTarefa setTarefas={vi.fn()} />);

  const descricaoInput = screen.getByLabelText(/Descrição/i);

  // Texto com 301 caracteres
  const textoLongo = "a".repeat(301);

  fireEvent.change(descricaoInput, { target: { value: textoLongo } });

  fireEvent.click(screen.getByRole("button", { name: /Cadastrar/i }));

  await waitFor(() => {
    expect(screen.getByText("Insira no máximo 300 caracteres")).toBeInTheDocument();
  });
});

it("deve exibir erro quando o campo 'Nome do Setor' estiver vazio", async () => {
  render(<CadTarefa setTarefas={vi.fn()} />);

  // Preenche os outros campos obrigatórios corretamente
  fireEvent.change(screen.getByLabelText(/Descrição/i), {
    target: { value: "Descrição válida com mais de 10 caracteres" },
  });

  fireEvent.change(screen.getByLabelText(/Prioridade/i), {
    target: { value: "baixa" },
  });

  // Adiciona um usuário ao select manualmente (já que ele vem do backend)
  const selectUsuario = screen.getByLabelText(/Usuário/i);
  const option = document.createElement("option");
  option.value = "1";
  option.textContent = "Usuário Teste";
  selectUsuario.appendChild(option);
  fireEvent.change(selectUsuario, { target: { value: "1" } });

  // O campo 'nome_setor' é deixado vazio de propósito

  // Submete o formulário
  fireEvent.click(screen.getByRole("button", { name: /Cadastrar/i }));

  // Aguarda o erro ser exibido
  await waitFor(() => {
    expect(screen.getByText("Insira ao menos 10 caracteres")).toBeInTheDocument();
  });
});

it("deve exibir erro quando o campo 'Descrição' estiver vazio", async () => {
  render(<CadTarefa setTarefas={vi.fn()} />);

  // Preenche os outros campos obrigatórios corretamente
  fireEvent.change(screen.getByLabelText(/Nome do Setor/i), {
    target: { value: "Setor válido" },
  });

  fireEvent.change(screen.getByLabelText(/Prioridade/i), {
    target: { value: "baixa" },
  });

  // Adiciona um usuário ao select manualmente (já que ele vem do backend)
  const selectUsuario = screen.getByLabelText(/Usuário/i);
  const option = document.createElement("option");
  option.value = "1";
  option.textContent = "Usuário Teste";
  selectUsuario.appendChild(option);
  fireEvent.change(selectUsuario, { target: { value: "1" } });

  // O campo 'descricao' é deixado vazio de propósito (string vazia)

  // Submete o formulário
  fireEvent.click(screen.getByRole("button", { name: /Cadastrar/i }));

  // Aguarda o erro ser exibido
  await waitFor(() => {
    expect(screen.getByText("Insira no mínimo 10 caracteres")).toBeInTheDocument();
  });
});

it("deve exibir erro quando o nome do setor ultrapassa 300 caracteres", async () => {
  render(<CadTarefa setTarefas={vi.fn()} />);

  // Gera uma string com 301 caracteres
  const textoLongo = "a".repeat(301);

  // Preenche o campo nome_setor com essa string longa
  fireEvent.change(screen.getByLabelText(/Nome do Setor/i), {
    target: { value: textoLongo },
  });

  // Preenche os outros campos com valores válidos
  fireEvent.change(screen.getByLabelText(/Descrição/i), {
    target: { value: "Descrição válida com mais de 10 caracteres" },
  });

  fireEvent.change(screen.getByLabelText(/Prioridade/i), {
    target: { value: "baixa" },
  });

  // Adiciona uma opção ao select usuário e seleciona ela
  const selectUsuario = screen.getByLabelText(/Usuário/i);
  const option = document.createElement("option");
  option.value = "1";
  option.textContent = "Usuário Teste";
  selectUsuario.appendChild(option);
  fireEvent.change(selectUsuario, { target: { value: "1" } });

  // Submete o formulário
  fireEvent.click(screen.getByRole("button", { name: /Cadastrar/i }));

  // Espera a mensagem de erro aparecer
  await waitFor(() => {
    expect(screen.getByText("Insira até 300 caracteres")).toBeInTheDocument();
  });
});

it("deve exibir erro quando nenhum usuário for selecionado", async () => {
  render(<CadTarefa setTarefas={vi.fn()} />);

  // Preenche os outros campos com valores válidos
  fireEvent.change(screen.getByLabelText(/Descrição/i), {
    target: { value: "Descrição válida com mais de 10 caracteres" },
  });

  fireEvent.change(screen.getByLabelText(/Nome do Setor/i), {
    target: { value: "Setor válido" },
  });

  fireEvent.change(screen.getByLabelText(/Prioridade/i), {
    target: { value: "baixa" },
  });

  // Garante que o select usuário fique vazio (nenhum selecionado)
  fireEvent.change(screen.getByLabelText(/Usuário/i), {
    target: { value: "" },
  });

  // Submete o formulário
  fireEvent.click(screen.getByRole("button", { name: /Cadastrar/i }));

  // Espera a mensagem de erro aparecer
  await waitFor(() => {
    expect(screen.getByText("Selecione um usuário")).toBeInTheDocument();
  });
});

// it("deve enviar o formulário e limpar os campos ao clicar no botão", async () => {
//   const mockSetTarefas = vi.fn();
//   render(<CadTarefa setTarefas={mockSetTarefas} />);

//   // Preenche o formulário com dados válidos
//   fireEvent.change(screen.getByLabelText(/Descrição/i), {
//     target: { value: "Descrição válida com mais de 10 caracteres" },
//   });

//   fireEvent.change(screen.getByLabelText(/Nome do Setor/i), {
//     target: { value: "Setor válido" },
//   });

//   fireEvent.change(screen.getByLabelText(/Prioridade/i), {
//     target: { value: "baixa" },
//   });

//   // Como usuários vêm da API, vamos adicionar um usuário para seleção
//   const selectUsuario = screen.getByLabelText(/Usuário/i);
//   const option = document.createElement("option");
//   option.value = "1";
//   option.textContent = "Usuário Teste";
//   selectUsuario.appendChild(option);

//   fireEvent.change(selectUsuario, {
//     target: { value: "1" },
//   });

//   // Mock do axios.post para evitar chamada real
//   vi.mock('axios', () => ({
//     post: vi.fn().mockResolvedValue({ data: { id: 123, descricao: "Descrição válida com mais de 10 caracteres" } }),
//   }));

//   // Clica no botão para enviar
//   fireEvent.click(screen.getByRole("button", { name: /Cadastrar/i }));

//   // Espera o formulário ser enviado e campos limpos
//   await waitFor(() => {
//     expect(screen.getByLabelText(/Descrição/i).value).toBe("");
//     expect(screen.getByLabelText(/Nome do Setor/i).value).toBe("");
//     expect(screen.getByLabelText(/Prioridade/i).value).toBe("");
//     expect(screen.getByLabelText(/Usuário/i).value).toBe("");
//   });

//   // Verifica se a função setTarefas foi chamada (indicando atualização)
//   expect(mockSetTarefas).toHaveBeenCalled();
// });


});
