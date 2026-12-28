#include <Eigen/Dense>
#include <iostream>

int main() {
    int n = 0;
    std::cin >> n;
    Eigen::MatrixXd X(n, 2);
    for (int i = 0; i < n; ++i) {
        std::cin >> X(i, 0);
        X(i, 1) = 1.0;
    }
    // The table turned on its side, times the table: always 2 by 2 here.
    Eigen::MatrixXd G = X.transpose() * X;
    std::cout << G(0, 0) << " " << G(0, 1) << "\n";
    std::cout << G(1, 0) << " " << G(1, 1) << "\n";
    return 0;
}
