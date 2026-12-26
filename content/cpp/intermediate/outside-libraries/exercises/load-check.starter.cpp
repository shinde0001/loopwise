#include <eigen3/Eigen/Dense>
#include <iostream>

// The first number is a limit in kg, the second the number of cabins (at least 1), then one load for each cabin.
// Eigen::VectorXi is a list of ints that knows sums and extremes.
int main() {
    int limit = 0;
    int count = 0;
    std::cin >> limit >> count;
    Eigen::VectorXi loads(count);
    for (int i = 0; i < count; ++i) {
        std::cin >> loads(i);
    }
    std::cout << "Total: " << loads.sum() << "\n";
    return 0;
}
