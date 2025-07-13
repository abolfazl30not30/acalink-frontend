import NextAuth, {User} from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

const backend = process.env.NEXT_PUBLIC_BACKEND_URL!;

const handler = NextAuth({

    providers: [
        GoogleProvider({
            clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
            clientSecret: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_SECRET!,

            authorization: {
                url: "https://accounts.google.com/o/oauth2/v2/auth",
                params: {
                    scope: "openid email profile",
                    response_type: "code",
                    prompt: "consent",
                    access_type: "offline",
                },
            },

            token: {
                async request({ params }) {
                    const res = await fetch(
                        `${backend}/api/Auth/GoogleResponseLogin?code=${params.code}`,
                        { cache: "no-store" }
                    );
                    if (!res.ok) {
                        console.error("Google code exchange failed:", await res.text());
                        throw new Error("Code exchange failed");
                    }
                    const data = await res.json();
                    return {
                        tokens: {
                            access_token: data.token,
                            id_token: data.token,
                            userId: data.userId,
                            email: data.email,
                        },
                    };
                },
            },

            profile(_profile, tokens) {
                const rawId = (tokens as any).userId;
                const id =
                    typeof rawId === "string"
                        ? parseInt(rawId, 10)
                        : typeof rawId === "number"
                            ? rawId
                            : NaN;
                return {
                    id,
                    email: (tokens as any).email,
                    accessToken: (tokens as any).access_token,
                };
            },
        }),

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
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({
                        email: creds.email,
                        password: creds.password,
                    }),
                });

                if (!res.ok) return null;

                const json = await res.json();
                if (!json.token) return null;

                return {
                    id: Number(json.userId),
                    email: json.email,
                    accessToken: json.token,
                };
            },
        }),

    ],

    /* ───────────── persist JWT & session ───────────── */
    callbacks: {
        jwt({token, user}) {
            if (user?.accessToken) token.accessToken = user.accessToken;
            if (user?.id) token.id = Number(user.id);
            return token;
        },
        session({session, token}) {
            if (token.accessToken) session.accessToken = token.accessToken;
            if (token.id) session.user.id = token.id;
            return session;
        },
    },

    secret:process.env.NEXT_PUBLIC_NEXTAUTH_SECRET,
    pages: {signIn: "/sign-in"},

    session: {strategy: "jwt"},
});

export {handler as GET, handler as POST};
