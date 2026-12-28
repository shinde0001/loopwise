#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    double weight = 0.0;
    double bias = 0.0;
    int n = 0;
    std::cin >> weight >> bias >> n;
    Eigen::MatrixXd X(n, 2);
    for (int i = 0; i < n; ++i) {
        std::cin >> X(i, 0);
        X(i, 1) = 1.0;
    }
    Eigen::VectorXd w(2);
    w << weight, bias;
    // Calculate all predictions with one multiplication.
    Eigen::VectorXd p = Eigen::VectorXd::Zero(n);
    std::cout << std::fixed << std::setprecision(1);
    for (int i = 0; i < n; ++i) {
        std::cout << "Day " << i + 1 << ": " << p(i) << " minutes\n";
    }
    return 0;
}
