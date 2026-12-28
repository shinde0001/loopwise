#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    std::cout << std::fixed << std::setprecision(3);
    Eigen::VectorXd x(4);
    x << 1, 2, 3, 4;
    Eigen::VectorXd y(4);
    y << 3, 5, 7, 9;

    double weight = 1.5;
    double bias = 2.0;
    Eigen::VectorXd p = (weight * x).array() + bias;
    Eigen::VectorXd miss = p - y;

    std::cout << "p:    " << p.transpose() << "\n";
    std::cout << "miss: " << miss.transpose() << "\n";
    std::cout << "loss: " << miss.squaredNorm() / 4 << "\n";
    return 0;
}
