#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    int guests = 5;
    int bikes = 2;

    int full = guests * 900 + bikes * 150;
    int reduced = full * 85 / 100;
    int perPlace = static_cast<int>(std::round(reduced / 7.0));

    std::cout << std::fixed << std::setprecision(2);
    std::cout << "To pay: " << reduced / 100.0 << "\n";
    std::cout << "For each place: " << perPlace << " cents\n";
    return 0;
}
