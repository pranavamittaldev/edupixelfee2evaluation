export const STARTING_TICKETS = [
  {
    id: 'HST-3041',
    room: 'Block B — Room 304',
    studentName: 'Arjun Sharma',
    category: 'Plumbing',
    issue: 'Geyser not heating up properly in the morning',
    status: 'RESOLVED',
    priority: 'Medium',
    date: '20 August 2026',
  },
  {
    id: 'HST-3042',
    room: 'Block B — Room 304',
    studentName: 'Arjun Sharma',
    category: 'Electrical',
    issue: 'Ceiling fan regulator is stuck at maximum speed',
    status: 'IN_PROGRESS',
    priority: 'High',
    date: '23 August 2026',
  },
]

export const TICKET_CATEGORIES = [
  { value: 'Plumbing / Washroom', label: '🚿 Plumbing / Water Supply' },
  { value: 'Electrical / Lighting', label: '💡 Electrical & Fan / Lights' },
  { value: 'AC / Cooling', label: '❄️ AC & Ventilation' },
  { value: 'Furniture & Carpentry', label: '🪑 Furniture / Bed / Door Lock' },
  { value: 'Wi-Fi & LAN Port', label: '🌐 Internet & LAN Port' },
  { value: 'Cleanliness & Pest Control', label: '🧹 Cleaning & Pest Control' },
]

export const TICKET_PRIORITIES = [
  { value: 'Medium', label: '⚡ Medium (Within 24 hrs)' },
  { value: 'High', label: '🔥 High (Same day)' },
  { value: 'Critical', label: '🚨 Critical Emergency' },
  { value: 'Low', label: '🌱 Low (When available)' },
]

// day: 0 = Sunday, 1 = Monday ... (same numbers as Date.getDay())
export const MESS_MENU = [
  { day: 1, name: 'Monday', breakfast: 'Puri Bhaji, Sprouts, Tea & Milk', lunch: 'Rajma Chawal, Roti, Salad, Bundi Raita', dinner: 'Paneer Butter Masala, Roti, Dal Tadka, Kheer' },
  { day: 2, name: 'Tuesday', breakfast: 'Aloo Paratha, Curd, Pickles, Coffee', lunch: 'Kadi Pakoda, Steamed Rice, Roti, Green Salad', dinner: 'Mix Veg, Dal Makhani, Tandoori Roti, Ice Cream' },
  { day: 3, name: 'Wednesday', breakfast: 'Idli Sambar, Coconut Chutney, Banana', lunch: 'Veg Biryani, Mint Raita, Fresh Green Salad', dinner: 'Shahi Paneer, Jeera Rice, Chapati, Gulab Jamun' },
  { day: 4, name: 'Thursday', breakfast: 'Poha with Sev, Boiled Eggs / Milk, Tea', lunch: 'Chole Bhature / Rice, Sirka Onion, Papad', dinner: 'Malai Kofta, Dal Fry, Phulka, Fruit Custard' },
  { day: 5, name: 'Friday', breakfast: 'Masala Dosa, Sambar, Tomato Chutney', lunch: 'Dal Palak, Jeera Pulao, Roti, Cucumber Salad', dinner: 'Kadai Paneer, Laccha Paratha, Dal Tadka, Rasgulla' },
  { day: 6, name: 'Saturday', breakfast: 'Methi Thepla, Curd, Tea & Bread Butter', lunch: 'Yellow Dal, Steamed Rice, Bhindi Masala, Roti', dinner: 'Veg Pulao, Paneer Do Pyaza, Naan, Moong Halwa' },
  { day: 0, name: 'Sunday (Special)', breakfast: 'Club Sandwich / Chole Kulche, Juice', lunch: 'Dum Aloo Kashmiri, Peas Pulao, Poori, Raita', dinner: 'Chef Special Butter Paneer, Jeera Rice, Jalebi' },
]
