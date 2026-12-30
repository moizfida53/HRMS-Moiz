import {
  Boxes, HardHat, Landmark, PiggyBank, QrCode,
  RadioTower, ShoppingBag, Siren, UsersRound,
} from 'lucide-react';

// The TMM application suite. HRMS is first: it is the flagship. All screen data is sample data.
export const suiteApps = [
  { id: 'hrms', name: 'HRMS', tag: 'People, payroll and time in one place', icon: UsersRound, screen: 'HR overview', alert: 'Payslips ready',
    parts: ['Payroll', 'Attendance', 'Leave Management', 'Indemnity', 'Employee Self Service'] },
  { id: 'pos', name: 'POS & Online Order', tag: 'Sell at the counter and online', icon: ShoppingBag, screen: 'Live orders', alert: 'New online order',
    headline: 'Counter and online orders in one queue.', intro: 'Take orders at the till or online and follow each one until it is handed over.',
    features: [['Counter sales', 'Ring up items and take payment quickly.'], ['Online orders', 'Web orders arrive beside walk-in orders.'], ['Order status', 'See what is new, being prepared and paid.']] },
  { id: 'qr', name: 'QR Menu', tag: 'Guests scan, browse and choose', icon: QrCode, screen: 'Table menu', alert: 'Table 6 scanned',
    headline: 'The menu your guests already hold.', intro: 'A code on the table opens your menu on the guest’s own phone.',
    features: [['Scan to browse', 'No app to install.'], ['Easy updates', 'Change items and prices without reprinting.'], ['Table aware', 'Know which table opened the menu.']] },
  { id: 'inventory', name: 'Inventory, Stock & Purchase', short: 'Inventory & Purchase', tag: 'Know what to reorder, and when', icon: Boxes, screen: 'Stock levels', alert: 'Low stock: Coffee',
    headline: 'Buy before the shelf is empty.', intro: 'Stock levels and purchasing kept together, so shortages show up early.',
    features: [['Stock levels', 'Follow quantities item by item.'], ['Low stock', 'Items running short stand out.'], ['Purchase orders', 'Raise an order from the shortage.']] },
  { id: 'accounting', name: 'Accounting with XBRL', tag: 'Books that are ready to file', icon: Landmark, screen: 'General ledger', alert: 'XBRL file ready',
    headline: 'Ledgers that end in a filing.', intro: 'Day-to-day accounting with XBRL output for statutory submissions.',
    features: [['General ledger', 'Journals and balances in one place.'], ['Payables and receivables', 'Track what you owe and what is owed.'], ['XBRL', 'Prepare tagged financial statements.']] },
  { id: 'capex', name: 'Capital Expense Management (CAPEX)', short: 'CAPEX Management', tag: 'From request to approved budget', icon: PiggyBank, screen: 'Capital requests', alert: 'Request approved',
    headline: 'Every large purchase, signed off properly.', intro: 'Capital requests move through your approvers with a record of each decision.',
    features: [['Requests', 'State what is needed and what it costs.'], ['Approvals', 'Route from department head to finance.'], ['Budget view', 'See what has been committed.']] },
  { id: 'incident', name: 'Incident Management & Reporting', short: 'Incident Reporting', tag: 'Report, assign and close out', icon: Siren, screen: 'Incident log', alert: 'Incident assigned',
    headline: 'From first report to closed case.', intro: 'Log an incident when it happens, assign it and keep the history.',
    features: [['Report', 'Capture time, place and severity.'], ['Assign', 'Give each case a named owner.'], ['Close out', 'Record actions taken for later review.']] },
  { id: 'permit', name: 'Safe Work Permit System', short: 'Safe Work Permit', tag: 'Checks done before work starts', icon: HardHat, screen: 'Work permit', alert: 'Permit issued',
    headline: 'No sign-off, no start.', intro: 'Permits to work with the safety checks completed before anyone begins.',
    features: [['Checklists', 'Isolation, gas test, PPE and more.'], ['Authorisation', 'Issue only when checks are complete.'], ['Permit record', 'Keep who approved what, and when.']] },
  { id: 'telecom', name: 'Telecom Invoicing (Zain, Ooredoo & STC)', short: 'Telecom Invoicing', tag: 'Zain, Ooredoo and STC bills, organised', icon: RadioTower, screen: 'Carrier invoices', alert: 'Invoices matched',
    headline: 'Three carriers, one set of books.', intro: 'Bring Zain, Ooredoo and STC invoices together for checking and allocation.',
    features: [['Collect', 'Keep each carrier’s invoices in one system.'], ['Check', 'Compare charges and spot surprises.'], ['Allocate', 'Assign costs to departments.']] },
];
