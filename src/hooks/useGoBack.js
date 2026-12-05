import { useNavigate } from "react-router-dom";

/**
 * Goes back one step in history. When the page was opened directly
 * (new tab, shared link, refresh) there is nothing to go back to,
 * so it falls back to the home page instead.
 */
export const useGoBack = (fallback = "/") => {
  const navigate = useNavigate();

  return () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate(fallback, { replace: true });
  };
};
