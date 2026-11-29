'use client';

import { useState } from 'react';
import { parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type RentalDateFieldProps = {
  name: 'pickupDate' | 'dropoffDate';
  label: string;
  day: string;
  today: string;
};

export function RentalDateField({ name, label, day, today }: RentalDateFieldProps) {
  const [selected, setSelected] = useState<Date | null>(day ? parseISO(day) : null);

  return (
    <div className="flex min-w-0 flex-col gap-1 text-sm font-semibold text-white" lang="tr">
      <label htmlFor={name}>{label}</label>
      <DatePicker
        id={name}
        name={name}
        selected={selected}
        onChange={setSelected}
        locale={tr}
        minDate={parseISO(today)}
        dateFormat="dd/MM/yyyy"
        placeholderText="gg/aa/yyyy"
        popperPlacement={name === 'pickupDate' ? 'top-start' : 'top-end'}
        preventOpenOnFocus
        previousMonthAriaLabel="Önceki ay"
        previousMonthButtonLabel="Önceki ay"
        nextMonthAriaLabel="Sonraki ay"
        nextMonthButtonLabel="Sonraki ay"
        chooseDayAriaLabelPrefix="Seçilebilir gün"
        disabledDayAriaLabelPrefix="Seçilemeyen gün"
        strictParsing
        required
        wrapperClassName="w-full sm:w-40"
        className="min-h-12 w-full rounded-xl bg-white px-2.5 text-base tabular-nums text-[#171717] sm:px-3"
      />
    </div>
  );
}
