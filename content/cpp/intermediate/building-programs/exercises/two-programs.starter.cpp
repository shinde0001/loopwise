// file: main.cpp
#include <iostream>

int waiting_minutes(int guests) {
    return guests / 40 * 5;
}

int main() {
    int guests = 0;
    while (std::cin >> guests) {
        std::cout << waiting_minutes(guests) << " min\n";
    }
    return 0;
}
// file: try_waiting.cpp
#include <iostream>

int waiting_minutes(int guests);

int main() {
    std::cout << waiting_minutes(80) << "\n";
    return 0;
}
