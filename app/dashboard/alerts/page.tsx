import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, Mail, MessageSquare } from "lucide-react"

export default async function AlertsPage() {
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/login-phone")
  }

  const alerts = await prisma.alert.findMany({
    where: {
      userId: session.user.id,
    },
    include: {
      pet: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">My Alerts</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Alert Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5" />
              <div>
                <p className="font-semibold">Email Alerts</p>
                <p className="text-sm text-gray-600">Receive email notifications for matches</p>
              </div>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-5 w-5" />
              <div>
                <p className="font-semibold">SMS Alerts</p>
                <p className="text-sm text-gray-600">Receive SMS notifications for matches</p>
              </div>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5" />
              <div>
                <p className="font-semibold">Push Notifications</p>
                <p className="text-sm text-gray-600">Receive browser push notifications</p>
              </div>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Recent Alerts</h2>
        {alerts.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Bell className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500">No alerts yet.</p>
              <p className="text-sm text-gray-400 mt-2">
                You&apos;ll receive alerts when potential matches are found for your pets.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert) => (
              <Card key={alert.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">Match found for {alert.pet.name}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Alert radius: {alert.radius}km
                      </p>
                      {alert.sentAt && (
                        <p className="text-xs text-gray-500 mt-1">
                          Sent: {new Date(alert.sentAt).toLocaleString()}
                        </p>
                      )}
                    </div>
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        alert.sent ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {alert.sent ? "Sent" : "Pending"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
