import { Request, Response } from "express";
import {
  getAllCountries,
  getCountryByCode,
  getCountriesByRegion,
  searchCountries
} from "../services/countryService";
import { sendResponse } from "../utils/responseHandler";
import { handleError } from "../utils/errorHandler";

export const fetchAllCountries = async (req: Request, res: Response) => {
  try {
    const data = await getAllCountries();
    return sendResponse(res, 200, "Countries fetched successfully", data);
  } catch (error) {
    return handleError(res, error, "Failed to fetch countries");
  }
};

export const fetchCountryByCode = async (req: Request, res: Response) => {
  try {
    const data = await getCountryByCode(req.params.code);
    return sendResponse(res, 200, "Country fetched successfully", data);
  } catch (error) {
    return handleError(res, error, "Failed to fetch country");
  }
};

export const fetchCountriesByRegion = async (req: Request, res: Response) => {
  try {
    const data = await getCountriesByRegion(req.params.region);
    return sendResponse(res, 200, "Countries by region fetched successfully", data);
  } catch (error) {
    return handleError(res, error, "Failed to fetch region countries");
  }
};

export const searchCountry = async (req: Request, res: Response) => {
  try {
    const { name, capital, region, timezone } = req.query;
    const data = await searchCountries({
      name: name as string,
      capital: capital as string,
      region: region as string,
      timezone: timezone as string
    });
    return sendResponse(res, 200, "Countries search completed", data);
  } catch (error) {
    return handleError(res, error, "Failed to search countries");
  }
};
