import './styles/web/webglobal.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
/* Web Routing */
import { DriverHomePage } from './pages/web/DriverWebsitePage/DriverHomePage/DriverHomePage'
import { HomePage } from './pages/web/MainWebsitePage/HomePage/HomePage';
import { AboutUs } from './pages/web/MainWebsitePage/AboutUsPage/AboutUs';
import { ContactUs } from './pages/web/MainWebsitePage/ContactUsPage/ContactUs';
import { PrivacyPolicy } from './pages/web/PrivacyPolicy/PrivacyPolicy';
import { TermsAndConditions } from './pages/web/TermsAndConditions/TermsAndConditions';
import { BlogDetails } from './pages/web/Blog/BlogDetails/BlogDetails';
import { Careers } from './pages/web/Careers/Careers';
import { JobApplyForm } from './pages/web/Careers/JobApplyForm';
import { CareerDetails } from './pages/web/Careers/CareerDetails';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Main Website Page */}
                <Route path='/' element={<HomePage />} />
                <Route path='/about' element={<AboutUs />} />
                <Route path='/contact' element={<ContactUs />} />
                {/* Driver Website Page */}
                <Route path='/driver' element={<DriverHomePage />} />
                {/* Privacy Policy */}
                <Route path='/privacy-policy' element={<PrivacyPolicy />} />
                {/* Terms & Conditions */}
                <Route path='/terms-condition' element={<TermsAndConditions />} />
                <Route path="/blog/:id" element={<BlogDetails />} />
                <Route path='/careers' element={<Careers/>} />
                 <Route path="/career/apply/:id" element={<JobApplyForm/>} />
                 <Route path="/career/:id" element={<CareerDetails />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
