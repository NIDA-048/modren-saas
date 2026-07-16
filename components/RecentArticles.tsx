import ArticleCard from "./ArticleCard";

const articles = [
  {
    image: "/images/article-1.png",
    title: "Building Climate Ready Systems",
    text: "Explore how modern infrastructure can support better climate decisions."
  },
  {
    image: "/images/article-2.png",
    title: "Data That Drives Change",
    text: "Understanding the role of accurate emissions data in sustainability."
  },
  {
    image: "/images/article-3.png",
    title: "The Future of Climate Tech",
    text: "How technology is shaping the next generation of climate solutions."
  },
];


export default function RecentArticles() {

  return (

    <div className="
      grid 
      grid-cols-1 
      lg:grid-cols-3 
      gap-10
    ">

      {articles.map((article,index)=>(
        <ArticleCard
          key={index}
          image={article.image}
          title={article.title}
          text={article.text}
        />
      ))}

    </div>

  );
}