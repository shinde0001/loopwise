#include <Eigen/Dense>
#include <iostream>

int main() {
    Eigen::MatrixXd A(2, 3);
    A << 1, 2, 0,
         0, 1, 3;
    Eigen::MatrixXd B(3, 2);
    B << 1, 0,
         2, 1,
         0, 4;
    Eigen::MatrixXd AB = A * B;
    Eigen::MatrixXd BA = B * A;
    std::cout << "A * B is " << AB.rows() << " x " << AB.cols() << ":\n" << AB << "\n";
    std::cout << "B * A is " << BA.rows() << " x " << BA.cols() << ":\n" << BA << "\n";
    return 0;
}
