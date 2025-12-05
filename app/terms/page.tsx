import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Terms & Conditions</h1>

        <div className="space-y-8 text-muted-foreground">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">1. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on
              MediCare's website for personal, non-commercial transitory viewing only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">2. Disclaimer</h2>
            <p>
              The materials on MediCare's website are provided on an 'as is' basis. MediCare makes no warranties,
              expressed or implied, and hereby disclaims and negates all other warranties including, without limitation,
              implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement
              of intellectual property or other violation of rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">3. Limitations</h2>
            <p>
              In no event shall MediCare or its suppliers be liable for any damages (including, without limitation,
              damages for loss of data or profit, or due to business interruption) arising out of the use or inability
              to use the materials on MediCare's website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">4. Accuracy of Materials</h2>
            <p>
              The materials appearing on MediCare's website could include technical, typographical, or photographic
              errors. MediCare does not warrant that any of the materials on its website are accurate, complete, or
              current.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">5. Links</h2>
            <p>
              MediCare has not reviewed all of the sites linked to its website and is not responsible for the contents
              of any such linked site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">6. Modifications</h2>
            <p>
              MediCare may revise these terms and conditions for its website at any time without notice. By using this
              website, you are agreeing to be bound by the then current version of these terms and conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-foreground">7. Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of Nigeria, and you
              irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
