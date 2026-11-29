import { auth } from "./config";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  updatePassword,
  verifyBeforeUpdateEmail,
  onAuthStateChanged,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from "firebase/auth";

export class AuthService {
  getUserData(user) {
    if (!user) {
      return null;
    }

    return {
      $id: user.uid,
      name: user.displayName || "",
      email: user.email,
    };
  }

  async createAccount({ email, password, name }) {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    const user = userCredential.user;

    await updateProfile(user, {
      displayName: name,
    });

    return userCredential;
  }

  async login({ email, password }) {
    return await signInWithEmailAndPassword(auth, email, password);
  }

  async getCurrentUser() {
    return this.getUserData(auth.currentUser);
  }

  async logout() {
    return await signOut(auth);
  }

  async updateName(name) {
    const user = auth.currentUser;

    if (!user) {
      throw new Error("User is not logged in");
    }

    await updateProfile(user, {
      displayName: name,
    });
    return this.getUserData(user);
  }

  async updateEmail({ email, password }) {
    const user = auth.currentUser;

    if (!user) {
      throw new Error("User is not logged in");
    }

    // Re-authenticate before changing email
    const credential = EmailAuthProvider.credential(user.email, password);

    await reauthenticateWithCredential(user, credential);

    // Firebase sends a verification email
    return await verifyBeforeUpdateEmail(user, email);
  }

  async updatePassword({ currentPassword, newPassword }) {
    const user = auth.currentUser;

    if (!user) {
      throw new Error("User is not logged in");
    }

    // Re-authenticate the user
    const credential = EmailAuthProvider.credential(
      user.email,
      currentPassword,
    );

    await reauthenticateWithCredential(user, credential);

    return await updatePassword(user, newPassword);
  }

  // Listen for login/logout changes
  onAuthStateChanged(callback) {
    return onAuthStateChanged(auth, callback);
  }
}

const authService = new AuthService();

export default authService;
