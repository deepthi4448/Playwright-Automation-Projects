import {test as base, expect, Page } from "@playwright/test";
//this is writing a login fixture 
type Login= {My_LOGIN: string}//My_LOGIN is a user defined fixture name 

export const test = base.extend<Login>(//generic type of defining 
{
     My_LOGIN: async({},use) => {
        console.log("Inside fixture")
        await use("Login successful")
     },
})

export{expect}