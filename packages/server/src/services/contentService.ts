import { DEFAULT_CONTENT } from "@delve/engine";
import config from "../config";
import type { ContentResponse } from "../types";

export function getContent(version?: string): ContentResponse {
  const requestedVersion = version ?? config.contentVersion;

  if (requestedVersion !== DEFAULT_CONTENT.contentVersion) {
    return {
      content: DEFAULT_CONTENT,
      version: DEFAULT_CONTENT.contentVersion,
    };
  }

  return {
    content: DEFAULT_CONTENT,
    version: requestedVersion,
  };
}
