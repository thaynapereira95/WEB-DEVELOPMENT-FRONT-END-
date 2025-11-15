const container = document.getElementById('container');

fetch('https://rickandmortyapi.com/api/character')
  .then(response => response.json())
  .then(data => {
    data.results.forEach(personagem => {
      const cartao = document.createElement('div');
      cartao.classList.add('cartao');

      cartao.innerHTML = `
        <img src="${personagem.image}" alt="${personagem.name}">
        <h2>${personagem.name}</h2>
        <p>Status: ${personagem.status}</p>
      `;

      container.appendChild(cartao);
    });
  })
  .catch(error => console.error('Erro ao carregar:', error));
