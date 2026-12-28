#include <Eigen/Dense>
#include <iostream>

int main() {
    Eigen::MatrixXd X(4, 2);
    X << 1, 1,
         2, 1,
         3, 1,
         4, 1;
    Eigen::VectorXd y(4);
    y << 3.4, 4.7, 7.3, 8.8;
    Eigen::VectorXd w(2);
    w << 2, 1;

    Eigen::VectorXd miss = X * w - y;
    std::cout << "miss: " << miss.transpose() << "\n";
    std::cout << "loss: " << miss.squaredNorm() / 4 << "\n";
    return 0;
}
