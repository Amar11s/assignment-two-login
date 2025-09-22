export async function mockLogin(username: string, password: string) {
  return new Promise<{ token: string }>((resolve, reject) => {
    setTimeout(() => {
      if (username === "admin" && password === "1234") {
        const fakeToken =
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.admin.payload.signature";
        resolve({ token: fakeToken });
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 1000); 
  });
}
