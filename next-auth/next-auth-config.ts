import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextauthconfig : NextAuthOptions = {
    providers:[
        Credentials({
            name: "fresh cart",
            credentials: {
                email: {label: "Email" , type: "email"},
                password: {label: "Password", type: "password"}
            },
            authorize:async function(credentials) {
                const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", 
                    {
                      method: "POST",
                      body: JSON.stringify(credentials),
                      headers: {
                                 "Content-Type": "application/json"
                        },
                    },
                );

                const finalResponse = await res.json();
                if (finalResponse.message !== "success") {
                    return {
                        name: finalResponse.user.name,
                        email: finalResponse.user.email,
                        userTokenFromBackEnd: finalResponse.token
                    }
                } else {
                    return null;
                }
                return finalResponse.user
            } 
        })
    ],

    pages:{
        signIn: "/login"
    },

    callbacks: {
        jwt (params) {

            if (params.user) {

            params.token.userTokenFromBackEnd = params.user.userTokenFromBackEnd;

            }
           

            return params.token;
        },  

        session(params) {

            console.log("params from session", params);

            /* params.session.userGender = params.user.userGender; */

            return params.session;
        },
    },

    session : {
        maxAge : 60*60*24
    }

}