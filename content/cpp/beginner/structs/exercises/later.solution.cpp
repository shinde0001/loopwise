#include <iostream>

struct Time {
    int hours = 0;
    int minutes = 0;
};

Time later(Time t, int minutes) {
    int all = t.hours * 60 + t.minutes + minutes;
    t.hours = all / 60 % 24;
    t.minutes = all % 60;
    return t;
}

int main() {
    Time start;
    int ride = 0;
    std::cin >> start.hours >> start.minutes >> ride;
    Time end = later(start, ride);
    std::cout << start.hours << " h " << start.minutes << " min\n";
    std::cout << end.hours << " h " << end.minutes << " min\n";
    return 0;
}
