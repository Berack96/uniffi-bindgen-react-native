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

/**
 * `globalThis.uniffi` once the native player is installed, as far as `open`.
 * It also carries `createFinalizationRegistry`, left out here because its
 * callers reach it untyped where Hermes has no `FinalizationRegistry`: the
 * generated bindings, user code (as `docs/src/idioms/gc.md` describes), and
 * the conformance suite's host, through the generated bindings.
 */
export interface UniffiJsiHost {
  open(target: UniffiOpenTarget): UniffiJsiLibrary;
}
