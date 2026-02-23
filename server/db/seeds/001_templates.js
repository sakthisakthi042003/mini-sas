/**
 * @param {import('knex').Knex} knex
 */
export async function seed(knex) {
  await knex('favorites').del()
  await knex('templates').del()

  await knex('templates').insert([
    {
      id: 1,
      name: 'SaaS Analytics Dashboard',
      description:
        'A modern analytics dashboard layout with KPI cards, charts, and filters for subscription metrics.',
      thumbnail_url:
        'https://images.pexels.com/photos/6476584/pexels-photo-6476584.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Dashboard',
    },
    {
      id: 2,
      name: 'Subscription Pricing Page',
      description:
        'Conversion-focused pricing page with three tiers, feature comparisons, and highlighted CTA section.',
      thumbnail_url:
        'https://images.pexels.com/photos/6476588/pexels-photo-6476588.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Marketing',
    },
    {
      id: 3,
      name: 'Team Collaboration Landing',
      description:
        'Hero layout for collaboration tools with testimonials, feature grid, and email capture form.',
      thumbnail_url:
        'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Landing',
    },
    {
      id: 4,
      name: 'User Settings Panel',
      description:
        'Clean settings layout for managing profile, notifications, and billing preferences in one place.',
      thumbnail_url:
        'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Dashboard',
    },
    {
      id: 5,
      name: 'Customer Support Center',
      description:
        'Template for a help center with FAQ accordion, search bar, and categorized support articles.',
      thumbnail_url:
        'https://images.pexels.com/photos/3987286/pexels-photo-3987286.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Support',
    },
  ])
}

