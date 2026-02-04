 /* import toast from "react-hot-toast";


const getAllcard = () => {
  const all = localStorage.getItem('cards');
  return all ? JSON.parse(all) : [];
};

const AddCarttt = (cart) => {
  const allcart = getAllcard();

  const exists = allcart.find(item => item.id === cart.id);

  if (exists) {
    toast.error("This book is already in Favourite ❌");
    return;
  }

  // ✅ Only runs if book is NOT in allcart
  allcart.push(cart);
  localStorage.setItem("cards", JSON.stringify(allcart));
  toast.success("Book added to Favourite ✅");
};
const RemoveCart = (id) => {
  let allcart = getAllcard();
  allcart = allcart.filter((item) => item.id !== id);
  localStorage.setItem("cards", JSON.stringify(allcart));
  toast.success("Book removed from Favourite ✅");
};



const getPurchased = () => {
  const purchased = localStorage.getItem("purchased");
  return purchased ? JSON.parse(purchased) : [];
};

// Add book to purchased
const addPurchased = (book) => {
  if (!book) return;

  const purchased = getPurchased();
  const exists = purchased.find((item) => item.id === book.id);

  if (exists) {
    toast.error("You already purchased this book!");
    return;
  }

  purchased.push(book);
  localStorage.setItem("purchased", JSON.stringify(purchased));
  toast.success(`Purchased ${book.name} ✅`);
};
export { AddCarttt, getAllcard,RemoveCart,addPurchased };
  */


import toast from "react-hot-toast";

// Get all favourite books
const getAllcard = () => {
  const all = localStorage.getItem("cards");
  return all ? JSON.parse(all) : [];
};

// Add to favourite
const AddCarttt = (cart) => {
  if (!cart) return;

  const allcart = getAllcard();
  const exists = allcart.find((item) => item?.id === cart?.id);

  if (exists) {
    toast.error("Already added to Favourite ❌");
    return;
  }

  allcart.push(cart);
  localStorage.setItem("cards", JSON.stringify(allcart));
  toast.success("Added to Favourite ✅");
};

// Remove from favourite
const RemoveCart = (id) => {
  let allcart = getAllcard();
  allcart = allcart.filter((item) => item.id !== id);
  localStorage.setItem("cards", JSON.stringify(allcart));
  toast.success("Book removed from Favourite ✅");
};

// Get all purchased books
const getPurchased = () => {
  const purchased = localStorage.getItem("purchased");
  return purchased ? JSON.parse(purchased) : [];
};

// Add book to purchased
const addPurchased = (book) => {
  if (!book) return;

  const purchased = getPurchased();
  const exists = purchased.find((item) => item.id === book.id);

  if (exists) {
    toast.error("You already purchased this book!");
    return;
  }

  purchased.push(book);
  localStorage.setItem("purchased", JSON.stringify(purchased));
  toast.success(`Purchased ${book.name} ✅`);
};

export { getAllcard, AddCarttt, RemoveCart, getPurchased, addPurchased };
