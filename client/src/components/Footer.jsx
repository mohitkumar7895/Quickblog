import React from 'react';
import { assets, footer_data } from '../assets/assets';

const Footer = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-12 bg-primary/5">
      <div className="flex flex-col md:flex-row justify-between gap-10">
        {/* Logo & description */}
        <div>
          <img src={assets.logo} alt="Logo" className="w-32 sm:w-44" />
          <p className="max-w-md mt-6 text-sm text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo facere consequuntur aliquam? Aspernatur, asperiores id eum harum quod et dolor.
          </p>
        </div>

        {/* Footer links */}
        <div className="flex flex-wrap justify-between w-full md:w-[55%] gap-6">
          {footer_data.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold text-gray-800 mb-2">{section.title}</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="hover:text-primary transition">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p className="pt-10 text-center text-sm sm:text-base text-gray-500/80">
        QuickBlog - All Rights Reserved
      </p>
    </div>
  );
};

export default Footer;
