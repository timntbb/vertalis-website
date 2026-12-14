export const MAX_JSON_BYTES = 16 * 1024;

export class RequestValidationError extends Error {
  constructor(message = "Invalid request.", readonly status: 400 | 413 | 415 = 400) {
    super(message);
    this.name = "RequestValidationError";
  }
}

/** Count received bytes rather than trusting Content-Length or buffering without a limit. */
export async function readJsonObject(request: Request): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    throw new RequestValidationError("Send a JSON request.", 415);
  }

  const declaredLength = request.headers.get("content-length");
  if (declaredLength && /^\d+$/.test(declaredLength) && Number(declaredLength) > MAX_JSON_BYTES) {
    throw new RequestValidationError("Request is too large.", 413);
  }

  const reader = request.body?.getReader();
  if (!reader) throw new RequestValidationError();

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_JSON_BYTES) {
        throw new RequestValidationError("Request is too large.", 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
  } catch (error) {
    await reader.cancel().catch(() => undefined);
    if (error instanceof RequestValidationError) throw error;
    throw new RequestValidationError();
  } finally {
    reader.releaseLock();
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new RequestValidationError("Invalid JSON request.");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new RequestValidationError();
  }
  return parsed as Record<string, unknown>;
}

type StringFieldOptions = { maxLength: number; required?: boolean; singleLine?: boolean };

export function readStringField(
  body: Record<string, unknown>,
  field: string,
  { maxLength, required = false, singleLine = false }: StringFieldOptions,
): string {
  const raw = body[field];
  if (raw === undefined && !required) return "";
  if (typeof raw !== "string" || raw.length > maxLength) throw new RequestValidationError();
  // Fields used in email headers or contact lines must not contain control characters.
  if (singleLine && /[\p{Cc}\p{Zl}\p{Zp}]/u.test(raw)) throw new RequestValidationError();
  const value = raw.trim();
  if (required && !value) throw new RequestValidationError();
  return value;
}

export function readEmailField(body: Record<string, unknown>): string {
  const email = readStringField(body, "email", { maxLength: 254, required: true, singleLine: true });
  if (!/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(email)) {
    throw new RequestValidationError("A valid email is required.");
  }
  return email;
}
