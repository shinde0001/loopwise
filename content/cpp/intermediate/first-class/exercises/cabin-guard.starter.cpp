#include <iostream>
#include <string>

struct Cabin {
    int guests = 0;
    int seats = 8;
};

int main() {
    Cabin c;
    std::string order;
    int count = 0;
    while (std::cin >> order >> count) {
        if (order == "board") {
            c.guests += count;
        } else if (order == "leave") {
            c.guests -= count;
        }
        std::cout << "Cabin: " << c.guests << " guests\n";
    }
    return 0;
}
