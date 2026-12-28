#include <Eigen/Dense>
#include <iostream>

int main() {
    Eigen::VectorXd weights(2);
    weights << 2, 1;
    for (int visitors = 1; visitors <= 4; ++visitors) {
        Eigen::VectorXd inputs(2);
        inputs << visitors, 1;
        std::cout << "x = " << visitors << ": " << weights.dot(inputs) << " minutes\n";
    }
    return 0;
}
