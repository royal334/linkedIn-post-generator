

function Footer() {
  return (
     <footer className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 border-t mt-12">
          <p className="text-center text-gray-500 text-sm">
               &copy; {new Date().getFullYear()} LinkedIn Post Generator. All rights reserved.
          </p>
     </footer>
  )
}

export default Footer