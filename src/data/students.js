// Students in the admin search table
export const STUDENTS = [
  { roll: '101', name: 'Arjun Sharma', group: '10-A', gpa: 8.5, groupBadge: 'pixel-badge', gpaBadge: 'pixel-badge pixel-badge-gold' },
  { roll: '102', name: 'Riya Kapoor', group: '10-A', gpa: 9.1, groupBadge: 'pixel-badge', gpaBadge: 'pixel-badge pixel-badge-gold' },
  { roll: '201', name: 'Rahul Sharma', group: '10-B', gpa: 7.8, groupBadge: 'pixel-badge pixel-badge-blue', gpaBadge: 'pixel-badge' },
  { roll: '202', name: 'Priya Singh', group: '10-B', gpa: 9.5, groupBadge: 'pixel-badge pixel-badge-blue', gpaBadge: 'pixel-badge pixel-badge-gold' },
  { roll: '301', name: 'Ananya Patel', group: '11-A', gpa: 8.9, groupBadge: 'pixel-badge', gpaBadge: 'pixel-badge pixel-badge-gold' },
  { roll: '401', name: 'Vikram Malhotra', group: '12-A', gpa: 9.3, groupBadge: 'pixel-badge pixel-badge-blue', gpaBadge: 'pixel-badge pixel-badge-gold' },
]

export const GROUP_OPTIONS = [
  { value: 'ALL', label: 'All Groups & Sections' },
  { value: '10-A', label: 'Class 10 - Section A' },
  { value: '10-B', label: 'Class 10 - Section B' },
  { value: '11-A', label: 'Class 11 - Section A' },
  { value: '12-A', label: 'Class 12 - Section A' },
]

// value = the lowest GPA allowed
export const GRADE_OPTIONS = [
  { value: 'ALL', label: 'All Grade Tiers' },
  { value: '9.0', label: 'Distinction (>= 9.0 GPA)' },
  { value: '8.0', label: 'First Class (>= 8.0 GPA)' },
  { value: '7.0', label: 'Second Class (>= 7.0 GPA)' },
]
