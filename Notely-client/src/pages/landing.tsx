import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
// REMOVE THESE IMPORTS:
// import Header from '../components/ui/header'
// import Footer from '../components/ui/footer'

const Landing = () => {
  return (
    // REMOVE the outer div with Header/Footer:
    // <div className="min-h-screen flex flex-col">
    //   <Header />
    
    // JUST KEEP the main content:
    <main className="flex-1">
      {/* Hero Section */}
      <section className="container px-4 py-16 md:py-24">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm mb-8">
            <span className="mr-2">✨</span>
            Your thoughts, organized beautifully
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Capture Ideas with
            <span className="text-primary ml-2">Notely</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mb-10">
            A beautiful, intuitive note-taking app that helps you organize your thoughts,
            ideas, and inspirations in one place. Write, edit, and access your notes anywhere.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Button size="lg" asChild>
              <Link to="/signup" className="flex items-center gap-2">
                Get Started Free
                <span className="text-xl">📓</span>
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Notely?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-card p-6 rounded-lg border">
            <div className="text-3xl mb-4">📝</div>
            <h3 className="text-xl font-semibold mb-3">Easy Note Taking</h3>
            <p className="text-muted-foreground">
              Create notes with titles, synopsis, and rich markdown content in seconds.
            </p>
          </div>
          <div className="bg-card p-6 rounded-lg border">
            <div className="text-3xl mb-4">🗑️</div>
            <h3 className="text-xl font-semibold mb-3">Smart Trash System</h3>
            <p className="text-muted-foreground">
              Deleted notes go to trash and can be restored within 30 days.
            </p>
          </div>
          <div className="bg-card p-6 rounded-lg border">
            <div className="text-3xl mb-4">👤</div>
            <h3 className="text-xl font-semibold mb-3">Personal Profile</h3>
            <p className="text-muted-foreground">
              Customize your profile with personal details and avatar upload.
            </p>
          </div>
        </div>
      </section>
    </main>
    
    // REMOVE:
    //   <Footer />
    // </div>
  )
}

export default Landing