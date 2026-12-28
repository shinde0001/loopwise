#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    double rate = 0.0;
    int epochs = 0;
    int k = 0;
    int n = 0;
    std::cin >> rate >> epochs >> k >> n;
    Eigen::MatrixXd X(n, k + 1);
    Eigen::VectorXd y(n);
    for (int i = 0; i < n; ++i) {
        for (int j = 0; j < k; ++j) {
            std::cin >> X(i, j);
        }
        std::cin >> y(i);
        X(i, k) = 1.0;
    }
    Eigen::VectorXd w = Eigen::VectorXd::Zero(k + 1);
    for (int epoch = 0; epoch < epochs; ++epoch) {
        w -= rate * (2.0 / n * X.transpose() * (X * w - y));
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "Weights:";
    for (int j = 0; j <= k; ++j) {
        std::cout << " " << w(j);
    }
    std::cout << "\n";
    return 0;
}
