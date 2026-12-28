#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    Eigen::VectorXd x(4);
    x << 1, 2, 3, 4;
    Eigen::VectorXd y(4);
    y << 3, 5, 7, 9;

    Eigen::VectorXd p = (2.0 * x).array() + 1.0;
    Eigen::VectorXd miss = p - y;
    Eigen::VectorXd zero = Eigen::VectorXd::Zero(4);

    std::cout << std::fixed << std::setprecision(1);
    std::cout << "x:       " << x.transpose() << "\n";
    std::cout << "y:       " << y.transpose() << "\n";
    std::cout << "p:       " << p.transpose() << "\n";
    std::cout << "miss:    " << miss.transpose() << "\n";
    std::cout << "sum of x: " << x.sum() << ", mean of y: " << y.mean() << "\n";
    std::cout << "x dot y: " << x.dot(y) << "\n";
    std::cout << "loss of the zero model: " << (zero - y).squaredNorm() / 4 << "\n";
    return 0;
}
