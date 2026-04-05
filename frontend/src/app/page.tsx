import { ObjectForm } from '@/components/ObjectForm';
import { ObjectList } from '@/components/ObjectList';
import { Package } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-50/50 dark:bg-zinc-950 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <Package className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold tracking-tight">Heyama Objects</h1>
            </div>
            <ObjectForm />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tight">Collection</h2>
            <p className="text-muted-foreground text-lg">
              Manage and view your stored objects in real-time.
            </p>
          </div>
          
          <ObjectList />
        </div>
      </div>
    </main>
  );
}
