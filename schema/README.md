# GuardPulse V2 Schema & Golden-Vector Suite

Single-source-of-truth JSON Schemas (Draft 2020-12), cryptographic golden vectors, and deterministic multi-language codegen stubs for GuardPulse Laptop.

## Layout

- `v2/`
  - `control-snapshot.schema.json` — `devices/{deviceId}/control/v2` (V2 core + additive V2.1 laptop fields)
  - `sync-protocol.schema.json` — `devices/{deviceId}/sync` (`desired`, `applied`, `runtime`, `stateSeq`)
  - `pipe-ipc.schema.json` — Named-pipe JSON-line protocol (`guardpulse-laptop-agent`)
  - `browser-native-msg.schema.json` — MV3 Extension ↔ `GuardPulse.NativeHost.exe` stdio JSON protocol
  - `e2ee-envelope.schema.json` — Versioned `X25519 + HKDF-SHA256 + AES-256-GCM` envelope
- `golden/`
  - `control-v2-valid.json` — Valid complete V2 + V2.1 snapshot
  - `pin-hash-pbkdf2-600k.json` — Real PBKDF2-HMAC-SHA256 600,000-iteration PIN vector
  - `package-keys-vectors.json` — Unpadded RFC 4648 base64url key vectors
  - `e2ee-x25519-vectors.json` — Real X25519 + HKDF-SHA256 + AES-256-GCM vector
- `codegen/`
  - `generate.mjs` — Zero-dependency deterministic emitter (C# AOT, Kotlin DTOs, TypeScript interfaces)
  - `validate.mjs` — Validates schema JSONs, golden invariants, crypto vectors, and codegen determinism
- `generated/` — Emitted stubs (`ControlSnapshotV2.g.cs`, `ControlSnapshotV2.g.kt`, `guardpulse-v2.g.d.ts`)

## Usage

Requires Node.js >= 20 (no npm packages required):

```bash
node schema/codegen/generate.mjs && node schema/codegen/validate.mjs
```

All files use LF line endings.
