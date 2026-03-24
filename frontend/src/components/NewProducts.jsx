import React, { useState, useEffect } from "react";

// get env var, INVENTORY_API_URL
const INVENTORY_API_URL = process.env.REACT_APP_INVENTORY_API_URL;
console.log("INVENTORY_API_URL: ", INVENTORY_API_URL);

const NewProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await fetch(`${INVENTORY_API_URL}/newproducts`);
        const data = await response.json();
        if (data && data.length > 0) {
          setProducts(data);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };

    getProducts();
  }, []);

  return (
    <div className="container pt-6">
      <h3 className="pb-3">New Arrivals</h3>
      <div>
        <p><em>Cymbal Superstore brings you exciting new products each week!</em></p>
      </div>
      <div className="row pb-3">
        {products.map((product) => (
          <div key={product.id} className="col-md-3">
            <div className="card">
              <img
                className="card-img-top"
                src={product.picture}
                alt="Product"
                style={{ objectFit: "cover", height: "200px" }}
              />
              <div className="card-body">
                <h6 className="card-title"><a href="/newproducts">{product.name}</a></h6>
                <div>
                <span className="card-text">${product.price.toFixed(2)} </span>
                <button type="button" className="btn btn-primary ml-2 p-1">
                  <i className="bi bi-cart-plus"></i>                  
                </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewProducts;
