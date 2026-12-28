#include <cmath>
#include <iostream>

int main() {
    // A ride is (temperature, guests). Temperature spread is 2, guests spread is 1000.
    const double a_t = 28.0, a_g = 1000.0;
    const double b_t = 32.0, b_g = 1000.0;
    const double c_t = 28.0, c_g = 1100.0;
    std::cout << "raw:    A to B " << std::hypot(b_t - a_t, b_g - a_g) << ", A to C "
              << std::hypot(c_t - a_t, c_g - a_g) << "\n";
    std::cout << "scaled: A to B " << std::hypot((b_t - a_t) / 2.0, (b_g - a_g) / 1000.0) << ", A to C "
              << std::hypot((c_t - a_t) / 2.0, (c_g - a_g) / 1000.0) << "\n";
    return 0;
}
