#include <Eigen/Dense>
#include <iostream>

int main() {
    Eigen::Matrix<double, 4, 2> X = Eigen::Matrix<double, 4, 2>::Ones();
    Eigen::Matrix<double, 3, 1> w = Eigen::Matrix<double, 3, 1>::Ones();
    std::cout << (X * w).transpose() << "\n";
    return 0;
}
