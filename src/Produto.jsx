import React from 'react';

//fazendo referencia ao produto do arquivo App.
const Produto = ({ produto }) => {
  //criei um estado que comeca com o valor null
  const [dados, setDados] = React.useState(null);

  //si produto for diferente de null exibe o os produtos da api
  React.useEffect(() => {
    if (produto !== null)
      //chamando a api
      fetch(`https://ranekapi.origamid.dev/json/api/produto/${produto}`)
        //convertendo a resposta ou a api
        .then((response) => response.json())
        //pedindo para exibir a api
        .then((json) => setDados(json));
  }, [produto]);

  //si dados for igual a null retorna null
  if (dados === null) return null;
  return (
    <div>
      {/*exibindo os dados da api*/}
      <h1>{dados.nome}</h1>
      <p>R$ {dados.preco}</p>
      <img src={dados.fotos[0].src} alt={dados.fotos[0].src} />
    </div>
  );
};

export default Produto;
