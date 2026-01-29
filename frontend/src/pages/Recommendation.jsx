import { useEffect, useState } from "react";
import API from "../services/api";

function Recommendation() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.post("/recommend-yoga").then((res) => setData(res.data));
  }, []);

  return (
    <div>
      <h2>Yoga Recommendations</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default Recommendation;
