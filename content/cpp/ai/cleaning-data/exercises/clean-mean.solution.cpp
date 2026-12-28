#include <iomanip>
#include <iostream>
#include <vector>

// The user types n, then n pairs "minute degrees".
// Leave out readings that are -999 (no reading), below -40 or above 125 (impossible).
// Print the mean of the other readings with one digit after the point, like "mean: 30.1".
// If nothing is left, print "nothing kept".
int main() {
    int n = 0;
    std::cin >> n;
    std::vector<double> kept;
    for (int i = 0; i < n; ++i) {
        int minute = 0;
        double degrees = 0.0;
        std::cin >> minute >> degrees;
        if (degrees != -999.0 && degrees >= -40.0 && degrees <= 125.0) {
            kept.push_back(degrees);
        }
    }
    double sum = 0.0;
    for (double d : kept) {
        sum += d;
    }
    std::cout << std::fixed << std::setprecision(1);
    if (kept.empty()) {
        std::cout << "nothing kept\n";
    } else {
        std::cout << "mean: " << sum / static_cast<double>(kept.size()) << "\n";
    }
    return 0;
}
