#include <iostream>

int main() {
    int wind = 0;
    std::cout << "Wind in km/h: ";

    if (!(std::cin >> wind)) {
        std::cout << "That is not a number\n";
    } else if (wind < 0 || wind > 250) {
        std::cout << "That cannot be right\n";
    } else {
        std::cout << "Thank you: " << wind << " km/h\n";
    }

    return 0;
}
