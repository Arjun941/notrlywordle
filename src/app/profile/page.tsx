
"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Loader } from "lucide-react";
import { ChartContainer, ChartTooltipContent, ChartTooltip } from "@/components/ui/chart";

const mockData = {
  stats: {
    gamesPlayed: 128,
    winPercentage: 82,
    currentStreak: 12,
    maxStreak: 25,
  },
  winDistribution: [
    { guesses: 1, count: 1 },
    { guesses: 2, count: 15 },
    { guesses: 3, count: 35 },
    { guesses: 4, count: 30 },
    { guesses: 5, count: 15 },
    { guesses: 6, count: 9 },
  ],
};

const chartConfig = {
  count: {
    label: "Wins",
    color: "hsl(var(--primary))",
  },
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
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 pt-24 md:pt-32">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
        <div>
           <h1 className="text-4xl font-bold tracking-tighter font-headline">
            {user.displayName}'s Profile
          </h1>
          <p className="text-muted-foreground mt-1">Here are your NotReallyWordle stats.</p>
        </div>
      </div>
      

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Games Played</CardDescription>
            <CardTitle className="text-4xl">{mockData.stats.gamesPlayed}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">+2 since last session</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Win %</CardDescription>
            <CardTitle className="text-4xl">{mockData.stats.winPercentage}%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Up from 80%</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Current Streak</CardDescription>
            <CardTitle className="text-4xl">{mockData.stats.currentStreak}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Keep it going!</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Max Streak</CardDescription>
            <CardTitle className="text-4xl">{mockData.stats.maxStreak}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Your personal best</div>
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
          <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart accessibilityLayer data={mockData.winDistribution}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="guesses"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => `${value} Guesses`}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                allowDecimals={false}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar dataKey="count" fill="var(--color-count)" radius={8} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
