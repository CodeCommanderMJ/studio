import { DashboardCards } from "@/components/dashboard-cards";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl text-foreground">
          Welcome back, User
        </h1>
        <p className="text-lg text-muted-foreground">
          Here's your cycle summary for today.
        </p>
      </div>
      <DashboardCards />
    </div>
  );
}
