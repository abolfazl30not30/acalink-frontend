
import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { decode, encode } from "next-auth/jwt";

export const options: NextAuthOptions = {
    providers: [
        Credentials({
            name: "Email & Password",
            credentials: {
                email: { label: "E-mail", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials) return null;

                const res = await fetch(
                    `http://localhost:5000/api/Auth/Login`,
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(credentials),
                    }
                );

                if (!res.ok) return null;
                const data = await res.json(); // { loginReturnType, token, userId, email }
                console.log(data)
                /* Only accept successful loginReturnType */
                if (data.loginReturnType !== 3) return null;

                return {
                    id: String(data.userId),
                    email: data.email,
                    accessToken: data.token,
                };
            },
        }),
        // Google provider _delegating to your ASP-NET endpoint_
        {
            id: "google-link",
            name: "Google",
            type: "oauth",
            authorization: `${process.env.BACKEND_URL}/api/Auth/GoogleLogin`,
            async profile(_: any, tokens: any) {
                /* /api/Auth/GoogleResponseLogin?code=... will redirect here with JWT */
                const res = await fetch(
                    `${process.env.BACKEND_URL}/api/Auth/GoogleResponseLogin?code=${tokens.access_token}`
                );
                const data = await res.json(); // same shape as /Login
                return {
                    id: String(data.userId),
                    email: data.email,
                    accessToken: data.token,
                };
            },
        } as any,
    ],

    session: {
        strategy: "jwt",
    },

    callbacks: {
        async jwt({ token, user }) {
            // Persist backend access token in the JWT
            if (user?.accessToken) token.accessToken = user.accessToken;
            return token;
        },
        async session({ session, token }) {
            // Expose it to the client
            session.accessToken = token.accessToken as string;
            return session;
        },
    },

    pages: {
        signIn: "/auth",
        error: "/auth"
    },
};
