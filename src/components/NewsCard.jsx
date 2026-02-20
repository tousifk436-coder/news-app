import React from "react";

function NewsCard({title, description, image, link, date, category}) {

  return (
    <article className="flex flex-col dark:bg-gray-50">
      <a
        rel="noopener noreferrer"
        href="#"
        aria-label="Te nulla oportere reprimique his dolorum"
      >
        <img
          alt=""
          className="object-cover w-full h-52 dark:bg-gray-500"
          src={image ? image : 'https://media.istockphoto.com/id/1369150014/vector/breaking-news-with-world-map-background-vector.jpg?s=612x612&w=0&k=20&c=9pR2-nDBhb7cOvvZU_VdgkMmPJXrBQ4rB1AkTXxRIKM='}
        />
      </a>
      <div className="flex flex-col flex-1 p-6">
        <p
          rel="noopener noreferrer"
          aria-label="Te nulla oportere reprimique his dolorum"
        ></p>
        <p
          rel="noopener noreferrer"
          className="text-xs tracking-wider uppercase hover:underline dark:text-violet-600"
        >
         { category}
        </p>
        <h3 className="flex-1 py-2 text-lg font-semibold leading-snug">
          {title ? title.toString().trim().slice(0,100)+'...' : 'title is unavailable' }
        </h3>
        <p>{ description ? description.toString().trim().slice(0,200)+ '...' : 'description is unavailable' }</p>
        <div className="flex flex-wrap justify-between pt-3 space-x-2 text-xs dark:text-gray-600">
          <span>{ new Date(date).toLocaleString()}</span>
          <span>
            <a href={link}>read more</a>
          </span>
        </div>
      </div>
    </article>
  );
}

export default NewsCard;
