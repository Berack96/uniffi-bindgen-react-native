/*
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/
 */
// @ubjs/core publishes ESM types only, so this CommonJS package asks for them as an import.
import type {
  ModuleDefinitions,
  RegisteredPlayer,
} from "@ubjs/core" with { "resolution-mode": "import" };

/** What a generated binding hands to `globalThis.uniffi.open(...)`. */
export type UniffiOpenTarget = string | { name: string } | { path: string };

/** A library opened by the host, waiting for its definitions. */
export interface UniffiJsiLibrary {
  register(definitions: ModuleDefinitions): RegisteredPlayer;
}

/** The shape of `globalThis.uniffi` once the native player is installed. */
export interface UniffiJsiHost {
  open(target: UniffiOpenTarget): UniffiJsiLibrary;
}
