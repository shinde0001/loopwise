#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

int main() {
    Eigen::VectorXd w(3);
    int n = 0;
    std::cin >> w(0) >> w(1) >> w(2) >> n;
    Eigen::MatrixXd X(n, 3);
    for (int i = 0; i < n; ++i) {
        // Columns: visitors in hundreds, snow (1 or 0), and the 1 for the bias.
        std::cin >> X(i, 0);
    }
    Eigen::VectorXd p = Eigen::VectorXd::Zero(n);
    std::cout << std::fixed << std::setprecision(1);
    for (int i = 0; i < n; ++i) {
        std::cout << "Day " << i + 1 << ": " << p(i) << " minutes\n";
    }
    return 0;
}
