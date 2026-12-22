#include <iostream>

double to_kmh(double meters_per_second) {
    return meters_per_second * 3.6;
}

int main() {
    std::cout << to_kmh(5) << " km/h\n";
    std::cout << to_kmh(12.5) << " km/h\n";
    return 0;
}
