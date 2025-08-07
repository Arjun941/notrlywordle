"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Loader } from "lucide-react";

const-mock-data = {
  stats: {
    gamesPlayed: 0,
    winPercentage: 0,
    currentStreak: 0,
    maxStreak: 0,
  },
  winDistribution: [
    { guesses: 1, count: 0 },
    { guesses: 2, count: 0 },
    { guesses: 3, count: 0 },
    { guesses: 4, count: 0 },
    { guesses: 5, count: 0 },
    { guesses: 6, count: 0 },
  ],
};

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 pt-20">
      <h1 className="text-4xl font-bold mb-8 font-headline">
        {user.displayName}'s Profile
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Games Played</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{mockData.stats.gamesPlayed}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Win %</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{mockData.stats.winPercentage}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Current Streak</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{mockData.stats.currentStreak}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Max Streak</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{mockData.stats.maxStreak}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Guess Distribution</CardTitle>
          <CardDescription>
            This chart shows the number of guesses it took for you to win a game.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockData.winDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="guesses" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="hsl(var(--primary))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
