import type { ProductKey } from "@/lib/products";
import { dozevozes } from "./dozevozes";
import { growth } from "./growth";
import { presence } from "./presence";
import { studio } from "./studio";
import type { Flow } from "./types";

export const FLOWS: Record<ProductKey, Flow> = { presence, growth, studio, "12vozes": dozevozes };
