// ============================================================
// LESSON: Axios and RESTful APIs
// ------------------------------------------------------------
// A REST API gives us data through URLs (called "endpoints").
//   GET    -> read data        (get products)
//   POST   -> create data      (send an order)
//   PUT    -> update data
//   DELETE -> remove data
//
// axios.create() makes ONE client with shared settings, so we
// don't repeat the base URL in every request.
// Fake Store API docs: https://fakestoreapi.com/docs
// ============================================================
import axios from 'axios';

const client = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000, // give up after 10 seconds
});

// GET /products -> array of products
export async function fetchProductsApi() {
  const response = await client.get('/products');
  return response.data; // axios puts the JSON body in .data
}

// GET /products/5 -> one product
export async function fetchProductByIdApi(id) {
  const response = await client.get(`/products/${id}`);
  return response.data;
}

// POST /carts -> "create" an order on the server
// (Fake Store API pretends to save it and sends back an id.)
export async function createOrderApi(order) {
  const response = await client.post('/carts', order);
  return response.data;
}

export default client;
