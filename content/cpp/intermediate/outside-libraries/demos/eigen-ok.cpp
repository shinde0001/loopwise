#include <eigen3/Eigen/Dense>
#include <iostream>

int main() {
    Eigen::VectorXi loads(4);
    loads << 120, 80, 95, 60;
    std::cout << "total " << loads.sum() << ", heaviest " << loads.maxCoeff() << "\n";
    Eigen::Matrix2d a;
    a << 1, 2, 3, 4;
    Eigen::Vector2d one(1, 1);
    Eigen::Vector2d result = a * one;
    std::cout << result(0) << " " << result(1) << "\n";
    return 0;
}
