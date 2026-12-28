#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    std::cout << std::fixed << std::setprecision(3);
    Eigen::MatrixXd X(4, 2);
    X << 1, 1,
         2, 1,
         3, 1,
         4, 1;
    Eigen::VectorXd w(2);
    w << 1.5, 2;
    Eigen::VectorXd y(4);
    y << 3, 5, 7, 9;

    Eigen::VectorXd p = X * w;
    std::cout << "p:    " << p.transpose() << "\n";
    std::cout << "loss: " << (p - y).squaredNorm() / 4 << "\n";
    return 0;
}
