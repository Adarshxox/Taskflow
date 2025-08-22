import { Header } from '@/components/Header';
import { TaskFlowClient } from '@/components/TaskFlowClient';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <TaskFlowClient />
      </main>
    </div>
  );
}
