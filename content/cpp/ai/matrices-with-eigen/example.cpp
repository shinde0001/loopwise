#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    Eigen::MatrixXd X(4, 2);
    X << 1, 1,
         2, 1,
         3, 1,
         4, 1;
    Eigen::VectorXd w(2);
    w << 2, 1;
    Eigen::VectorXd y(4);
    y << 3, 5, 7, 9;

    Eigen::VectorXd p = X * w;
    Eigen::VectorXd miss = p - y;

    std::cout << std::fixed << std::setprecision(1);
    std::cout << "X has " << X.rows() << " rows and " << X.cols() << " columns:\n" << X << "\n";
    std::cout << "w:    " << w.transpose() << "\n";
    std::cout << "X * w: " << p.transpose() << "\n";
    std::cout << "miss: " << miss.transpose() << "\n";
    std::cout << "X transposed has " << X.transpose().rows() << " rows and " << X.transpose().cols() << " columns\n";
    return 0;
}
