import { Children } from "react";

const data = [{
    "label": 'security',
    "to": "security",
    "children": [
        {
            "label": 'login',
            "to": "login",
        },
        {
            "label": 'signup',
            "to": "signup",
            "children": [
                {
                    "label": "wothJWT",
                    "to": "signupWithJWT"
                },
                {
                    "label": "withoutJWT",
                    "to": "signupWithout"
                }
            ]
        },


    ]
},
{
    "label": "authorisation",
    "to": "authorisation",
    "children": [
        {
            "label": 'roles',
            "to": "roles",
        },
        {
            "label": 'permissions',
            "to": "permissions",
            "children": [
                {
                    "label": "read",
                    "to": "read"
                },
                {
                    "label": "write",
                    "to": "write"
                }]
        }
    ]


}
]

export default data;