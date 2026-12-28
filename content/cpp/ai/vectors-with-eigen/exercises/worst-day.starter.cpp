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
    // The model is p = 2 * x + 1. Find the day with the biggest miss (the first one if two are equal).
    int worst = 0;
    double miss = 0.0;
    std::cout << "Day " << worst + 1 << ", miss " << miss << "\n";
    return 0;
}
