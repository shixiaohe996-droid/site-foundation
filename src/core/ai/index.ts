/**
 * AI seam (off by default: features.aiAdvisor).
 *
 * Plan: implement with @earendil-works/pi-ai calling the Gemini API with a project API key
 * (GEMINI_API_KEY). Never use a personal subscription (e.g. Google AI Ultra) to serve
 * site visitors: that breaks the provider's terms.
 *
 * Rules for any implementation:
 * - Answers about food follow the same health-claim rules as articles (see AGENTS.md).
 * - Questions about symptoms, medication, pregnancy or illness get a "please ask your doctor" reply.
 * - Log usage per user so cost can be capped.
 */
import { siteConfig } from '@/site.config'

export interface AdvisorReply {
  text: string
  /** Paths of site pages the answer is based on. */
  sources: string[]
}

export function isAdvisorEnabled(): boolean {
  return siteConfig.features.aiAdvisor && Boolean(process.env.GEMINI_API_KEY)
}

export async function askAdvisor(_question: string): Promise<AdvisorReply> {
  throw new Error('AI advisor is not implemented yet. See src/core/ai/index.ts.')
}
