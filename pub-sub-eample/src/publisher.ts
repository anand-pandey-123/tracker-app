import { publisher } from "./index.js";
import { faker } from "@faker-js/faker";

let id = 0;
const publishMessages = async () => {
  // await publisher.connect();
  setInterval(async () => {
    id++;
    const data1 = simulateBus(100);
    const data2 = simulateBus(102);
    // console.log(data);

    // const data = {
    //   message: "hello",
    // };
    const data = [data1, data2];
    publisher.publish("message", JSON.stringify(data));
  }, 2000);
  // publisher.disconnect();
};

publishMessages();

export function simulateBus(busId: number) {
  const location = {
    busId,
    lat: faker.location.latitude({ min: 20.391897, max: 21.1234 }), // SF area
    lng: faker.location.longitude({ min: 72.913277, max: 78.913277 }),
    speed: faker.number.int({ min: 10, max: 60 }),
    timestamp: Date.now(),
  };
  return location; // here you could publish to Kafka
}
