// src/lib/zip/registry.ts
import type { ZipModule } from "@/types/zip.ts";

import { createZipModule } from "./core.ts";
import { resolveYubinbangoAddress } from "./providers/yubinbango.ts";

export const zipRegistry: Record<string, ZipModule> = {
  // 標準の yubinbango プロバイダ
  yubinbango: createZipModule({
    providerName: "yubinbango-data",
    resolveAddress: resolveYubinbangoAddress,
  }),
};
