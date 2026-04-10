"use client"

import { useState, useEffect } from "react"
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase"
import { doc, updateDoc, serverTimestamp } from "firebase/firestore"
import { sendPasswordResetEmail } from "firebase/auth"
import { useAuth } from "@/firebase"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { 
  User, 
  Settings as SettingsIcon, 
  ShieldCheck, 
  Palette, 
  Loader2, 
  Save, 
  Mail, 
  CheckCircle2,
  AlertCircle
} from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function SettingsPage() {
  const { user, isUserLoading } = useUser()
  const auth = useAuth()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()

  // Properly memoize the document reference to prevent infinite loading loops
  const userProfileRef = useMemoFirebase(() => {
    return user ? doc(db, "user_profiles", user.uid) : null
  }, [user, db])

  const { data: profile, isLoading: isProfileLoading } = useDoc(userProfileRef)

  const [username, setUsername] = useState("")
  const [theme, setTheme] = useState("light")
  const [updating, setUpdating] = useState(false)
  const [resetLoading, setResetLoading] = useState(false)

  // Sync state with Firestore data
  useEffect(() => {
    if (profile) {
      setUsername(profile.username || "")
      setTheme(profile.themePreference || "light")
    }
  }, [profile])

  // Redirect if not logged in
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login")
    }
  }, [user, isUserLoading, router])

  const handleUpdateProfile = async () => {
    if (!user || !userProfileRef) return
    
    setUpdating(true)
    try {
      await updateDoc(userProfileRef, {
        username: username,
        themePreference: theme,
        updatedAt: serverTimestamp()
      })
      
      toast({
        title: "Settings Updated",
        description: "Your profile preferences have been successfully saved."
      })
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: error.message || "Failed to save settings. Please try again."
      })
    } finally {
      setUpdating(false)
    }
  }

  const handlePasswordReset = async () => {
    if (!user?.email) return
    
    setResetLoading(true)
    try {
      await sendPasswordResetEmail(auth, user.email)
      toast({
        title: "Reset Email Sent",
        description: `A secure link has been sent to ${user.email}.`
      })
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Could not send reset email."
      })
    } finally {
      setResetLoading(false)
    }
  }

  if (isUserLoading || isProfileLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and application preferences.</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 md:w-auto md:inline-grid">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>This is how you will appear to others in the suite.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="username">Public Username</Label>
                  <Input 
                    id="username" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    placeholder="Alex Rivera"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="email" 
                      value={user.email || ""} 
                      disabled 
                      className="pl-10 bg-muted/50 border-dashed"
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground italic">Email is managed by your authentication provider.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-bold">Account verified</p>
                  <p className="text-xs text-muted-foreground">Your account was created on {user.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}.</p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 px-6 py-4">
              <Button onClick={handleUpdateProfile} disabled={updating} className="ml-auto">
                {updating ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle>Interface Customization</CardTitle>
              <CardDescription>Tailor the visual experience of SmartTools Pro.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <Label>Color Theme</Label>
                <RadioGroup value={theme} onValueChange={setTheme} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <RadioGroupItem value="light" id="theme-light" className="peer sr-only" />
                    <Label
                      htmlFor="theme-light"
                      className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                    >
                      <div className="w-full h-20 rounded bg-white border mb-3 flex flex-col p-2 gap-1 overflow-hidden">
                        <div className="h-2 w-1/2 bg-zinc-200 rounded" />
                        <div className="h-2 w-full bg-zinc-100 rounded" />
                        <div className="mt-auto flex gap-1">
                          <div className="h-4 w-4 rounded-full bg-primary" />
                          <div className="h-4 w-4 rounded-full bg-accent" />
                        </div>
                      </div>
                      <span className="font-bold">Professional Light</span>
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="dark" id="theme-dark" className="peer sr-only" />
                    <Label
                      htmlFor="theme-dark"
                      className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                    >
                      <div className="w-full h-20 rounded bg-zinc-950 border-zinc-800 border mb-3 flex flex-col p-2 gap-1 overflow-hidden">
                        <div className="h-2 w-1/2 bg-zinc-800 rounded" />
                        <div className="h-2 w-full bg-zinc-900 rounded" />
                        <div className="mt-auto flex gap-1">
                          <div className="h-4 w-4 rounded-full bg-primary" />
                          <div className="h-4 w-4 rounded-full bg-accent" />
                        </div>
                      </div>
                      <span className="font-bold">Modern Dark</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border">
                <div className="space-y-0.5">
                  <Label>Condensed View</Label>
                  <p className="text-xs text-muted-foreground">Minimize padding and spacing for high-density tools.</p>
                </div>
                <Switch disabled />
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 px-6 py-4">
              <Button onClick={handleUpdateProfile} disabled={updating} className="ml-auto">
                {updating ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle>Account Security</CardTitle>
              <CardDescription>Protect your tools and data with advanced security options.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 border rounded-2xl bg-muted/10">
                  <div className="space-y-1">
                    <h4 className="font-bold flex items-center gap-2">
                      Password Management
                      {user.providerData[0]?.providerId === 'password' && <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full">ACTIVE</span>}
                    </h4>
                    <p className="text-sm text-muted-foreground">Receive a secure link to update your login credentials.</p>
                  </div>
                  <Button 
                    variant="outline" 
                    onClick={handlePasswordReset} 
                    disabled={resetLoading || user.isAnonymous}
                  >
                    {resetLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <ShieldCheck className="w-4 h-4 mr-2" />}
                    Reset Password
                  </Button>
                </div>

                {user.isAnonymous && (
                  <div className="p-4 rounded-xl bg-yellow-50 border border-yellow-200 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-yellow-800">Guest Account</p>
                      <p className="text-xs text-yellow-700">You are using a temporary guest account. Your data will be lost if you sign out or clear your browser data. <Button variant="link" className="h-auto p-0 text-xs font-bold" onClick={() => router.push('/login')}>Upgrade to Full Account</Button></p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
