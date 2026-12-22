#include <iostream>

int main() {
    int hour = 0;
    int minute = 0;
    int ride = 0;
    std::cin >> hour >> minute >> ride;

    int start = hour * 60;
    int arrival = start + minute + ride;
    int allHours = arrival / 60;

    std::cout << "Hour: " << allHours % 24 << "\n";
    std::cout << "Minute: " << arrival % 60 << "\n";
    return 0;
}
