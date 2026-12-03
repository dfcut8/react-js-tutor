import client from "./client";

export async function getDeliveryOptions() {
  const resultData = (await client.get("/delivery-options")).data;
  // console.log("resultData:", resultData);
  return resultData;
}
