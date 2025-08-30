import NextAuth from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      username: string
      email: string
      role: string
      rent_a_car_id?: number
      rent_a_car?: {
        id: number
        nome: string
      }
    }
  }

  interface User {
    id: string
    username: string
    email: string
    role: string
    rent_a_car_id?: number
    rent_a_car?: {
      id: number
      nome: string
    }
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    username: string
    role: string
    rent_a_car_id?: number
    rent_a_car?: {
      id: number
      nome: string
    }
  }
}

