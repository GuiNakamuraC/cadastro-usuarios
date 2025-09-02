import './style.css'
import Lixeira from '../../assets/lixeira.png'

function Home() {
  const usuarios = [{
    id: 'ahahga',
    nome: 'Guilherme',
    idade: 17,
    email: 'guilherme@email.com'
  }, {
    id: 'kdha3l',
    nome: 'Nakamura',
    idade: 29,
    email: 'nakamura@email.com'
  }]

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
