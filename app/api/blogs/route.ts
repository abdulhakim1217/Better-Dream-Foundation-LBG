import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || ''
)

// Function to estimate reading time
function estimateReadingTime(content: string): number {
  const wordsPerMinute = 200
  const wordCount = content.split(/\s+/).length
  return Math.ceil(wordCount / wordsPerMinute)
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const featured = searchParams.get('featured')
    const category = searchParams.get('category')
    const limit = searchParams.get('limit')
    const published = searchParams.get('published') !== 'false' // default to true
    
    let query = supabase
      .from('blogs')
      .select(`
        *,
        author:executives(name, position, image_url)
      `)
      .eq('published', published)
      .order('created_at', { ascending: false })

    if (featured === 'true') {
      query = query.eq('featured', true)
    }

    if (category) {
      query = query.eq('category', category)
    }

    if (limit) {
      query = query.limit(parseInt(limit))
    }

    const { data, error } = await query

    if (error) {
      console.error('Fetch error:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json(data || [])
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error:', errorMsg)
    return NextResponse.json({ error: errorMsg }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const readingTime = estimateReadingTime(data.content)

    const { error: insertError } = await supabase
      .from('blogs')
      .insert([{
        title: data.title,
        excerpt: data.excerpt,
        content: data.content,
        category: data.category,
        image_url: data.image_url,
        featured: data.featured || false,
        published: data.published !== undefined ? data.published : true,
        author_id: data.author_id,
        tags: data.tags || [],
        meta_description: data.meta_description,
        reading_time: readingTime,
        published_at: data.published ? new Date().toISOString() : null,
      }])

    if (insertError) {
      console.error('Insert error:', insertError)
      return NextResponse.json({ error: insertError.message }, { status: 400 })
    }

    return NextResponse.json({ success: true, message: 'Blog post created successfully' })
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error:', errorMsg)
    return NextResponse.json({ error: errorMsg }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data

    if (!id) {
      return NextResponse.json({ error: 'ID is required for update' }, { status: 400 })
    }

    // Recalculate reading time if content is updated
    if (updateData.content) {
      updateData.reading_time = estimateReadingTime(updateData.content)
    }

    // Update published_at if publishing for the first time
    if (updateData.published && !updateData.published_at) {
      updateData.published_at = new Date().toISOString()
    }

    const { error: updateError } = await supabase
      .from('blogs')
      .update(updateData)
      .eq('id', id)

    if (updateError) {
      console.error('Update error:', updateError)
      return NextResponse.json({ error: updateError.message }, { status: 400 })
    }

    return NextResponse.json({ success: true, message: 'Blog post updated successfully' })
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error:', errorMsg)
    return NextResponse.json({ error: errorMsg }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'ID is required for deletion' }, { status: 400 })
    }

    const { error: deleteError } = await supabase
      .from('blogs')
      .delete()
      .eq('id', id)

    if (deleteError) {
      console.error('Delete error:', deleteError)
      return NextResponse.json({ error: deleteError.message }, { status: 400 })
    }

    return NextResponse.json({ success: true, message: 'Blog post deleted successfully' })
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error:', errorMsg)
    return NextResponse.json({ error: errorMsg }, { status: 500 })
  }
}