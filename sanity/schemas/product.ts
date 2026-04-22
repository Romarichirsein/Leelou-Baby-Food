export default {
  name: 'product',
  title: 'Produit',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Nom du produit',
      type: 'string',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    },
    {
      name: 'category',
      title: 'Catégorie',
      type: 'reference',
      to: [{ type: 'category' }],
    },
    {
      name: 'ageRange',
      title: 'Tranche d\'âge',
      type: 'string',
      options: {
        list: [
          { title: '6 mois (Lisse)', value: '6-months' },
          { title: '8-10 mois (Mouliné)', value: '8-10-months' },
          { title: '12 mois+ (Morceaux)', value: '12-months-plus' },
        ],
      },
    },
    {
      name: 'price',
      title: 'Prix (FCFA)',
      type: 'number',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'ingredients',
      title: 'Ingrédients',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'seasonal',
      title: 'Saisonnier',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'isBestSeller',
      title: 'Meilleure vente',
      type: 'boolean',
      initialValue: false,
    },
  ],
}
