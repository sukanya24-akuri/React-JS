import { useEffect, useState } from "react";
import { R_M } from "../utils/constants";

const RestaurantMenuJson = () => {
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchMenuJson = async () => {
      try {
        const response = await fetch(R_M, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const responseText = await response.text();

        if (!responseText) {
          const isChallenge =
            response.headers.get("x-amzn-waf-action") === "challenge";
          throw new Error(
            isChallenge
              ? "Swiggy returned an anti-bot challenge instead of menu JSON."
              : "Swiggy returned an empty response instead of menu JSON."
          );
        }

        const menuJson = JSON.parse(responseText);
        console.log("Swiggy menu JSON:", menuJson);
      } catch (error) {
        if (!controller.signal.aborted) {
          const message =
            error instanceof Error ? error.message : String(error);
          setErrorMessage(message);
          console.warn("Could not load Swiggy menu JSON:", error);
        }
      }
    };

    fetchMenuJson();

    return () => controller.abort();
  }, []);

  if (errorMessage) {
    return <p role="alert">Could not load Swiggy menu JSON: {errorMessage}</p>;
  }

  return <p>Menu JSON is being loaded. Check the browser console.</p>;
};

export default RestaurantMenuJson;
