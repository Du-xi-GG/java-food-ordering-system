'use client'
import "bootstrap/dist/css/bootstrap.min.css"
import Header from "../components/Header/Header";
import AuthGuard from "../components/AuthGuard";
import Footer from "../components/Footer/Footer";
import {TestProvider} from "../context/testContext";
import {ListActionProvider} from "../context/listActionContext";


export default function RootLayout({children}) {
    return (
        <html lang="en">
        <body>
        <div className="container py-3">
            <Header />
            <main>
                <AuthGuard>
                    <TestProvider>
                        <ListActionProvider>
                            {children}
                        </ListActionProvider>
                    </TestProvider>
                </AuthGuard>
            </main>
            <Footer />
        </div>
        </body>
        </html>
    )
}


