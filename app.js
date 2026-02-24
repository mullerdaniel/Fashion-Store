document.addEventListener("DOMContentLoaded", () => {

  const API = "https://api.escuelajs.co/api/v1";

  const featured = document.getElementById("featured-list");
  const productsList = document.getElementById("products-list");
  const categorySelect = document.getElementById("category-filter");
  const detail = document.getElementById("product-detail");


  function mostrarProdutos(produtos, container){

    container.innerHTML = "";

    produtos.forEach(p => {

      container.innerHTML += `
        <article class="card">

          <div class="card-img-wrapper">
            <img src="${p.images[0]}" class="card-img">
          </div>

          <div class="card-content">

            <span class="card-category">
              ${p.category.name}
            </span>

            <h3 class="card-title">
              ${p.title}
            </h3>

            <div class="card-footer">

              <span class="card-price">
                R$ ${p.price}
              </span>

              <a href="detail.html?id=${p.id}"
                 class="btn-primary btn-small">
                 Ver Detalhes
              </a>

            </div>

          </div>

        </article>
      `;
    });
  }



  if(featured){

    fetch(API + "/products")
      .then(res => res.json())
      .then(data => {

        mostrarProdutos(data.slice(0,3), featured);

      });

  }


  // MENU → mostrar todos produtos

  if(productsList){

    fetch(API + "/products")
      .then(res => res.json())
      .then(data => {

        mostrarProdutos(data, productsList);

      });

  }



  // CARREGAR CATEGORIAS
 
  if(categorySelect){

    fetch(API + "/categories")
      .then(res => res.json())
      .then(cats => {

        cats.forEach(cat => {

          categorySelect.innerHTML += `
            <option value="${cat.id}">
              ${cat.name}
            </option>
          `;

        });

      });

  }

  // FILTRO POR CATEGORIA

  window.filterProducts = function(id){

    if(!id){

      fetch(API + "/products")
        .then(res => res.json())
        .then(data => mostrarProdutos(data, productsList));

    }else{

      fetch(API + "/products/?categoryId=" + id)
        .then(res => res.json())
        .then(data => mostrarProdutos(data, productsList));

    }

  }


  if(detail){

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    fetch(API + "/products/" + id)
      .then(res => res.json())
      .then(p => {

        detail.innerHTML = `
          <img src="${p.images[0]}" class="detail-img">

          <div class="detail-info">

            <span class="card-category">
              Categoria: ${p.category.name}
            </span>

            <h1>${p.title}</h1>

            <div class="detail-price">
              R$ ${p.price}
            </div>

            <p class="detail-description">
              ${p.description}
            </p>

          </div>
        `;
      });

  }

});



// TEMA CLARO / ESCURO

function toggleTheme(){

  const html = document.documentElement;

  const atual = html.getAttribute("data-theme");

  const novo = atual === "light" ? "dark" : "light";

  html.setAttribute("data-theme", novo);

  localStorage.setItem("theme", novo);

}