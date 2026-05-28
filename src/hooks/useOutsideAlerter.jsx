import { useEffect } from "react";

const useOutsideAlerter = ({ menuRef, setMenuOpened }) => {
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpened(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuRef, setMenuOpened]);
};

export default useOutsideAlerter;