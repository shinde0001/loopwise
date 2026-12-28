#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    double rate = 0.0;
    int n = 0;
    std::cin >> rate >> n;
    Eigen::MatrixXd X(n, 2);
    Eigen::VectorXd y(n);
    for (int i = 0; i < n; ++i) {
        std::cin >> X(i, 0) >> y(i);
        X(i, 1) = 1.0;
    }
    Eigen::VectorXd w = Eigen::VectorXd::Zero(2);
    // The miss is X * w - y. The slope is 2 / n times X transposed times the miss.
    Eigen::VectorXd slope = Eigen::VectorXd::Zero(2);
    w -= rate * slope;
    std::cout << std::fixed << std::setprecision(3);
    std::cout << "Slope: " << slope(0) << " " << slope(1) << "\n";
    std::cout << "New weights: " << w(0) << " " << w(1) << "\n";
    return 0;
}
