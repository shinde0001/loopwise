#include <algorithm>
#include <iomanip>
#include <iostream>
#include <vector>

// The user types n (at least 1), then n training numbers, then m, then m fresh numbers.
// Scale each fresh number to the range 0 to 1 with the smallest and largest TRAINING number:
// (fresh - low) / (high - low). Print "fresh -> value" with two digits after the point,
// and add " outside" when the value is below 0 or above 1.
// If all training numbers are equal, print "constant column" and nothing else.
int main() {
    int n = 0;
    std::cin >> n;
    std::vector<double> train(n);
    for (double& v : train) {
        std::cin >> v;
    }
    int m = 0;
    std::cin >> m;
    const double low = *std::min_element(train.begin(), train.end());
    const double high = *std::max_element(train.begin(), train.end());
    if (low == high) {
        std::cout << "constant column\n";
        return 0;
    }
    std::cout << std::fixed << std::setprecision(2);
    for (int i = 0; i < m; ++i) {
        double fresh = 0.0;
        std::cin >> fresh;
        const double value = (fresh - low) / (high - low);
        std::cout << fresh << " -> " << value << ((value < 0.0 || value > 1.0) ? " outside" : "") << "\n";
    }
    return 0;
}
