#include <Eigen/Dense>
#include <iostream>

int main() {
    Eigen::VectorXi loads(2);
    loads << 120, 80;
    std::cout << loads.sum() << "\n";
    return 0;
}
