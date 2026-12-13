// Each class card on the Attendance page. The id is used in the address: /admin/classes/10-A
export const CLASSES = [
  { id: '10-A', name: 'Class 10 - Section A', students: 25, iconClass: 'bg-secondary text-white', badgeClass: 'pixel-badge pixel-badge-blue', titleClass: 'text-secondary' },
  { id: '10-B', name: 'Class 10 - Section B', students: 24, iconClass: 'bg-primary text-white', badgeClass: 'pixel-badge', titleClass: 'text-primary' },
  { id: '11-A', name: 'Class 11 - Section A', students: 28, iconClass: 'bg-gold-accent text-on-bg', iconStyle: { backgroundColor: '#d4a73e' }, badgeClass: 'pixel-badge pixel-badge-gold', titleClass: 'text-on-bg' },
  { id: '12-A', name: 'Class 12 - Section A', students: 30, iconClass: 'bg-tertiary text-white', badgeClass: 'pixel-badge', titleClass: 'text-tertiary' },
]

// Attendance roster shown on a class page (the old site showed this same list for every class)
// color picks the badge style: '' = green, 'blue', 'gold'
export const ROSTER = [
  { roll: 1, name: 'Rahul Sharma', attendance: 92, color: '' },
  { roll: 2, name: 'Aman Kumar', attendance: 87, color: 'blue' },
  { roll: 3, name: 'Priya Singh', attendance: 95, color: 'gold' },
  { roll: 4, name: 'Rohan Verma', attendance: 78, color: '' },
  { roll: 5, name: 'Ananya Patel', attendance: 91, color: '' },
  { roll: 6, name: 'Vikram Malhotra', attendance: 84, color: 'blue' },
  { roll: 7, name: 'Sneha Reddy', attendance: 96, color: 'gold' },
  { roll: 8, name: 'Arjun Das', attendance: 89, color: '' },
  { roll: 9, name: 'Bhavna Joshi', attendance: 93, color: '' },
  { roll: 10, name: 'Chirag Mehta', attendance: 82, color: 'blue' },
  { roll: 11, name: 'Divya Nair', attendance: 90, color: '' },
  { roll: 12, name: 'Eshwar Rao', attendance: 88, color: '' },
  { roll: 13, name: 'Farhan Khan', attendance: 94, color: 'gold' },
  { roll: 14, name: 'Gaurav Gupta', attendance: 81, color: '' },
  { roll: 15, name: 'Harini Iyer', attendance: 97, color: 'gold' },
  { roll: 16, name: 'Ishaan Saxena', attendance: 86, color: '' },
  { roll: 17, name: 'Jahnavi Shah', attendance: 92, color: '' },
  { roll: 18, name: 'Karthik Pillai', attendance: 85, color: 'blue' },
  { roll: 19, name: 'Kavya Deshmukh', attendance: 91, color: '' },
  { roll: 20, name: 'Lokesh Choudhary', attendance: 79, color: '' },
  { roll: 21, name: 'Manish Tiwari', attendance: 88, color: '' },
  { roll: 22, name: 'Neha Agarwal', attendance: 95, color: 'gold' },
  { roll: 23, name: 'Omkar Bhat', attendance: 83, color: 'blue' },
  { roll: 24, name: 'Pooja Hegde', attendance: 94, color: 'gold' },
  { roll: 25, name: 'Quasim Syed', attendance: 90, color: '' },
]
