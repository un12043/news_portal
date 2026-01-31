import { useState, useEffect } from 'react';
import PostCard from '../PostCard/PostCard';
import './Posts.css';

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const getPosts = () => {
      fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res => res.json())
        .then(postsData => {
          setPosts(postsData);
        });
    };

    getPosts();
  }, []);

  return (
    <section className="posts">
      {posts.map(post => (
        <PostCard
          key={post.id}
          title={post.title}
          body={post.body}
        />
      ))}
    </section>
  );
}

export default Posts;
