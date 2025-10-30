import axios from "axios";

export default async function fetchData(query) {
  const res = await axios.get(
    `${process.env.NEXT_PUBLIC_QUERY_URL}${query ? query : ""}`
  );
  console.log(res.data)
  return res.data;
}
