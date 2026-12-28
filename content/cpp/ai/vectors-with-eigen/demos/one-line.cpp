#include <Eigen/Dense>
#include <iostream>

int main() {
    const int n = 1000;
    Eigen::VectorXd minutes(n);
    for (int i = 0; i < n; ++i) {
        minutes(i) = 20 + i % 7;
    }

    double by_loop = 0.0;
    for (int i = 0; i < n; ++i) {
        by_loop += minutes(i) * 2.0 + 1.0;
    }
    double in_one_line = ((2.0 * minutes).array() + 1.0).sum();

    std::cout << "loop:     " << by_loop << "\n";
    std::cout << "one line: " << in_one_line << "\n";
    return 0;
}
