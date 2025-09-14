import React from 'react';
import { Footer } from "flowbite-react";
import { BsDribbble, BsFacebook, BsGithub, BsInstagram, BsTwitter } from "react-icons/bs";

const FooterCard = () => {
  return (
    <Footer container className="bg-slate-200 mt-10 py-10">
      <div className="w-[85%] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <Footer.Brand
              src="../src/assets/delightech1.png"
              alt="Delightech Logo"
              className="w-24 h-auto mb-4"
            />
            <p className="text-gray-700 text-sm md:text-base font-suwannaphum">
              Leveraging FinTech and Core Banking expertise, we provide alternative credit scoring solutions that make financial services accessible, efficient, and secure for underserved communities.
            </p>
          </div>

          {/* Pages Section (3 links only) */}
          <div>
            <Footer.Title title="Pages" className="font-suwannaphum text-xl font-bold text-black ml-4"/>
            <Footer.LinkGroup col className="font-suwannaphum text-gray-700 text-sm">
              <Footer.Link href="#">Category</Footer.Link>
              <Footer.Link href="#">Products</Footer.Link>
              <Footer.Link href="#">AboutUs</Footer.Link>
            </Footer.LinkGroup>
          </div>

          {/* Info Section */}
          <div>
            <Footer.Title title="Info" className="font-suwannaphum text-xl font-bold text-black ml-4"/>
            <Footer.LinkGroup col className="font-suwannaphum text-gray-700 text-sm">
              <Footer.Link href="#">About Us</Footer.Link>
              <Footer.Link href="#">Terms of Use</Footer.Link>
              <Footer.Link href="#">FAQs</Footer.Link>
            </Footer.LinkGroup>
          </div>

          {/* Contact Section */}
          <div>
            <Footer.Title title="Contact" className="font-suwannaphum text-xl font-bold text-black ml-4"/>
            <Footer.LinkGroup col className="font-suwannaphum text-gray-700 text-sm">
              <Footer.Link href="#">Contact Us</Footer.Link>
              <Footer.Link href="#">Address</Footer.Link>
              <Footer.Link href="#">Team</Footer.Link>
            </Footer.LinkGroup>
          </div>
        </div>

        <Footer.Divider className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <Footer.Copyright href="#" by="2024 Delightech. All Rights Reserved." />
          <div className="mt-4 flex space-x-4 md:mt-0">
            <Footer.Icon href="#" icon={BsFacebook} />
            <Footer.Icon href="#" icon={BsInstagram} />
            <Footer.Icon href="#" icon={BsTwitter} />
            <Footer.Icon href="#" icon={BsGithub} />
            <Footer.Icon href="#" icon={BsDribbble} />
          </div>
        </div>
      </div>
    </Footer>
  );
}

export default FooterCard;
