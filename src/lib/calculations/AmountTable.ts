export const roundToTwo = (n: any) =>
    Math.round((n + Number.EPSILON) * 100) / 100;