'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  Upload, 
  FileText, 
  Users, 
  Newspaper, 
  BookOpen,
  FolderOpen,
  Image,
  Download,
  Eye,
  Calendar,
  MapPin,
  DollarSign,
  Target,
  LogOut,
  Settings
} from 'lucide-react'
import { useRouter } from 'next/navigation'

// Types
interface Executive {
  id?: number
  name: string
  position: string
  bio?: string
  image_url?: string
  email?: string
  phone?: string
  linkedin_url?: string
  twitter_url?: string
  order_index: number
  is_active: boolean
  is_leadership: boolean
}

interface NewsArticle {
  id?: number
  title: string
  excerpt: string
  content: string
  category: string
  image_url?: string
  featured: boolean
  published: boolean
  author_id?: number
  tags: string[]
  meta_description?: string
  slug?: string
}

interface BlogPost {
  id?: number
  title: string
  excerpt: string
  content: string
  category: string
  image_url?: string
  featured: boolean
  published: boolean
  author_id?: number
  tags: string[]
  meta_description?: string
  reading_time?: number
}

interface Report {
  id?: number
  title: string
  description?: string
  report_type: string
  year: number
  quarter?: number
  file_url: string
  file_size?: number
  file_type?: string
  cover_image_url?: string
  is_featured: boolean
  is_public: boolean
}

interface Project {
  id?: number
  title: string
  description: string
  short_description?: string
  category: string
  status: string
  start_date?: string
  end_date?: string
  budget?: number
  location?: string
  beneficiaries?: number
  impact_description?: string
  image_url?: string
  gallery_images: string[]
  project_manager_id?: number
  is_featured: boolean
}

