#include <iostream>

int main() {
    int wind = 0;
    std::cout << "Wind in km/h: ";

    if (!(std::cin >> wind)) {
        std::cin.clear();
        std::cin.ignore(1000, '\n');
        std::cout << "Please use digits: ";

        if (!(std::cin >> wind)) {
            std::cout << "No number again\n";
            return 0;
        }
    }

    std::cout << "Wind: " << wind << "\n";

    return 0;
}
