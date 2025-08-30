import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "./prisma";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: {
            username: credentials.username
          },
          include: {
            rent_a_car: true
          }
        });

        if (!user || !user.is_active) {
          return null;
        }

        // Para compatibilidade, verificar se a password é hash ou texto simples
        let isPasswordValid = false;
        
        try {
          // Tentar verificar como hash bcrypt
          isPasswordValid = await bcrypt.compare(credentials.password, user.password_hash);
        } catch (error) {
          // Se falhar, comparar como texto simples (para dados existentes)
          isPasswordValid = credentials.password === user.password_hash;
        }

        if (!isPasswordValid) {
          return null;
        }

        return {
          id: user.id.toString(),
          username: user.username,
          email: user.email,
          role: user.role,
          rent_a_car_id: user.rent_a_car_id,
          rent_a_car: user.rent_a_car
        };
      }
    })
  ],
  session: {
    strategy: "jwt"
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.username = user.username;
        token.role = user.role;
        token.rent_a_car_id = user.rent_a_car_id;
        token.rent_a_car = user.rent_a_car;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!;
        session.user.username = token.username;
        session.user.role = token.role;
        session.user.rent_a_car_id = token.rent_a_car_id;
        session.user.rent_a_car = token.rent_a_car;
      }
      return session;
    }
  },
  pages: {
    signIn: "/login"
  }
};

