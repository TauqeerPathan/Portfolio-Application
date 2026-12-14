import React, { useEffect, useState } from "react";

import "./PageLoader.css";

function PageLoader() {
  const [loading, setLoading] = useState(true);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        setHidden(true);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (hidden) return null;

  return (
    <div className={`page-loader ${!loading ? "loader-hidden" : ""}`}>
      <div className="loader-content">
        <div className="loader-logo">TP</div>

        <div className="loader-progress">
          <span />
        </div>

        <p>LOADING PORTFOLIO...</p>
      </div>
    </div>
  );
}

export default PageLoader;
