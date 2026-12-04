// @ts-check
import { appRoot } from "@prisma/composer";
import freebieRadarService from "./service.mjs";

export default appRoot("free-haoyanmao", ({ provision }) => {
  provision(freebieRadarService, { id: "freebieradar" });
});
