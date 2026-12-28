#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    std::cout << std::fixed << std::setprecision(1);
    Eigen::VectorXd a(3);
    a << 1, 2, 3;
    Eigen::VectorXd b(3);
    b << 4, 5, 6;
    std::cout << "a + b:           " << (a + b).transpose() << "\n";
    std::cout << "a * b, each pair: " << (a.array() * b.array()).transpose() << "\n";
    std::cout << "a dot b:         " << a.dot(b) << "\n";
    std::cout << "a squared:       " << a.array().square().transpose() << "\n";
    return 0;
}
