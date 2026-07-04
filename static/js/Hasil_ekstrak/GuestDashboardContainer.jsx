import propTypes from 'prop-types';

import Sidebar from './GuestSidebar';

function GuestDashboardContainer({ activeSidebarItem, children }) {
  return (
    <>
      <div className="min-h-screen 2xl:pl-80 xl:pl-72 pl-64 mx-6 py-7">
        {children}
      </div>

      <Sidebar activeItem={activeSidebarItem} />
    </>
  );
}

GuestDashboardContainer.propTypes = {
  activeSidebarItem: propTypes.string.isRequired,
  children: propTypes.node.isRequired,
};

export default GuestDashboardContainer;
