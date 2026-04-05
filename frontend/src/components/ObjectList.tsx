'use client';

import { useEffect, useState } from 'react';
import { BusinessObject } from '@/types/object';
import { ObjectCard } from './ObjectCard';
import socket from '@/lib/socket';
import api from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Card } from '@/components/ui/card';

export function ObjectList() {
  const [objects, setObjects] = useState<BusinessObject[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Initial fetch
    const fetchObjects = async () => {
      try {
        const response = await api.get<BusinessObject[]>('/objects');
        setObjects(response.data);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to fetch objects',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchObjects();

    // Socket.io listeners
    socket.on('objectCreated', (newObject: BusinessObject) => {
      setObjects((prev) => [newObject, ...prev]);
      toast({
        title: 'Real-time Update',
        description: `New object "${newObject.title}" added`,
      });
    });

    socket.on('objectDeleted', (deletedId: string) => {
      setObjects((prev) => prev.filter((obj) => obj._id !== deletedId));
      toast({
        title: 'Real-time Update',
        description: 'An object was removed',
      });
    });

    return () => {
      socket.off('objectCreated');
      socket.off('objectDeleted');
    };
  }, [toast]);

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/objects/${id}`);
      toast({
        title: 'Success',
        description: 'Removing object...',
      });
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-[350px] w-full rounded-xl bg-muted animate-pulse" />
        ))}
      </div>
    );
  }

  if (objects.length === 0) {
    return (
      <div className="text-center p-20 bg-muted/30 rounded-xl border-2 border-dashed">
        <h3 className="text-xl font-medium text-muted-foreground">No objects yet</h3>
        <p className="text-muted-foreground">Try creating your first object above!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {objects.map((obj) => (
        <ObjectCard key={obj._id} object={obj} onDelete={handleDelete} />
      ))}
    </div>
  );
}
