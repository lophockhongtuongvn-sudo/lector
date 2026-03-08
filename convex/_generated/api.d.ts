/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as auth from "../auth.js";
import type * as care from "../care.js";
import type * as comments from "../comments.js";
import type * as debug from "../debug.js";
import type * as dogs from "../dogs.js";
import type * as guides from "../guides.js";
import type * as http from "../http.js";
import type * as migrations from "../migrations.js";
import type * as quizzes from "../quizzes.js";
import type * as router from "../router.js";
import type * as seeder from "../seeder.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  auth: typeof auth;
  care: typeof care;
  comments: typeof comments;
  debug: typeof debug;
  dogs: typeof dogs;
  guides: typeof guides;
  http: typeof http;
  migrations: typeof migrations;
  quizzes: typeof quizzes;
  router: typeof router;
  seeder: typeof seeder;
  users: typeof users;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
