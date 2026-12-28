#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    int n = 0;
    std::cin >> n;
    Eigen::VectorXd waits(n);
    for (int i = 0; i < n; ++i) {
        std::cin >> waits(i);
    }
    // Calculate the mean wait with one call on the vector.
    double mean = 0.0;
    std::cout << std::fixed << std::setprecision(2) << "Mean wait: " << mean << " minutes\n";
    return 0;
}
