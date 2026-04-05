'use client';

import { BusinessObject } from '@/types/object';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, Trash2, Calendar } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface ObjectCardProps {
  object: BusinessObject;
  onDelete: (id: string) => void;
}

export function ObjectCard({ object, onDelete }: ObjectCardProps) {
  const formattedDate = new Date(object.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg group">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={object.imageUrl}
          alt={object.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
      </div>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold truncate">{object.title}</CardTitle>
          <span className="flex items-center text-xs text-muted-foreground gap-1">
            <Calendar className="w-3 h-3" />
            {formattedDate}
          </span>
        </div>
        <CardDescription className="line-clamp-2 min-h-[3rem]">
          {object.description}
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex gap-2">
        <Link href={`/objects/${object._id}`} className="flex-1">
          <Button variant="outline" className="w-full gap-2">
            <Eye className="w-4 h-4" />
            Details
          </Button>
        </Link>
        <Button 
          variant="destructive" 
          size="icon" 
          onClick={() => onDelete(object._id)}
          className="shrink-0"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
