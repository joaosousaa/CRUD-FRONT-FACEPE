import { useState, useEffect } from "react";
import api from "../api/api";

function Crud() {
  // Lista de alunos cadastrados
  const [alunos, setAlunos] = useState([]);
  const [form, setForm] = useState({ aluno: "", email: "", turma: "" });
  const [editAluno, setEditAluno] = useState(null);
  const [alunoId, setAlunoId] = useState("");
  const [alunoEncontrado, setAlunoEncontrado] = useState(null);

  // Executa assim que o componente é montado
  // Busca a lista completa de alunos no backend
  useEffect(() => {
    fetchAlunos();
  }, []);

  // Função para buscar todos os alunos
  const fetchAlunos = async () => {
    try {
      const res = await api.get("/alunos");
      setAlunos(res.data);
    } catch (error) {
      console.error("Erro ao buscar alunos:", error);
    }
  };

  // Função para buscar aluno específico pelo ID
  const fetchAlunoById = async () => {
    if (!alunoId) {
      // Se não for informado ID, reseta busca e volta a lista completa
      setAlunoEncontrado(null);
      fetchAlunos();
      return;
    }
    try {
      const res = await api.get(`/alunos/${alunoId}`);
      setAlunoEncontrado(res.data);
    } catch (error) {
      console.error("Erro ao buscar aluno por ID:", error);
      setAlunoEncontrado(null);
    }
  };

  // Função que adiciona ou atualiza um aluno
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Verifica se os campos foram preenchidos
    if (!form.aluno || !form.email || !form.turma) return;

    try {
      if (editAluno) {
        // Se estiver editando, atualiza o aluno existente
        await api.put(`/alunos/${editAluno.ID}`, form);
        setEditAluno(null);
      } else {
        // Caso contrário, cria um novo aluno
        await api.post("/alunos", form);
      }

      // Reseta o formulário e atualiza a lista
      setForm({ aluno: "", email: "", turma: "" });
      fetchAlunos();
    } catch (error) {
      console.error("Erro ao salvar aluno:", error);
    }
  };

  // Função para deletar um aluno pelo ID
  const handleDelete = async (id) => {
    if (!id) return;
    try {
      await api.delete(`/alunos/${id}`);
      fetchAlunos(); // Atualiza lista após exclusão
    } catch (error) {
      console.error("Erro ao deletar aluno:", error);
    }
  };

  // Função que inicia o processo de edição
  const handleEdit = (aluno) => {
    setEditAluno(aluno); // Define o aluno que será editado
    // Preenche o formulário com os dados do aluno
    setForm({ aluno: aluno.aluno, email: aluno.email, turma: aluno.turma });
  };

  // Atualiza os valores do formulário a cada digitação
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Cancela a edição e reseta o formulário
  const handleCancelEdit = () => {
    setEditAluno(null);
    setForm({ aluno: "", email: "", turma: "" });
  };

  return (
    <div className="p-8 max-w-5xl mx-auto bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg shadow-2xl border border-blue-200">
      
      <h1 className="text-3xl font-extrabold text-blue-700 mb-12 text-center">
        📘 CRUD de Alunos
      </h1>

      {/* Campo de busca por ID */}
      <div className="flex items-center gap-2 mb-6">
        <input
          type="number"
          placeholder="Buscar aluno por ID"
          value={alunoId}
          onChange={(e) => setAlunoId(e.target.value)}
          className="border border-blue-300 bg-white rounded-lg px-3 py-2 w-48 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
        <button
          onClick={fetchAlunoById}
          className="bg-blue-500 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-600 transition"
        >
          Buscar
        </button>
      </div>

      {/* Formulário para adicionar/editar alunos */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap gap-3 mb-8 items-center justify-center"
      >
        <input
          name="aluno"
          placeholder="Nome"
          value={form.aluno}
          onChange={handleChange}
          className="border border-blue-300 bg-white rounded-lg px-3 py-2 flex-1 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border border-blue-300 bg-white rounded-lg px-3 py-2 flex-1 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
        <input
          name="turma"
          placeholder="Turma"
          value={form.turma}
          onChange={handleChange}
          className="border border-blue-300 bg-white rounded-lg px-3 py-2 w-36 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-5 py-2 rounded-lg shadow hover:bg-green-600 transition"
        >
          {editAluno ? "Atualizar" : "Adicionar"}
        </button>
        {editAluno && (
          <button
            type="button"
            onClick={handleCancelEdit}
            className="bg-gray-400 text-white px-5 py-2 rounded-lg shadow hover:bg-gray-500 transition"
          >
            Cancelar
          </button>
        )}
      </form>

      {/* Tabela de alunos */}
      <div className="max-w-full overflow-x-auto border border-blue-300 rounded-lg shadow">
        <div className="max-h-[400px] overflow-y-auto">
          <table className="table-auto min-w-[600px] border-collapse border border-blue-300 w-full text-sm text-blue-900">
            <thead className="bg-blue-200 sticky top-0 z-10">
              <tr>
                <th className="border border-blue-300 px-4 py-2">ID</th>
                <th className="border border-blue-300 px-4 py-2">Nome</th>
                <th className="border border-blue-300 px-4 py-2">Email</th>
                <th className="border border-blue-300 px-4 py-2">Turma</th>
                <th className="border border-blue-300 px-4 py-2">Ações</th>
              </tr>
            </thead>
            <tbody>
              {alunoEncontrado ? (
                <tr key={alunoEncontrado.ID} className="odd:bg-blue-50 even:bg-blue-100 hover:bg-blue-200">
                  <td className="border border-blue-300 px-4 py-2">{alunoEncontrado.ID}</td>
                  <td className="border border-blue-300 px-4 py-2">{alunoEncontrado.aluno}</td>
                  <td className="border border-blue-300 px-4 py-2">{alunoEncontrado.email}</td>
                  <td className="border border-blue-300 px-4 py-2">{alunoEncontrado.turma}</td>
                  <td className="border border-blue-300 px-4 py-2 flex gap-2">
                    <button onClick={() => handleDelete(alunoEncontrado.ID)} className="bg-red-500 text-white px-3 py-1 rounded-lg shadow hover:bg-red-600 transition">Deletar</button>
                    <button onClick={() => handleEdit(alunoEncontrado)} className="bg-yellow-500 text-white px-3 py-1 rounded-lg shadow hover:bg-yellow-600 transition">Editar</button>
                  </td>
                </tr>
              ) : (
                alunos.map((aluno) => (
                  <tr key={aluno.ID} className="odd:bg-blue-50 even:bg-blue-100 hover:bg-blue-200">
                    <td className="border border-blue-300 px-4 py-2">{aluno.ID}</td>
                    <td className="border border-blue-300 px-4 py-2">{aluno.aluno}</td>
                    <td className="border border-blue-300 px-4 py-2">{aluno.email}</td>
                    <td className="border border-blue-300 px-4 py-2">{aluno.turma}</td>
                    <td className="border border-blue-300 px-4 py-2 flex gap-2">
                      <button onClick={() => handleDelete(aluno.ID)} className="bg-red-500 text-white px-3 py-1 rounded-lg shadow hover:bg-red-600 transition">Deletar</button>
                      <button onClick={() => handleEdit(aluno)} className="bg-yellow-500 text-white px-3 py-1 rounded-lg shadow hover:bg-yellow-600 transition">Editar</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Crud;
