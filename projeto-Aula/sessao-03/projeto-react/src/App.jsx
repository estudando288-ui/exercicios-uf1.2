
import { LogoIcon } from './assets/icons/logo.jsx'

function App() {
  const menu = [
    { id: 1, nome: 'Capuccino', description: "Café cremoso com leite", price: 10.99 },
    { id: 2, nome: 'Café Expresso', description: "Café forte e aromático", price: 5.99 },
    { id: 3, nome: 'Bolo de Cenoura', description: "Bolo fofinho com cobertura de chocolate", price: 8.99 },
  ]

  return (
    <div className="min-h-screen bg-[#f5eee5] text-stone-900">

      {/* HEADER */}
      <header className="w-full bg-amber-900 px-6 py-5 text-white shadow-md">
        <div className="mx-auto flex max-w-5xl items-center gap-4">

          {/* LOGÓTIPO */}
          <LogoIcon />

          {/* IDENTIDADE DO CAFÉ */}
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold tracking-wide">
              Café Morabeza
            </h1>

            <span className="text-sm italic text-amber-200">
              Tudo combina com um café
            </span>

            <p className="mt-1 text-sm text-amber-100">
              O café do bairro
            </p>
          </div>

        </div>
      </header>

      {/* CONTEÚDO */}
      <main className="mx-auto mt-6 w-[calc(100%-2rem)] max-w-2xl">

        {/*AVISO*/}
        <div className="mb-5 rounded-lg border-l-9 border-green-700 bg-white p-4 text-sm text-green-800 shadow-sm">
          <strong>Estamos "Status":</strong> xxxxxxxxxxxxx
        </div>

        {/*MENU */}
        <section className="mb-5 rounded-xl border border-amber-100 bg-white p-6 shadow-sm">

          <h2 className="mb-5 text-2xl font-bold text-amber-900">
            O Menu de Hoje
          </h2>

          <ul className="divide-y divide-dashed divide-amber-200">
            <div className='flex flex-col justify-items-start border-t border-amber-100 pt-4 text-base'>
              {menu.map((item) => {
                return <li className='flex mb-6'>{`${item.id} : ${item.nome} - ${item.price}`}</li>
              })}
            </div>
          </ul>
        </section>

        {/*TALÃO*/}
        <section className="min-h-40 rounded-xl border border-amber-100 bg-white p-6 shadow-sm">

          <h2 className="mb-5 text-2xl font-bold text-amber-900">
            Talão da Mesa 7
          </h2>

          <p className="mb-6 text-sm italic text-stone-500">
            Ainda não há nada no pedido.
          </p>

          <div className="flex justify-end border-t border-amber-100 pt-4 text-base">
            Total: <strong className="ml-2 font-normal">0 escudos</strong>
          </div>

        </section>

      </main>
      {/*}
       FOOTER 
      <footer className="mt-14 px-4 pb-6 text-center text-xs text-stone-500">
        <p>
          Café Morabeza, Praia (um café inventado, para a aula)
        </p>
      </footer>
      */}

    </div>
  )
}

export default App
