import {
  Boxes, HardHat, Landmark, PiggyBank, QrCode,
  RadioTower, ShoppingBag, Siren, UsersRound,
} from 'lucide-react';

// The TMM application suite. HRMS is first: it is the flagship. All screen data is sample data.
export const suiteApps = [
  { id: 'hrms', name: 'HRMS', tag: 'People, payroll and time in one place', icon: UsersRound, screen: 'HR overview', alert: 'Payslips ready',
    parts: ['Payroll', 'Attendance', 'Leave Management', 'Indemnity', 'Employee Self Service'] },
  { id: 'pos', name: 'POS & Online Order', tag: 'Sell at the counter and online', icon: ShoppingBag, screen: 'Live orders', alert: 'New online order' },
  { id: 'qr', name: 'QR Menu', tag: 'Guests scan, browse and choose', icon: QrCode, screen: 'Table menu', alert: 'Table 6 scanned' },
  { id: 'inventory', name: 'Inventory, Stock & Purchase', short: 'Inventory & Purchase', tag: 'Know what to reorder, and when', icon: Boxes, screen: 'Stock levels', alert: 'Low stock: Coffee' },
  { id: 'accounting', name: 'Accounting with XBRL', tag: 'Books that are ready to file', icon: Landmark, screen: 'General ledger', alert: 'XBRL file ready' },
  { id: 'capex', name: 'Capital Expense Management (CAPEX)', short: 'CAPEX Management', tag: 'From request to approved budget', icon: PiggyBank, screen: 'Capital requests', alert: 'Request approved' },
  { id: 'incident', name: 'Incident Management & Reporting', short: 'Incident Reporting', tag: 'Report, assign and close out', icon: Siren, screen: 'Incident log', alert: 'Incident assigned' },
  { id: 'permit', name: 'Safe Work Permit System', short: 'Safe Work Permit', tag: 'Checks done before work starts', icon: HardHat, screen: 'Work permit', alert: 'Permit issued' },
  { id: 'telecom', name: 'Telecom Invoicing (Zain, Ooredoo & STC)', short: 'Telecom Invoicing', tag: 'Zain, Ooredoo and STC bills, organised', icon: RadioTower, screen: 'Carrier invoices', alert: 'Invoices matched' },
];
