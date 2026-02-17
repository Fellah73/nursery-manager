"use client";

import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { cva } from "class-variance-authority";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const ToastProvider = ToastPrimitives.Provider;

const ToastViewport = React.forwardRef(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className
    )}
    {...props}
  />
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;

const toastVariants = cva(
  "group pointer-events-auto text-4xl tracking-wider relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-xl border-2  shadow-xl transition-all duration-300 data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full backdrop-blur-sm",
  {
    variants: {
      variant: {
        default:
          "border-purple-200 bg-white/90 text-gray-800 shadow-purple-100",

        // Design spécifique crèche - couleurs douces et enfantines
        nursery:
          "group border-purple-300 bg-gradient-to-r from-purple-400/90 via-pink-300/90 to-purple-400/90 text-white font-semibold shadow-purple-200 hover:shadow-purple-300 backdrop-blur-md",

        success:
          "group border-green-300 bg-gradient-to-r from-green-400/90 via-emerald-400/90 to-green-500/90 text-white font-semibold shadow-green-200 hover:shadow-green-300 backdrop-blur-md",

        error:
          "group border-red-300 bg-gradient-to-r from-pink-400/90 to-red-500/90 text-white font-semibold shadow-red-200 hover:shadow-red-300 backdrop-blur-md",

        warning:
          "group border-orange-300 bg-gradient-to-r from-orange-400/90 via-yellow-400/90 to-orange-500/90 text-white font-semibold shadow-orange-200 hover:shadow-orange-300 backdrop-blur-md",

        info: "group border-blue-300 bg-gradient-to-r from-blue-400/90 via-cyan-400/90 to-blue-500/90 text-white font-semibold shadow-blue-200 hover:shadow-blue-300 backdrop-blur-md",

        // Variantes spéciales pour crèche
        playful:
          "group border-pink-200 bg-gradient-to-r from-pink-200/90 to-pink-300/90 text-gray-700 font-bold shadow-pink-100 animate-pulse hover:animate-none",

        gentle:
          "group border-emerald-200 bg-gradient-to-r from-emerald-200/90 via-blue-200/90 to-purple-200/90 text-gray-700 font-medium shadow-emerald-100",

        celebration:
          "group border-yellow-300 bg-gradient-to-r from-yellow-300/90 to-orange-300/90 text-black font-bold shadow-yellow-200 animate-bounce hover:animate-none",

        calm: "group border-blue-200 bg-gradient-to-r from-blue-100/90 via-indigo-100/90 to-purple-100/90 text-gray-600 font-medium shadow-blue-100",

        settingsSaved:
          "group border-emerald-400 bg-gradient-to-r from-emerald-500/90 via-emerald-600/90 to-emerald-700/90 text-white font-semibold shadow-emerald-300",

        settingsResetLight:
          "group border-pink-300 bg-pink-200/90 text-black font-semibold shadow-pink-300",

        settingsResetDark:
          "group border-gray-400 bg-gradient-to-r from-gray-900 via-slate-900 to-gray-800 text-white font-semibold shadow-gray-600",

        destructive:
          "group border-red-400 bg-gradient-to-r from-red-500/90 via-red-600/90 to-red-700/90 text-white font-semibold shadow-red-300",
            },

      // Tailles adaptées pour crèche
      size: {
        sm: "p-3 text-sm rounded-lg",
        default: "p-4 text-base rounded-xl",
        lg: "p-6 text-lg rounded-2xl",
        playful: "p-8 text-4xl rounded-2xl font-bold tracking-wide",
      },

      // Animations spéciales
      animation: {
        none: "",
        bounce: "animate-bounce",
        pulse: "animate-pulse",
        wiggle: "animate-[wiggle_1s_ease-in-out_infinite]",
        float: "animate-[float_3s_ease-in-out_infinite]",
      },
    },
    defaultVariants: {
      variant: "nursery",
      size: "default",
      animation: "none",
    },
  }
);

const Toast = React.forwardRef(({ className, variant, ...props }, ref) => {
  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(toastVariants({ variant }), className)}
      {...props}
    />
  );
});
Toast.displayName = ToastPrimitives.Root.displayName;

const ToastAction = React.forwardRef(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      "inline-flex h-8 md:h-16 shrink-0 items-center justify-center rounded-md border bg-transparent font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      className
    )}
    {...props}
  />
));
ToastAction.displayName = ToastPrimitives.Action.displayName;

const ToastClose = React.forwardRef(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className={cn(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      className
    )}
    toast-close=""
    {...props}
  >
    <X className="h-4 w-4" />
  </ToastPrimitives.Close>
));
ToastClose.displayName = ToastPrimitives.Close.displayName;

const ToastTitle = React.forwardRef(({ className, ...props }, ref) => (
  <ToastPrimitives.Title
    ref={ref}
    className={cn(" font-semibold", className)}
    {...props}
  />
));
ToastTitle.displayName = ToastPrimitives.Title.displayName;

const ToastDescription = React.forwardRef(({ className, ...props }, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className={cn("opacity-90", className)}
    {...props}
  />
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;

export {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
};
