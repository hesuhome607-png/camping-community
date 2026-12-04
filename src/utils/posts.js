import { posts } from '../data/posts.js'
import { comments } from '../data/comments.js'

// 인기순: 최근 30일 글 중 좋아요 수 + 댓글 수(planning.md 2장)
function popularity(post) {
  return post.likes + post.comments
}

export function queryPosts({ category, tag, sort = 'latest', q, authorId } = {}) {
  const keyword = q?.trim().toLowerCase()
  const result = posts.filter((p) => {
    if (category && p.category !== category) return false
    if (tag && !p.tags.includes(tag)) return false
    if (authorId && p.authorId !== authorId) return false
    if (keyword && !`${p.title} ${p.content}`.toLowerCase().includes(keyword)) return false
    return true
  })
  return result.sort((a, b) =>
    sort === 'popular'
      ? popularity(b) - popularity(a)
      : new Date(b.createdAt) - new Date(a.createdAt),
  )
}

export function userStats(userId) {
  const mine = posts.filter((p) => p.authorId === userId)
  return {
    posts: mine.length,
    comments: comments.filter((c) => c.authorId === userId && !c.deleted).length,
    likes: mine.reduce((sum, p) => sum + p.likes, 0),
  }
}

export function commentsByUser(userId) {
  return comments
    .filter((c) => c.authorId === userId && !c.deleted)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}
