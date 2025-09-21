"use client";

import React, { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";

const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

interface TimeSlot {
  time: string;
  available: boolean;
  sessionType: '30min' | '60min';
}

interface CalendarDayProps {
  day: number | string;
  isHeader?: boolean;
  isSelected?: boolean;
  isAvailable?: boolean;
  isToday?: boolean;
  isPast?: boolean;
  onClick?: () => void;
}

const CalendarDay: React.FC<CalendarDayProps> = ({
  day,
  isHeader = false,
  isSelected = false,
  isAvailable = false,
  isToday = false,
  isPast = false,
  onClick,
}) => {
  if (isHeader) {
    return (
      <div className="col-span-1 row-span-1 flex h-8 w-8 items-center justify-center">
        <span className="font-medium text-xs text-charcoal/60 dark:text-white/60">
          {day}
        </span>
      </div>
    );
  }

  const getDayStyles = () => {
    if (isPast || !isAvailable) {
      return "text-charcoal/30 dark:text-white/30 cursor-not-allowed";
    }
    if (isSelected) {
      return "bg-sage text-white";
    }
    if (isToday) {
      return "bg-sand text-charcoal";
    }
    return "text-charcoal dark:text-white hover:bg-sand/50 dark:hover:bg-sage/20 transition-colors duration-200 cursor-pointer";
  };

  return (
    <div
      className={`col-span-1 row-span-1 flex h-8 w-8 items-center justify-center rounded-xl ${getDayStyles()}`}
      onClick={isAvailable && !isPast ? onClick : undefined}
    >
      <span className="font-medium text-sm">
        {day}
      </span>
    </div>
  );
};

interface BentoCardProps {
  children: React.ReactNode;
  height?: string;
  rowSpan?: number;
  colSpan?: number;
  className?: string;
  showHoverGradient?: boolean;
  hideOverflow?: boolean;
}

export function BentoCard({
  children,
  height = "h-auto",
  rowSpan = 8,
  colSpan = 7,
  className = "",
  showHoverGradient = true,
  hideOverflow = true,
}: BentoCardProps) {
  return (
    <div
      className={`group relative flex flex-col rounded-2xl border border-sand/30 bg-cream dark:bg-zinc-900 dark:border-zinc-700/30 p-6 hover:bg-sage/5 dark:hover:bg-sage/10 ${
        hideOverflow && "overflow-hidden"
      } ${height} row-span-${rowSpan} col-span-${colSpan} ${className}`}
    >
      {showHoverGradient && (
        <div className="user-select-none pointer-events-none absolute inset-0 z-30 bg-gradient-to-tl from-sage/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"></div>
      )}
      {children}
    </div>
  );
}

export function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Check if a date is available for booking
  const isAvailableDate = (date: Date) => {
    const dayOfWeek = date.getDay();
    const today = new Date();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    
    // Don't allow past dates
    if (date < todayStart) return false;
    
    // Available days: Monday (1), Tuesday (2), Wednesday (3), Thursday (4), Friday (5), Saturday (6)
    // Sunday (0) is not available
    return dayOfWeek !== 0;
  };

  // Generate time slots for a selected date based on Kaiulani's schedule
  const generateTimeSlots = (date: string): TimeSlot[] => {
    console.log('🔍 generateTimeSlots called with date:', date);
    
    // Fix timezone issue by parsing the date string manually
    const [year, month, day] = date.split('-').map(Number);
    const selectedDateObj = new Date(year, month - 1, day); // month is 0-indexed
    const dayOfWeek = selectedDateObj.getDay();
    const dayName = selectedDateObj.toLocaleDateString('en-US', { weekday: 'long' });
    
    console.log('📅 Date object:', selectedDateObj);
    console.log('📅 Day of week (0=Sun, 1=Mon, etc.):', dayOfWeek);
    console.log('📅 Day name:', dayName);
    
    let availableSlots: string[] = [];
    
    if (dayOfWeek === 1 || dayOfWeek === 4) { // Monday or Thursday
      console.log('✅ Adding Monday/Thursday slots: 12-3 PM + 5-8 PM');
      availableSlots = [
        '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
        '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM'
      ];
    } else if (dayOfWeek >= 2 && dayOfWeek <= 5) { // Tuesday, Wednesday, Friday
      console.log('✅ Adding Tuesday/Wednesday/Friday slots: 5-8 PM only');
      availableSlots = [
        '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM'
      ];
    } else if (dayOfWeek === 6) { // Saturday
      console.log('✅ Adding Saturday slots: 11 AM-1 PM (60 min slots)');
      availableSlots = [
        '11:00 AM', '12:00 PM'
      ];
    } else {
      console.log('❌ Sunday - no slots available');
    }
    
    console.log('📋 Total available slots:', availableSlots.length);
    console.log('📋 Available slots:', availableSlots);
    
    // Make slots deterministic - all sessions are 60 minutes
    const slots = availableSlots.map((time, index) => ({
      time,
      available: (index + dayOfWeek) % 3 !== 0, // Simple deterministic availability
      sessionType: '60min' as '30min' | '60min'
    }));
    
    const availableCount = slots.filter(s => s.available).length;
    console.log(`🎯 Generated ${slots.length} total slots, ${availableCount} available`);
    console.log('🎯 Final slots:', slots);
    
    return slots;
  };

  // Get available time slots for selected date
  const availableTimeSlots = useMemo(() => {
    console.log('🔄 useMemo triggered for selectedDate:', selectedDate);
    if (!selectedDate) {
      console.log('❌ No selectedDate, returning empty array');
      return [];
    }
    console.log('✅ selectedDate exists, generating time slots...');
    const slots = generateTimeSlots(selectedDate).filter(slot => slot.available);
    console.log('🎯 useMemo returning filtered slots:', slots);
    return slots;
  }, [selectedDate]);

  const handleDateSelect = (date: string) => {
    console.log('🖱️ handleDateSelect called with date:', date);
    
    // Fix timezone issue by parsing the date string manually
    const [year, month, day] = date.split('-').map(Number);
    const selectedDateObj = new Date(year, month - 1, day); // month is 0-indexed
    
    console.log('🖱️ Date being selected:', selectedDateObj.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }));
    setSelectedDate(date);
    setSelectedTime(null);
    setShowBookingForm(false);
    console.log('🖱️ State updated - selectedDate set to:', date);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setShowBookingForm(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      alert('Please select a date and time.');
      return;
    }

    const subject = `Booking Request: Coaching Session - ${selectedDate} at ${selectedTime}`;
    const body = `
Hello Kaiulani,

I would like to book a coaching session.

Date: ${selectedDate}
Time: ${selectedTime}

Looking forward to hearing from you!
    `;
    const mailtoLink = `mailto:kaiulanimusic@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(prev => {
      if (prev === 0) {
        setCurrentYear(prevYear => prevYear - 1);
        return 11;
      }
      return prev - 1;
    });
    setSelectedDate(null);
    setSelectedTime(null);
    setShowBookingForm(false);
  };

  const goToNextMonth = () => {
    setCurrentMonth(prev => {
      if (prev === 11) {
        setCurrentYear(prevYear => prevYear + 1);
        return 0;
      }
      return prev + 1;
    });
    setSelectedDate(null);
    setSelectedTime(null);
    setShowBookingForm(false);
  };

  const daysInMonth = useMemo(() => {
    const date = new Date(currentYear, currentMonth, 1);
    const firstDayIndex = date.getDay();
    const numDays = new Date(currentYear, currentMonth + 1, 0).getDate();
    const today = new Date();

    const days: (number | null)[] = [];

    // Add empty slots for days before the 1st of the month
    for (let i = 0; i < firstDayIndex; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= numDays; day++) {
      days.push(day);
    }
    
    return days;
  }, [currentMonth, currentYear]);

  const renderCalendarDays = () => {
    const today = new Date();
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    return [
      ...dayNames.map((day, i) => (
        <CalendarDay key={`header-${day}`} day={day} isHeader />
      )),
      ...daysInMonth.map((day, i) => {
        if (day === null) {
          return <div key={`empty-${i}`} className="col-span-1 row-span-1 h-8 w-8" />;
        }

        const date = new Date(currentYear, currentMonth, day);
        const dateString = date.toISOString().split('T')[0];
        const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
        const isPast = date < todayStart;
        const isToday = date.toDateString() === today.toDateString();
        const isAvailable = isAvailableDate(date);
        const isSelected = selectedDate === dateString;

        console.log(`📅 Rendering day ${day}: ${dayName} (${dateString}) - Available: ${isAvailable}`);

        return (
          <CalendarDay
            key={`date-${day}`}
            day={day}
            isSelected={isSelected}
            isAvailable={isAvailable}
            isToday={isToday}
            isPast={isPast}
            onClick={() => {
              if (isAvailable && !isPast) {
                console.log(`🖱️ Day ${day} clicked - calling handleDateSelect with: ${dateString} (${dayName})`);
                handleDateSelect(dateString);
              }
            }}
          />
        );
      }),
    ];
  };

  return (
    <section id="calendar" className="section-padding bg-cream dark:bg-zinc-900">
      <div className="container-width">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-6">
            <h2 className="text-display text-3xl md:text-4xl font-bold text-charcoal dark:text-white">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.1}
                staggerFrom="first"
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 25,
                }}
                useIntersectionObserver={true}
                intersectionThreshold={0.2}
                intersectionRootMargin="0px"
              >
                Book Your Session
              </VerticalCutReveal>
            </h2>
            <p className="text-body text-xl text-charcoal/80 dark:text-white/80">
              Select your preferred date and time for a coaching session
            </p>
            
            {/* Schedule Information */}
            <div className="bg-white/60 dark:bg-zinc-800/60 rounded-2xl p-6 max-w-4xl mx-auto">
              <h3 className="text-display text-lg font-semibold text-charcoal dark:text-white mb-4 text-center">
                Available Hours (60-minute sessions)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="space-y-2">
                  <h4 className="text-body font-medium text-sage">Monday–Friday</h4>
                  <p className="text-body text-charcoal/70 dark:text-white/70">5–8 p.m.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-body font-medium text-sage">Monday & Thursday</h4>
                  <p className="text-body text-charcoal/70 dark:text-white/70">12–3 p.m.</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-body font-medium text-sage">Saturday</h4>
                  <p className="text-body text-charcoal/70 dark:text-white/70">11 a.m.–1 p.m.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Calendar */}
            <BentoCard>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={goToPreviousMonth}
                    className="border-sage text-sage hover:bg-sage hover:text-white"
                  >
                    ←
                  </Button>
                  <h3 className="text-display text-xl font-bold text-charcoal dark:text-white">
                    {monthNames[currentMonth]} {currentYear}
                  </h3>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={goToNextMonth}
                    className="border-sage text-sage hover:bg-sage hover:text-white"
                  >
                    →
                  </Button>
                </div>

                <div className="grid grid-cols-7 grid-rows-6 gap-2">
                  {renderCalendarDays()}
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-charcoal/70 dark:text-white/70">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-sage rounded"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-sand rounded"></div>
                    <span>Today</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-charcoal/30 rounded"></div>
                    <span>Unavailable</span>
                  </div>
                </div>
              </div>
            </BentoCard>

            {/* Time Slots & Booking Form */}
            <div className="space-y-6">
              {selectedDate && (
                <BentoCard>
                  <div className="space-y-6">
                    <h3 className="text-display text-xl font-semibold text-charcoal dark:text-white">
                      Available Times for {(() => {
                        const [year, month, day] = selectedDate.split('-').map(Number);
                        const dateObj = new Date(year, month - 1, day);
                        return dateObj.toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        });
                      })()}
                    </h3>
                    
                    {availableTimeSlots.length > 0 ? (
                      <div className="grid grid-cols-2 gap-3">
                        {availableTimeSlots.map((slot, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            onClick={() => handleTimeSelect(slot.time)}
                            className="border-sage text-sage hover:bg-sage hover:text-white"
                          >
                            <div className="text-center">
                              <div className="font-medium">{slot.time}</div>
                              <div className="text-xs opacity-75">{slot.sessionType}</div>
                            </div>
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <div className="w-12 h-12 bg-charcoal/10 dark:bg-white/10 rounded-full mx-auto flex items-center justify-center mb-4">
                          <svg className="w-6 h-6 text-charcoal/50 dark:text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <h4 className="text-display text-lg font-semibold text-charcoal dark:text-white mb-2">
                          No Available Times
                        </h4>
                        <p className="text-body text-charcoal/70 dark:text-white/70">
                          All time slots for this date are currently booked. Please select another date or contact me directly for last-minute availability.
                        </p>
                        <Button 
                          variant="outline" 
                          className="mt-4 border-sage text-sage hover:bg-sage hover:text-white"
                          onClick={() => window.location.href = 'mailto:kaiulanimusic@gmail.com'}
                        >
                          Contact for Availability
                        </Button>
                      </div>
                    )}
                  </div>
                </BentoCard>
              )}

              {showBookingForm && selectedTime && (
                <BentoCard>
                  <div className="space-y-6">
                    <h3 className="text-display text-xl font-semibold text-charcoal dark:text-white">
                      Confirm Your Booking
                    </h3>
                    
                    <div className="bg-sand/20 dark:bg-zinc-700/20 p-4 rounded-lg space-y-2">
                      <p className="text-body font-medium text-charcoal dark:text-white">Booking Summary:</p>
                      <p className="text-body text-charcoal/80 dark:text-white/80">
                        Date: <span className="font-semibold">
                          {selectedDate ? (() => {
                            const [year, month, day] = selectedDate.split('-').map(Number);
                            const dateObj = new Date(year, month - 1, day);
                            return dateObj.toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            });
                          })() : 'N/A'}
                        </span>
                      </p>
                      <p className="text-body text-charcoal/80 dark:text-white/80">
                        Time: <span className="font-semibold">{selectedTime || 'N/A'}</span>
                      </p>
                    </div>

                    <Button 
                      onClick={handleBookingSubmit}
                      className="w-full bg-sage hover:bg-sage-dark text-white"
                    >
                      Confirm & Send Booking Request
                    </Button>
                  </div>
                </BentoCard>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
