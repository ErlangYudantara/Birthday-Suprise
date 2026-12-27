import { images } from './images'
export type Memory = { image: string; caption: string; date?: string; description?: string }
export const memories: Memory[] = images.memories.map((image, i) => ({ image, caption: `[Caption foto ${i + 1}]` }))