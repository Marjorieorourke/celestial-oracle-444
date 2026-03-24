const blockedPatterns = [/self-harm/i, /kill myself/i, /harm someone/i];

export function assertSafePrompt(input: string) {
  for (const pattern of blockedPatterns) {
    if (pattern.test(input)) {
      throw new Error("Prompt requires safety escalation");
    }
  }
}
