import React from 'react';
import { Page, PageSection } from '../Page/Page';
import BlogPost from './BlogPost';
import { blogPosts } from './blogData';
import './Blog.css';

const BlogPage = () => {
  return (
    <Page centered title="Blog" intro="Thoughts on data science, R programming, and technology">
      <PageSection>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <BlogPost key={post.id} post={post} />
          ))}
        </div>
      </PageSection>

      <PageSection title="Categories">
        <div className="categories-grid">
          {Array.from(new Set(blogPosts.map(post => post.category))).map((category) => (
            <button
              key={category}
              className="category-button"
            >
              {category}
            </button>
          ))}
        </div>
      </PageSection>
    </Page>
  );
};

export default BlogPage;