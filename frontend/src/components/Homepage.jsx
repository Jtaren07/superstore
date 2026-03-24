import React from "react";
import { Link } from "react-router-dom";

const Homepage = () => {
  return (
    <div className="container pt-6">
      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <img
              className="card-img-top"
              src="/images/cooking.avif"
              alt="New Arrivals"
            />
            <div className="card-body">
              <h5 className="card-title">
                {" "}
                <Link to="/newproducts">🫑 New Arrivals!</Link>
              </h5>
              <p className="card-text">
                Cymbal Superstore brings you exciting new and local products
                each week.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <h5>Popular Aisles</h5>
          <div className="row">
            <div className="col-md-4">
              <div className="card">
                <div className="card-body pb-2">
                  <img
                    src="/images/cereal.png"
                    className="card-img-top"
                    alt="Cereal"
                  />
                  <p className="card-text">
                    <Link to="/breakfast">Breakfast</Link>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <div className="card-body pb-2">
                  <img
                    src="/images/popsicles.png"
                    className="card-img-top"
                    alt="Frozen"
                  />
                  <p className="card-text">
                    <a href="/">Frozen</a>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <div className="card-body pb-2">
                  <img
                    src="/images/strawberries.png"
                    className="card-img-top"
                    alt="Fruit"
                  />
                  <p className="card-text">
                    <a href="/">Fruit</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row pt-2">
            <div className="col-md-4">
              <div className="card">
                <div className="card-body pb-2">
                  <img
                    src="/images/cheese.png"
                    className="card-img-top"
                    alt="Cereal"
                  />
                  <p className="card-text">
                    <a href="/">Dairy</a>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <div className="card-body pb-2">
                  <img
                    src="/images/pasta.png"
                    className="card-img-top"
                    alt="Frozen"
                  />
                  <p className="card-text">
                    <a href="/">Pantry</a>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <div className="card-body pb-2">
                  <img
                    src="/images/lettuce.png"
                    className="card-img-top"
                    alt="Vegetables"
                  />
                  <p className="card-text">
                    <a href="/">Vegetables</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="card-body">
              <p>
                🎒 <strong>Back to School:</strong> We're here for you and your
                family's end of summer needs. <a href="">Shop now</a> for back
                to school supplies including <a href="">20% off backpacks</a>{" "}
                and <a href="">30% off snack multipacks.</a>
                <p className="pt-1">
                  🌽 <strong>New to grilling?</strong> Check out{" "}
                  <a href="">the August edition of Superstore Today</a> for a
                  step by step guide!
                </p>
              </p>{" "}
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-6">
          <h5>
            <a href="">Shop Deals!</a>
          </h5>
          <div className="row">
            <div className="col-md-6">
              <div className="card">
                <div className="card-body pb-2">
                  <img
                    src="/images/apple-pie.jpg"
                    className="list-group-item-img img-fluid"
                    alt="30% off select bakery items!"
                    height="50%"
                  />
                  <button type="button" className="btn btn-primary mt-1">
                    <span className="small">
                      <i className="bi bi-scissors"></i> 30% off bakery
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card">
                <div className="card-body pb-2">
                  <img
                    src="/images/marshmallow.png"
                    className="list-group-item-img img-fluid"
                    alt="40% off end of summer snacks!"
                  />

                  <button type="button" className="btn btn-primary mt-1">
                    <span className="small">
                      <i className="bi bi-scissors"></i> 20% off s'mores
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <h5>
            <a href="">📍 My Cymbal</a>
          </h5>
          <div className="row">
            <div className="col-md-5">
              <p className="card-text small">
                <a href="">465 Turret Avenue, Columbus, OH 43201</a>
              </p>
              <p className="small"><strong>Store Hours:</strong></p>
              <ul className="small">
                <li>Sunday: 9AM-9PM</li>
                <li>Monday: 7AM-11PM</li>
                <li>Tuesday: 7AM-11PM</li>
                <li>Wednesday: 7AM-11PM</li>
                <li>Thursday: 7AM-11PM</li>
                <li>Friday: 7AM-11PM</li>
                <li>Saturday: 7AM-9PM</li>
              </ul>
            </div>
            <div class="col-md-7">
                <div class="card-body pb-6">
                  <img
                    src="/images/map.png"
                    class="card-img-top img-fluid"
                    alt="Map of My Cymbal"
                    width="200px"
                  />
                </div>
         
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
