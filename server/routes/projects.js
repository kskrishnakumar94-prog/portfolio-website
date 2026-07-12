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
  {
    id: 2,
    slug: 'volume',
    title: 'Volume — CS50 Problem Set',
    year: '2026',
    stack: ['C'],
    summary:
      'A CS50 exercise: a command-line program that scales the volume of a WAV audio file by directly reading and rewriting its raw binary sample data.',
    link: 'https://github.com/me50/kskrishnakumar94-prog.git',
  },
  {
    id: 3,
    slug: 'readability',
    title: 'Readability — CS50 Problem Set',
    year: '2026',
    stack: ['C'],
    summary:
      'A CS50 exercise: a program that estimates the U.S. grade level needed to understand a piece of text, using the Coleman-Liau readability formula.',
    link: 'https://github.com/me50/kskrishnakumar94-prog.git',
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
