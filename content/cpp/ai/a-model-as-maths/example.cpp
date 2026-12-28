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
    const double n = 4;
    const double rate = 0.05;

    Eigen::VectorXd w = Eigen::VectorXd::Zero(2);
    std::cout << std::fixed << std::setprecision(3);
    for (int step = 0; step <= 400; ++step) {
        Eigen::VectorXd miss = X * w - y;
        double loss = miss.squaredNorm() / n;
        if (step <= 2 || step % 100 == 0) {
            std::cout << "step " << std::setw(3) << step << ": w = " << w.transpose() << ", loss " << loss << "\n";
        }
        Eigen::VectorXd slope = 2.0 / n * X.transpose() * miss;
        w -= rate * slope;
    }
    std::cout << "prediction for x = 5: " << Eigen::Vector2d(5, 1).dot(w) << "\n";
    return 0;
}
