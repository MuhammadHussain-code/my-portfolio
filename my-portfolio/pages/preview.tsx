import React from 'react'
import Head from 'next/head'
import { Preview } from 'react-bricks/frontend'
import Layout from '../components/layout'

const PagePreview: React.FC = () => {
  return (
    <Layout>
      <Head>
        <title>Preview</title>
      </Head>
      <div className="pt-20">
        <Preview />
      </div>
    </Layout>
  )
}

export default PagePreview
