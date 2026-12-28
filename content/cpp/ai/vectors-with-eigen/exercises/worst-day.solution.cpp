#include <Eigen/Dense>
#include <iostream>

int main() {
    int n = 0;
    std::cin >> n;
    Eigen::VectorXd x(n);
    Eigen::VectorXd y(n);
    for (int i = 0; i < n; ++i) {
        std::cin >> x(i) >> y(i);
    }
    Eigen::VectorXd miss = ((2.0 * x).array() + 1.0).matrix() - y;
    Eigen::Index worst = 0;
    miss.cwiseAbs().maxCoeff(&worst);
    std::cout << "Day " << worst + 1 << ", miss " << miss(worst) << "\n";
    return 0;
}
