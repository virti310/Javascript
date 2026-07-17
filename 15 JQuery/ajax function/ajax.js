function ProductsList() {
    $.ajax({
      url: "https://fakestoreapi.com/products",
      method: "get",
      dataType: "json",
      contentType: "application/json; charset=UTF-8",
      success: function (response) {
          $("#ProductListRows").empty();
        for (const item of response) {
          var ProductCol = ` <div class="col-md-3 my-3">
                  <div class="card text-center">
                      <img src="${item.image}" class="card-img-top" alt="...">
                      <div class="card-body">
                          <h5 class="card-title">${item.title}</h5>
                          <p class="card-text">${item.price}</p>
                          <p class="card-text">${item.category}</p>
                          <p class="card-text">Rating :- ${item.rating.rate}</p>
                          <a href="#" class="btn btn-primary">View Detail</a>
                      </div>
                  </div>
              </div>`;
          $("#ProductListRows").append(ProductCol);
        }
        console.log(response);
      },
      error: function (err) {
        console.error(err);
      },
    });
  }
  