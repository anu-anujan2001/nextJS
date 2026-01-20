"use client"
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [posts,setPosts] = useState([]);
  const [search,setSearch] = useState(false);
  const inputRef = useRef("") 
  
  useEffect(()=>{
    fetch(process.env.NEXT_PUBLIC_API_URL+"/posts")
    .then((res)=>res.json())
    .then(res =>setPosts(res))
  },[])

  const searchPost = (e) => {
  setSearch(true);
  if(e.type === 'keydown' && e.key !=='Enter'){
    return;
  }
  if (!inputRef.current) {
    setSearch(false);
    return;
  }

  const query = inputRef.current.value;

  fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts?q=${query}`)
    .then((res) => res.json())
    .then((res) => setPosts(res))
    .finally(() => setSearch(false));
  };

  return (
    <>
      <main className="container mx-auto px-4 py-6">
        <h2 className="text-4xl font-bold mb-4">Welcome to Our Blog</h2>
        <p>Here you can the latest articles.</p>
      </main>

      <div className="flex justify-end px-4">
        <input type="text" ref={inputRef} onKeyDown={searchPost}  className="px-4 py-2 border border-gray-300 rounded-md" placeholder="Search..." />
        <button onClick={searchPost} disabled={search} className="px-4 py-2 bg-blue-500 text-white rounded-md ml-4">{search?'...':'Search'}</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((post)=>(
            <Link key={post._id} href={`/post/${post._id}`}>  
            <div className="border border-gray-200 p-4">
              <img className="w-full h-48 object-cover mb-4" src={post.image} alt="Post Image"/>
              <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-600">{post.sort_description}</p>
            </div>
          </Link>
         ))}

         {/* Empty State */}
          {posts.length === 0 && (
            <p className="text-center text-gray-500 mt-6">
              No posts found
            </p>
          )}
      </div>
    </>
  );
}
