// ============================================================
// LESSON: Creating, Reading, Updating and Deleting data (CRUD)
// ------------------------------------------------------------
// We save reviews with AsyncStorage: a simple key -> value
// storage that lives ON THE DEVICE. No account or setup needed,
// and the data is still there after you close the app.
//
// AsyncStorage only stores TEXT, so we:
//   save -> JSON.stringify(array)  (array -> text)
//   load -> JSON.parse(text)       (text  -> array)
//
// All reviews are kept in ONE array under the key "reviews":
//   [{ id: '1733...', productId: 1, name: 'Sara', rating: 5, comment: '...', createdAt: 1733... }]
// ============================================================
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'reviews';

// helpers: load / save the whole list
async function loadAll() {
  const text = await AsyncStorage.getItem(KEY);
  return text ? JSON.parse(text) : []; // nothing saved yet -> empty list
}

async function saveAll(reviews) {
  await AsyncStorage.setItem(KEY, JSON.stringify(reviews));
}

// CREATE -> add a new review with a unique id
export async function addReview({ productId, name, rating, comment }) {
  const reviews = await loadAll();
  const newReview = {
    id: Date.now().toString(), // simple unique id
    productId,
    name,
    rating,
    comment,
    createdAt: Date.now(),
  };
  await saveAll([...reviews, newReview]);
}

// READ -> only this product's reviews, newest first
export async function getReviews(productId) {
  const reviews = await loadAll();
  return reviews
    .filter((r) => r.productId === productId)
    .sort((a, b) => b.createdAt - a.createdAt);
}

// UPDATE -> replace the fields of the review with this id
export async function updateReview(id, changes) {
  const reviews = await loadAll();
  const updated = reviews.map((r) => (r.id === id ? { ...r, ...changes } : r));
  await saveAll(updated);
}

// DELETE -> keep every review EXCEPT the one with this id
export async function deleteReview(id) {
  const reviews = await loadAll();
  await saveAll(reviews.filter((r) => r.id !== id));
}
