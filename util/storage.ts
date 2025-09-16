import EncryptedStorage from "react-native-encrypted-storage";

export async function saveToken(token: string) {
  await EncryptedStorage.setItem("auth_token", token);
}

export async function getToken(): Promise<string | null> {
  return await EncryptedStorage.getItem("auth_token");
}

export async function clearToken() {
  await EncryptedStorage.removeItem("auth_token");
}
