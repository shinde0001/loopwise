#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// The user types n (at least 1), then n numbers.
// Print "mean M spread S" with one digit after the point.
// The spread is the square root of the mean of the squared distances from the mean.
int main() {
    int n = 0;
    std::cin >> n;
    std::vector<double> values(n);
    for (double& v : values) {
        std::cin >> v;
    }
    double sum = 0.0;
    for (double v : values) {
        sum += v;
    }
    const double mean = sum / n;
    double squares = 0.0;
    for (double v : values) {
        squares += (v - mean) * (v - mean);
    }
    const double spread = std::sqrt(squares / n);
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "mean " << mean << " spread " << spread << "\n";
    return 0;
}
