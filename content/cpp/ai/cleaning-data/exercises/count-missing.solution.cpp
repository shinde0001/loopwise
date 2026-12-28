#include <iostream>

// The user types the number of readings n, and then n temperatures.
// The value -999 means "no reading". Print how many are missing, like "missing: 2 of 9".
int main() {
    int n = 0;
    std::cin >> n;
    int missing = 0;
    for (int i = 0; i < n; ++i) {
        double degrees = 0.0;
        std::cin >> degrees;
        if (degrees == -999.0) {
            ++missing;
        }
    }
    std::cout << "missing: " << missing << " of " << n << "\n";
    return 0;
}
