    import NextAuth, {User} from "next-auth";
    import Credentials from "next-auth/providers/credentials";
    import Google from "next-auth/providers/google";

    const backend = process.env.NEXT_PUBLIC_BACKEND_URL!;

    const handler = NextAuth({

        providers: [

            Credentials({
                name: "Credentials",
                credentials: {
                    email: {
                        label: "Email",
                        type: "email",
                        placeholder: "example@email.com"
                    },
                    password: {
                        label: "Password",
                        type: "password"
                    }
                },
                async authorize(creds): Promise<User | null> {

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
                        id: Number(json.userId),
                        email: json.email,
                        accessToken: json.token,
                    };
                },
            }),

            /* ───────────── GOOGLE via ASP.NET backend ───────────── */
            Google({
                clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
                clientSecret: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_SECRET!,
                authorization: `https://localhost:5000/api/Auth/GoogleLogin`,
                async profile(_, tokens) {
                    // ASP.NET will redirect Google OAuth → /GoogleResponseLogin?code=...
                    console.log(tokens.code)
                    const res = await fetch(
                        `https://localhost:5000/api/Auth/GoogleResponseLogin?code=${tokens.code}`
                    );
                    const data = await res.json();
                    console.log(data)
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
                // Type-safe property access
                if (user?.accessToken) token.accessToken = user.accessToken;
                if (user?.id) token.id = Number(user.id);
                return token;
            },
            session({ session, token }) {
                // Type-safe session extension
                if (token.accessToken) session.accessToken = token.accessToken;
                if (token.id) session.user.id = token.id;
                return session;
            },
        },

        pages: { signIn: "/sing-in" },

        session: { strategy: "jwt" },
    });

    export { handler as GET, handler as POST };
