import './style.css'
import Lixeira from '../../assets/lixeira.png'
import Editar from '../../assets/editar.png'
import api from '../../services/api'
import { useEffect, useState, useRef } from 'react'

function Home() {
  const [usuarios, setUsuarios] = useState([])
  const [editando, setEditando] = useState(null)

  const inputNome = useRef()
  const inputEmail = useRef()
  const inputIdade = useRef()

  // Buscar usuários da API
  async function getUsuarios() {
    const usuariosDaApi = await api.get('/cadastro')
    setUsuarios(usuariosDaApi.data)
  }

  // Criar novo usuário
  async function createUsuarios() {
    await api.post('/cadastro', {
      email: inputEmail.current.value,
      nome: inputNome.current.value,
      idade: inputIdade.current.value
    })
    limparFormulario()
    getUsuarios()
  }

  // Deletar usuário
  async function deleteUsuarios(id) {
    await api.delete(`/cadastro/${id}`)
    setUsuarios(usuarios.filter(usuario => usuario.id !== id))
  }

  // Iniciar edição
  function startEdit(usuario) {
    inputNome.current.value = usuario.nome
    inputEmail.current.value = usuario.email
    inputIdade.current.value = usuario.idade
    setEditando(usuario.id)
  }

  // Salvar edição
  async function editarUsuarios() {
    if (!editando) return
    await api.put(`/cadastro/${editando}`, {
      nome: inputNome.current.value,
      email: inputEmail.current.value,
      idade: inputIdade.current.value
    })
    setEditando(null)
    limparFormulario()
    getUsuarios()
  }

  // Resetar inputs
  function limparFormulario() {
    inputNome.current.value = ''
    inputEmail.current.value = ''
    inputIdade.current.value = ''
  }

  useEffect(() => {
    getUsuarios()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className='container'>
      <form>
        <h1>Cadastro de Usuários</h1>
        <input placeholder='Digite seu Nome' name="nome" type="text" ref={inputNome} />
        <input placeholder='Digite sua Idade' name="idade" type="number" ref={inputIdade} />
        <input placeholder='Digite seu Email' name="email" type="email" ref={inputEmail} />

        {/* Botão dinâmico */}
        <button type='button' onClick={editando ? editarUsuarios : createUsuarios}>
          {editando ? "Salvar Alterações" : "Cadastrar"}
        </button>
      </form>

      {/* Lista de usuários */}
      {usuarios.map(usuario => (
        <div key={usuario.id} className='card'>
          <div>
            <p>Nome: {usuario.nome}</p>
            <p>Idade: {usuario.idade}</p>
            <p>Email: {usuario.email}</p>
          </div>
          <div>
            <button onClick={() => deleteUsuarios(usuario.id)}>
              <img src={Lixeira} alt="Deletar" style={{ width: '40px', height: '40px' }} />
            </button>
            <button onClick={() => startEdit(usuario)}>
              <img src={Editar} alt="Editar" style={{ width: '40px', height: '40px' }} />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Home
