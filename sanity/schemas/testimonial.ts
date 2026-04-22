export default {
  name: 'testimonial',
  title: 'Témoignage',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nom du parent',
      type: 'string',
    },
    {
      name: 'role',
      title: 'Rôle (ex: Maman de Leelou)',
      type: 'string',
    },
    {
      name: 'content',
      title: 'Message',
      type: 'text',
    },
    {
      name: 'image',
      title: 'Photo / Capture d\'écran',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'rating',
      title: 'Note (1-5)',
      type: 'number',
      validation: (Rule: any) => Rule.min(1).max(5),
    },
  ],
}
