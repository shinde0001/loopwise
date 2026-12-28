#include <Eigen/Dense>
#include <iostream>

int main() {
    Eigen::MatrixXd X(4, 2);
    X << 1, 1,
         2, 1,
         3, 1,
         4, 1;
    Eigen::VectorXd y(4);
    y << 3, 5, 7, 9;
    Eigen::VectorXd w = Eigen::VectorXd::Zero(2);

    Eigen::VectorXd miss = X * w - y;
    std::cout << "miss:       " << miss.transpose() << "\n";
    std::cout << "X^T * miss: " << (X.transpose() * miss).transpose() << "\n";
    Eigen::VectorXd slope = 2.0 / 4 * X.transpose() * miss;
    std::cout << "slope:      " << slope.transpose() << "\n";
    w -= 0.05 * slope;
    std::cout << "new w:      " << w.transpose() << "\n";
    return 0;
}
