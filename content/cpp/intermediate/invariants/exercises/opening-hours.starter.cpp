#include <iostream>
#include <string>

struct Opening {
    int open = 8;
    int close = 17;
};

int main() {
    Opening hours;
    std::string order;
    int hour = 0;
    while (std::cin >> order >> hour) {
        if (order == "open") {
            hours.open = hour;
        } else if (order == "close") {
            hours.close = hour;
        }
        std::cout << hours.open << " to " << hours.close << "\n";
    }
    return 0;
}
