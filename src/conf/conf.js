const conf = {
  appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
  appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
  appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
  appwriteCollectionCartId: String(
    import.meta.env.VITE_APPWRITE_COLLECTION_CART_ID,
  ),
  appwriteCollectionWishlistId: String(
    import.meta.env.VITE_APPWRITE_COLLECTION_WISHLIST_ID,
  ),

  firebaseAuthDomain: String(import.meta.env.VITE_authDomain),
  firebaseProjectId: String(import.meta.env.VITE_projectId),
  firebaseApiKey: String(import.meta.env.VITE_apiKey),
  firebaseStorageBucket: String(import.meta.env.VITE_storageBucket),
  firebaseMessagingSenderId: String(import.meta.env.VITE_messagingSenderId),
  firebaseAppId: String(import.meta.env.VITE_appId),
  firebaseMeasurementId: String(import.meta.env.VITE_measurementId),
};

export default conf;
