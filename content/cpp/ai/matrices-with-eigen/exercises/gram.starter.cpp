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
    // G is X transposed times X. How many rows and columns must it have?
    Eigen::MatrixXd G = Eigen::MatrixXd::Zero(2, 2);
    std::cout << G(0, 0) << " " << G(0, 1) << "\n";
    std::cout << G(1, 0) << " " << G(1, 1) << "\n";
    return 0;
}
