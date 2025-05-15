import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

const backend = process.env.BACKEND_URL!;

const handler = NextAuth({
    providers: [

        Credentials({
            name: "Credentials",
            credentials: { email: "", password: "" },
            async authorize(creds) {
                if (!creds?.email || !creds?.password) return null;

                const res = await fetch(`${backend}/api/Auth/Login`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        email: creds.email,
                        password: creds.password,
                    }),
                });

                if (!res.ok) return null;

                const json = await res.json();       // shape shown in your doc
                if (!json.token) return null;

                return {
                    id: json.userId,                   // <- will become token.sub
                    email: json.email,
                    accessToken: json.token,
                };
            },
        }),

        /* ───────────── GOOGLE via ASP.NET backend ───────────── */
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            authorization: `${backend}/api/Auth/GoogleLogin`,
            async profile(_, tokens) {
                // ASP.NET will redirect Google OAuth → /GoogleResponseLogin?code=...
                const res = await fetch(
                    `${backend}/api/Auth/GoogleResponseLogin?code=${tokens.code}`
                );
                const data = await res.json();
                return {
                    id: data.userId,
                    email: data.email,
                    accessToken: data.token,
                };
            },
        }),
    ],

    /* ───────────── persist JWT & session ───────────── */
    callbacks: {
        jwt({ token, user }) {
            if (user?.accessToken) token.accessToken = user.accessToken;
            if (user?.id) token.id = user.id;
            return token;
        },
        session({ session, token }) {
            session.user.id = token.id as number;
            session.accessToken = token.accessToken as string;
            return session;
        },
    },

    pages: { signIn: "/auth" },

    session: { strategy: "jwt" },
});

export { handler as GET, handler as POST };
