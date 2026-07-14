import React from 'react'

const BlogLayout = ({children} : {
    children : React.ReactNode
}) => {
  return (
    <div>
      <h3>THis is a special layout only for blog page</h3>
      {children}
    </div>
  )
}

export default BlogLayout
