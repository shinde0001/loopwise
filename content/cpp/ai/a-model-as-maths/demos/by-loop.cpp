#include <Eigen/Dense>
#include <iostream>
#include <vector>

int main() {
    std::vector<double> x{1, 2, 3, 4};
    std::vector<double> y{3, 5, 7, 9};
    double weight = 0.0;
    double bias = 0.0;

    double slope_w = 0.0;
    double slope_b = 0.0;
    for (std::size_t i = 0; i < x.size(); ++i) {
        double miss = weight * x[i] + bias - y[i];
        slope_w += 2 * miss * x[i] / 4;
        slope_b += 2 * miss / 4;
    }
    std::cout << "by loop:   " << slope_w << " " << slope_b << "\n";

    Eigen::MatrixXd X(4, 2);
    X << 1, 1,
         2, 1,
         3, 1,
         4, 1;
    Eigen::VectorXd target(4);
    target << 3, 5, 7, 9;
    Eigen::VectorXd w = Eigen::VectorXd::Zero(2);
    Eigen::VectorXd slope = 2.0 / 4 * X.transpose() * (X * w - target);
    std::cout << "by matrix: " << slope(0) << " " << slope(1) << "\n";
    return 0;
}
