import type { Metadata, Viewport } from 'next'
import './globals.css'
const title='Vignesh Murali | UI/UX Designer Portfolio'
const description='Explore the portfolio of Vignesh Murali, a UI/UX Designer focused on intuitive digital experiences, user-centered design, interface design, and thoughtful interactions.'
const origin=process.env.VERCEL_PROJECT_PRODUCTION_URL
export const metadata:Metadata={title,description,...(origin?{metadataBase:new URL(`https://${origin}`),alternates:{canonical:'/'}}:{}),openGraph:{title,description,type:'website',images:[{url:'/vignesh-portrait.png',alt:'Vignesh Murali, UI/UX Designer'}]},icons:{icon:'/vm.svg'}}
export const viewport:Viewport={colorScheme:'dark',themeColor:'#090a0e'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className="antialiased">{children}</body></html>}
