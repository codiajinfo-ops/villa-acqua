"use client";
import React from 'react';
import { CartProvider } from "./CartContext";

export const Providers = ({ children }: { children: React.ReactNode }) => (
    <CartProvider>{children}</CartProvider>
);
