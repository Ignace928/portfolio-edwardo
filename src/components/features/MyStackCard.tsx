"use client";

import { Badge } from "../ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "../ui/card";
import { DropdownMenuSeparator } from "../ui/dropdown-menu";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type StackProps = {
  stack: {
    tech: string;
    image: string;
    niveau: string;
    description: string;
  };
};

const levelColors: Record<string, { bg: string; text: string; border: string }> = {
  "Junior": { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-800 dark:text-blue-400", border: "border-blue-200 dark:border-blue-800" },
  "Intermédaire": { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-800 dark:text-amber-400", border: "border-amber-200 dark:border-amber-800" },
  "Senior": { bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-800 dark:text-green-400", border: "border-green-200 dark:border-green-800" },
};

export const MyStackCard = ({ stack }: StackProps) => {
  const levelConfig = levelColors[stack.niveau] || levelColors["Junior"];

  return (
    <Card
      className={cn(
        "w-full min-w-0 h-auto min-h-[160px] flex flex-col",
        "bg-card/60 backdrop-blur-sm border border-border/50",
        "hover:border-primary/30 hover:shadow-lg hover:-translate-y-1",
        "transition-all duration-300 ease-out"
      )}
    >
      <CardContent className="flex flex-col h-full p-4 md:p-5">
        <div className="flex flex-row gap-3 justify-start items-center mb-3">
          <div
            className="rounded-xl h-12 w-12 md:h-14 md:w-14 bg-cover bg-center border border-border/50 shrink-0 flex-shrink-0"
            style={{ backgroundImage: `url(${stack.image})` }}
            aria-hidden="true"
          />
          <div className="flex-1 min-w-0">
            <CardTitle className="text-sm md:text-base font-semibold text-foreground truncate leading-tight">
              {stack.tech}
            </CardTitle>
          </div>
        </div>

        <DropdownMenuSeparator className="border-border/50 mb-3" />

        <div className="flex items-center gap-2 mb-3">
          <Badge
            variant="outline"
            className={cn(
              "text-xs px-2.5 py-1",
              levelConfig.bg,
              levelConfig.text,
              levelConfig.border
            )}
          >
            {stack.niveau}
          </Badge>
        </div>

        <CardDescription className="text-sm leading-relaxed text-muted-foreground/80 flex-1 overflow-hidden">
          <p className="line-clamp-3">{stack.description}</p>
        </CardDescription>

        <CardFooter className="pt-3 pb-0 px-0 border-t border-border/50">
          <div className="flex items-center justify-between text-xs text-muted-foreground/60">
            <span>Compétence</span>
            <span className="font-mono text-primary/70">▸</span>
          </div>
        </CardFooter>
      </CardContent>
    </Card>
  );
};