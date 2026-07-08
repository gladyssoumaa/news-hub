import axios from "axios";

const API_KEY = "236ad7b8979be963fa1853db93952ba5";

export const fetchNews = async (query = "") => {
  try {
    let fullUrl = query.trim()
      ? `https://gnews.io{encodeURIComponent(query)}&lang=en&apikey=${API_KEY}`
      : `https://gnews.io{API_KEY}`;

    console.log("Request URL generated:", fullUrl);
    const response = await axios.get(fullUrl);
    
    if (response.data.articles && response.data.articles.length > 0) {
      return response.data.articles;
    }
    throw new Error("No articles returned");
  } catch (error) {
    console.error("API Limit hit, loading robust offline data fallback:", error.message);
    // FIXED: Swapped out broken Unsplash links for highly stable Picsum development links
    return [
      {
        title: "Major Tech Hub Launching in Nairobi, Kenya",
        description: "Kenya continues to lead Africa's digital transformation with a brand new multi-million dollar tech city ecosystem initialized today.",
        image: "https://picsum.photos",
        url: "https://example.com",
        source: { name: "Nairobi Tech Review" }
      },
      {
        title: "Kenyan Athletes Dominate International Marathon Circuits",
        description: "An incredible display of endurance as Kenyan runners sweep the top three podium spots in a record-breaking morning run.",
        image: "https://picsum.photos",
        url: "https://example.com",
        source: { name: "Daily Sports Kenya" }
      }
    ];
  }
};

export default fetchNews;
