{/*No React 18+ se o modo StrictMode (está ativo por padrão em app criadas com Vite ou Create React App) o react executa os efeitos duas vezes no modo de desenvolvimento para testar efeitos colaterais*/}
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,

    //substituir por isto quando estiver em desenvolvimento
    <App />

)
