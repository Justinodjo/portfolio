import { useEffect, useState } from "react";

const useHeaderShadow = () => {
  const [headerShadow, setHeaderShadow] = useState("none");

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 0) {
        setHeaderShadow(
          "rgba(0, 0, 0, 0.08) 0px 4px 20px -1px, rgba(0, 0, 0, 0.04) 0px 2px 4px -1px"
        );
      } else {
        setHeaderShadow("none");
      }
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return headerShadow;
};

export default useHeaderShadow;