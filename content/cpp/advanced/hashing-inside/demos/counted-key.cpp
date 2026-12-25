#include <cstddef>
#include <iostream>
#include <unordered_set>

int comparisons = 0;

struct Booking {
    int number = 0;
    bool operator==(const Booking& other) const {
        ++comparisons;
        return number == other.number;
    }
};

struct BookingHash {
    std::size_t operator()(const Booking& b) const {
        return std::hash<int>{}(b.number);
    }
};

int main() {
    std::unordered_set<Booking, BookingHash> bookings;
    for (int i = 1; i <= 1000000; ++i) {
        bookings.insert(Booking{i});
    }
    comparisons = 0;
    bool there = bookings.contains(Booking{765432});
    std::cout << "Found: " << (there ? "yes" : "no") << "\n";
    std::cout << "Comparisons with ==: " << comparisons << "\n";
    return 0;
}
