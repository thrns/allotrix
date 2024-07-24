import React, { useState, useEffect, useRef } from 'react';
import { AiOutlineAppstore, AiOutlineSetting, AiOutlineTool } from 'react-icons/ai';

const EmailBuilderSidebar = ({ activeTab, setActiveTab, renderTabContent }) => {
  const [isHovered, setIsHovered] = useState(false);
  const sidebarRef = useRef(null);

  const handleClickOutside = (event) => {
    if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
      setIsHovered(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav
      ref={sidebarRef}
      className={`h-full bg-[#242529] text-[white] ${
        isHovered ? 'w-[300px]' : 'w-[70px] overflow-hidden'
      } px-3 z-20 flex flex-col font-allotrix-font-secondary transition-all duration-300 ease-in-out`}
      onMouseEnter={() => setIsHovered(true)}
      style={{ overflowY: isHovered ? 'auto' : 'hidden' }}
    >
      {activeTab === '' ? (
        <div className="tabs flex flex-col items-center my-8 gap-3">
          <button
            className={`flex items-center ${
              isHovered ? 'justify-start' : 'justify-center'
            } gap-2 p-2 rounded-lg hover:bg-[#AA362F] ${
              activeTab === 'components' ? 'bg-allotrix-std' : 'bg-[#313236]'
            } md:text-2xl w-full`}
            onClick={() => setActiveTab('components')}
          >
            <AiOutlineAppstore className="text-2xl" />
            <span
              className={`text-lg ${
                isHovered ? 'inline-block' : 'hidden'
              } transition-all duration-300 ease-in-out`}
            >
              Components
            </span>
          </button>
          <button
            className={`flex items-center ${
              isHovered ? 'justify-start' : 'justify-center'
            } gap-2 p-2 rounded-lg hover:bg-[#AA362F] ${
              activeTab === 'style' ? 'bg-allotrix-std' : 'bg-[#313236]'
            } md:text-2xl w-full`}
            onClick={() => setActiveTab('style')}
          >
            <AiOutlineSetting className="text-2xl" />
            <span
              className={`text-lg ${
                isHovered ? 'inline-block' : 'hidden'
              } transition-all duration-300 ease-in-out`}
            >
              Style
            </span>
          </button>
          <button
            className={`flex items-center ${
              isHovered ? 'justify-start' : 'justify-center'
            } gap-2 p-2 rounded-lg hover:bg-[#AA362F] ${
              activeTab === 'actions' ? 'bg-allotrix-std' : 'bg-[#313236]'
            } md:text-2xl w-full`}
            onClick={() => setActiveTab('actions')}
          >
            <AiOutlineTool className="text-2xl" />
            <span
              className={`text-lg ${
                isHovered ? 'inline-block' : 'hidden'
              } transition-all duration-300 ease-in-out`}
            >
              Actions
            </span>
          </button>
        </div>
      ) : (
        <div className="tab-content mt-4 flex flex-col gap-2">
          {renderTabContent(isHovered)}
        </div>
      )}
    </nav>
  );
};

export default EmailBuilderSidebar;
