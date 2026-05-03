'use client';

import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DatePickerProps {
  selected?: Date | null;
  onChange: (date: Date | null) => void;
  dateFormat?: string;
  showTimeSelect?: boolean;
  timeFormat?: string;
  timeIntervals?: number;
  minDate?: Date;
  maxDate?: Date;
  disabled?: boolean;
  className?: string;
  placeholderText?: string;
  name?: string;
  id?: string;
}

export function CustomDatePicker({
  selected,
  onChange,
  dateFormat = 'yyyy-MM-dd',
  showTimeSelect = false,
  timeFormat = 'HH:mm',
  timeIntervals = 15,
  minDate,
  maxDate,
  disabled = false,
  className = '',
  placeholderText = 'Select date',
  name,
  id,
}: DatePickerProps) {
  return (
    <DatePicker
      selected={selected}
      onChange={onChange}
      dateFormat={dateFormat}
      showTimeSelect={showTimeSelect}
      timeFormat={timeFormat}
      timeIntervals={timeIntervals}
      minDate={minDate}
      maxDate={maxDate}
      disabled={disabled}
      className={`w-full px-3 py-2 border border-gray-300 rounded-md text-sm ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''} ${className}`}
      placeholderText={placeholderText}
      name={name}
      id={id}
      autoComplete="off"

    />
  );
}

export { DatePicker };