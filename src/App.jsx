import React from 'react';
import Produto from './Produto';

const App = () => {
  //crie um estado que começa com o valor null
  const [produto, setProduto] = React.useState(null);

  //pra salvar o produto da api no localStorage e dar persistencia.
  React.useEffect(() => {
    /*si o produto for difernte de null começa vazio, mas quando clicar no botao ele mostra o produto salvo no localStorage.*/
    if (produto !== null) window.localStorage.setItem('produto', produto);
  }, [produto]);

  //pra recuperar o produto salvo no localStorage e mostrar na tela e dar persistencia.
  React.useEffect(() => {
    const produtoLocal = window.localStorage.getItem('produto');
    //si o produto for diferente de null recupera esse produto na tela
    if (produtoLocal !== null) setProduto(produtoLocal);
  }, []);

  /*funcao que chama os eventos de click e quando for clicado mostra os dados do produto*/
  function handleClick({ target }) {
    setProduto(target.innerText);
  }
  return (
    <div>
      <h1>Preferencia: {produto}</h1>
      {/*crio os eventos de click*/}
      <button
        onClick={handleClick}
        style={{
          marginRight: '1rem',
          background: 'blue',
          color: 'white',
          padding: '10px 40px',
        }}
      >
        notebook
      </button>
      <button
        onClick={handleClick}
        style={{
          background: 'blue',
          color: 'white',
          padding: '10px 40px',
        }}
      >
        smartphone
      </button>
      {/*si produto existe executa*/}
      <Produto produto={produto} />
    </div>
  );
};

export default App;
