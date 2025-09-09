import './style.css'
import Lixeira from '../../assets/lixeira.png'
import api from '../../services/api'
import { useEffect, useState } from 'react'

function Home() {
  const [usuarios, setUsuarios] = useState([])
  //let usuarios = []

  async function getUsuarios() {
    const usuariosDaApi = await api.get('/cadastro')
    //usuarios = usuariosDaApi.get('/cadastro')
    setUsuarios(usuariosDaApi.data)
    console.log(usuarios)
  }

  useEffect(() =>{
    getUsuarios()
  },[])

  return (
    <div className='container'>
      <form>
        <h1>Cadastro de Usuários</h1>
        <input name="nome" type="text" />
        <input name="idade" type="number" />
        <input name="email" type="email" />
        <button type='button'>Cadastrar</button>
      </form>

      {usuarios.map(usuario => (
        <div key={usuario.id} className='card'>
          <div>
            <p>Nome: {usuario.nome}</p>
            <p>Idade: {usuario.idade}</p>
            <p>Email: {usuario.email}</p>
          </div>
          <button>
            <img src={Lixeira} alt="Deletar" style={{ width: '50px', height: '50px' }} />
          </button>
        </div>
      ))}
    </div>
  )
}

export default Home
