#include <future>
#include <iostream>

int timetable_minutes(int trip) {
    return 8 + trip;
}

int waiting_minutes(int trip) {
    return trip * 2;
}

int main() {
    int trip = 0;
    std::cin >> trip;
    int travel = timetable_minutes(trip);
    int waiting = waiting_minutes(trip);
    std::cout << "Trip " << trip << ": " << travel + waiting << " minutes\n";
    return 0;
}
