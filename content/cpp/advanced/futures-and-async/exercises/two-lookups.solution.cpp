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
    std::future<int> travel = std::async(std::launch::async, timetable_minutes, trip);
    std::future<int> waiting = std::async(std::launch::async, waiting_minutes, trip);
    std::cout << "Trip " << trip << ": " << travel.get() + waiting.get() << " minutes\n";
    return 0;
}
