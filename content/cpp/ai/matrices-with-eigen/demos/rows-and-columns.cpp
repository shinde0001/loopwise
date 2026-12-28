#include <Eigen/Dense>
#include <iostream>

int main() {
    Eigen::MatrixXd X(3, 2);
    X << 10, 1,
         20, 1,
         30, 1;
    std::cout << "X(1, 0) = " << X(1, 0) << "\n";
    std::cout << "row 2:    " << X.row(2) << "\n";
    std::cout << "column 0: " << X.col(0).transpose() << "\n";
    std::cout << "sum of column 0: " << X.col(0).sum() << "\n";
    return 0;
}
