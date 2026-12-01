# Week 8 Shop – Advanced React Native

A small shopping app that covers **every topic from Week 8** in one place:
custom components, user input, validation, Axios/REST, saving data (CRUD), Redux, and multi-screen navigation.

> **No setup needed.** Reviews are saved on the device with AsyncStorage instead of Firebase, so there is no account or config to fill in.

## How to run

```bash
npm install
npx expo start
```

Then press **a** (Android), **i** (iOS), **w** (web), or scan the QR code with Expo Go.

---

## Where each lesson lives

### Part 1 – Interactive Apps

| Lesson | What to look at |
| --- | --- |
| **Creating our own custom components** | [AppButton](src/components/AppButton.js), [AppTextInput](src/components/AppTextInput.js), [Chip](src/components/Chip.js), [ProductCard](src/components/ProductCard.js), [ScreenMessage](src/components/ScreenMessage.js) |
| **Types of user input** | [CheckoutScreen](src/screens/CheckoutScreen.js): TextInput (normal, email, phone, multiline), Switch, Chip choice, checkbox · [ProductsScreen](src/screens/ProductsScreen.js): search box, category filter, pull to refresh · [ReviewsScreen](src/screens/ReviewsScreen.js): star rating |
| **Handling and validating user input** | [validation.js](src/utils/validation.js) + the `handleChange` / `handleSubmit` functions in [CheckoutScreen](src/screens/CheckoutScreen.js) |

### Part 2 – Data-Powered Apps

| Lesson | What to look at |
| --- | --- |
| **Axios and RESTful APIs** | [api/client.js](src/api/client.js): GET all products, GET one product, POST an order |
| **Creating and reading data** (Firebase lesson, done with AsyncStorage) | `addReview` + `getReviews` in [reviewsStorage.js](src/storage/reviewsStorage.js) |
| **Updating and deleting data** | `updateReview` + `deleteReview` in [reviewsStorage.js](src/storage/reviewsStorage.js), used by the Edit/Delete buttons in [ReviewsScreen](src/screens/ReviewsScreen.js) |

### Part 3 – Redux Store

| Lesson | What to look at |
| --- | --- |
| **Setting up Redux** | [store.js](src/store/store.js) + `<Provider>` in [App.js](App.js) |
| **Reading and manipulating the store** | [cartSlice.js](src/store/cartSlice.js) (reducers + selectors), `useSelector` / `useDispatch` in [CartScreen](src/screens/CartScreen.js) |
| **API data in Redux** | [productsSlice.js](src/store/productsSlice.js): `createAsyncThunk` with pending / fulfilled / rejected |

---

## Key ideas, explained simply

**Props**: settings you pass into a component, e.g. `<AppButton title="Buy" variant="danger" />`.

**State (`useState`)**: data that belongs to **one** screen, e.g. what's typed in the search box.

**Redux store**: data that **many** screens share, e.g. the cart.
- Read it: `const count = useSelector(selectCartCount)`
- Change it: `dispatch(addToCart({ product }))`

**Controlled input**: the TextInput's text comes from state, and typing updates that state.
```js
<TextInput value={name} onChangeText={setName} />
```

**Validation**: a function that returns an object of errors. An empty object `{}` means the form is valid.

**Axios**: makes HTTP requests. `axios.get(url)` reads data and `axios.post(url, data)` sends data. The JSON response is in `response.data`.

**CRUD with AsyncStorage**: AsyncStorage only stores text, so we turn our array into text with `JSON.stringify` and back with `JSON.parse`.
| Action | How |
| --- | --- |
| Create | load list → add new item → save |
| Read | load list → `filter` by productId |
| Update | load list → `map` and change the matching id → save |
| Delete | load list → `filter` out the matching id → save |

*Firebase Firestore uses the same four ideas, but stores data in the cloud instead of on the phone: `addDoc`, `getDocs`, `updateDoc` and `deleteDoc`.*

**Async screens always have 3 states**: loading (spinner), error (message + retry) and success (show the data).

---

## Navigation map

```
RootStack
 ├── Main (Drawer ☰)
 │    ├── Home
 │    └── Shop (Bottom Tabs)
 │         ├── Products   ← GET /products, search, filter
 │         ├── Cart       ← Redux, badge shows item count
 │         └── Favorites  ← Redux
 ├── ProductDetails       ← GET /products/:id
 ├── Reviews              ← CRUD saved with AsyncStorage
 └── Checkout             ← form + validation + POST /carts
```

---

## Assignment checklist

- [x] Multiple screens (Home, Products, Details, Cart, Favorites, Checkout, Reviews)
- [x] Complex navigation (Stack + Drawer + Tabs, nested, passing params)
- [x] REST API integration with Axios (GET + POST)
- [x] Loading, error and retry states
- [x] Custom reusable components
- [x] User input and validation
- [x] Redux Toolkit global state
- [x] Create, read, update and delete saved data (AsyncStorage)
