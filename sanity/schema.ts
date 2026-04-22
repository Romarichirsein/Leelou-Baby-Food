import { type SchemaTypeDefinition } from 'sanity'
import product from './schemas/product'
import category from './schemas/category'
import testimonial from './schemas/testimonial'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [product, category, testimonial],
}
