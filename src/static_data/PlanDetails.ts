import { planFirst, planFour, planSecond, planThird } from "@/lib";

export const PlanDetails = [
    {
        id: "freePlan",
        title: "Free Plan",
        plan: planFirst,
        price: 0,
        deletePrice: 1999,
        period: "/Year", 

        
    },
    {
        id: "standardPlan",
        title: "Standard Plan",
        plan: planSecond,
        price: 1999,
        deletePrice: 3999,
        period: "/Year", 
    },
    {
        id: "premiumPlan",
        title: "Premium Plan",
        plan: planThird,
        price: 4999,
        deletePrice: 9999,
        period: "/Year", 
    },
    {
        id: "elitePlan",
        title: "Elite Plan",
        plan: planFour,
        price: 12999,
        deletePrice: 24999,
        period: "/Year", 
    },

]