import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import ThemedText from './ThemedText';
import ThemedView from './ThemedView';

interface DayInfo {
  date: number;
  day: string;
  selected: boolean;
  disabled?: boolean;
}

export default function CalendarStrip() {
  const [days, setDays] = useState<DayInfo[]>([]);
  const [selectedDate, setSelectedDate] = useState<number>(new Date().getDate());
  const [currentMonth, setCurrentMonth] = useState<string>('');
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const today = now.getDate();

    // Format the month and year
    setCurrentMonth(new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(now));

    // Get the last day of the month
    const lastDay = new Date(currentYear, currentMonth + 1, 0).getDate();

    // Generate array of days
    const daysArray: DayInfo[] = [];
    for (let i = 1; i <= lastDay; i++) {
      const date = new Date(currentYear, currentMonth, i);
      daysArray.push({
        date: i,
        day: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date)[0],
        selected: i === today,
        disabled: i > today // Disable future dates
      });
    }
    setDays(daysArray);

    // Scroll to today's date
    setTimeout(() => {
      if (scrollViewRef.current) {
        const screenWidth = Dimensions.get('window').width;
        const itemWidth = 48; // 40 for width + 8 for marginRight
        const scrollToX = (today - 1) * itemWidth - (screenWidth / 2) + (itemWidth / 2);
        scrollViewRef.current.scrollTo({ x: Math.max(0, scrollToX), animated: true });
      }
    }, 100);
  }, []);

  const handleDateSelect = (date: number) => {
    setDays(days.map(day => ({
      ...day,
      selected: day.date === date
    })));
    setSelectedDate(date);
  };

  return (
    <View style={styles.container}>
      <ThemedText style={styles.month} lightColor="#000" darkColor="#FFF">
        {currentMonth}
      </ThemedText>
      <ScrollView 
        ref={scrollViewRef}
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {days.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.dayContainer,
              item.selected && styles.selectedDay,
              item.disabled && styles.disabledDay
            ]}
            onPress={() => !item.disabled && handleDateSelect(item.date)}
            disabled={item.disabled}
          >
            <ThemedText 
              style={[
                styles.dayText, 
                item.selected && styles.selectedText,
                item.disabled && styles.disabledText
              ]}
              lightColor={item.selected ? '#000' : '#000'}
              darkColor={item.selected ? '#000' : '#FFF'}
            >
              {item.day}
            </ThemedText>
            <ThemedText 
              style={[
                styles.dateText, 
                item.selected && styles.selectedText,
                item.disabled && styles.disabledText
              ]}
              lightColor={item.selected ? '#000' : '#000'}
              darkColor={item.selected ? '#000' : '#FFF'}
            >
              {item.date}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  month: {
    fontSize: 16,
    fontWeight: '900',
    
    marginBottom: 12,

  },
  scrollContent: {
    paddingRight: 16,
  },
  dayContainer: {
    width: 40,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
  },
  selectedDay: {
    backgroundColor: '#E2F163',
  },
  disabledDay: {
    opacity: 0.5,
  },
  dayText: {
    fontSize: 12,
    marginBottom: 4,
    fontWeight:900
  },
  dateText: {
    fontSize: 14,
    fontWeight: '900',
  },
  selectedText: {
    color: '#000',
  },
  disabledText: {
    color: '#999',
  },
});

