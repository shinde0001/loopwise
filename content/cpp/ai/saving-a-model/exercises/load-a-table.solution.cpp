#include <Eigen/Dense>
#include <iomanip>
#include <iostream>

// Fills the table row by row. Gives false when the file does not fit.
bool load(Eigen::MatrixXd& weights, std::istream& in) {
    int outputs = 0;
    int inputs = 0;
    if (!(in >> outputs >> inputs) || outputs != 3 || inputs != 2) {
        return false;
    }
    for (int r = 0; r < 3; ++r) {
        for (int c = 0; c < 2; ++c) {
            if (!(in >> weights(r, c))) {
                return false;
            }
        }
    }
    return true;
}

int main() {
    Eigen::MatrixXd weights = Eigen::MatrixXd::Zero(3, 2);
    Eigen::VectorXd x(2);
    x << 1, 2;
    if (!load(weights, std::cin)) {
        std::cout << "refused\n";
        return 0;
    }
    Eigen::VectorXd z = weights * x;
    std::cout << std::fixed << std::setprecision(1);
    for (int k = 0; k < 3; ++k) {
        std::cout << "output " << k << ": " << z(k) << "\n";
    }
    return 0;
}
