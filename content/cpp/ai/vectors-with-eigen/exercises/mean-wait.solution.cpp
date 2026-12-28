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
    // One call on the vector gives the mean.
    double mean = waits.mean();
    std::cout << std::fixed << std::setprecision(2) << "Mean wait: " << mean << " minutes\n";
    return 0;
}
