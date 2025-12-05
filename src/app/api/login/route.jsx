"use server"

import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'


export async function POST(request) {
    const data = await request.json()
    console.log("Data from next JS api/login", data)
    // Getting the already available cookies from the user's browser
    const authToken = cookies().get("auth-token")

    // Setting the cookies for first time login and storing them
    cookies().set({
        name:'auth-token',
        value: 'abc',
        httpOnly: true, // Limit client side JS. No jsx returned
        sameSite: 'strict',
        secure: process.env.NODE_ENV !== 'development',
        maxAge: 3600
    })

    return NextResponse.json({"hello": "world"}, {status: 200})
}