#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    Eigen::MatrixXd X(3, 3);
    X << 1, 0, 1,
         2, 1, 1,
         4, 0, 1;
    Eigen::VectorXd w(3);
    w << 2, 3, 1;
    std::cout << std::fixed << std::setprecision(1);
    std::cout << (X * w).transpose() << "\n";
    return 0;
}
