#include <iostream>

int main() {
    int wind = 0;
    int cars = 0;

    while (std::cin >> wind) {
        if (wind < 0) {
            std::cout << "Sensor broken, next reading\n";
            continue;
        }
        if (wind > 60) {
            std::cout << "Storm: " << wind << " km/h. The line stops\n";
            break;
        }
        cars++;
        std::cout << "Wind " << wind << ": car " << cars << " leaves\n";
    }

    std::cout << "Cars today: " << cars << "\n";
    return 0;
}
