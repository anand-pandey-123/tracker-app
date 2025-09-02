import { Redis } from "ioredis";
// const lat = faker.location.latitude();
// const long = faker.location.longitude();
// console.log(lat, long);
export const redis = new Redis();
export const publisher = new Redis();
export const subscriber = new Redis();
//# sourceMappingURL=index.js.map