#include <Eigen/Dense>
#include <iostream>

int main() {
    Eigen::Vector4d days = Eigen::Vector4d::Ones();
    Eigen::Vector3d queue = Eigen::Vector3d::Ones();
    std::cout << (days + queue).transpose() << "\n";
    return 0;
}
