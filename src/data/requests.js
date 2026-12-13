// Leave & certificate requests. Students add them, faculty approve or reject them.
// Both pages read the same localStorage key: 'edupixel_requests'.
export const STARTING_REQUESTS = [
  {
    id: 'REQ-8021',
    studentName: 'Arjun Sharma',
    roll: 'Roll 101 (10-A)',
    category: 'Medical Leave',
    dates: 'Aug 24 – Aug 26, 2026 (3 Days)',
    reason: 'Viral Fever & Doctor Prescription',
    file: 'Medical_Certificate_101.pdf',
    status: 'PENDING',
    dateSubmitted: '22 August 2026',
  },
  {
    id: 'REQ-7450',
    studentName: 'Arjun Sharma',
    roll: 'Roll 101 (10-A)',
    category: 'Bonafide Certificate',
    dates: 'N/A',
    reason: 'Bank Education Loan Passport Verification',
    file: 'Bonafide_Draft.pdf',
    status: 'APPROVED',
    dateSubmitted: '10 August 2026',
  },
  {
    id: 'REQ-8022',
    studentName: 'Riya Kapoor',
    roll: 'Roll 102 (10-A)',
    category: 'Duty Leave (Hackathon)',
    dates: 'Aug 28 – Aug 29, 2026 (2 Days)',
    reason: 'Inter-University Pixel Hackathon Participation',
    file: 'Event_Permission_102.pdf',
    status: 'PENDING',
    dateSubmitted: '23 August 2026',
  },
  {
    id: 'REQ-8023',
    studentName: 'Vikram Malhotra',
    roll: 'Roll 401 (12-A)',
    category: 'Duty Leave (Sports)',
    dates: 'Sep 01 – Sep 03, 2026 (3 Days)',
    reason: 'State Level Football Tournament',
    file: 'Sports_Council_Duty.pdf',
    status: 'PENDING',
    dateSubmitted: '24 August 2026',
  },
]

export const REQUEST_TYPES = [
  { value: 'Medical Leave Application', label: 'Medical Leave Application' },
  { value: 'Bonafide Certificate Request', label: 'Bonafide Student Certificate Request' },
  { value: 'Document Re-Issuance', label: 'Duplicate Document Request' },
  { value: 'Profile Change Request', label: 'Profile Info Change Request' },
]
