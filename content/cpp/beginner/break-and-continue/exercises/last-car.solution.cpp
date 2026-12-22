#include <iostream>

int main() {
    int wind = 0;
    int cars = 0;

    while (std::cin >> wind) {
        if (wind > 60) {
            break;
        }
        cars++;
    }

    std::cout << "Cars: " << cars << "\n";
    return 0;
}
