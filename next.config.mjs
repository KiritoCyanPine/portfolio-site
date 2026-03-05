import mdx from '@next/mdx'
import rehypePrettyCode from 'rehype-pretty-code'

const withMDX = mdx({
    extension: /\.mdx?$/,
    options: {
        remarkPlugins: [],
        rehypePlugins: [
            [
                rehypePrettyCode,
                {
                    theme: 'github-dark',
                    keepBackground: true,
                    onVisitLine(node) {
                        // Prevent lines from collapsing in `display: grid` mode
                        if (node.children.length === 0) {
                            node.children = [{ type: 'text', value: ' ' }]
                        }
                    },
                    onVisitHighlightedLine(node) {
                        node.properties.className?.push('highlighted')
                    },
                    onVisitHighlightedChars(node) {
                        node.properties.className = ['word']
                    },
                },
            ],
        ],
    },
})

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    basePath: '/portfolio-site',
    images: {
        unoptimized: true,
    },
    pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
}

export default withMDX(nextConfig)

