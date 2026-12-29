import * as z from "zod";

const ConfigSchema = z.object({
  // `PORT=` in a .env file arrives as "", which z.coerce would turn into 0.
  // Treat blank values as missing so the default applies.
  PORT: z.preprocess((val) => {
    if (typeof val === "string") {
      const trimmed = val.trim();

      return trimmed === "" ? undefined : trimmed;
    }

    return val;
  }, z.coerce.number().int().min(1).max(65535).default(3001)),
});

export type Config = z.infer<typeof ConfigSchema>;

/**
 * Validates environment variables and returns typed config.
 *
 * Takes `env` as an argument instead of reading `process.env`, so tests can
 * pass plain objects without changing global state.
 *
 * @throws If any variable is invalid, so the app fails at startup.
 */
export function loadConfig(env: Record<string, string | undefined>): Config {
  const result = ConfigSchema.safeParse(env);

  if (!result.success) {
    // Report names and reasons only. Never add the received values here:
    // this schema will hold secrets, and errors end up in logs.
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
      .join("; ");

    throw new Error(`Invalid configuration: ${details}`);
  }

  return result.data;
}
