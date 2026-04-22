import { groq } from 'next-sanity'

export const productsQuery = groq`*[_type == "product"] {
  _id,
  title,
  "slug": slug.current,
  price,
  description,
  ageRange,
  ingredients,
  "image": image.asset->url,
  seasonal,
  isBestSeller,
  category->{
    title,
    "slug": slug.current
  }
}`

export const categoriesQuery = groq`*[_type == "category"] {
  _id,
  title,
  "slug": slug.current,
  description
}`

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(_createdAt desc) {
  _id,
  name,
  role,
  content,
  "image": image.asset->url,
  rating
}`
