import { useState, useEffect } from 'react';
import NewsItem from "./NewsItem";

const NewsBoard = ({category}) => {

  const [articles, setArticles] = useState([]);
  useEffect(() => {
    let url = `https://api.mediastack.com/v1/news?
    country=in&
    category=${category}&access_key=${import.meta.env.VITE_API_KEY}`;
    
    fetch(url).then(response => response.json()).then(data => setArticles(data.data));
  }, [category]);
  console.log(articles);
  

  return (
    <div>
      <h2 className="text-center">Latest <span className="badge bg-danger">News </span></h2>
      
      {articles.map((news,index)=>{
        return <NewsItem key = {index} title = {news.title} description = {news.description} url = {news.url} src = {news.image} />
      })}
      
    </div>
  )
}

export default NewsBoard
