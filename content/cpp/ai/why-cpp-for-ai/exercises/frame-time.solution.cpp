#include <iomanip>
#include <iostream>

// The user types the number of pictures per second (at least 1).
// Print the time for one picture in milliseconds, with one digit after the point.
int main() {
    int pictures_per_second = 0;
    std::cin >> pictures_per_second;
    double ms = 1000.0 / pictures_per_second;
    std::cout << std::fixed << std::setprecision(1);
    std::cout << ms << " ms per picture\n";
    return 0;
}
