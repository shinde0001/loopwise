#include <eigen3/Eigen/Dense>
#include <iostream>

int main() {
    int limit = 0;
    int count = 0;
    std::cin >> limit >> count;
    Eigen::VectorXi loads(count);
    for (int i = 0; i < count; ++i) {
        std::cin >> loads(i);
    }
    std::cout << "Total: " << loads.sum() << "\n";
    std::cout << "Heaviest: " << loads.maxCoeff() << "\n";
    std::cout << "Lightest: " << loads.minCoeff() << "\n";
    std::cout << "Over the limit: " << (loads.array() > limit).count() << "\n";
    return 0;
}
