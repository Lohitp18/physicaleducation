import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

interface DropdownItem {
  name: string;
  path: string;
}

interface NavigationItem {
  name: string;
  path?: string;
  dropdown?: DropdownItem[];
}

const Navigation: React.FC = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems: NavigationItem[] = [
    { name: 'Home', path: '/' },
    {
      name: 'AEF',
      dropdown: [
        { name: 'Affiliation and Legal Recognitions', path: '/aef/affiliation' },
        { name: "Alva's Celebrations", path: '/aef/celebrations' },
        { name: 'Education', path: '/aef/education' },
        { name: 'Literature', path: '/aef/literature' },
        { name: 'Sports', path: '/aef/sports' },
      ],
    },
    {
      name: 'College',
      dropdown: [
        { name: 'Management', path: '/college/management' },
        { name: 'Facilities', path: '/college/facilities' },
        { name: 'Teaching Methodology', path: '/college/teaching-methodology' },
        { name: 'Placement', path: '/college/placement' },
        { name: 'Staff List', path: '/college/staff-list' },
      ],
    },
    {
      name: 'Courses',
      dropdown: [
        { name: 'B.P.Ed – Bachelor Of Physical Education', path: '/courses/bped' },
        { name: 'M.P.Ed – Master of Physical Education', path: '/courses/mped' },
      ],
    },
    {
      name: 'Infrastructure',
      dropdown: [
        { name: 'Classroom', path: '/infrastructure/classroom' },
        { name: 'Ground', path: '/infrastructure/ground' },
        { name: 'Transport', path: '/infrastructure/transport' },
        { name: 'ATM', path: '/infrastructure/atm' },
        { name: 'Canteen', path: '/infrastructure/canteen' },
        { name: 'Post Office', path: '/infrastructure/post-office' },
        { name: 'Laboratories', path: '/infrastructure/laboratories' },
        { name: 'Open Air Theatre', path: '/infrastructure/open-air-theatre' },
        { name: 'Hostel', path: '/infrastructure/hostel' },
        { name: 'Library', path: '/infrastructure/library' },
        { name: 'Ramp & Lift', path: '/infrastructure/ramp-lift' },
        { name: 'Multipurpose Hall', path: '/infrastructure/multipurpose-hall' },
      ],
    },
    {
      name: 'Mandatory Disclosure',
      dropdown: [
        { name: 'Affidavit', path: '/mandatory-disclosure/affidavit' },
        { name: 'Balance Sheet', path: '/mandatory-disclosure/balance-sheet' },
        { name: 'Receipts & Payments', path: '/mandatory-disclosure/receipts-payments' },
        { name: 'Income & Expenditure', path: '/mandatory-disclosure/income-expenditure' },
        { name: 'Funds', path: '/mandatory-disclosure/funds' },
        { name: 'Fee Structure', path: '/mandatory-disclosure/fee-structure' },
        { name: 'Student List', path: '/mandatory-disclosure/student-list' },
        { name: 'Land Document', path: '/mandatory-disclosure/land-document' },
        { name: 'FDR and RDR', path: '/mandatory-disclosure/fdr-rdr' },
        { name: 'NCTE Order', path: '/mandatory-disclosure/ncte-order' },
        { name: 'Audit Report', path: '/mandatory-disclosure/audit-report' },
        { name: 'Nil Encumbrance Certificate', path: '/mandatory-disclosure/nil-encumbrance' },
      ],
    },
    {
      name: 'Activities',
      dropdown: [
        { name: 'Intramural', path: '/activities/intramural' },
        { name: 'Extramural', path: '/activities/extramural' },
        { name: 'Trekking Programme', path: '/activities/trekking' },
      ],
    },
    { name: 'NCTE', path: '/ncte' },
    { name: 'Photo Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleDropdownToggle = (itemName: string) => {
    setActiveDropdown(activeDropdown === itemName ? null : itemName);
  };

  const handleMouseEnter = (itemName: string) => {
    setActiveDropdown(itemName);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <nav className="bg-blue-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-center items-center h-14">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {navigationItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.dropdown && handleMouseEnter(item.name)}
                onMouseLeave={handleMouseLeave}
              >
                {item.path ? (
                  <Link
                    to={item.path}
                    className="px-4 py-2 rounded-md text-white hover:text-blue-200 hover:bg-blue-700 transition-colors duration-200 font-medium text-sm"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <button
                    className="px-4 py-2 rounded-md text-white hover:text-blue-200 hover:bg-blue-700 transition-colors duration-200 font-medium flex items-center text-sm"
                    onClick={() => item.dropdown && handleDropdownToggle(item.name)}
                  >
                    {item.name}
                    {item.dropdown && (
                      <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200" />
                    )}
                  </button>
                )}

                {/* Dropdown Menu */}
                {item.dropdown && activeDropdown === item.name && (
                  <div className="absolute left-0 mt-1 w-80 bg-white rounded-md shadow-xl py-2 z-50 border border-gray-200">
                    {item.dropdown.map((dropdownItem) => (
                      <Link
                        key={dropdownItem.path}
                        to={dropdownItem.path}
                        className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-800 transition-colors duration-200 text-sm border-b border-gray-100 last:border-b-0"
                      >
                        {dropdownItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden absolute right-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-blue-200 p-2"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-blue-800 border-t border-blue-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems.map((item) => (
                <div key={item.name}>
                  {item.path ? (
                    <Link
                      to={item.path}
                      className="block px-3 py-2 text-white hover:text-blue-200 hover:bg-blue-700 rounded-md font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <div>
                      <button
                        onClick={() => handleDropdownToggle(item.name)}
                        className="w-full flex justify-between items-center px-3 py-2 text-white hover:text-blue-200 hover:bg-blue-700 rounded-md font-medium"
                      >
                        {item.name}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            activeDropdown === item.name ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {item.dropdown && activeDropdown === item.name && (
                        <div className="ml-4 mt-2 space-y-1">
                          {item.dropdown.map((dropdownItem) => (
                            <Link
                              key={dropdownItem.path}
                              to={dropdownItem.path}
                              className="block px-3 py-2 text-sm text-blue-200 hover:text-white hover:bg-blue-700 rounded-md"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {dropdownItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;