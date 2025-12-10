const Footer = () => {
  return (
    <footer className="mt-auto border-t py-6">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Notely. All rights reserved.
        </p>
        <p className="text-center text-sm text-muted-foreground">
          A simple note-taking app to capture your thoughts and ideas.
        </p>
      </div>
    </footer>
  )
}

export default Footer