export default function AdminContentManagementPage() {
  const router = useRouter()
  
  // State management
  const [activeTab, setActiveTab] = useState('executives')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  // Data states
  const [executives, setExecutives] = useState<Executive[]>([])
  const [news, setNews] = useState<NewsArticle[]>([])
  const [blogs, setBlogs] = useState<BlogPost[]>([])
  const [reports, setReports] = useState<Report[]>([])
  const [projects, setProjects] = useState<Project[]>([])

  // Form states
  const [executiveForm, setExecutiveForm] = useState<Executive>({
    name: '',
    position: '',
    bio: '',
    image_url: '',
    email: '',
    phone: '',
    linkedin_url: '',
    twitter_url: '',
    order_index: 0,
    is_active: true,
    is_leadership: false
  })

  const [newsForm, setNewsForm] = useState<NewsArticle>({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    image_url: '',
    featured: false,
    published: true,
    tags: [],
    meta_description: ''
  })

  const [blogForm, setBlogForm] = useState<BlogPost>({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    image_url: '',
    featured: false,
    published: true,
    tags: [],
    meta_description: ''
  })

  const [reportForm, setReportForm] = useState<Report>({
    title: '',
    description: '',
    report_type: 'annual',
    year: new Date().getFullYear(),
    file_url: '',
    cover_image_url: '',
    is_featured: false,
    is_public: true
  })

  const [projectForm, setProjectForm] = useState<Project>({
    title: '',
    description: '',
    short_description: '',
    category: '',
    status: 'active',
    location: '',
    impact_description: '',
    image_url: '',
    gallery_images: [],
    is_featured: false
  })

  // Categories and options
  const newsCategories = ['Health', 'Education', 'Community', 'Advocacy', 'Environment']
  const blogCategories = ['Insights', 'Stories', 'Updates', 'Opinion', 'Research']
  const reportTypes = ['annual', 'quarterly', 'project', 'financial', 'impact']
  const projectCategories = ['Health', 'Education', 'Community Development', 'Women Empowerment', 'Youth Programs']
  const projectStatuses = ['active', 'completed', 'paused', 'planned']

  // Load data on component mount
  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setIsLoading(true)
    try {
      await Promise.all([
        loadExecutives(),
        loadNews(),
        loadBlogs(),
        loadReports(),
        loadProjects()
      ])
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Data loading functions
  const loadExecutives = async () => {
    try {
      const response = await fetch('/api/executives?published=false')
      if (response.ok) {
        const data = await response.json()
        setExecutives(data)
      }
    } catch (error) {
      console.error('Error loading executives:', error)
    }
  }

  const loadNews = async () => {
    try {
      const response = await fetch('/api/news?published=false')
      if (response.ok) {
        const data = await response.json()
        setNews(data)
      }
    } catch (error) {
      console.error('Error loading news:', error)
    }
  }

  const loadBlogs = async () => {
    try {
      const response = await fetch('/api/blogs?published=false')
      if (response.ok) {
        const data = await response.json()
        setBlogs(data)
      }
    } catch (error) {
      console.error('Error loading blogs:', error)
    }
  }

  const loadReports = async () => {
    try {
      const response = await fetch('/api/reports?public=false')
      if (response.ok) {
        const data = await response.json()
        setReports(data)
      }
    } catch (error) {
      console.error('Error loading reports:', error)
    }
  }

  const loadProjects = async () => {
    try {
      const response = await fetch('/api/projects')
      if (response.ok) {
        const data = await response.json()
        setProjects(data)
      }
    } catch (error) {
      console.error('Error loading projects:', error)
    }
  }

  // File upload handler
  const handleFileUpload = async (file: File, folder: string = 'general'): Promise<string> => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('folder', folder)

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData
    })

    if (!response.ok) {
      throw new Error('Upload failed')
    }

    const result = await response.json()
    return result.data.url
  }

  // Reset form functions
  const resetExecutiveForm = () => {
    setExecutiveForm({
      name: '',
      position: '',
      bio: '',
      image_url: '',
      email: '',
      phone: '',
      linkedin_url: '',
      twitter_url: '',
      order_index: 0,
      is_active: true,
      is_leadership: false
    })
    setEditingItem(null)
  }

  const resetNewsForm = () => {
    setNewsForm({
      title: '',
      excerpt: '',
      content: '',
      category: '',
      image_url: '',
      featured: false,
      published: true,
      tags: [],
      meta_description: ''
    })
    setEditingItem(null)
  }

  const resetBlogForm = () => {
    setBlogForm({
      title: '',
      excerpt: '',
      content: '',
      category: '',
      image_url: '',
      featured: false,
      published: true,
      tags: [],
      meta_description: ''
    })
    setEditingItem(null)
  }

  const resetReportForm = () => {
    setReportForm({
      title: '',
      description: '',
      report_type: 'annual',
      year: new Date().getFullYear(),
      file_url: '',
      cover_image_url: '',
      is_featured: false,
      is_public: true
    })
    setEditingItem(null)
  }

  const resetProjectForm = () => {
    setProjectForm({
      title: '',
      description: '',
      short_description: '',
      category: '',
      status: 'active',
      location: '',
      impact_description: '',
      image_url: '',
      gallery_images: [],
      is_featured: false
    })
    setEditingItem(null)
  }

  // Save functions
  const handleSaveExecutive = async () => {
    setIsLoading(true)
    try {
      const method = editingItem ? 'PUT' : 'POST'
      const body = editingItem ? { ...executiveForm, id: editingItem.id } : executiveForm

      const response = await fetch('/api/executives', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (response.ok) {
        await loadExecutives()
        setIsDialogOpen(false)
        resetExecutiveForm()
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to save executive')
      }
    } catch (error) {
      console.error('Error saving executive:', error)
      alert('Failed to save executive')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveNews = async () => {
    setIsLoading(true)
    try {
      const method = editingItem ? 'PUT' : 'POST'
      const body = editingItem ? { ...newsForm, id: editingItem.id } : newsForm

      const response = await fetch('/api/news', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (response.ok) {
        await loadNews()
        setIsDialogOpen(false)
        resetNewsForm()
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to save news article')
      }
    } catch (error) {
      console.error('Error saving news:', error)
      alert('Failed to save news article')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveBlog = async () => {
    setIsLoading(true)
    try {
      const method = editingItem ? 'PUT' : 'POST'
      const body = editingItem ? { ...blogForm, id: editingItem.id } : blogForm

      const response = await fetch('/api/blogs', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (response.ok) {
        await loadBlogs()
        setIsDialogOpen(false)
        resetBlogForm()
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to save blog post')
      }
    } catch (error) {
      console.error('Error saving blog:', error)
      alert('Failed to save blog post')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveReport = async () => {
    setIsLoading(true)
    try {
      const method = editingItem ? 'PUT' : 'POST'
      const body = editingItem ? { ...reportForm, id: editingItem.id } : reportForm

      const response = await fetch('/api/reports', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (response.ok) {
        await loadReports()
        setIsDialogOpen(false)
        resetReportForm()
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to save report')
      }
    } catch (error) {
      console.error('Error saving report:', error)
      alert('Failed to save report')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveProject = async () => {
    setIsLoading(true)
    try {
      const method = editingItem ? 'PUT' : 'POST'
      const body = editingItem ? { ...projectForm, id: editingItem.id } : projectForm

      const response = await fetch('/api/projects', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (response.ok) {
        await loadProjects()
        setIsDialogOpen(false)
        resetProjectForm()
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to save project')
      }
    } catch (error) {
      console.error('Error saving project:', error)
      alert('Failed to save project')
    } finally {
      setIsLoading(false)
    }
  }

  // Delete functions
  const handleDelete = async (type: string, id: number) => {
    if (!confirm('Are you sure you want to delete this item?')) return

    setIsLoading(true)
    try {
      const response = await fetch(`/api/${type}?id=${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        // Reload the appropriate data
        switch (type) {
          case 'executives':
            await loadExecutives()
            break
          case 'news':
            await loadNews()
            break
          case 'blogs':
            await loadBlogs()
            break
          case 'reports':
            await loadReports()
            break
          case 'projects':
            await loadProjects()
            break
        }
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to delete item')
      }
    } catch (error) {
      console.error('Error deleting item:', error)
      alert('Failed to delete item')
    } finally {
      setIsLoading(false)
    }
  }

  // Edit functions
  const handleEditExecutive = (executive: Executive) => {
    setExecutiveForm(executive)
    setEditingItem(executive)
    setIsDialogOpen(true)
  }

  const handleEditNews = (article: NewsArticle) => {
    setNewsForm(article)
    setEditingItem(article)
    setIsDialogOpen(true)
  }

  const handleEditBlog = (blog: BlogPost) => {
    setBlogForm(blog)
    setEditingItem(blog)
    setIsDialogOpen(true)
  }

  const handleEditReport = (report: Report) => {
    setReportForm(report)
    setEditingItem(report)
    setIsDialogOpen(true)
  }

  const handleEditProject = (project: Project) => {
    setProjectForm(project)
    setEditingItem(project)
    setIsDialogOpen(true)
  }

  const handleLogout = () => {
    // Implement logout logic
    router.push('/admin/login')
  }

  if (isLoading && executives.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading admin panel...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Content Management</h1>
              <p className="text-gray-600 dark:text-gray-400">Better Dream Foundation</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => router.push('/admin/dashboard')}
              >
                Dashboard
              </Button>
              <Button onClick={handleLogout} className="bg-primary hover:bg-primary/90 text-white">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Instructions Banner */}
        <div className="mb-6 p-4 bg-primary/10 dark:bg-primary/20 border border-primary/20 dark:border-primary/30 rounded-lg">
          <h3 className="text-lg font-semibold text-primary dark:text-primary mb-2">📝 Content Management System</h3>
          <p className="text-primary/80 dark:text-primary/80 text-sm">
            <strong>Manage all website content:</strong> Use the tabs below to manage executives, news articles, blog posts, reports, and projects. 
            Click "Add" buttons to create new content, "Edit" icons to modify existing items, and "Delete" icons to remove content. 
            All changes are saved to the database and will appear on the public website immediately.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="executives" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Executives
            </TabsTrigger>
            <TabsTrigger value="news" className="flex items-center gap-2">
              <Newspaper className="h-4 w-4" />
              News
            </TabsTrigger>
            <TabsTrigger value="blogs" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Blogs
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="projects" className="flex items-center gap-2">
              <FolderOpen className="h-4 w-4" />
              Projects
            </TabsTrigger>
          </TabsList>

          {/* Executives Tab */}
          <TabsContent value="executives" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Manage Executives</h2>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    className="bg-primary hover:bg-primary/90 text-white"
                    onClick={() => {
                      resetExecutiveForm()
                      setIsDialogOpen(true)
                    }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Executive
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingItem ? 'Edit Executive' : 'Add New Executive'}</DialogTitle>
                    <DialogDescription>
                      {editingItem ? 'Update executive information' : 'Add a new executive to the team'}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={executiveForm.name}
                          onChange={(e) => setExecutiveForm({ ...executiveForm, name: e.target.value })}
                          placeholder="Enter full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="position">Position *</Label>
                        <Input
                          id="position"
                          value={executiveForm.position}
                          onChange={(e) => setExecutiveForm({ ...executiveForm, position: e.target.value })}
                          placeholder="Enter position/title"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="bio">Biography</Label>
                      <Textarea
                        id="bio"
                        value={executiveForm.bio}
                        onChange={(e) => setExecutiveForm({ ...executiveForm, bio: e.target.value })}
                        placeholder="Enter biography"
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={executiveForm.email}
                          onChange={(e) => setExecutiveForm({ ...executiveForm, email: e.target.value })}
                          placeholder="Enter email address"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          value={executiveForm.phone}
                          onChange={(e) => setExecutiveForm({ ...executiveForm, phone: e.target.value })}
                          placeholder="Enter phone number"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="image_url">Profile Image URL</Label>
                      <Input
                        id="image_url"
                        value={executiveForm.image_url}
                        onChange={(e) => setExecutiveForm({ ...executiveForm, image_url: e.target.value })}
                        placeholder="Enter image URL"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="linkedin_url">LinkedIn URL</Label>
                        <Input
                          id="linkedin_url"
                          value={executiveForm.linkedin_url}
                          onChange={(e) => setExecutiveForm({ ...executiveForm, linkedin_url: e.target.value })}
                          placeholder="Enter LinkedIn profile URL"
                        />
                      </div>
                      <div>
                        <Label htmlFor="twitter_url">Twitter URL</Label>
                        <Input
                          id="twitter_url"
                          value={executiveForm.twitter_url}
                          onChange={(e) => setExecutiveForm({ ...executiveForm, twitter_url: e.target.value })}
                          placeholder="Enter Twitter profile URL"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="order_index">Display Order</Label>
                        <Input
                          id="order_index"
                          type="number"
                          value={executiveForm.order_index}
                          onChange={(e) => setExecutiveForm({ ...executiveForm, order_index: parseInt(e.target.value) || 0 })}
                          placeholder="0"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          id="is_leadership"
                          checked={executiveForm.is_leadership}
                          onCheckedChange={(checked) => setExecutiveForm({ ...executiveForm, is_leadership: checked })}
                        />
                        <Label htmlFor="is_leadership">Leadership Team</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch
                          id="is_active"
                          checked={executiveForm.is_active}
                          onCheckedChange={(checked) => setExecutiveForm({ ...executiveForm, is_active: checked })}
                        />
                        <Label htmlFor="is_active">Active</Label>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleSaveExecutive} className="bg-primary hover:bg-primary/90 text-white">
                        <Save className="h-4 w-4 mr-2" />
                        {editingItem ? "Update Executive" : "Save Executive"}
                      </Button>
                      <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Executive Team Members</CardTitle>
                <CardDescription>Manage executive profiles and information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {executives.map((executive) => (
                    <div key={executive.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        {executive.image_url && (
                          <img
                            src={executive.image_url}
                            alt={executive.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        )}
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{executive.name}</h3>
                          <p className="text-sm text-primary dark:text-primary">{executive.position}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {executive.is_leadership ? 'Leadership' : 'Executive'}
                            </Badge>
                            <Badge variant={executive.is_active ? 'default' : 'secondary'} className="text-xs">
                              {executive.is_active ? 'Active' : 'Inactive'}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditExecutive(executive)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete('executives', executive.id!)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {executives.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No executives found. Click "Add Executive" to create the first one.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Continue with other tabs... */}
          {/* For brevity, I'll add the other tabs in the next part */}
        </Tabs>
      </div>
    </div>
  )
}