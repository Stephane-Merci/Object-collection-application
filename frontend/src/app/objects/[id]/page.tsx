'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { BusinessObject } from '@/types/object';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, Calendar, Trash2, Loader2, Package } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export default function ObjectDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [object, setObject] = useState<BusinessObject | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchObject = async () => {
      try {
        const response = await api.get<BusinessObject>(`/objects/${id}`);
        setObject(response.data);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to load object details',
          variant: 'destructive',
        });
        router.push('/');
      } finally {
        setLoading(false);
      }
    };
    fetchObject();
  }, [id, router, toast]);

  const handleDelete = async () => {
    if (!id) return;
    try {
      await api.delete(`/objects/${id}`);
      toast({
        title: 'Success',
        description: 'Object deleted successfully',
      });
      router.push('/');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete object',
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!object) return null;

  return (
    <div className="min-h-screen bg-neutral-50/50 dark:bg-zinc-950 pb-20">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" className="gap-2">
              <ChevronLeft className="w-4 h-4" />
              Back to Collection
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" />
            <span className="font-semibold">Object Details</span>
          </div>
          <Button variant="destructive" size="sm" onClick={handleDelete} className="gap-2">
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Delete</span>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Hero Section */}
          <Card className="overflow-hidden border-none shadow-2xl bg-white dark:bg-zinc-900">
            <div className="relative aspect-video w-full">
              <Image
                src={object.imageUrl}
                alt={object.title}
                fill
                priority
                className="object-contain bg-black/5"
              />
            </div>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {object.title}
                  </h1>
                  <div className="flex items-center text-muted-foreground gap-2 text-sm bg-muted px-3 py-1 rounded-full">
                    <Calendar className="w-4 h-4" />
                    {new Date(object.createdAt).toLocaleDateString(undefined, {
                      dateStyle: 'long',
                    })}
                  </div>
                </div>
                <div className="h-1 w-20 bg-primary rounded-full" />
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold uppercase tracking-wider text-muted-foreground">
                  Description
                </h3>
                <p className="text-xl leading-relaxed text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap">
                  {object.description}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
