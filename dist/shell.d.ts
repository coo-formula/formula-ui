import { type ReactNode } from 'react';
import { type Icon } from '@phosphor-icons/react';
export type NavItem = {
    to: string;
    label: string;
    icon: Icon;
    count?: number;
    also?: string[];
};
export type NavTab = {
    to: string;
    label: string;
    count?: number;
};
/** The Formula app frame: sidebar (collapses to an icon rail with «[»), tabs above the page, phone bottom bar.
 *  `name` is the app's wordmark, `logo` an <img>; `extra` sits above the user line (e.g. a sync label). */
export declare function AppShell({ name, logo, items, bottom, tabs, user, extra, banner, children }: {
    name: string;
    logo?: ReactNode;
    items: NavItem[];
    bottom?: NavItem[];
    tabs?: NavTab[];
    user?: ReactNode;
    extra?: ReactNode;
    banner?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
