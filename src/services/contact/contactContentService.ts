import { CONTACT_STATIC_CONTENT } from '../../data/contact.static'
import type { ContactContent } from '../../types/contact'

export interface ContactContentService {
  getContactContent: () => Promise<ContactContent>
}

export class StaticContactContentService implements ContactContentService {
  async getContactContent(): Promise<ContactContent> {
    return Promise.resolve(CONTACT_STATIC_CONTENT)
  }
}

export class ApiContactContentService implements ContactContentService {
  async getContactContent(): Promise<ContactContent> {
    throw new Error('API contact content service is not implemented yet.')
  }
}

export function createContactContentService(): ContactContentService {
  const mode = import.meta.env.VITE_CONTACT_CONTENT_MODE

  if (mode === 'api') {
    return new ApiContactContentService()
  }

  return new StaticContactContentService()
}
