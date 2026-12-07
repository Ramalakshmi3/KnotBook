"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Booking } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const STORAGE_KEY = 'knotbook-bookings';

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedBookings = localStorage.getItem(STORAGE_KEY);
      if (storedBookings) {
        setBookings(JSON.parse(storedBookings));
      }
    } catch (error) {
      console.error("Failed to load bookings from localStorage", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not load saved bookings.",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const syncToStorage = (updatedBookings: Booking[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));
      setBookings(updatedBookings);
    } catch (error) {
      console.error("Failed to save bookings to localStorage", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not save your changes.",
      });
    }
  };

  const addBooking = useCallback((booking: Omit<Booking, 'id'>) => {
    const newBooking = { ...booking, id: new Date().toISOString() };
    const updatedBookings = [...bookings, newBooking];
    syncToStorage(updatedBookings);
    toast({
      title: "Booking Saved!",
      description: `Your booking for ${booking.serviceCategory} has been saved.`,
    });
  }, [bookings, toast]);

  const updateBooking = useCallback((updatedBooking: Booking) => {
    const updatedBookings = bookings.map(b => b.id === updatedBooking.id ? updatedBooking : b);
    syncToStorage(updatedBookings);
    toast({
      title: "Booking Updated!",
      description: "Your booking details have been updated.",
    });
  }, [bookings, toast]);

  const deleteBooking = useCallback((bookingId: string) => {
    const updatedBookings = bookings.filter(b => b.id !== bookingId);
    syncToStorage(updatedBookings);
    toast({
      title: "Booking Deleted",
      description: "The booking has been removed.",
    });
  }, [bookings, toast]);
  
  const getBookingById = useCallback((id: string) => {
    return bookings.find(b => b.id === id);
  }, [bookings]);

  return { bookings, loading, addBooking, updateBooking, deleteBooking, getBookingById };
}
