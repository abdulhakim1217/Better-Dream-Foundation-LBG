import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || ''
)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const reportType = searchParams.get('type')
    const year = searchParams.get('year')
    const featured = searchParams.get('featured')
    const limit = searchParams.get('limit')
    const isPublic = searchParams.get('public') !== 'false' // default to true
    
    let query = supabase
      .from('reports')
      .select('*')
      .eq('is_public', isPublic)
      .order('year', { ascending: false })
      .order('created_at', { ascending: false })

    if (reportType) {
      query = query.eq('report_type', reportType)
    }

    if (year) {
      query = query.eq('year', parseInt(year))
    }

    if (featured === 'true') {
      query = query.eq('is_featured', true)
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

    const { error: insertError } = await supabase
      .from('reports')
      .insert([{
        title: data.title,
        description: data.description,
        report_type: data.report_type,
        year: data.year,
        quarter: data.quarter,
        file_url: data.file_url,
        file_size: data.file_size,
        file_type: data.file_type,
        cover_image_url: data.cover_image_url,
        is_featured: data.is_featured || false,
        is_public: data.is_public !== undefined ? data.is_public : true,
      }])

    if (insertError) {
      console.error('Insert error:', insertError)
      return NextResponse.json({ error: insertError.message }, { status: 400 })
    }

    return NextResponse.json({ success: true, message: 'Report uploaded successfully' })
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

    const { error: updateError } = await supabase
      .from('reports')
      .update(updateData)
      .eq('id', id)

    if (updateError) {
      console.error('Update error:', updateError)
      return NextResponse.json({ error: updateError.message }, { status: 400 })
    }

    return NextResponse.json({ success: true, message: 'Report updated successfully' })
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
      .from('reports')
      .delete()
      .eq('id', id)

    if (deleteError) {
      console.error('Delete error:', deleteError)
      return NextResponse.json({ error: deleteError.message }, { status: 400 })
    }

    return NextResponse.json({ success: true, message: 'Report deleted successfully' })
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error:', errorMsg)
    return NextResponse.json({ error: errorMsg }, { status: 500 })
  }
}

// Endpoint to increment download count
export async function PATCH(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const action = searchParams.get('action')

    if (!id || action !== 'download') {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const { error: updateError } = await supabase
      .rpc('increment_download_count', { report_id: parseInt(id) })

    if (updateError) {
      console.error('Update error:', updateError)
      return NextResponse.json({ error: updateError.message }, { status: 400 })
    }

    return NextResponse.json({ success: true, message: 'Download count updated' })
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error:', errorMsg)
    return NextResponse.json({ error: errorMsg }, { status: 500 })
  }
}