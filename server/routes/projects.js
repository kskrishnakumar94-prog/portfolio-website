import { Router } from 'express';

const router = Router();

// In a real app this would come from a database.
const projects = [
  {
    id: 1,
    slug: 'restaurant-management',
    title: 'Restaurant Management System',
    year: '2025',
    stack: ['JavaScript', 'HTML', 'CSS', 'SQL'],
    summary:
      'A system for managing day-to-day restaurant operations — handling menu items, orders, and billing in one place.',
    link: 'https://github.com/kskrishnakumar94-prog/restaurant-management.git',
  },
];

router.get('/', (req, res) => {
  res.json({ success: true, data: projects });
});

router.get('/:slug', (req, res) => {
  const project = projects.find((p) => p.slug === req.params.slug);
  if (!project) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }
  res.json({ success: true, data: project });
});

export default router;
