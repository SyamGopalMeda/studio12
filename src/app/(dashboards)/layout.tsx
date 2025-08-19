
"use client"

import { usePathname, useRouter } from "next/navigation"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar, type NavItem } from "@/components/dashboard-sidebar"
import { Home, Shield, School, User, GraduationCap, FileText, Bot, BarChart, Settings, BookCopy, ListChecks, Star, Loader2 } from "lucide-react"
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '@/lib/firebase';
import { useEffect } from "react";


const superAdminNavItems: NavItem[] = [
  { href: "/super-admin", label: "Dashboard", icon: Home },
  { href: "#", label: "Clients", icon: School },
  { href: "#", label: "Analytics", icon: BarChart },
  { href: "#", label: "Settings", icon: Settings },
]

const clientAdminNavItems: NavItem[] = [
  { href: "/client-admin", label: "Dashboard", icon: Home },
  { href: "#", label: "Tutors", icon: GraduationCap },
  { href: "#", label: "Students", icon: User },
  { href: "#", label: "Batches", icon: BookCopy },
  { href: "#", label: "Exams", icon: FileText },
  { href: "#", label: "Analytics", icon: BarChart },
]

const tutorNavItems: NavItem[] = [
  { href: "/tutor", label: "Dashboard", icon: Home },
  { href: "/tutor/questions", label: "Question Bank", icon: ListChecks },
  { href: "/tutor/ai-tools", label: "AI Tools", icon: Bot },
  { href: "#", label: "Exams", icon: FileText },
  { href: "#", label: "Results", icon: Star },
]

const studentNavItems: NavItem[] = [
  { href: "/student", label: "Dashboard", icon: Home },
  { href: "#", label: "My Exams", icon: FileText },
  { href: "#", label: "Results", icon: Star },
  { href: "#", label: "Profile", icon: User },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, loading, error] = useAuthState(auth);

  useEffect(() => {
    if (!loading && !user) {
      router.push(`/login?role=${pathname.split('/')[1] || 'student'}`);
    }
  }, [user, loading, router, pathname]);

  let navItems: NavItem[] = []
  let role = "student"

  if (pathname.startsWith("/super-admin")) {
    navItems = superAdminNavItems
    role = "super-admin"
  } else if (pathname.startsWith("/client-admin")) {
    navItems = clientAdminNavItems
    role = "client-admin"
  } else if (pathname.startsWith("/tutor")) {
    navItems = tutorNavItems
    role = "tutor"
  } else if (pathname.startsWith("/student")) {
    navItems = studentNavItems
    role = "student"
  }
  
  if (loading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <DashboardSidebar navItems={navItems} />
      <SidebarInset>
        <DashboardHeader />
        <main className="flex-1 p-4 sm:p-6 bg-background">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
