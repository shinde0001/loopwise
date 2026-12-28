#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    double weight = 0.0;
    double bias = 0.0;
    int n = 0;
    std::cin >> weight >> bias >> n;
    Eigen::VectorXd x(n);
    Eigen::VectorXd y(n);
    for (int i = 0; i < n; ++i) {
        std::cin >> x(i) >> y(i);
    }
    Eigen::VectorXd p = (weight * x).array() + bias;
    double loss = (p - y).squaredNorm() / n;
    std::cout << std::fixed << std::setprecision(3) << "Loss: " << loss << "\n";
    return 0;
}
