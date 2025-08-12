import { Router } from "express";
import {
  fetchAllCountries,
  fetchCountryByCode,
  fetchCountriesByRegion,
  searchCountry
} from "../controller/countryController";

const router = Router();

// specific routes first
router.get("/search", searchCountry);
router.get("/region/:region", fetchCountriesByRegion);

// general routes
router.get("/", fetchAllCountries);
router.get("/:code", fetchCountryByCode);

export default router;
