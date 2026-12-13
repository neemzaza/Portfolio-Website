import {
  fetchContactData,
  fetchPortfolioData,
  fetchTechstackData,
} from "./dataGetter";
import type {
  IContact,
  IPortfolioArray,
  ITechstackArray,
} from "../types/portfolio";

export async function getTechstack(): Promise<ITechstackArray> {
  // TODO(Later): replace fetchTechstackData() with MongoDB query
  return fetchTechstackData();
}

export async function getPortfolio(): Promise<IPortfolioArray> {
  // TODO(Later): replace fetchPortfolioData() with MongoDB query
  return fetchPortfolioData();
}

export async function getContacts(): Promise<IContact[]> {
  // TODO(Later): replace fetchContactData() with MongoDB query if stored in DB
  return fetchContactData();
}
