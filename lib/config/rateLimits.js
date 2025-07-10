import { GET } from "@/app/api/admin/getSellers/route";

export const rateLimits = {
  'ORDER_CREATE': {
    interval: 60 * 1000,
    limit: 30,
  },
  LOGIN: {
    interval: 60 * 1000,
    limit: 5,
  },
  DEFAULT: {
    interval: 60 * 1000,
    limit: 100,
  },
  PRODUCT_EDIT: {
    interval: 60 * 1000,
    limit: 10,
  },
  GET_ALL_PRODUCTS: {
    interval: 60 * 1000,
    limit: 20,
  },
  EDIT_ADDRESS: {
    interval: 60 * 1000,
    limit: 10,
  },
  GET_PROFILE: {
    interval: 60 * 1000,
    limit: 15,
  },
  SELLER_LOGIN: {
    interval: 60 * 1000,
    limit: 5,
  },
  SELLER_DATA: {
    interval: 60 * 1000,
    limit: 10,
  },
};
