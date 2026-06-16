import { hu } from "./messages/hu";
import { en } from "./messages/en";
import type { Language } from "./types";

export const messages = { hu, en } as const satisfies Record<Language, typeof hu>;

export type { Language, Messages } from "./types";
