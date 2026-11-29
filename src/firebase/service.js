import { db } from "./config";
import { doc, getDoc, setDoc } from "firebase/firestore";

// Keep only the fields needed by the UI
function slim(item) {
  const {
    id,
    title,
    thumbnail,
    brand,
    price,
    discountPercentage,
    stock,
    rating,
    category,
    description,
    quantity,
  } = item;

  const out = {
    id,
    title,
    thumbnail,
    brand,
    price,
    discountPercentage,
    stock,
    rating,
    category,
    description,
  };

  if (quantity !== undefined) {
    out.quantity = quantity;
  }

  return out;
}

export class Service {
  // Get cart or wishlist items
  async _getItems(collectionName, userId) {
    try {
      const docRef = doc(db, collectionName, userId);

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return docSnap.data().items || [];
      }

      return [];
    } catch (error) {
      console.error("Firebase get error:", error);
      throw error;
    }
  }

  // Save cart or wishlist items
  async _saveItems(collectionName, userId, items) {
    try {
      const docRef = doc(db, collectionName, userId);

      const cleanItems = items.map(slim);

      await setDoc(docRef, {
        items: cleanItems,
      });

      return true;
    } catch (error) {
      console.error("Firebase save error:", error);
      throw error;
    }
  }

  // Cart methods
  getCart(userId) {
    return this._getItems("cart", userId);
  }

  saveCart(userId, items) {
    return this._saveItems("cart", userId, items);
  }

  // Wishlist methods
  getWishlist(userId) {
    return this._getItems("wishlist", userId);
  }

  saveWishlist(userId, items) {
    return this._saveItems("wishlist", userId, items);
  }
}

const service = new Service();

export default service;
