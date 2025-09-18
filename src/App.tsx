import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

// Page imports
import Home from './pages/Home';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import NCTE from './pages/NCTE';

// AEF pages
import Affiliation from './pages/aef/Affiliation';
import Celebrations from './pages/aef/Celebrations';
import Education from './pages/aef/Education';
import Literature from './pages/aef/Literature';
import Sports from './pages/aef/Sports';

// College pages
import Management from './pages/college/Management';
import Facilities from './pages/college/Facilities';
import TeachingMethodology from './pages/college/TeachingMethodology';
import Placement from './pages/college/Placement';
import StaffList from './pages/college/StaffList';

// Courses
import BPEd from './pages/courses/BPEd';
import MPEd from './pages/courses/MPEd';

// Infrastructure
import Classroom from './pages/infrastructure/Classroom';
import Ground from './pages/infrastructure/Ground';
import Transport from './pages/infrastructure/Transport';

// Generic page template component for remaining pages
import PageTemplate from './components/PageTemplate';

const GenericPage: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <PageTemplate title={title} subtitle={subtitle} />
);

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* AEF Routes */}
          <Route path="/aef/affiliation" element={<Affiliation />} />
          <Route path="/aef/celebrations" element={<Celebrations />} />
          <Route path="/aef/education" element={<Education />} />
          <Route path="/aef/literature" element={<Literature />} />
          <Route path="/aef/sports" element={<Sports />} />
          
          {/* College Routes */}
          <Route path="/college/management" element={<Management />} />
          <Route path="/college/facilities" element={<Facilities />} />
          <Route path="/college/teaching-methodology" element={<TeachingMethodology />} />
          <Route path="/college/placement" element={<Placement />} />
          <Route path="/college/staff-list" element={<StaffList />} />
          
          {/* Course Routes */}
          <Route path="/courses/bped" element={<BPEd />} />
          <Route path="/courses/mped" element={<MPEd />} />
          
          {/* Infrastructure Routes */}
          <Route path="/infrastructure/classroom" element={<Classroom />} />
          <Route path="/infrastructure/ground" element={<Ground />} />
          <Route path="/infrastructure/transport" element={<Transport />} />
          <Route path="/infrastructure/atm" element={<GenericPage title="ATM" subtitle="Banking facilities on campus" />} />
          <Route path="/infrastructure/canteen" element={<GenericPage title="Canteen" subtitle="Dining facilities for students and staff" />} />
          <Route path="/infrastructure/post-office" element={<GenericPage title="Post Office" subtitle="Postal services on campus" />} />
          <Route path="/infrastructure/laboratories" element={<GenericPage title="Laboratories" subtitle="Research and practical laboratories" />} />
          <Route path="/infrastructure/open-air-theatre" element={<GenericPage title="Open Air Theatre" subtitle="Cultural events and performances venue" />} />
          <Route path="/infrastructure/hostel" element={<GenericPage title="Hostel" subtitle="Accommodation facilities for students" />} />
          <Route path="/infrastructure/library" element={<GenericPage title="Library" subtitle="Academic resources and study facilities" />} />
          <Route path="/infrastructure/ramp-lift" element={<GenericPage title="Ramp & Lift" subtitle="Accessibility features for all students" />} />
          <Route path="/infrastructure/multipurpose-hall" element={<GenericPage title="Multipurpose Hall" subtitle="Indoor events and activities venue" />} />
          
          {/* Mandatory Disclosure Routes */}
          <Route path="/mandatory-disclosure/affidavit" element={<GenericPage title="Affidavit" subtitle="Legal declarations and affidavits" />} />
          <Route path="/mandatory-disclosure/balance-sheet" element={<GenericPage title="Balance Sheet" subtitle="Financial position statements" />} />
          <Route path="/mandatory-disclosure/receipts-payments" element={<GenericPage title="Receipts & Payments" subtitle="Financial transaction records" />} />
          <Route path="/mandatory-disclosure/income-expenditure" element={<GenericPage title="Income & Expenditure" subtitle="Financial income and expenditure statements" />} />
          <Route path="/mandatory-disclosure/funds" element={<GenericPage title="Funds" subtitle="Fund management and allocation details" />} />
          <Route path="/mandatory-disclosure/fee-structure" element={<GenericPage title="Fee Structure" subtitle="Course fees and payment structure" />} />
          <Route path="/mandatory-disclosure/student-list" element={<GenericPage title="Student List" subtitle="Enrolled students information" />} />
          <Route path="/mandatory-disclosure/land-document" element={<GenericPage title="Land Document" subtitle="Property ownership documents" />} />
          <Route path="/mandatory-disclosure/fdr-rdr" element={<GenericPage title="FDR and RDR" subtitle="Fixed deposits and recurring deposits" />} />
          <Route path="/mandatory-disclosure/ncte-order" element={<GenericPage title="NCTE Order" subtitle="NCTE approval and recognition orders" />} />
          <Route path="/mandatory-disclosure/audit-report" element={<GenericPage title="Audit Report" subtitle="Annual audit reports and findings" />} />
          <Route path="/mandatory-disclosure/nil-encumbrance" element={<GenericPage title="Nil Encumbrance Certificate" subtitle="Property encumbrance certificates" />} />
          
          {/* Activities Routes */}
          <Route path="/activities/intramural" element={<GenericPage title="Intramural Activities" subtitle="Internal sports and competitions" />} />
          <Route path="/activities/extramural" element={<GenericPage title="Extramural Activities" subtitle="External competitions and events" />} />
          <Route path="/activities/trekking" element={<GenericPage title="Trekking Programme" subtitle="Adventure and outdoor activities" />} />
          
          {/* Other Routes */}
          <Route path="/ncte" element={<NCTE />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;