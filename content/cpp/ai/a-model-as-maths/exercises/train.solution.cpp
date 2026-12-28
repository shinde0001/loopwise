#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    double rate = 0.0;
    int epochs = 0;
    int n = 0;
    std::cin >> rate >> epochs >> n;
    Eigen::MatrixXd X(n, 2);
    Eigen::VectorXd y(n);
    for (int i = 0; i < n; ++i) {
        std::cin >> X(i, 0) >> y(i);
        X(i, 1) = 1.0;
    }
    Eigen::VectorXd w = Eigen::VectorXd::Zero(2);
    for (int epoch = 0; epoch < epochs; ++epoch) {
        Eigen::VectorXd miss = X * w - y;
        w -= rate * (2.0 / n * X.transpose() * miss);
    }
    double loss = (X * w - y).squaredNorm() / n;
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "p = " << w(0) << " * x + " << w(1) << "\n";
    std::cout << "Loss: " << loss << "\n";
    return 0;
}
