import { jwtVerify } from "jose";

export const verifyToken = async (token) => {
  try {
    // Sécurité : on vérifie si token existe avant d'accéder à .value
    const tokenString = token?.value || token;

    if (!tokenString || typeof tokenString !== "string") {
      console.log("VerifyToken: No token string found");
      return null;
    }

    const secret = new TextEncoder().encode(process.env.AUTH_SECRET_KEY || "creche2025");
    const { payload } = await jwtVerify(tokenString, secret);
    return payload;
  } catch (error) {
    // En prod, regarde bien ce log dans Vercel
    console.log("Token verification failed:", error.code || error.message);
    return null;
  }
};
