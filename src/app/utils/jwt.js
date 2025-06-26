import { jwtVerify } from "jose";

export const verifyToken = async (token) => {
    try {
        const secret = new TextEncoder().encode(process.env.AUTH_SECRET_KEY || '');
        const { payload } = await jwtVerify(token.value, secret);
        return payload;
    } catch (error) {
        console.log("Token verification failed", error);
        return null;
    }
};
