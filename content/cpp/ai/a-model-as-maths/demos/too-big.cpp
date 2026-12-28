#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    Eigen::MatrixXd X(4, 2);
    X << 1, 1,
         2, 1,
         3, 1,
         4, 1;
    Eigen::VectorXd y(4);
    y << 3, 5, 7, 9;
    for (double rate : {0.05, 0.3}) {
        Eigen::VectorXd w = Eigen::VectorXd::Zero(2);
        std::cout << "rate " << rate << ":";
        for (int step = 0; step < 5; ++step) {
            Eigen::VectorXd miss = X * w - y;
            std::cout << " " << std::fixed << std::setprecision(1) << miss.squaredNorm() / 4;
            w -= rate * (2.0 / 4 * X.transpose() * miss);
        }
        std::cout << "\n";
    }
    return 0;
}
