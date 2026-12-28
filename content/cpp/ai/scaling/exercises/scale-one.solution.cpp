#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

// The user types n (at least 1), then n training numbers, then one fresh number.
// Scale the fresh number with the mean and the spread of the TRAINING numbers:
// (fresh - mean) / spread. Print it with two digits after the point.
// If the spread is 0, print "constant column" instead.
int main() {
    int n = 0;
    std::cin >> n;
    std::vector<double> train(n);
    for (double& v : train) {
        std::cin >> v;
    }
    double fresh = 0.0;
    std::cin >> fresh;
    double sum = 0.0;
    for (double v : train) {
        sum += v;
    }
    const double mean = sum / n;
    double squares = 0.0;
    for (double v : train) {
        squares += (v - mean) * (v - mean);
    }
    const double spread = std::sqrt(squares / n);
    std::cout << std::fixed << std::setprecision(2);
    if (spread == 0.0) {
        std::cout << "constant column\n";
    } else {
        std::cout << (fresh - mean) / spread << "\n";
    }
    return 0;
}
