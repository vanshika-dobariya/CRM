// import classNames from "classnames";
// import Link from "next/link";
// import { useRouter } from "next/router";
import React from "react";
import { Container } from "react-bootstrap";
import Logo from "../components/Logo/logo";
// import Logo from "";
// import {
//   ArticleIcon,
//   CollapsIcon,
//   HomeIcon,
//   LogoIcon,
//   LogoutIcon,
//   UsersIcon,
//   VideosIcon,
// } from "./icons";

// const menuItems = [
//   { id: 1, label: "Client", icon: HomeIcon, link: "/" },
//   { id: 2, label: "Vendor", icon: ArticleIcon, link: "/Vendor" },
//   { id: 3, label: "Developer", icon: UsersIcon, link: "/Developer" },
//   { id: 4, label: "Position", icon: VideosIcon, link: "/Position" },
//   { id: 5, label: "Personl Info", icon: VideosIcon, link: "/Position" },
// ];

const   Sidebar = () => {
  // const [toggleCollapse, setToggleCollapse] = useState(false);
  // const [isCollapsible, setIsCollapsible] = useState(false);

  // const router = useRouter();

  // const activeMenu = useMemo(
  //   () => menuItems.find((menu) => menu.link === router.pathname),
  //   [router.pathname]
  // );

  // const wrapperClasses = classNames(
  //   "h-screen px-4 pt-8 pb-4 flex bg-prime justify-between flex-col",
  //   {
  //     ["w-80"]: !toggleCollapse,
  //     ["w-28"]: toggleCollapse,
  //   }
  // );

  // const collapseIconClasses = classNames(
  //   "p-4 rounded bg-primedark absolute left-0",
  //   {
  //     "rotate-180": toggleCollapse,
  //   }
  // );

  // const getNavItemClasses = (menu) => {
  //   return classNames(
  //     "flex items-center cursor-pointer hover:bg-primedark rounded w-full overflow-hidden whitespace-nowrap",
  //     {
  //       ["bg-primedark"]: activeMenu.id === menu.id,
  //     }
  //   );
  // };

  // const onMouseOver = () => {
  //   setIsCollapsible(!isCollapsible);
  // };

  // const handleSidebarToggle = () => {
  //   setToggleCollapse(!toggleCollapse);
  // };

  return (
    <Container>
    <div className="d-inline-block">
      <div>
      <Logo/>
      </div>
      <div>
       <h1 className="text-center">Dashboard</h1>
      </div>

      </div>
    </Container>
    // <div
    //   className={wrapperClasses}
    //   onMouseEnter={onMouseOver}
    //   onMouseLeave={onMouseOver}
    //   style={{ transition: "width 300ms cubic-bezier(0.2, 0, 0, 1) 0s" }}
    // >
    //   <div className="flex flex-col">
    //     <div className="flex items-center justify-between relative">
    //       <div className="flex items-center pl-1 gap-4">
            // {/* <LogoIcon /> */}
              // <Logo/>

             
          //   <span
          //     className={classNames("mt-2 text-lg font-medium text-text", {
          //       // hidden: toggleCollapse,
          //     })}
          //   >
          //    <button className={collapseIconClasses} onClick={handleSidebarToggle} style={{}}>
          //       <CollapsIcon/>
          //     </button>
            
          //   </span>
          // </div>
          //  {isCollapsible && (
          //   <button
          //     className={collapseIconClasses}
          //     onClick={handleSidebarToggle}
          //   >
          //     <CollapsIcon />
          //   </button>
          // )} 
          
      //   </div>

      //   <div className="flex flex-col items-start mt-24">
      //     {menuItems.map(({ icon: Icon, ...menu }) => {
      //       const classes = getNavItemClasses(menu);
      //       return (
      //         <div className={classes}>
      //           <Link href={menu.link}>
      //             <a className="flex py-4 px-3 items-center w-full h-full">
      //               <div style={{ width: "2.5rem" }}>
      //                 <Icon />
      //               </div>
      //               {!toggleCollapse && (
      //                 <span
      //                   className={classNames(
      //                     "text-md font-medium text-text-light"
      //                   )}
      //                 >
      //                   {menu.label}
      //                 </span>
      //               )}
      //             </a>
      //           </Link>
      //         </div>
      //       );
      //     })}
      //   </div>
      // </div>

      
    // </div>
  );
};

export default Sidebar;
