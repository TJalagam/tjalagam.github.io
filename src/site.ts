export const site = {
  name: 'Tarini Jalagam',
  description: 'Writing on politics, policy, and public life.',
  email: '',
  // Optional. Add an approved image to public/images/ and set both fields.
  portrait: { path: '', alt: '' },
};

export function pathTo(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
