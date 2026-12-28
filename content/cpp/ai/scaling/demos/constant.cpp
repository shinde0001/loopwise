#include <iostream>
#include <vector>

int main() {
    const std::vector<double> column{30.0, 30.0, 30.0};
    const double spread = 0.0;
    if (spread == 0.0) {
        std::cout << "column of " << column.size() << " equal values: nothing to scale, leave it out\n";
    }
    return 0;
}
