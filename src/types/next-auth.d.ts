import "next-auth";
import {DefaultSession} from "next-auth";

declare module "next-auth" {
    interface User {
        accessToken?: string;
        id: number;
    }

    interface Session {
        accessToken?: string;
        user: {
            id: number;
        } & DefaultSession["user"];
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        accessToken?: string;
        id?: number;
    }
}

