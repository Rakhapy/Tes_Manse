import { useContext, useMemo, useEffect, useState, useCallback } from 'react';
import { Link, useHistory } from 'react-router-dom';
import propTypes from 'prop-types';

import ProfileCard from '../../ProfileCard';

import { ReactComponent as BookOpenIcon } from 'assets/icons/book-open.svg';
import { ReactComponent as LogoutIcon } from 'assets/icons/log-out.svg';
import Logo from 'components/Logo';
import { SIDEBAR_EXAM, SIDEBAR_HELP } from 'constant';
import clsx from 'libs/clsx';
import Typography from 'components/Typography';
import ExamControllerContext from 'context/examController.context';

function Sidebar({ activeItem }) {
  const history = useHistory();
  const [, dispatch] = useContext(ExamControllerContext);

  const [isSidebarLinksAbsolute, setIsSidebarLinkAbsolute] = useState(false);

  const sidebarLinks = useMemo(
    () => [
      {
        id: SIDEBAR_EXAM,
        to: '/simulasi',
        icon: BookOpenIcon,
        text: 'Ujian',
      },
    ],
    []
  );

  const handleLogoutClick = () => {
    dispatch.reset();
    history.push('/login');
  };

  // Adjust styling for sidebar.
  const adjustStyle = useCallback(() => {
    const parentHeight = window.screen.height;
    const sidebarChildHeight = document
      .getElementById('sidebar-child')
      .getBoundingClientRect().height;
    const sidebarLinksHeight = document
      .getElementById('sidebar-links')
      .getBoundingClientRect().height;

    if (sidebarChildHeight + sidebarLinksHeight > parentHeight) {
      setIsSidebarLinkAbsolute(false);
    } else {
      setIsSidebarLinkAbsolute(true);
    }
  }, []);

  // Listen window resize event.
  useEffect(() => {
    const handle = () => adjustStyle();
    window.addEventListener('resize', handle);

    return () => window.removeEventListener('resize', handle);
  }, [adjustStyle]);

  // Adjust style on mount.
  useEffect(() => {
    adjustStyle();
  }, [adjustStyle]);

  return (
    <div className="fixed top-0 bottom-0 left-0 bg-white 2xl:w-80 xl:w-72 w-64 shadow-lg overflow-y-auto">
      <div id="sidebar-child" className="pt-12">
        {/* Logo */}
        <div className="px-8">
          <Logo />
        </div>

        <ProfileCard />
      </div>

      {/* Sidebar links */}
      <div
        id="sidebar-links"
        className={clsx(
          isSidebarLinksAbsolute && 'absolute inset-x-0 bottom-0',
          'mt-2'
        )}
      >
        {sidebarLinks.map(({ id, to, icon: Icon, text }) => (
          <Link
            key={id}
            to={to}
            className={clsx(
              'block px-8 py-4 font-medium',
              id === activeItem
                ? 'bg-green-100 text-green-600 border-l-8 border-green-600 hover:bg-green-200 hover:text-green-700'
                : 'bg-white text-gray-400 border-l-8 border-transparent hover:bg-gray-100 hover:text-gray-600 hover:border-gray-600'
            )}
          >
            <div className="flex items-center gap-4 text-base">
              <Icon className="w-8" />
              <Typography as="span" className="font-medium">
                {text}
              </Typography>
            </div>
          </Link>
        ))}

        {/* Logout button */}
        <button
          type="button"
          className="w-full flex items-center gap-4 text-base text-red-500 border-l-8 border-transparent px-8 py-5 font-medium hover:bg-red-200 hover:text-red-600 hover:border-red-500"
          onClick={handleLogoutClick}
        >
          <LogoutIcon className="w-8" />
          <Typography as="span" className="font-medium">
            Keluar
          </Typography>
        </button>
      </div>
    </div>
  );
}

Sidebar.propTypes = {
  activeItem: propTypes.oneOf([SIDEBAR_EXAM, SIDEBAR_HELP]).isRequired,
};

export default Sidebar;
