import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import axios from "axios";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    user: {
      id: string;
      googleId: string;
      email: string;
      name: string;
      image?: string;
    };
  }

  interface User {
    googleId?: string;
  }
}

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: {
    strategy: "jwt" as const,
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, account }: any) {
      if (account?.provider === "google" && user) {
        try {
          // Sync user with backend and get backend JWT
          console.log("Syncing user with backend...");
          console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);

          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/users/sync`,
            {
              googleId: account.providerAccountId,
              email: user.email,
              name: user.name,
              avatar: user.image,
            }
          );

          // Store backend JWT token in user object
          user.googleId = account.providerAccountId;
          user.backendToken = response.data.token; // Store backend JWT

          console.log("Backend JWT token:", response.data.token);
        } catch (error) {
          console.error("Error syncing user with backend:", error);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user }: any) {
      if (user?.backendToken) {
        token.accessToken = user.backendToken;
        token.googleId = user.googleId;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }: any) {
      if (session.user) {
        session.accessToken = token.accessToken;
        session.user.id = token.id as string;
        session.user.googleId = token.googleId as string;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export const { auth, handlers, signIn, signOut } = NextAuth(authOptions);
