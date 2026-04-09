import { ComponentType } from 'react';
import { LuLayers } from 'react-icons/lu';
import { IoFolderOutline } from 'react-icons/io5';
import { IoBarChartSharp } from 'react-icons/io5';

type NavLink = {
  href: string;
  label: string;
  icon: React.ReactNode;
};


export const links: NavLink[] = [
  { href: '/', label: 'home', icon: < LuLayers /> },
  { href: '/admin/jobs', label: 'add-job', icon: <LuLayers /> },
  { href: '/admin/profile', label: 'profile', icon: <LuLayers /> },
  { href: '/admin/stats', label: 'stats', icon: < IoBarChartSharp /> },
  { href: '/admin/register', label: 'register',  icon: < LuLayers />},
];

// export const adminLinks: NavLink[] = [
//   { href: '/admin/add-job', label: 'all-jobs',  icon:<IoBarChartSharp /> },
//   { href: '/admin/jobs', label: 'add-job', icon: <LuLayers /> },
//   { href: '/admin/profile', label: 'profile', icon: <LuLayers /> },
// ];

export default links; 